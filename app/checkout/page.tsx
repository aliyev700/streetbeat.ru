// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import Navbar from "@/components/layout/Navbar";
// import { Upload, AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
// import { useAuth } from "@/app/auth/AuthContext";

// export default function CheckoutPage() {
//   const { user, loading } = useAuth();
//   const [file, setFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
//   const [message, setMessage] = useState("");
//   const [totalCartPrice, setTotalCartPrice] = useState(0);
//   const router = useRouter();

//   // Твои рабочие данные Cloudinary
//   const CLOUD_NAME = "da3atpqko"; 
//   const UPLOAD_PRESET = "kz7z84qx";

//   useEffect(() => {
//     if (!loading && !user) {
//       router.replace("/auth");
//     }

//     const savedCart = localStorage.getItem("cart");
//     if (savedCart) {
//       try {
//         const cart = JSON.parse(savedCart);
//         const total = cart.reduce((acc: number, item: any) => {
//           const price = Number(item.price) || 0;
//           const qty = Number(item.quantity) || 1;
//           return acc + (price * qty);
//         }, 0);
//         setTotalCartPrice(total);
//       } catch (e) {
//         console.error("Ошибка чтения корзины", e);
//       }
//     }
//   }, [user, loading, router]);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       const selectedFile = e.target.files[0];
//       setFile(selectedFile);
//       setPreview(URL.createObjectURL(selectedFile));
//       setStatus("idle");
//       setMessage("");
//     }
//   };

//   const handleUpload = async () => {
//     if (!file) return alert("Пожалуйста, выберите фото чека");
//     if (!user) return alert("Ошибка авторизации");

//     setStatus("uploading");
//     setMessage("Загрузка изображения...");

//     try {
//       // 1. Загрузка в Cloudinary (работает через fetch)
//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("upload_preset", UPLOAD_PRESET);

//       const cloudRes = await fetch(
//         `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
//         { method: "POST", body: formData }
//       );

//       // Проверка на случай если Cloudinary вернет ошибку (не JSON)
//       if (!cloudRes.ok) {
//         const errorText = await cloudRes.text();
//         console.error("Cloudinary Error Log:", errorText);
//         throw new Error("Ошибка загрузки в облако");
//       }

//       const cloudData = await cloudRes.json();
//       const downloadURL = cloudData.secure_url;
      
//       if (!downloadURL) throw new Error("Не удалось получить ссылку на фото");

//       setMessage("Сохранение в базу данных...");

//       // 2. ОТПРАВКА В ТВОЙ API (Исправленный путь: /api/payments/create)
//       const res = await fetch("/api/payments/create", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           userId: user.uid,
//           email: user.email,
//           amount: totalCartPrice,
//           receiptUrl: downloadURL,
//         }),
//       });

//       // Проверка ответа от твоего бэкенда
//       if (res.ok) {
//         setStatus("success");
//         setMessage("Оплата отправлена на проверку!");
//         localStorage.removeItem("cart"); // Чистим корзину только при успехе
//       } else {
//         const errData = await res.json();
//         throw new Error(errData.error || "Ошибка сохранения в БД");
//       }
//     } catch (err: any) {
//       console.error("Full Error Stack:", err);
//       setStatus("error");
//       setMessage(err.message || "Произошла ошибка при оплате");
//     }
//   };

//   if (loading) return null;

//   return (
//     <div className="min-h-screen bg-white">
//       <Navbar />
//       <div className="max-w-xl mx-auto px-5 py-10">
//         <button 
//           onClick={() => router.back()}
//           className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-8 hover:opacity-50 transition-all text-black"
//         >
//           <ArrowLeft size={14} /> Назад в корзину
//         </button>

//         <div className="bg-white p-8 rounded-[40px] border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center">
//           <h1 className="text-3xl font-black uppercase italic mb-2 text-black">Оплата</h1>
          
//           <div className="mb-8">
//             <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Сумма заказа:</p>
//             <p className="text-3xl font-black italic text-black">{totalCartPrice.toLocaleString('ru-RU')} ₽</p>
//           </div>

//           <div className="relative group cursor-pointer mb-6">
//             <input 
//               type="file" 
//               accept="image/*" 
//               onChange={handleFileChange}
//               className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
//               disabled={status === "uploading" || status === "success"}
//             />
//             <div className={`border-4 border-dashed rounded-[30px] p-10 transition-all ${
//               preview ? "border-black bg-gray-50" : "border-gray-100 group-hover:border-yellow-400"
//             }`}>
//               {preview ? (
//                 <img src={preview} className="max-h-64 mx-auto rounded-xl shadow-lg object-contain" alt="Preview" />
//               ) : (
//                 <div className="flex flex-col items-center gap-4 py-10">
//                   <Upload size={32} className="text-gray-300" />
//                   <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Прикрепите скриншот чека</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {status !== "idle" && (
//             <div className={`p-5 rounded-2xl flex items-center gap-4 text-left border mb-6 ${
//               status === "error" ? "bg-red-50 border-red-100 text-red-600" : 
//               status === "success" ? "bg-green-50 border-green-100 text-green-600" : 
//               "bg-gray-50 border-gray-100 text-gray-600"
//             }`}>
//               {status === "uploading" ? <Loader2 className="animate-spin shrink-0" /> : 
//                status === "error" ? <AlertCircle className="shrink-0" /> : <CheckCircle2 className="shrink-0" />}
//               <p className="text-[11px] font-black uppercase tracking-tight">{message}</p>
//             </div>
//           )}

//           <button
//             onClick={handleUpload}
//             disabled={!file || status === "uploading" || status === "success"}
//             className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-yellow-400 hover:text-black transition-all disabled:opacity-20"
//           >
//             {status === "uploading" ? "Обработка..." : status === "success" ? "Заказ отправлен" : "Подтвердить оплату"}
//           </button>

//           {status === "success" && (
//             <button
//               onClick={() => router.push("/")}
//               className="w-full mt-4 bg-gray-100 text-black py-4 rounded-2xl font-black uppercase text-[10px] hover:bg-black hover:text-white transition-all"
//             >
//               Вернуться в магазин
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { Upload, AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import { useAuth } from "@/app/auth/AuthContext";

export default function CheckoutPage() {
  const { user, loading } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const router = useRouter();

  const CLOUD_NAME = "da3atpqko"; 
  const UPLOAD_PRESET = "kz7z84qx";

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth");
    }

    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        const cart = JSON.parse(savedCart);
        const total = cart.reduce((acc: number, item: any) => {
          const price = Number(item.price) || 0;
          const qty = Number(item.quantity) || 1;
          return acc + (price * qty);
        }, 0);
        setTotalCartPrice(total);
      } catch (e) {
        console.error("Ошибка чтения корзины", e);
      }
    }
  }, [user, loading, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setStatus("idle");
      setMessage("");
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Выберите фото чека");
    
    setStatus("uploading");
    setMessage("Отправка данных...");

    try {
      // 1. Сначала Cloudinary (фото)
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData
      });
      
      if (!cloudRes.ok) throw new Error("Ошибка загрузки фото");
      const cloudData = await cloudRes.json();

      // 2. Сразу в Монго (заказ)
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      
      const res = await fetch("/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user?.email || "Guest",
          amount: totalCartPrice,
          receiptUrl: cloudData.secure_url,
          items: cart
        }),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("Оплата отправлена на проверку!");
        localStorage.removeItem("cart");
      } else {
        const err = await res.json();
        throw new Error(err.error || "Ошибка сохранения в базу");
      }
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setMessage(err.message || "Произошла ошибка");
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-xl mx-auto px-5 py-10">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-8 hover:opacity-50 transition-all text-black"
        >
          <ArrowLeft size={14} /> Назад в корзину
        </button>

        <div className="bg-white p-8 rounded-[40px] border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center">
          <h1 className="text-3xl font-black uppercase italic mb-2 text-black">Оплата</h1>
          
          <div className="mb-8">
            <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Сумма заказа:</p>
            <p className="text-3xl font-black italic text-black">{totalCartPrice.toLocaleString('ru-RU')} ₽</p>
          </div>

          <div className="relative group cursor-pointer mb-6">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              disabled={status === "uploading" || status === "success"}
            />
            <div className={`border-4 border-dashed rounded-[30px] p-10 transition-all ${
              preview ? "border-black bg-gray-50" : "border-gray-100 group-hover:border-yellow-400"
            }`}>
              {preview ? (
                <img src={preview} className="max-h-64 mx-auto rounded-xl shadow-lg object-contain" alt="Preview" />
              ) : (
                <div className="flex flex-col items-center gap-4 py-10">
                  <Upload size={32} className="text-gray-300" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Прикрепите скриншот чека</p>
                </div>
              )}
            </div>
          </div>

          {status !== "idle" && (
            <div className={`p-5 rounded-2xl flex items-center gap-4 text-left border mb-6 ${
              status === "error" ? "bg-red-50 border-red-100 text-red-600" : 
              status === "success" ? "bg-green-50 border-green-100 text-green-600" : 
              "bg-gray-50 border-gray-100 text-gray-600"
            }`}>
              {status === "uploading" ? <Loader2 className="animate-spin shrink-0" /> : 
               status === "error" ? <AlertCircle className="shrink-0" /> : <CheckCircle2 className="shrink-0" />}
              <p className="text-[11px] font-black uppercase tracking-tight">{message}</p>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={!file || status === "uploading" || status === "success"}
            className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-yellow-400 hover:text-black transition-all disabled:opacity-20"
          >
            {status === "uploading" ? "Обработка..." : status === "success" ? "Заказ отправлен" : "Подтвердить оплату"}
          </button>
        </div>
      </div>
    </div>
  );
}
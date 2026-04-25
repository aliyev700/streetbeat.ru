

// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import Navbar from "@/components/layout/Navbar";
// import { Upload, AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
// import { useAuth } from "@/app/auth/AuthContext";
// import emailjs from "@emailjs/browser"; // ИМПОРТИРУЕМ

// export default function CheckoutPage() {
//   const { user, loading } = useAuth();
//   const [file, setFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
//   const [message, setMessage] = useState("");
//   const [totalCartPrice, setTotalCartPrice] = useState(0);
//   const router = useRouter();

//   const CLOUD_NAME = "da3atpqko"; 
//   const UPLOAD_PRESET = "kz7z84qx";

//   // ДАННЫЕ ИЗ EMAILJS (Заполни их из своего личного кабинета)
//   const EMAILJS_SERVICE_ID = "service_gl96cg6"; 
//   const EMAILJS_TEMPLATE_ID = "template_2y7qdii";
//   const EMAILJS_PUBLIC_KEY = "_i0W0jBjvRHh2NKqo";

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
//     if (!file) return alert("Выберите фото чека");
    
//     setStatus("uploading");
//     setMessage("Загрузка чека в облако...");

//     try {
//       // 1. Загрузка в Cloudinary
//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("upload_preset", UPLOAD_PRESET);

//       const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
//         method: "POST",
//         body: formData
//       });
      
//       if (!cloudRes.ok) throw new Error("Ошибка загрузки фото в Cloudinary");
//       const cloudData = await cloudRes.json();

//       setMessage("Сохранение заказа в базу...");

//       // 2. Отправка в API StreetBeat
//       const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      
//       const res = await fetch("/api/admin/payments", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           email: user?.email || "Guest",
//           amount: totalCartPrice,
//           receiptUrl: cloudData.secure_url,
//           items: cart
//         }),
//       });

//       if (!res.ok) throw new Error("Ошибка при сохранении заказа в БД");

//       const dbData = await res.json();
//       console.log("Заказ в базе:", dbData);

//       // 3. ОТПРАВКА ПИСЬМА ЧЕРЕЗ EMAILJS
//       setMessage("Отправка уведомления на почту...");
      
//       const templateParams = {
//         to_email: user?.email || "Guest",
//         amount: totalCartPrice,
//         receipt_url: cloudData.secure_url,
//         order_id: dbData._id || "NEW_ORDER",
//       };

//       await emailjs.send(
//         EMAILJS_SERVICE_ID,
//         EMAILJS_TEMPLATE_ID,
//         templateParams,
//         EMAILJS_PUBLIC_KEY
//       );

//       console.log("✉️ Письмо успешно отправлено!");

//       setStatus("success");
//       setMessage("Оплата отправлена! Проверьте почту.");
//       localStorage.removeItem("cart");

//     } catch (err: any) {
//       console.error("DEBUG ERROR:", err);
//       setStatus("error");
//       setMessage(err.message || "Произошла ошибка");
//     }
//   };

//   // ... (весь твой return остается без изменений)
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

// --- EMAILJS ОТСЮДА УДАЛЕН, ТАК КАК ОН ТЕПЕРЬ В ПАНЕЛИ АДМИНА ---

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
    setMessage("Загрузка чека в облако...");

    try {
      // 1. Загрузка в Cloudinary
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData
      });
      
      if (!cloudRes.ok) throw new Error("Ошибка загрузки фото в Cloudinary");
      const cloudData = await cloudRes.json();

      setMessage("Сохранение заказа в базу...");

      // 2. Отправка в API (БЕЗ отправки письма здесь)
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      
      const res = await fetch("/api/admin/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user?.email || "Guest",
          amount: totalCartPrice,
          receiptUrl: cloudData.secure_url,
          items: cart
        }),
      });

      if (!res.ok) throw new Error("Ошибка при сохранении заказа в БД");

      setStatus("success");
      setMessage("Оплата отправлена на проверку! Ожидайте подтверждения.");
      localStorage.removeItem("cart");

    } catch (err: any) {
      console.error("DEBUG ERROR:", err);
      setStatus("error");
      setMessage(err.message || "Произошла ошибка");
    }
  };

  return (
   <div className="min-h-screen bg-white">
      <div className="max-w-xl mx-auto px-5 py-10">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest mb-8 hover:opacity-50 transition-all text-black"
        >
          <ArrowLeft size={14} /> Назад в корзину
        </button>

        <div className="bg-white p-8 rounded-[40px] border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center">
          <h1 className="text-3xl font-black uppercase italic mb-2 text-black">Оплата</h1>
          <div className="mb-8"></div>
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
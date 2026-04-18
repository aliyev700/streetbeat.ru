// 'use client';
// import { Heart, ShoppingCart, User } from "lucide-react";
// import Link from "next/link";
// import { useAuth } from "@/app/auth/AuthContext"; 
// import router from "next/router";


// export default function Navbar() {
//   const { user } = useAuth();

//   const handleClick = () => {
//   if (user) router.push("/account");
//   else router.push("/auth");
// };

//   return (
    
//     <nav className="sticky top-0 z-[300] w-full bg-white border-b border-gray-200 font-sans flex flex-col">
//       {/* 1. Promo bar - Всегда сверху */}
//       <div className="bg-[#111] text-[#aaa] text-[10px] md:text-[12px] text-center py-2 px-4">
//         Бесплатная доставка от <span className="text-white font-semibold">5 000 ₽</span> · Новая коллекция Nike уже в продаже
//       </div>

//       {/* 2. Logo & Icons - Средняя часть (высота 64px) */}
//       <div className="w-full border-b border-gray-50">
//         <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between">
//           <Link href="/" className="shrink-0">
//             <img 
//               className="h-5 md:h-7" 
//               src="https://street-beat.ru/local/templates/streetbeat_vue/frontend/dist/images/logo.svg?id=99b1f282" 
//               alt="Street Beat" 
//             />
//           </Link>

//           <div className="flex items-center gap-1 md:gap-4">
//             <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Heart size={20} /></button>
//             <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
//               <ShoppingCart size={20} />
//               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
//             </button>
//           <button
//     onClick={() => router.push(user ? "/account" : "/auth")}
//     className="p-2 hover:bg-gray-100 rounded-full"
//   >
//     👤
//   </button>
//           </div>
//         </div>
//       </div>

//       {/* 3. Categories Row - Нижняя часть (высота 44px) */}
//       <div className="w-full bg-white">
//         <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-11 flex items-center justify-between">
//           <div className="flex items-center gap-6 h-full">
//             <a href="#" className="text-[#16a34a] font-bold text-[11px] uppercase whitespace-nowrap hover:opacity-80 transition-all">
//               ✦ Новая коллекция Nike
//             </a>
            
//             {['Обувь'].map((item) => (
//               <div key={item} className="group relative h-full flex items-center">
//                 <a href="shoes" className="text-[11px] font-bold uppercase hover:text-gray-400 transition-colors cursor-pointer whitespace-nowrap">
//                   {item}
//                 </a>
                
//                 {/* Выпадающее меню */}
//                 <div className="absolute top-full left-0 bg-white border border-gray-200 border-t-2 border-black min-w-[180px] py-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[400]">
//                   <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50">Все товары</a>
//                   <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50 text-red-600">Новинки</a>
//                 </div>
//               </div>
//             ))}


//              {[ 'Одежда'].map((item) => (
//               <div key={item} className="group relative h-full flex items-center">
//                 <a href="clothes" className="text-[11px] font-bold uppercase hover:text-gray-400 transition-colors cursor-pointer whitespace-nowrap">
//                   {item}
//                 </a>
                
//                 {/* Выпадающее меню */}
//                 <div className="absolute top-full left-0 bg-white border border-gray-200 border-t-2 border-black min-w-[180px] py-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[400]">
//                   <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50">Брюки</a>
//                   <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50 ">Куртки</a>
//                   <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50 ">Толстовки</a>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="hidden md:flex items-center gap-2">
//             <Link href="/blog" className="text-[11px] font-bold uppercase text-gray-500 hover:text-black transition-colors">
//               Новости
//             </Link>
//             <a href="#" className="bg-black text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors">
//               🎁 Подарочная карта
//             </a>

//             <a href="vacancies" className="bg-[#fdc800] text-black px-2 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-zinc-800 hover:text-white transition-colors">
//              💼 Вакансии
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }



'use client';

import { Heart, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/app/auth/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user } = useAuth();
  const router = useRouter();

  const handleUserClick = () => {
    if (user) {
      router.push("/account");
    } else {
      router.push("/auth");
    }
  };

  return (
    
    <nav className="sticky top-0 z-[300] w-full bg-white border-b border-gray-200 font-sans flex flex-col">
      {/* 1. Promo bar - Всегда сверху */}
      <div className="bg-[#111] text-[#aaa] text-[10px] md:text-[12px] text-center py-2 px-4">
        Бесплатная доставка от <span className="text-white font-semibold">5 000 ₽</span> · Новая коллекция Nike уже в продаже
      </div>

      {/* 2. Logo & Icons - Средняя часть (высота 64px) */}
      <div className="w-full border-b border-gray-50">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between">
          <Link href="/" className="shrink-0">
            <img 
              className="h-5 md:h-7" 
              src="https://street-beat.ru/local/templates/streetbeat_vue/frontend/dist/images/logo.svg?id=99b1f282" 
              alt="Street Beat" 
            />
          </Link>

          <div className="flex items-center gap-1 md:gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Heart size={20} /></button>
            <Link href="/shopcard" className="p-2 hover:bg-gray-100 rounded-full transition-colors relative block">
  <ShoppingCart size={20} />
  {/* Точка уведомления (можно добавить условие: показывать только если в корзине что-то есть) */}
  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
</Link>
          <button
    onClick={() => router.push(user ? "/account" : "/auth")}
    className="p-2 hover:bg-gray-100 rounded-full"
  >
    👤
  </button>
          </div>
        </div>
      </div>

      {/* 3. Categories Row - Нижняя часть (высота 44px) */}
      <div className="w-full bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-11 flex items-center justify-between">
          <div className="flex items-center gap-6 h-full">
            <a href="#" className="text-[#16a34a] font-bold text-[11px] uppercase whitespace-nowrap hover:opacity-80 transition-all">
              ✦ Новая коллекция Nike
            </a>
            
            {['Обувь'].map((item) => (
              <div key={item} className="group relative h-full flex items-center">
                <a href="shoes" className="text-[11px] font-bold uppercase hover:text-gray-400 transition-colors cursor-pointer whitespace-nowrap">
                  {item}
                </a>
                
                {/* Выпадающее меню */}
                <div className="absolute top-full left-0 bg-white border border-gray-200 border-t-2 border-black min-w-[180px] py-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[400]">
                  <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50">Все товары</a>
                  <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50 text-red-600">Новинки</a>
                </div>
              </div>
            ))}


             {[ 'Одежда'].map((item) => (
              <div key={item} className="group relative h-full flex items-center">
                <a href="clothes" className="text-[11px] font-bold uppercase hover:text-gray-400 transition-colors cursor-pointer whitespace-nowrap">
                  {item}
                </a>
                
                {/* Выпадающее меню */}
                <div className="absolute top-full left-0 bg-white border border-gray-200 border-t-2 border-black min-w-[180px] py-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[400]">
                  <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50">Брюки</a>
                  <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50 ">Куртки</a>
                  <a href="#" className="block px-4 py-2 text-[11px] font-bold uppercase hover:bg-gray-50 ">Толстовки</a>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/blog" className="text-[11px] font-bold uppercase text-gray-500 hover:text-black transition-colors">
              Новости
            </Link>
            <a href="#" className="bg-black text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors">
              🎁 Подарочная карта
            </a>

            <a href="vacancies" className="bg-[#fdc800] text-black px-2 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-zinc-800 hover:text-white transition-colors">
             💼 Вакансии
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
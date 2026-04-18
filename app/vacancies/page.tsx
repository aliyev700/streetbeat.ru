
















// "use client";

// import Footer from "@/components/layout/Footer";
// import Navbar from "@/components/layout/Navbar";
// import { ArrowLeft, ChevronDown, FileText, Search, Upload, X } from "lucide-react";
// import React, { ChangeEvent, useState } from "react";

// const POSITIONS = [
//     { title: "Street Beat Кассир", location: "UTC" },
//     { title: "Street Beat Кладовщик", location: "UTC" },
//     { title: "Street Beat Продавец", location: "UTC" },
//     { title: "ARED: Екб Гринвич Продавец часть 1", location: "Екатеринбург" },
//   ];
// export default function VacanciesPage() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedPosition, setSelectedPosition] = useState("");

//   // Форма
//   const [form, setForm] = useState({ name: "", email: "", resume: "" });
//   const [sending, setSending] = useState(false);
//   const [sent, setSent] = useState(false);

//   const handleApply = (position: string) => {
//     setSelectedPosition(position);
//     setIsOpen(true);
//     setSent(false);
//     setForm({ name: "", email: "", resume: "" });
//   };

//   const handleSubmit = async () => {
//     if (!form.name || !form.email || !form.resume) {
//       return alert("Заполните все поля");
//     }
//     setSending(true);
//     try {
//       const res = await fetch("/api/vacancies", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ...form, position: selectedPosition }),
//       });
//       if (res.ok) setSent(true);
//     } finally {
//       setSending(false);
//     }
//   };

//   function handleFileChange(event: ChangeEvent<HTMLInputElement, HTMLInputElement>): void {
//     const file = event.target.files[0];
//     if (file && file.type === "application/pdf") {
//       setCvFile(file);
//     } else {
//       alert("Только PDF, бро");
//     }
//   }

//   function setSelectedVacancy(pos: { title: string; location: string; }): void {
//     setSelectedVacancy(pos);
//   }
//   }

//   interface Vacancy {
//   title: string;
//   location: string;
// }

// const [cvFile, setCvFile] = useState<File | null>(null);
// const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);


//   const VacancyModal = () => {
//   const [isOpen, setIsOpen] = useState(true);
//   const [sent, setSent] = useState(false);
//   const [selectedVacancy, setSelectedVacancy] = useState(null); // Тут храним выбранную вакансию
//   const [cvFile, setCvFile] = useState(null);

//   const POSITIONS = [
//     { title: "Street Beat Кассир", location: "UTC" },
//     { title: "Street Beat Кладовщик", location: "UTC" },
//     { title: "Street Beat Продавец", location: "UTC" },
//     { title: "ARED: Екб Гринвич Продавец часть 1", location: "Екатеринбург" },
//   ];

//   if (!isOpen) return null;

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file && file.type === "application/pdf") {
//       setCvFile(file);
//     } else {
//       alert("Только PDF, бро");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="justify-center bg-white text-black font-sans selection:bg-yellow-200">


//           <div className=" justify-center bg-white text-black font-sans selection:bg-yellow-200">
//         {/* --- ШАПКА / HERO SECTION --- */}
//         <section className="relative h-[85vh] min-h-[600px] flex items-center bg-black overflow-hidden">
//           <div className="container mx-auto px-4 z-20">
//             <nav className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-10">
//               <a href="/" className="hover:text-white transition-colors">
//                 Главная
//               </a>
//               <span className="w-1 h-1 bg-gray-600 rounded-full" />
//               <span className="text-white">Вакансии</span>
//             </nav>

//             <div className="flex flex-col">
//               <h1 className="text-6xl md:text-[120px] font-black italic uppercase leading-[0.85] text-white tracking-tighter">
//                 Стань <br />
//                 <span className="text-yellow-400">частью</span> <br />
//                 команды
//               </h1>
//             </div>
//           </div>

//           {/* Фоновое изображение */}
//           <div className="absolute inset-0 z-0">
//             <img
//               src="https://static.street-beat.ru/upload/static/sb/promo/10_years_party/images/billboard-2.jpg"
//               alt="Street Beat Team"
//               className="w-full h-full object-cover opacity-60"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
//           </div>
//         </section>

//         {/* --- ПРЕИМУЩЕСТВА --- */}
//         <section className="py-24 container mx-auto px-4">
//           <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-16 tracking-tight">
//             Почему у нас круто?
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
//             {/* Блок 1 */}
//             <div className="flex flex-col gap-6 group">
//               <div className="w-14 h-14 text-black group-hover:scale-110 transition-transform duration-300">
//                 <svg fill="none" viewBox="0 0 44 44" className="w-full h-full">
//                   <path
//                     d="M28.589 44v-8.453c1.615-1.367 2.113-3.356 2.113-5.717V19.14c0-.746-.622-1.492-1.368-1.616-.87-.124-1.74.622-1.74 1.492v-1.99c0-.745-.621-1.49-1.367-1.615-.87-.124-1.74.621-1.74 1.492v-1.616c0-.746-.622-1.492-1.367-1.616-.87-.124-1.74.621-1.74 1.491v2.362c0-.87-.746-1.616-1.74-1.492-.747.125-1.368.87-1.368 1.616v9.82l-1.74-2.362c-.622-.621-1.119-.994-1.864-.87-.995.249-1.368 1.367-.995 2.238l1.492 2.983c.373.621.621 1.367.87 1.988.497 1.368 1.988 3.108 3.107 4.102V44"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                     strokeMiterlimit="10"
//                   />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">
//                   Классная команда
//                 </h3>
//                 <p className="text-gray-500 text-lg leading-snug">
//                   Друзья, семья и коллеги в одном флаконе, которые сто процентов
//                   разделяют любовь к стритстайлу и кроссовкам.
//                 </p>
//               </div>
//             </div>

//             {/* Блок 2 */}
//             <div className="flex flex-col gap-6 group">
//               <div className="w-14 h-14 text-black group-hover:scale-110 transition-transform duration-300">
//                 <svg fill="none" viewBox="0 0 44 44" className="w-full h-full">
//                   <path
//                     d="M22 42c11.046 0 20-8.954 20-20S33.046 2 22 2 2 10.954 2 22s8.954 20 20 20ZM13.66 21h-3.658M34.39 21h-3.658"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                     strokeLinecap="square"
//                   />
//                   <path
//                     d="M17.854 24.805h8.537v1.098c0 2.317-1.952 4.268-4.269 4.268s-4.268-1.951-4.268-4.268v-1.098Z"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                   />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">
//                   Все для людей
//                 </h3>
//                 <p className="text-gray-500 text-lg leading-snug">
//                   Удобный график, официальное трудоустройство по ТК РФ с первого
//                   рабочего дня, тренинги, конкурсы, ивенты — все для тебя 💖.
//                 </p>
//               </div>
//             </div>

//             {/* Блок 3 */}
//             <div className="flex flex-col gap-6 group">
//               <div className="w-14 h-14 text-black group-hover:scale-110 transition-transform duration-300">
//                 <svg fill="none" viewBox="0 0 44 44" className="w-full h-full">
//                   <path
//                     d="M23.363 40V4.54c0-.278-.074-.552-.212-.791a1.514 1.514 0 0 0-.576-.567 1.45 1.45 0 0 0-1.53.077L6.135 13.537"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                     strokeLinecap="round"
//                   />
//                   <path
//                     d="M23.36 15.333h13.417c.395 0 .775.162 1.054.452.28.289.437.68.437 1.09V40M1 40h41.744"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                     strokeLinecap="round"
//                   />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">
//                   Крупная компания
//                 </h3>
//                 <p className="text-gray-500 text-lg leading-snug">
//                   Мы — часть Inventive Retail Group: это скидки на бренды
//                   компании, развитие, крутые мероприятия и не только.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* --- ТЕЛЕГРАМ БАННЕР --- */}
//         <section className="bg-yellow-400 py-20 px-4 text-center">
//           <div className="max-w-5xl mx-auto">
//             <h2 className="text-4xl md:text-6xl font-black italic uppercase mb-10 leading-[0.9]">
//               Заполни анкету в боте и мы с тобой свяжемся :)
//             </h2>
//           </div>
//         </section>

//         {/* --- О НАС --- */}
//         <section className="py-24 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//           <div className="order-2 lg:order-1">
//             <h2 className="text-4xl md:text-5xl font-black italic uppercase mb-8 leading-tight">
//               Команда Street Beat <br />
//               ждёт тебя
//             </h2>
//             <p className="text-gray-600 text-xl leading-relaxed mb-6 font-medium">
//               Street Beat — это сеть мультибрендовых магазинов одежды и обуви от
//               мировых спортивных и лайфстайл брендов.
//             </p>
//             <p className="text-gray-400 text-lg leading-relaxed">
//               Мы вдохновляемся уличной культурой и работаем в удовольствие.
//               Любим кроссовки, двигаем индустрию и вместе достигаем результатов.
//               Приходи в команду, которая с тобой уже на одной волне!
//             </p>
//           </div>
//           <div className="order-1 lg:order-2 rounded-4xl overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
//             <img
//               src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-main-sb-desktop-2x.jpg"
//               alt="Work process"
//               className="w-full h-full object-cover scale-110"
//             />
//           </div>
//         </section>

//         {/* --- ШАГИ --- */}
//         <section className="py-24 bg-zinc-900 text-white">
//           <div className="container mx-auto px-4">
//             <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-20 text-center">
//               Как стать частью команды?
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-5 gap-12 relative">
//               {/* Шаг 1 */}
//               <div className="flex flex-col items-center text-center">
//                 <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center text-2xl font-black mb-6">
//                   1
//                 </div>
//                 <p className="text-sm font-bold uppercase tracking-wider text-yellow-400 mb-2 italic">
//                   Шаг 1
//                 </p>
//                 <p className="font-bold text-lg leading-tight">
//                   Выбрать вакансию по душе
//                 </p>
//               </div>
//               {/* Шаг 2 */}
//               <div className="flex flex-col items-center text-center">
//                 <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6 border border-white/20">
//                   2
//                 </div>
//                 <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 italic">
//                   Шаг 2
//                 </p>
//                 <p className="font-bold text-lg leading-tight">
//                   Выбрать мессенджер для связи
//                 </p>
//               </div>
//               {/* Шаг 3 */}
//               <div className="flex flex-col items-center text-center">
//                 <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6 border border-white/20">
//                   3
//                 </div>
//                 <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 italic">
//                   Шаг 3
//                 </p>
//                 <p className="font-bold text-lg leading-tight">
//                   Пообщаться с чат-ботом
//                 </p>
//               </div>
//               {/* Шаг 4 */}
//               <div className="flex flex-col items-center text-center">
//                 <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6 border border-white/20">
//                   4
//                 </div>
//                 <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 italic">
//                   Шаг 4
//                 </p>
//                 <p className="font-bold text-lg leading-tight">
//                   Пройти собеседование с директором
//                 </p>
//               </div>
//               {/* Шаг 5 */}
//               <div className="flex flex-col items-center text-center">
//                 <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6">
//                   ✓
//                 </div>
//                 <p className="text-sm font-bold uppercase tracking-wider text-green-500 mb-2 italic">
//                   Финиш
//                 </p>
//                 <p className="font-bold text-lg leading-tight">
//                   Ты в команде Street Beat!
//                 </p>
//               </div>
//             </div>

//             <div className="mt-20 text-center">
//               <button
//                 onClick={() => setIsOpen(true)}
//                 className="bg-yellow-400 text-black px-14 py-6 font-[900] uppercase italic tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl"
//               >
//                 Посмотреть вакансии
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* --- ГАЛЕРЕЯ (ФУТЕР) --- */}
//         <section className="grid  grid-cols-2 md:grid-cols-4 h-[300px] md:h-[450px]">
//           <img
//             src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-1-2x.jpg"
//             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
//             alt="Gallery 1"
//           />
//           <img
//             src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-kids-1-2x.jpg"
//             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
//             alt="Gallery 2"
//           />
//           <img
//             src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-kids-2-2x.jpg"
//             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
//             alt="Gallery 3"
//           />
//           <img
//             src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-kids-3-2x.jpg"
//             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
//             alt="Gallery 4"
//           />
//         </section>

//         <section className="py-24 bg-[#ded9c9]">
//           <div className="max-w-[1440px] mx-auto px-4 md:px-10">
//             {/* Заголовок */}
//             <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-16 tracking-tight text-black">
//               Наше предложение для тебя
//             </h2>

//             {/* Сетка преимуществ */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 mb-20">
//               {/* 1. Драйв и инновации */}
//               <div className="flex flex-col gap-4 group">
//                 <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
//                   <svg
//                     fill="none"
//                     viewBox="0 0 44 44"
//                     className="w-full h-full"
//                   >
//                     <path
//                       d="M34.833 3.667H21.035l-8.78 20.777h5.017L11 40.334 33.579 17.11h-6.272l7.526-13.445Z"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black italic uppercase mb-2">
//                     Драйв и инновации
//                   </h3>
//                   <p className="text-gray-500 leading-snug">
//                     Работа в премиальном бренде и большом комьюнити.
//                   </p>
//                 </div>
//               </div>

//               {/* 2. Неограниченные возможности */}
//               <div className="flex flex-col gap-4 group">
//                 <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
//                   <svg
//                     fill="none"
//                     viewBox="0 0 44 44"
//                     className="w-full h-full"
//                   >
//                     <path
//                       d="m7.816 7.834 3.88 3.89M36.177 7.834l-3.88 3.89M6.776 22.046H2M22 7.685V2M32.114 22.115c0-5.841-4.81-10.514-10.613-10.014-4.975.334-9.12 4.507-9.452 9.513-.166 3.672 1.824 7.177 4.809 9.013.995.668 1.658 1.836 1.658 3.004v.835c0 .834.663 1.502 1.492 1.502h3.98c.83 0 1.493-.668 1.493-1.502v-.835c0-1.335.663-2.337 1.824-3.004 2.985-1.669 4.809-5.007 4.809-8.512ZM22.24 41h-.335c-1.339 0-2.343-1.006-2.343-2.348v-2.684h5.02v2.684c0 1.342-1.005 2.348-2.343 2.348ZM33.047 33.266l3.134 2.992M10.801 33.266l-2.985 2.992M42 22.046h-4.926"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeMiterlimit="10"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black italic uppercase mb-2">
//                     Неограниченные возможности
//                   </h3>
//                   <p className="text-gray-500 leading-snug">
//                     Ты можешь влиять на уровень дохода своей результативностью.
//                   </p>
//                 </div>
//               </div>

//               {/* 3. Карьерный рост */}
//               <div className="flex flex-col gap-4 group">
//                 <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
//                   <svg
//                     fill="none"
//                     viewBox="0 0 44 44"
//                     className="w-full h-full"
//                   >
//                     <path
//                       d="m19.902 41.38.225-5.5m.823-20.166-.183 4.484m8.564 20.659-.207-4.976m-.84-20.167.186 4.484m0 0h-7.703m7.703 0 .228 5.468m-7.931-5.468-.223 5.468m8.154 0h-8.154m8.154 0 .218 5.239m-8.372-5.239-.214 5.239m8.586 0H20.33m8.586 0 .207 4.976m-8.793-4.976-.203 4.976m8.997 0h-8.997m11.3-9.69c3.666 0 10.476-2.096 9.428-9.43-.989-6.917-7.334-7.333-10.476-6.285-.699-2.968-4.227-9.26-12.572-8.381C7.855 3.143 6.283 13.619 7.331 16.762 5.934 17.11 3.14 18.647 3.14 22c0 3.352 3.142 4.19 4.714 4.19h8.905"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeLinecap="round"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black italic uppercase mb-2">
//                     Карьерный рост
//                   </h3>
//                   <p className="text-gray-500 leading-snug">
//                     Большинство наших директоров начинали свой путь с позиции
//                     продавца.
//                   </p>
//                 </div>
//               </div>

//               {/* 4. Обучение и развитие */}
//               <div className="flex flex-col gap-4 group">
//                 <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
//                   <svg
//                     fill="none"
//                     viewBox="0 0 44 44"
//                     className="w-full h-full"
//                   >
//                     <path
//                       d="M7.765 20.693 1.959 18.78c-.597-.197-.582-1.046.022-1.222l19.84-5.772a.64.64 0 0 1 .358 0l19.84 5.772c.603.176.619 1.025.021 1.222l-5.805 1.914m-28.47 0 14.018 5.042c.14.05.293.05.433 0l14.02-5.042m-28.471 0v17.534c0 .353.287.64.64.64h27.19a.64.64 0 0 0 .64-.64V20.693"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeLinecap="round"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black italic uppercase mb-2">
//                     Обучение и развитие
//                   </h3>
//                   <p className="text-gray-500 leading-snug">
//                     Наша система корпоративного обучения полагается на лучшие
//                     практики.
//                   </p>
//                 </div>
//               </div>

//               {/* 5. Стабильность */}
//               <div className="flex flex-col gap-4 group">
//                 <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
//                   <svg
//                     fill="none"
//                     viewBox="0 0 44 44"
//                     className="w-full h-full"
//                   >
//                     <path
//                       d="M22.001 41.161c10.583 0 19.161-8.578 19.161-19.16 0-10.583-8.578-19.162-19.16-19.162C11.418 2.839 2.84 11.418 2.84 22c0 10.583 8.579 19.161 19.161 19.161Z"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeMiterlimit="10"
//                     />
//                     <path
//                       d="M22.002 41.161c5.827 0 10.552-8.578 10.552-19.16 0-10.583-4.725-19.162-10.553-19.162-5.827 0-10.552 8.579-10.552 19.161 0 10.583 4.725 19.161 10.553 19.161ZM2.84 22h38.322M5.14 12.897h33.72M5.14 31.104h33.72M22 2.856v38.305"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                       strokeMiterlimit="10"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black italic uppercase mb-2">
//                     Стабильность
//                   </h3>
//                   <p className="text-gray-500 leading-snug">
//                     За 18 лет на рынке мы построили крупную и узнаваемую
//                     розницу.
//                   </p>
//                 </div>
//               </div>

//               {/* 6. Надёжность */}
//               <div className="flex flex-col gap-4 group">
//                 <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
//                   <svg
//                     fill="none"
//                     viewBox="0 0 44 44"
//                     className="w-full h-full"
//                   >
//                     <path
//                       d="M8.744 7.26c5.655-3.57 11.192-.893 13.253.892C24.06 6.367 29.596 3.69 35.25 7.26c7.069 4.463 6.185 13.388.884 17.851L21.997 38.5 7.861 25.111C2.56 20.648 1.676 11.723 8.744 7.26Z"
//                       stroke="currentColor"
//                       strokeWidth="1.5"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black italic uppercase mb-2">
//                     Надёжность
//                   </h3>
//                   <p className="text-gray-500 leading-snug">
//                     Сотрудникам предоставляются все льготы по ТК РФ с момента
//                     трудоустройства.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Кнопка действия */}
//             <div className="text-center">
//               <a
//                 href="https://portal.hrmessenger.com/4Yc2Y6Rrs1MTh0E4P7Lhve1SPJTqjhk71678183885"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block bg-black text-white px-10 py-5 font-black uppercase italic tracking-widest hover:bg-yellow-400 hover:text-black transition-all duration-300 shadow-xl text-sm"
//               >
//                 Хочу здесь работать!
//               </a>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 mt-12 justify-center pl-4  md:grid-cols-3 gap-4">
//             <img
//               className="w-115 h-165 rounded-2xl"
//               src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-1-2x.jpg"
//               alt=""
//             />
//             <img
//               className="w-115 h-165 rounded-2xl"
//               src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-2-2x.jpg"
//               alt=""
//             />
//             <img
//               className="w-115 h-165 rounded-2xl"
//               src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-3-2x.jpg"
//               alt=""
//             />
//           </div>
//         </section>

//         <section className="bg-[#113D48] py-20 px-4 md:px-10 text-white overflow-hidden relative">
//           <div className="max-w-[1440px] mx-auto">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//               {/* ЛЕВАЯ ЧАСТЬ: Текст и Логотип */}
//               <div className="flex flex-col gap-8 relative">
//                 <h2 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight max-w-[500px]">
//                   Мы — часть компании Inventive Retail Group, а это значит....
//                 </h2>

//                 <div className="flex items-center gap-10 mt-4 relative">
//                   {/* Квадратный логотип IRG */}
//                   <div className="border-[3px] border-white p-6 w-44 h-44 flex flex-col justify-center leading-[0.9] shrink-0">
//                     <span className="text-2xl font-black uppercase tracking-tighter">
//                       inventive
//                     </span>
//                     <span className="text-2xl font-black uppercase tracking-tighter">
//                       retail
//                     </span>
//                     <span className="text-2xl font-black uppercase tracking-tighter">
//                       group
//                     </span>
//                   </div>

//                   {/* Твоя желтая стрелка (позиционируется абсолютно поверх) */}
//                   <div className="hidden md:block absolute left-[140px] top-[-20px] pointer-events-none">
//                     <svg
//                       width="161"
//                       height="167"
//                       viewBox="0 0 161 167"
//                       fill="none"
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="w-[140px] h-[140px]"
//                     >
//                       <path
//                         d="M1.30036 155.852C0.39376 155.221 0.17034 153.974 0.801334 153.068L11.084 138.294C11.715 137.387 12.9614 137.164 13.868 137.795C14.7746 138.426 14.9981 139.672 14.3671 140.579L5.22693 153.711L18.3593 162.851C19.2659 163.482 19.4893 164.729 18.8583 165.635C18.2273 166.542 16.9808 166.765 16.0742 166.134L1.30036 155.852ZM51.9629 136.978L50.9781 135.238L50.9786 135.237L51.9629 136.978ZM46.3699 54.8159L44.607 55.7604L44.6065 55.7595L46.3699 54.8159ZM156.065 2.85252C156.065 1.74795 156.96 0.852515 158.065 0.852515C159.169 0.852516 160.065 1.74795 160.065 2.85252L156.065 2.85252ZM2.09001 152.241C18.1966 149.354 36.9351 143.182 50.9781 135.238L52.9477 138.719C38.4405 146.926 19.2574 153.228 2.79574 156.179L2.09001 152.241ZM50.9786 135.237C67.3145 126.002 83.4612 108.891 93.8541 89.1065C104.253 69.3112 108.732 47.1591 102.263 27.7679L106.057 26.502C112.993 47.2903 108.089 70.6101 97.3952 90.9667C86.6958 111.334 70.0415 129.055 52.9472 138.719L50.9786 135.237ZM102.263 27.7679C99.111 18.3219 92.9509 12.9899 85.8394 10.7476C78.6518 8.48117 70.3312 9.32808 62.9628 12.6165C55.5971 15.9037 49.3679 21.5477 46.2433 28.6392C43.148 35.6639 43.0106 44.2995 48.1333 53.8722L44.6065 55.7595C38.9423 45.1749 38.9596 35.2492 42.5828 27.0263C46.1767 18.87 53.2298 12.5799 61.3326 8.96372C69.4327 5.34879 78.7667 4.32326 87.0423 6.93271C95.3941 9.56617 102.506 15.8583 106.057 26.502L102.263 27.7679ZM48.1328 53.8714C55.4848 67.5936 75.735 81.06 98.8551 81.4682L98.7844 85.4676C74.366 85.0365 52.7117 70.8876 44.607 55.7604L48.1328 53.8714ZM98.8551 81.4682C121.27 81.864 156.065 57.8336 156.065 2.85252L160.065 2.85252C160.065 59.5681 123.908 85.9112 98.7844 85.4676L98.8551 81.4682Z"
//                         fill="#EDED64"
//                       ></path>
//                     </svg>
//                   </div>
//                 </div>
//               </div>

//               {/* ПРАВАЯ ЧАСТЬ: Карточки (теперь статично) */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {/* Карточка 1 */}
//                 <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
//                   <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
//                     ...больше возможностей, а также личностный и карьерный рост
//                   </p>
//                 </div>

//                 {/* Карточка 2 */}
//                 <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
//                   <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
//                     ...работа в большой и дружной семье
//                   </p>
//                 </div>

//                 {/* Карточка 3 */}
//                 <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
//                   <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
//                     ...скидки на бренды компании: restore:, Samsung, Xiaomi,
//                     Street Beat, Hiker, Amazing Red, Мир Кубиков, UNOde50
//                   </p>
//                 </div>

//                 {/* Карточка 4 */}
//                 <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
//                   <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
//                     ...участие во внутренних мероприятиях компании (с
//                     конкурсами, призами и ценными знаниями)
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Футер секции */}
//             <div className="mt-20 text-center">
//               <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-white">
//                 Мы ждем тебя! ✌🏼
//               </h3>
//             </div>
//           </div>
//         </section>

        
        
//       </div>

        

       

       



       


//       </div>
// <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
//       {/* Закрытие по фону */}
//       <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
      
//       <div className="relative bg-[#F9FAFB] w-full max-w-lg rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-gray-100">
        
//         {/* КНОПКА X */}
//         <button 
//           onClick={() => setIsOpen(false)} 
//           className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-black transition-colors"
//         >
//           <X size={20} />
//         </button>

//         {/* HEADER */}
//         <div className="bg-white p-6 flex items-start gap-4 border-b border-gray-100">
//           <div className="w-14 h-14 bg-[#002B34] flex items-center justify-center shrink-0 rounded-lg shadow-inner">
//             <span className="text-white text-[9px] font-black leading-tight text-center uppercase tracking-tighter">
//               Street<br/>Beat
//             </span>
//           </div>
//           <div className="pr-6">
//             <h2 className="text-sm font-bold text-gray-900 leading-none">Inventive Retail Group</h2>
//             <p className="text-[11px] text-gray-500 mt-2 leading-snug">
//               {setSelectedVacancy 
//                 ? `Отклик на: ${setSelectedVacancy.title}` 
//                 : "Добро пожаловать в Street Beat! Сеть фирменных мультибрендовых магазинов одежды, обуви и аксессуаров"}
//             </p>
//           </div>
//         </div>

//         {/* CONTENT */}
//         <div className="p-4 overflow-y-auto max-h-[70vh]">
//           {sent ? (
//             /* ЭКРАН УСПЕХА */
//             <div className="text-center py-12 animate-in zoom-in duration-300">
//               <div className="text-5xl mb-4">✅</div>
//               <h3 className="text-xl font-bold text-gray-900 mb-1">Заявка отправлена!</h3>
//               <p className="text-sm text-gray-500 mb-6">Свяжемся с вами в ближайшее время.</p>
//               <button 
//                 onClick={() => setIsOpen(false)}
//                 className="bg-[#1A3A3A] text-white px-10 py-3 rounded-xl font-bold uppercase text-xs tracking-widest"
//               >
//                 Закрыть
//               </button>
//             </div>
//           ) : setSelectedVacancy ? (
//             /* ФОРМА (ОТКРЫВАЕТСЯ ПРИ КЛИКЕ) */
//             <div className="space-y-5 animate-in slide-in-from-bottom-4 duration-300">
//               <button 
//                 onClick={() => setSelectedVacancy(null)} 
//                 className="flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-black uppercase tracking-widest"
//               >
//                 <ArrowLeft size={14} /> Назад к списку
//               </button>

//               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
//                 <div>
//                   <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Ваше имя</label>
//                   <input 
//                     type="text" 
//                     placeholder="Введите имя"
//                     className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Резюме (PDF)</label>
//                   <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
//                     <div className="flex flex-col items-center justify-center">
//                       {File ? (
//                         <>
//                           <FileText className="w-8 h-8 text-[#1A3A3A] mb-2" />
//                           <p className="text-xs font-bold text-gray-700">{File.name}</p>
//                         </>
//                       ) : (
//                         <>
//                           <Upload className="w-8 h-8 text-gray-300 mb-2" />
//                           <p className="text-[11px] text-gray-500 font-medium">Загрузите свой CV в PDF</p>
//                         </>
//                       )}
//                     </div>
//                     <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
//                   </label>
//                 </div>

//                 <button 
//                   onClick={() => setSent(true)}
//                   className="w-full bg-[#1A3A3A] text-white font-black py-4 rounded-xl hover:bg-black transition-all uppercase text-[11px] tracking-[0.2em] shadow-lg shadow-black/10"
//                 >
//                   Отправить анкету
//                 </button>
//               </div>
//             </div>
//           ) : (
//             /* ЧИСТЫЙ СПИСОК ВАКАНСИЙ */
//             <div className="space-y-3">
//               {POSITIONS.map((pos, idx) => (
//                 <div 
//                   key={idx} 
//                   onClick={() => setSelectedVacancy(pos)}
//                   className="bg-white p-5 rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.03)] flex justify-between items-center cursor-pointer hover:shadow-md hover:scale-[1.01] transition-all group border border-transparent hover:border-gray-100"
//                 >
//                   <div className="pr-4">
//                     <h3 className="text-[13px] font-bold text-gray-900 leading-tight mb-1">{pos.title}</h3>
//                     <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{pos.location}</p>
//                   </div>
//                   <button className="shrink-0 bg-[#1A3A3A] text-white text-[10px] font-bold py-2.5 px-4 rounded-lg group-hover:bg-black transition-colors uppercase tracking-tight">
//                     Заполнить анкету!
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* FOOTER */}
//         <div className="bg-[#002B34] p-4 flex items-center justify-center gap-3">
//             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[14px]">🐶</div>
//             <div className="text-white">
//                 <p className="text-[10px] font-bold leading-none mb-0.5">HR Messenger</p>
//                 <p className="text-[9px] opacity-60">Лучший друг рекрутера и HR-менеджера</p>
//             </div>
//         </div>
//       </div>
//     </div>

//       <Footer />
//     </>
//   );
// }

// function setCvFile(file: File) {
//   throw new Error("Function not implemented.");
// }





"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, FileText, Upload, X, Loader2 } from "lucide-react";

interface Vacancy {
  _id: string;
  title: string;
  location: string;
}

export default function VacanciesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVacancy, setSelectedVacancy] = useState<Vacancy | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  
  // Поля формы
  const [userName, setUserName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);

  // 1. Загрузка списка вакансий (GET запрос)
  useEffect(() => {
    fetch("/api/vacancies-list")
      .then((res) => res.json())
      .then((data) => setVacancies(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Ошибка загрузки:", err));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") return alert("Только PDF, бро");
      setCvFile(file);
    }
  };

  // 2. Отправка анкеты (POST запрос)
  const handleSend = async () => {
    if (!userName || !phone || !cvFile) {
      alert("Заполни имя, телефон и прикрепи CV");
      return;
    }

    setLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(cvFile);
    reader.onload = async () => {
      const base64PDF = reader.result;

      try {
        const res = await fetch("/api/vacancies-list", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "application", // Флаг, что это отклик, а не создание вакансии
            name: userName,
            phone: phone,
            email: email,
            resume: base64PDF, 
            position: selectedVacancy?.title || "Не указана",
          }),
        });

        if (res.ok) {
          setIsSent(true);
        } else {
          alert(`Ошибка ${res.status}. Проверь консоль.`);
        }
      } catch (err) {
        console.error(err);
        alert("Ошибка сети");
      } finally {
        setLoading(false);
      }
    };
  };

  const resetForm = () => {
    setIsModalOpen(false);
    setSelectedVacancy(null);
    setIsSent(false);
    setUserName("");
    setPhone("");
    setEmail("");
    setCvFile(null);
  };

  function setIsOpen(arg0: boolean): void {
    throw new Error("Function not implemented.");
  }

  return (
    <>
      <Navbar />


       <div className="justify-center bg-white text-black font-sans selection:bg-yellow-200">


          <div className=" justify-center bg-white text-black font-sans selection:bg-yellow-200">
         {/* --- ШАПКА / HERO SECTION --- */}
         <section className="relative h-[85vh] min-h-[600px] flex items-center bg-black overflow-hidden">
           <div className="container mx-auto px-4 z-20">
             <nav className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-10">
               <a href="/" className="hover:text-white transition-colors">
                 Главная
               </a>
               <span className="w-1 h-1 bg-gray-600 rounded-full" />
               <span className="text-white">Вакансии</span>
             </nav>

             <div className="flex flex-col">
               <h1 className="text-6xl md:text-[120px] font-black italic uppercase leading-[0.85] text-white tracking-tighter">
                 Стань <br />
                 <span className="text-yellow-400">частью</span> <br />
                 команды
               </h1>
           </div>
         </div>

           {/* Фоновое изображение */}
           <div className="absolute inset-0 z-0">
             <img
              src="https://static.street-beat.ru/upload/static/sb/promo/10_years_party/images/billboard-2.jpg"
              alt="Street Beat Team"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
          </div>
        </section>

        {/* --- ПРЕИМУЩЕСТВА --- */}
        <section className="py-24 container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-16 tracking-tight">
            Почему у нас круто?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {/* Блок 1 */}
            <div className="flex flex-col gap-6 group">
              <div className="w-14 h-14 text-black group-hover:scale-110 transition-transform duration-300">
                <svg fill="none" viewBox="0 0 44 44" className="w-full h-full">
                  <path
                    d="M28.589 44v-8.453c1.615-1.367 2.113-3.356 2.113-5.717V19.14c0-.746-.622-1.492-1.368-1.616-.87-.124-1.74.622-1.74 1.492v-1.99c0-.745-.621-1.49-1.367-1.615-.87-.124-1.74.621-1.74 1.492v-1.616c0-.746-.622-1.492-1.367-1.616-.87-.124-1.74.621-1.74 1.491v2.362c0-.87-.746-1.616-1.74-1.492-.747.125-1.368.87-1.368 1.616v9.82l-1.74-2.362c-.622-.621-1.119-.994-1.864-.87-.995.249-1.368 1.367-.995 2.238l1.492 2.983c.373.621.621 1.367.87 1.988.497 1.368 1.988 3.108 3.107 4.102V44"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">
                  Классная команда
                </h3>
                <p className="text-gray-500 text-lg leading-snug">
                  Друзья, семья и коллеги в одном флаконе, которые сто процентов
                  разделяют любовь к стритстайлу и кроссовкам.
                </p>
              </div>
            </div>

            {/* Блок 2 */}
            <div className="flex flex-col gap-6 group">
              <div className="w-14 h-14 text-black group-hover:scale-110 transition-transform duration-300">
                <svg fill="none" viewBox="0 0 44 44" className="w-full h-full">
                  <path
                    d="M22 42c11.046 0 20-8.954 20-20S33.046 2 22 2 2 10.954 2 22s8.954 20 20 20ZM13.66 21h-3.658M34.39 21h-3.658"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                  <path
                    d="M17.854 24.805h8.537v1.098c0 2.317-1.952 4.268-4.269 4.268s-4.268-1.951-4.268-4.268v-1.098Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">
                  Все для людей
                </h3>
                <p className="text-gray-500 text-lg leading-snug">
                  Удобный график, официальное трудоустройство по ТК РФ с первого
                  рабочего дня, тренинги, конкурсы, ивенты — все для тебя 💖.
                </p>
              </div>
            </div>

            {/* Блок 3 */}
            <div className="flex flex-col gap-6 group">
              <div className="w-14 h-14 text-black group-hover:scale-110 transition-transform duration-300">
                <svg fill="none" viewBox="0 0 44 44" className="w-full h-full">
                  <path
                    d="M23.363 40V4.54c0-.278-.074-.552-.212-.791a1.514 1.514 0 0 0-.576-.567 1.45 1.45 0 0 0-1.53.077L6.135 13.537"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M23.36 15.333h13.417c.395 0 .775.162 1.054.452.28.289.437.68.437 1.09V40M1 40h41.744"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-black italic uppercase mb-4 tracking-tight">
                  Крупная компания
                </h3>
                <p className="text-gray-500 text-lg leading-snug">
                  Мы — часть Inventive Retail Group: это скидки на бренды
                  компании, развитие, крутые мероприятия и не только.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- ТЕЛЕГРАМ БАННЕР --- */}
        <section className="bg-yellow-400 py-20 px-4 text-center">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black italic uppercase mb-10 leading-[0.9]">
              Заполни анкету в боте и мы с тобой свяжемся :)
            </h2>
          </div>
        </section>

        {/* --- О НАС --- */}
        <section className="py-24 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mb-8 leading-tight">
              Команда Street Beat <br />
              ждёт тебя
            </h2>
            <p className="text-gray-600 text-xl leading-relaxed mb-6 font-medium">
              Street Beat — это сеть мультибрендовых магазинов одежды и обуви от
              мировых спортивных и лайфстайл брендов.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Мы вдохновляемся уличной культурой и работаем в удовольствие.
              Любим кроссовки, двигаем индустрию и вместе достигаем результатов.
              Приходи в команду, которая с тобой уже на одной волне!
            </p>
          </div>
          <div className="order-1 lg:order-2 rounded-4xl overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
            <img
              src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-main-sb-desktop-2x.jpg"
              alt="Work process"
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </section>

        {/* --- ШАГИ --- */}
        <section className="py-24 bg-zinc-900 text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-20 text-center">
              Как стать частью команды?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-12 relative">
              {/* Шаг 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center text-2xl font-black mb-6">
                  1
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-yellow-400 mb-2 italic">
                  Шаг 1
                </p>
                <p className="font-bold text-lg leading-tight">
                  Выбрать вакансию по душе
                </p>
              </div>
              {/* Шаг 2 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6 border border-white/20">
                  2
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 italic">
                  Шаг 2
                </p>
                <p className="font-bold text-lg leading-tight">
                  Выбрать мессенджер для связи
                </p>
              </div>
              {/* Шаг 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6 border border-white/20">
                  3
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 italic">
                  Шаг 3
                </p>
                <p className="font-bold text-lg leading-tight">
                  Пообщаться с чат-ботом
                </p>
              </div>
              {/* Шаг 4 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6 border border-white/20">
                  4
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2 italic">
                  Шаг 4
                </p>
                <p className="font-bold text-lg leading-tight">
                  Пройти собеседование с директором
                </p>
              </div>
              {/* Шаг 5 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-black mb-6">
                  ✓
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-green-500 mb-2 italic">
                  Финиш
                </p>
                <p className="font-bold text-lg leading-tight">
                  Ты в команде Street Beat!
                </p>
              </div>
            </div>

           
          </div>
        </section>

        {/* --- ГАЛЕРЕЯ (ФУТЕР) --- */}
        <section className="grid  grid-cols-2 md:grid-cols-4 h-[300px] md:h-[450px]">
          <img
            src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-1-2x.jpg"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            alt="Gallery 1"
          />
          <img
            src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-kids-1-2x.jpg"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            alt="Gallery 2"
          />
          <img
            src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-kids-2-2x.jpg"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            alt="Gallery 3"
          />
          <img
            src="https://static.street-beat.ru/upload/vue-vacancies-page/brand-kids-3-2x.jpg"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            alt="Gallery 4"
          />
        </section>

        <section className="py-24 bg-[#ded9c9]">
          <div className="max-w-[1440px] mx-auto px-4 md:px-10">
            {/* Заголовок */}
            <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-16 tracking-tight text-black">
              Наше предложение для тебя
            </h2>

            {/* Сетка преимуществ */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 mb-20">
              {/* 1. Драйв и инновации */}
              <div className="flex flex-col gap-4 group">
                <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
                  <svg
                    fill="none"
                    viewBox="0 0 44 44"
                    className="w-full h-full"
                  >
                    <path
                      d="M34.833 3.667H21.035l-8.78 20.777h5.017L11 40.334 33.579 17.11h-6.272l7.526-13.445Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black italic uppercase mb-2">
                    Драйв и инновации
                  </h3>
                  <p className="text-gray-500 leading-snug">
                    Работа в премиальном бренде и большом комьюнити.
                  </p>
                </div>
              </div>

              {/* 2. Неограниченные возможности */}
              <div className="flex flex-col gap-4 group">
                <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
                  <svg
                    fill="none"
                    viewBox="0 0 44 44"
                    className="w-full h-full"
                  >
                    <path
                      d="m7.816 7.834 3.88 3.89M36.177 7.834l-3.88 3.89M6.776 22.046H2M22 7.685V2M32.114 22.115c0-5.841-4.81-10.514-10.613-10.014-4.975.334-9.12 4.507-9.452 9.513-.166 3.672 1.824 7.177 4.809 9.013.995.668 1.658 1.836 1.658 3.004v.835c0 .834.663 1.502 1.492 1.502h3.98c.83 0 1.493-.668 1.493-1.502v-.835c0-1.335.663-2.337 1.824-3.004 2.985-1.669 4.809-5.007 4.809-8.512ZM22.24 41h-.335c-1.339 0-2.343-1.006-2.343-2.348v-2.684h5.02v2.684c0 1.342-1.005 2.348-2.343 2.348ZM33.047 33.266l3.134 2.992M10.801 33.266l-2.985 2.992M42 22.046h-4.926"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black italic uppercase mb-2">
                    Неограниченные возможности
                  </h3>
                  <p className="text-gray-500 leading-snug">
                    Ты можешь влиять на уровень дохода своей результативностью.
                  </p>
                </div>
              </div>

              {/* 3. Карьерный рост */}
              <div className="flex flex-col gap-4 group">
                <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
                  <svg
                    fill="none"
                    viewBox="0 0 44 44"
                    className="w-full h-full"
                  >
                    <path
                      d="m19.902 41.38.225-5.5m.823-20.166-.183 4.484m8.564 20.659-.207-4.976m-.84-20.167.186 4.484m0 0h-7.703m7.703 0 .228 5.468m-7.931-5.468-.223 5.468m8.154 0h-8.154m8.154 0 .218 5.239m-8.372-5.239-.214 5.239m8.586 0H20.33m8.586 0 .207 4.976m-8.793-4.976-.203 4.976m8.997 0h-8.997m11.3-9.69c3.666 0 10.476-2.096 9.428-9.43-.989-6.917-7.334-7.333-10.476-6.285-.699-2.968-4.227-9.26-12.572-8.381C7.855 3.143 6.283 13.619 7.331 16.762 5.934 17.11 3.14 18.647 3.14 22c0 3.352 3.142 4.19 4.714 4.19h8.905"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black italic uppercase mb-2">
                    Карьерный рост
                  </h3>
                  <p className="text-gray-500 leading-snug">
                    Большинство наших директоров начинали свой путь с позиции
                    продавца.
                  </p>
                </div>
              </div>

              {/* 4. Обучение и развитие */}
              <div className="flex flex-col gap-4 group">
                <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
                  <svg
                    fill="none"
                    viewBox="0 0 44 44"
                    className="w-full h-full"
                  >
                    <path
                      d="M7.765 20.693 1.959 18.78c-.597-.197-.582-1.046.022-1.222l19.84-5.772a.64.64 0 0 1 .358 0l19.84 5.772c.603.176.619 1.025.021 1.222l-5.805 1.914m-28.47 0 14.018 5.042c.14.05.293.05.433 0l14.02-5.042m-28.471 0v17.534c0 .353.287.64.64.64h27.19a.64.64 0 0 0 .64-.64V20.693"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black italic uppercase mb-2">
                    Обучение и развитие
                  </h3>
                  <p className="text-gray-500 leading-snug">
                    Наша система корпоративного обучения полагается на лучшие
                    практики.
                  </p>
                </div>
              </div>

              {/* 5. Стабильность */}
              <div className="flex flex-col gap-4 group">
                <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
                  <svg
                    fill="none"
                    viewBox="0 0 44 44"
                    className="w-full h-full"
                  >
                    <path
                      d="M22.001 41.161c10.583 0 19.161-8.578 19.161-19.16 0-10.583-8.578-19.162-19.16-19.162C11.418 2.839 2.84 11.418 2.84 22c0 10.583 8.579 19.161 19.161 19.161Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                    />
                    <path
                      d="M22.002 41.161c5.827 0 10.552-8.578 10.552-19.16 0-10.583-4.725-19.162-10.553-19.162-5.827 0-10.552 8.579-10.552 19.161 0 10.583 4.725 19.161 10.553 19.161ZM2.84 22h38.322M5.14 12.897h33.72M5.14 31.104h33.72M22 2.856v38.305"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black italic uppercase mb-2">
                    Стабильность
                  </h3>
                  <p className="text-gray-500 leading-snug">
                    За 18 лет на рынке мы построили крупную и узнаваемую
                    розницу.
                  </p>
                </div>
              </div>

              {/* 6. Надёжность */}
              <div className="flex flex-col gap-4 group">
                <div className="w-12 h-12 text-black transition-transform duration-300 group-hover:scale-110 group-hover:text-yellow-400">
                  <svg
                    fill="none"
                    viewBox="0 0 44 44"
                    className="w-full h-full"
                  >
                    <path
                      d="M8.744 7.26c5.655-3.57 11.192-.893 13.253.892C24.06 6.367 29.596 3.69 35.25 7.26c7.069 4.463 6.185 13.388.884 17.851L21.997 38.5 7.861 25.111C2.56 20.648 1.676 11.723 8.744 7.26Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black italic uppercase mb-2">
                    Надёжность
                  </h3>
                  <p className="text-gray-500 leading-snug">
                    Сотрудникам предоставляются все льготы по ТК РФ с момента
                    трудоустройства.
                  </p>
                </div>
              </div>
            </div>

            {/* Кнопка действия */}
            <div className="text-center">
             <button
              onClick={() => setIsModalOpen(true)}
              className="bg-black text-white px-10 py-5 font-black uppercase italic tracking-widest hover:bg-yellow-400 hover:text-black transition-all"
            >
              Хочу здесь работать!
            </button>
            </div>
          </div>
          
        </section>

        <section className="bg-[#113D48] py-20 px-4 md:px-10 text-white overflow-hidden relative">
          <div className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-1 items-center">
              {/* ЛЕВАЯ ЧАСТЬ: Текст и Логотип */}
              <div className="flex flex-col gap-8 pl-22 relative">
                <h2 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight max-w-[500px]">
                  Мы — часть компании Inventive Retail Group, а это значит....
                </h2>

                <div className="flex items-center gap-10 mt-4 relative">
                  {/* Квадратный логотип IRG */}
                  <div className="border-[3px] border-white p-6 w-44 h-44 flex flex-col justify-center leading-[0.9] shrink-0">
                    <span className="text-2xl font-black uppercase tracking-tighter">
                      inventive
                    </span>
                    <span className="text-2xl font-black uppercase tracking-tighter">
                      retail
                    </span>
                    <span className="text-2xl font-black uppercase tracking-tighter">
                      group
                    </span>
                  </div>

                  {/* Твоя желтая стрелка (позиционируется абсолютно поверх) */}
                  <div className="hidden md:block absolute left-[140px] top-[-20px] pointer-events-none">
                    <svg
                      width="161"
                      height="167"
                      viewBox="0 0 161 167"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-[140px] h-[140px]"
                    >
                      <path
                        d="M1.30036 155.852C0.39376 155.221 0.17034 153.974 0.801334 153.068L11.084 138.294C11.715 137.387 12.9614 137.164 13.868 137.795C14.7746 138.426 14.9981 139.672 14.3671 140.579L5.22693 153.711L18.3593 162.851C19.2659 163.482 19.4893 164.729 18.8583 165.635C18.2273 166.542 16.9808 166.765 16.0742 166.134L1.30036 155.852ZM51.9629 136.978L50.9781 135.238L50.9786 135.237L51.9629 136.978ZM46.3699 54.8159L44.607 55.7604L44.6065 55.7595L46.3699 54.8159ZM156.065 2.85252C156.065 1.74795 156.96 0.852515 158.065 0.852515C159.169 0.852516 160.065 1.74795 160.065 2.85252L156.065 2.85252ZM2.09001 152.241C18.1966 149.354 36.9351 143.182 50.9781 135.238L52.9477 138.719C38.4405 146.926 19.2574 153.228 2.79574 156.179L2.09001 152.241ZM50.9786 135.237C67.3145 126.002 83.4612 108.891 93.8541 89.1065C104.253 69.3112 108.732 47.1591 102.263 27.7679L106.057 26.502C112.993 47.2903 108.089 70.6101 97.3952 90.9667C86.6958 111.334 70.0415 129.055 52.9472 138.719L50.9786 135.237ZM102.263 27.7679C99.111 18.3219 92.9509 12.9899 85.8394 10.7476C78.6518 8.48117 70.3312 9.32808 62.9628 12.6165C55.5971 15.9037 49.3679 21.5477 46.2433 28.6392C43.148 35.6639 43.0106 44.2995 48.1333 53.8722L44.6065 55.7595C38.9423 45.1749 38.9596 35.2492 42.5828 27.0263C46.1767 18.87 53.2298 12.5799 61.3326 8.96372C69.4327 5.34879 78.7667 4.32326 87.0423 6.93271C95.3941 9.56617 102.506 15.8583 106.057 26.502L102.263 27.7679ZM48.1328 53.8714C55.4848 67.5936 75.735 81.06 98.8551 81.4682L98.7844 85.4676C74.366 85.0365 52.7117 70.8876 44.607 55.7604L48.1328 53.8714ZM98.8551 81.4682C121.27 81.864 156.065 57.8336 156.065 2.85252L160.065 2.85252C160.065 59.5681 123.908 85.9112 98.7844 85.4676L98.8551 81.4682Z"
                        fill="#EDED64"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>

              {/* ПРАВАЯ ЧАСТЬ: Карточки (теперь статично) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Карточка 1 */}
                <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
                  <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
                    ...больше возможностей, а также личностный и карьерный рост
                  </p>
                </div>

                {/* Карточка 2 */}
                <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
                  <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
                    ...работа в большой и дружной семье
                  </p>
                </div>

                {/* Карточка 3 */}
                <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
                  <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
                    ...скидки на бренды компании: restore:, Samsung, Xiaomi,
                    Street Beat, Hiker, Amazing Red, Мир Кубиков, UNOde50
                  </p>
                </div>

                {/* Карточка 4 */}
                <div className="border border-[#EDED64]/40 rounded-[20px] p-6 min-h-[140px] flex items-center bg-[] hover:bg-white/10 transition-colors">
                  <p className="text-sm md:text-base font-bold leading-[1.3] text-white/90">
                    ...участие во внутренних мероприятиях компании (с
                    конкурсами, призами и ценными знаниями)
                  </p>
                </div>
              </div>
            </div>

            {/* Футер секции */}
            <div className="mt-20 text-center">
              <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-white">
                Мы ждем тебя! ✌🏼
              </h3>
            </div>
          </div>
        </section>

        
        
      </div>

        

       

       



       


      </div>




      <div className="bg-white text-black font-sans selection:bg-yellow-200">
        
       

        <section className="py-24 container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-16 tracking-tight">Наше предложение</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             <div className="space-y-4">
                <h3 className="text-xl font-black italic uppercase">Карьерный рост</h3>
                <p className="text-gray-500">Большинство директоров начинали с позиции продавца.</p>
             </div>
             <div className="space-y-4">
                <h3 className="text-xl font-black italic uppercase">Обучение</h3>
                <p className="text-gray-500">Система обучения на базе лучших мировых практик.</p>
             </div>
             <div className="space-y-4">
                <h3 className="text-xl font-black italic uppercase">Скидки</h3>
                <p className="text-gray-500">Спецпредложения на все бренды Inventive Retail Group.</p>
             </div>
          </div>
          <div className="text-center mt-16">
            
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4 pb-24">
          <img className="rounded-2xl w-full h-176 object-cover" src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-1-2x.jpg" alt="" />
          <img className="rounded-2xl w-full h-176 object-cover" src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-2-2x.jpg" alt="" />
          <img className="rounded-2xl w-full h-176 object-cover" src="https://static.street-beat.ru/upload/vue-vacancies-page/swiper-sb-3-2x.jpg" alt="" />
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={resetForm} />
          
          <div className="relative bg-[#F9FAFB] w-full max-w-lg rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <button onClick={resetForm} className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-black">
              <X size={22} />
            </button>

            <div className="bg-white p-6 flex items-start gap-4 border-b border-gray-100">
              <div className="w-30 h-21  bg-[#002B34] flex items-center justify-center shrink-0 rounded-lg text-white font-black text-[10px] text-center uppercase"><img className="rounded-xl w-30 h-21" src="https://static.street-beat.ru/upload/medialibrary/4fb/4fb45fa6cb2899947958f56de78acb66.jpg" alt="" /></div>
              <div>
                <h2 className="text-sm font-bold">Inventive Retail Group</h2>
                <p className="text-[11px] text-gray-500">
                  {selectedVacancy ? `Отклик на: ${selectedVacancy.title}` : "Выбери вакансию в Street Beat"}
                </p>
              </div>
            </div>

            <div className="p-4 overflow-y-auto max-h-[60vh]">
              {isSent ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-bold mb-1">Заявка принята!</h3>
                  <button onClick={resetForm} className="mt-6 bg-[#1A3A3A] text-white px-8 py-2 rounded-xl text-xs font-bold uppercase">Закрыть</button>
                </div>
              ) : selectedVacancy ? (
                <div className="space-y-4">
                  <button onClick={() => setSelectedVacancy(null)} className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-black transition-colors">
                    <ArrowLeft size={14} /> Назад
                  </button>
                  <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                    <input type="text" placeholder="Имя" value={userName} onChange={(e) => setUserName(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:border-black transition-colors" />
                    <input type="text" placeholder="Телефон" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:border-black transition-colors" />
                    <input type="email" placeholder="Email (необязательно)" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:border-black transition-colors" />
                    
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all">
                      <div className="text-center">
                        {cvFile ? (
                          <div className="flex flex-col items-center">
                            <FileText className="text-[#1A3A3A] mb-1" />
                            <p className="text-[11px] font-bold text-black max-w-[200px] truncate">{cvFile.name}</p>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center">
                            <Upload className="text-gray-300 mb-1" />
                            <p className="text-[11px] text-gray-500 uppercase font-bold tracking-tighter">Прикрепи CV (PDF)</p>
                          </div>
                        )}
                      </div>
                      <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
                    </label>

                    <button onClick={handleSend} disabled={loading} className="w-full bg-[#1A3A3A] text-white font-black py-4 rounded-xl uppercase text-[11px] tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all disabled:opacity-50">
                      {loading ? <Loader2 className="animate-spin" size={16} /> : "ОТПРАВИТЬ АНКЕТУ"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {vacancies.length === 0 ? (
                    <p className="text-center text-xs text-gray-400 py-10">Загрузка вакансий...</p>
                  ) : vacancies.map((pos) => (
                    <div key={pos._id} onClick={() => setSelectedVacancy(pos)} className="bg-white p-5 rounded-2xl border border-transparent hover:border-gray-200 shadow-sm flex justify-between items-center cursor-pointer group transition-all">
                      <div>
                        <h3 className="text-sm font-bold">{pos.title}</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{pos.location}</p>
                      </div>
                      <div className="bg-[#1A3A3A] text-white text-[10px] font-bold py-2 px-4 rounded-lg group-hover:bg-black transition-colors">ВЫБРАТЬ</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#002B34] p-4 flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[10px] font-black italic">SB</div>
                <div className="text-white text-[10px] font-bold uppercase tracking-tighter">HR Messenger • Работа мечты</div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
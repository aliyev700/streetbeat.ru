"use client";
import Navbar from "@/components/layout/Navbar";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
const BRANDS = [
  "Все",
  "STREETBEAT",
  "New Balance",
  "The North Face",
  "Nike",
  "Puma",
  "Jordan",
  "Vans",
];
const ShoesPage = () => {
  const router = useRouter();
  const [shoes, setShoes] = useState<any[]>([]);
  const [activeBrand, setActiveBrand] = useState("Все");
  useEffect(() => {
    fetch("/api/shoes")
      .then((res) => res.json())
      .then((data) => setShoes(data))
      .catch((err) => console.error("Error fetching shoes:", err));
  }, []);
  const filtered =
    activeBrand === "Все"
      ? shoes
      : shoes.filter((s) => s.brand === activeBrand);
  return (
    <div className="min-h-screen bg-white mx-auto">
      <Navbar /> 
      <div className="px-14 mt-5">
        <img
          className="w-full border-1 rounded-2xl object-cover"
          src="https://static.street-beat.ru/upload/resize_cache/iblock/295/2640_400_0/zhbwye2shb79hgryeaaijize0nkvovuc.jpg"
          alt="Banner"
        />
      </div>
       
      <div className="px-14 mt-5 text-sm text-gray-500">
        <p>Главная / Каталог / Мужчины / Обувь</p>
      </div>
       
      <div className="px-14 mt-8 flex items-end justify-between">
        <h1 className="text-3xl font-black italic uppercase tracking-tighter">
          Мужская обувь
        </h1>
        <span className="text-sm text-gray-400 font-bold uppercase tracking-widest">
          {filtered.length} товаров
        </span>
      </div>
       
      <div className="px-14 mt-5">
        <ul className="flex flex-wrap gap-2">
          {BRANDS.map((brand) => (
            <li
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={`border rounded-3xl px-5 py-2 text-xs font-black uppercase tracking-widest cursor-pointer transition-all ${
                activeBrand === brand
                  ? "bg-black text-white border-black"
                  : "border-gray-200 text-gray-500 hover:border-black hover:text-black"
              }`}
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
       
      <div className="bg-[#eaeaea] mt-8 px-14 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item._id}
              onClick={() => router.push(`/shoes/${item._id}`)}
              className="group flex flex-col bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={item.image}
                  alt={item.title || "Product"}
                />
                {item.hoverImage && (
                  <img
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
                    src={item.hoverImage}
                    alt="Product Back"
                  />
                )}
                {item.brand && (
                  <span className="absolute top-2 left-2 bg-black text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg">
                    {item.brand}
                  </span>
                )}

                {item.sizes?.length > 0 && (
                  <div className="absolute bottom-2 left-2 right-2 flex gap-1 flex-wrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.sizes.slice(0, 5).map((s: string) => (
                      <span
                        key={s}
                        className="bg-white text-black text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md shadow-sm"
                      >
                        {s}
                      </span>
                    ))}
                    {item.sizes.length > 5 && (
                      <span className="bg-white text-black text-[9px] font-black px-1.5 py-0.5 rounded-md shadow-sm">
                        +{item.sizes.length - 5}
                      </span>
                    )}
                  </div>
                )}
              </div>
               
              {item.title && (
                <p className="mt-3 text-sm font-bold text-gray-800 line-clamp-1">
                  {item.title}
                </p>
              )}
              {item.brand && (
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {item.brand}
                </p>
              )}
              <p className="mt-1 text-lg font-black italic text-gray-900">
                {Number(item.price).toLocaleString("ru-RU")} ₽
              </p>
            </div>
          ))}
           
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-400 font-bold uppercase tracking-widest italic">
              {shoes.length === 0
                ? "Загрузка товаров..."
                : "Нет товаров по выбранному бренду"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ShoesPage;

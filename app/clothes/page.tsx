// "use client";

// import Navbar from "@/components/layout/Navbar";
// import React, { useEffect, useState } from "react";

// function ClothesPage() {
//     const [clothes, setClothes] = useState<any[]>([]);

//     useEffect(() => {
//         fetch("/api/clothes")
//             .then((res) => res.json())
//             .then((data) => setClothes(data))
//             .catch((err) => console.error("Error fetching clothes:", err));
//     }, []);

//     function Title(title: any): React.ReactNode {
//         if (title == null) return "";
//         return String(title);
//     }

//     return (
//         <div className="min-h-screen bg-white mx-auto">
//             <Navbar />

//             {/* Banner */}
//             <div className="px-14 mt-5">
//                 <img
//                     className="w-full h-80 rounded-2xl"
//                     src="https://sun9-79.userapi.com/impf/tQte-lCuX0Bs0dwJ0b94o2yIstb2h-9Soek4nA/wVq8uFYRLi0.jpg?size=1920x768&quality=95&crop=0,0,1279,511&sign=17a66b9781e04cfc0cc9a133fefa568f&type=cover_group"
//                     alt="Banner" />
//             </div>

//             {/* Breadcrumbs */}
//             <div className="px-14 mt-5 text-sm text-gray-500">
//                 <p>Главная / Каталог / Мужчины / Одежда</p>
//             </div>

//             <h1 className="text-2xl font-bold px-14 mt-9">Мужская обувь</h1>

          

//             {/* Products Grid */}
//             <div className="bg-[#eaeaea] mt-10 px-14 py-10">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                     {clothes.map((item) => (
//                         <div
//                             key={item._id}
//                             className="group flex flex-col items-center bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
//                         >
//                             <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xl">
//                                 {/* Main Image */}
//                                 <img
//                                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                                     src={item.image}
//                                     alt="Product Front" />

//                                 {/* Hover Image */}
//                                 {item.hoverImage && (
//                                     <img
//                                         className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
//                                         src={item.hoverImage}
//                                         alt="Product Back" />
//                                 )}
//                             </div>

//                             <p className="mt-4 text-lg font-bold text-gray-900">
//                                 {Number(item.price).toLocaleString('ru-RU')} руб.
//                             </p>
//                             <p className="mt-4 text-lg font-bold text-gray-900">
//                                 {Title(item.title)}
//                             </p>

//                         </div>
//                     ))}

//                     {/* Сообщение, если товаров нет */}
//                     {clothes.length === 0 && (
//                         <div className="col-span-full text-center py-20 text-gray-400 font-medium">
//                             Загрузка товаров или каталог пуст...
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default ClothesPage;



"use client";
 
import Navbar from "@/components/layout/Navbar";
import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
 
const CATEGORIES = ["Все", "Куртки", "Толстовки", "Футболки", "Джинсы", "Штаны", "Шорты", "Аксессуары"];
const BRANDS = ["Все бренды", "Nike", "adidas", "New Balance", "Puma", "Reebok", "Vans", "The North Face", "Carhartt"];
const SORT_OPTIONS = [
  { value: "default", label: "По умолчанию" },
  { value: "price_asc", label: "Сначала дешевле" },
  { value: "price_desc", label: "Сначала дороже" },
  { value: "name_asc", label: "По названию А-Я" },
];
 
function ClothesPage() {
  const router = useRouter();
  const [clothes, setClothes] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("Все");
  const [activeBrand, setActiveBrand] = useState("Все бренды");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [showFilters, setShowFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
 
  useEffect(() => {
    fetch("/api/clothes")
      .then((res) => res.json())
      .then((data) => setClothes(data))
      .catch((err) => console.error("Error fetching clothes:", err));
  }, []);
 
  const maxAvailablePrice = useMemo(() => {
    if (!clothes.length) return 50000;
    return Math.max(...clothes.map((c) => Number(c.price) || 0));
  }, [clothes]);
 
  const filtered = useMemo(() => {
    let result = [...clothes];
    if (activeCategory !== "Все") result = result.filter((c) => c.category === activeCategory);
    if (activeBrand !== "Все бренды") result = result.filter((c) => c.brand === activeBrand);
    result = result.filter((c) => Number(c.price) <= maxPrice);
    if (sortBy === "price_asc") result.sort((a, b) => Number(a.price) - Number(b.price));
    if (sortBy === "price_desc") result.sort((a, b) => Number(b.price) - Number(a.price));
    if (sortBy === "name_asc") result.sort((a, b) => (a.title || "").localeCompare(b.title || "", "ru"));
    return result;
  }, [clothes, activeCategory, activeBrand, maxPrice, sortBy]);
 
  const activeFiltersCount = [
    activeCategory !== "Все",
    activeBrand !== "Все бренды",
    maxPrice < maxAvailablePrice,
  ].filter(Boolean).length;
 
  const resetFilters = () => {
    setActiveCategory("Все");
    setActiveBrand("Все бренды");
    setMaxPrice(maxAvailablePrice);
    setSortBy("default");
  };
 
  return (
    <div className="min-h-screen bg-white mx-auto">
      <Navbar />
 
      <div className="px-14 mt-5">
        <img
          className="w-full h-80 rounded-2xl object-cover"
          src="https://sun9-79.userapi.com/impf/tQte-lCuX0Bs0dwJ0b94o2yIstb2h-9Soek4nA/wVq8uFYRLi0.jpg?size=1920x768&quality=95&crop=0,0,1279,511&sign=17a66b9781e04cfc0cc9a133fefa568f&type=cover_group"
          alt="Banner"
        />
      </div>
 
      <div className="px-14 mt-5 text-sm text-gray-400 font-medium">
        <p>Главная / Каталог / Одежда</p>
      </div>
 
      <div className="px-14 mt-6 flex items-end justify-between">
        <h1 className="text-3xl font-black italic uppercase tracking-tighter">Одежда</h1>
        <span className="text-sm text-gray-400 font-bold uppercase tracking-widest">{filtered.length} товаров</span>
      </div>
 
      {/* Category Pills */}
      <div className="px-14 mt-6 flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all border ${
              activeCategory === cat
                ? "bg-black text-white border-black"
                : "bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
 
      {/* Filter Bar */}
      <div className="px-14 mt-4 flex items-center gap-3 flex-wrap">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${
            showFilters || activeFiltersCount > 0
              ? "bg-black text-white border-black"
              : "bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black"
          }`}
        >
          <SlidersHorizontal size={14} />
          Фильтры
          {activeFiltersCount > 0 && (
            <span className="bg-yellow-400 text-black w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-black">
              {activeFiltersCount}
            </span>
          )}
        </button>
 
        <div className="relative">
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest border border-gray-200 bg-white text-gray-600 hover:border-black hover:text-black transition-all"
          >
            {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
            <ChevronDown size={14} className={`transition-transform ${sortOpen ? "rotate-180" : ""}`} />
          </button>
          {sortOpen && (
            <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-2xl shadow-lg z-20 overflow-hidden min-w-[200px]">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors ${sortBy === opt.value ? "text-black" : "text-gray-500"}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
 
        {activeCategory !== "Все" && (
          <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 border border-yellow-300 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase">
            {activeCategory}
            <button onClick={() => setActiveCategory("Все")}><X size={12} /></button>
          </span>
        )}
        {activeBrand !== "Все бренды" && (
          <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 border border-yellow-300 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase">
            {activeBrand}
            <button onClick={() => setActiveBrand("Все бренды")}><X size={12} /></button>
          </span>
        )}
        {activeFiltersCount > 0 && (
          <button onClick={resetFilters} className="text-xs font-bold uppercase text-gray-400 hover:text-red-500 transition-colors underline underline-offset-2">
            Сбросить всё
          </button>
        )}
      </div>
 
      {/* Expanded Filters */}
      {showFilters && (
        <div className="px-14 mt-4">
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Бренд</p>
              <div className="flex flex-wrap gap-2">
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setActiveBrand(brand)}
                    className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all border ${
                      activeBrand === brand
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-3">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Цена до</p>
                <p className="text-sm font-black italic">{maxPrice.toLocaleString("ru-RU")} ₽</p>
              </div>
              <input
                type="range" min={0} max={maxAvailablePrice || 50000} step={500} value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-black"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-bold mt-1">
                <span>0 ₽</span>
                <span>{(maxAvailablePrice || 50000).toLocaleString("ru-RU")} ₽</span>
              </div>
            </div>
          </div>
        </div>
      )}
 
      {/* Products Grid */}
      <div className="bg-[#eaeaea] mt-8 px-14 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item._id}
              onClick={() => router.push(`/clothes/${item._id}`)}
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
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    src={item.hoverImage}
                    alt="Product back"
                  />
                )}
                {item.brand && (
                  <span className="absolute top-2 left-2 bg-black text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg">
                    {item.brand}
                  </span>
                )}
                {item.category && (
                  <span className="absolute top-2 right-2 bg-yellow-400 text-black text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg">
                    {item.category}
                  </span>
                )}
                {/* Sizes preview on hover */}
                {item.sizes?.length > 0 && (
                  <div className="absolute bottom-2 left-2 right-2 flex gap-1 flex-wrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.sizes.slice(0, 5).map((s: string) => (
                      <span key={s} className="bg-white text-black text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md shadow-sm">
                        {s}
                      </span>
                    ))}
                    {item.sizes.length > 5 && (
                      <span className="bg-white text-black text-[9px] font-black px-1.5 py-0.5 rounded-md shadow-sm">+{item.sizes.length - 5}</span>
                    )}
                  </div>
                )}
              </div>
 
              {item.title && (
                <p className="mt-3 text-sm font-bold text-gray-800 line-clamp-1">{item.title}</p>
              )}
              {item.brand && (
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.brand}</p>
              )}
              <p className="mt-1 text-lg font-black italic text-gray-900">
                {Number(item.price).toLocaleString("ru-RU")} ₽
              </p>
            </div>
          ))}
 
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-400 font-bold uppercase tracking-widest italic">
              {clothes.length === 0 ? "Загрузка товаров..." : "Ничего не найдено — попробуй другие фильтры"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
 
export default ClothesPage;
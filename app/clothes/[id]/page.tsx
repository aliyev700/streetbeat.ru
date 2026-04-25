"use client";
import Navbar from "@/components/layout/Navbar";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ShoppingBag,
  ArrowLeft,
  Check,
  Ruler,
  RefreshCw,
  Shield,
  Truck,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
export default function ClothesProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  useEffect(() => {
    if (!id) return;
    fetch(`/api/clothes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);
  const handleAddToCart = () => {
    if (!selectedSize) return alert("Выберите размер");
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find(
      (i: any) => i._id === product._id && i.size === selectedSize,
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, size: selectedSize, qty: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };
  const images = product
    ? [product.image, product.hoverImage].filter(Boolean)
    : [];
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">
              Загрузка
            </p>
          </div>
        </div>
      </div>
    );
  }
  if (!product || product.error) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[60vh] gap-6">
          <p className="text-6xl font-black italic uppercase tracking-tighter text-gray-100">
            404
          </p>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
            Товар не найден
          </p>
          <button
            onClick={() => router.back()}
            className="bg-black text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all"
          >
            Вернуться назад
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="px-5 md:px-14 mt-5">
        <div className="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-widest">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 hover:text-black transition-colors"
          >
            <ArrowLeft size={13} /> Назад
          </button>
          <span className="text-gray-200">/</span>
          <span className="hover:text-black cursor-pointer transition-colors">
            Одежда
          </span>
          <span className="text-gray-200">/</span>
          <span className="text-black truncate max-w-[150px] md:max-w-[300px]">
            {product.title}
          </span>
        </div>
      </div>

      <div className="px-5 md:px-14 mt-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16">
          <div className="flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden bg-[#F5F5F3] group">
              <img
                src={images[activeImage]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt={product.title}
              />

              {product.brand && (
                <div className="absolute top-5 left-5">
                  <span className="bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                    {product.brand}
                  </span>
                </div>
              )}

              {product.category && (
                <div className="absolute top-5 right-5">
                  <span className="bg-yellow-400 text-black text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                    {product.category}
                  </span>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-black to-yellow-400 opacity-60" />
            </div>

            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative flex-1 aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-200 ${
                      activeImage === i
                        ? "border-black scale-[0.97]"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                    {activeImage === i && (
                      <div className="absolute inset-0 bg-black/5" />
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                {
                  icon: <Truck size={16} />,
                  label: "Доставка",
                  sub: "1–3 дня",
                },
                {
                  icon: <RefreshCw size={16} />,
                  label: "Возврат",
                  sub: "30 дней",
                },
                {
                  icon: <Shield size={16} />,
                  label: "Гарантия",
                  sub: "Оригинал",
                },
              ].map((f) => (
                <div
                  key={f.label}
                  className="bg-[#F5F5F3] rounded-2xl px-3 py-3 flex flex-col items-center gap-1"
                >
                  <div className="text-gray-500">{f.icon}</div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-black">
                    {f.label}
                  </p>
                  <p className="text-[10px] font-bold text-gray-400">{f.sub}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col">
            <div className="border-b-2 border-black pb-6 mb-6">
              <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter leading-[0.95] mb-4">
                {product.title || "Без названия"}
              </h1>
              <div className="flex items-baseline gap-3">
                <p className="text-4xl font-black italic">
                  {Number(product.price).toLocaleString("ru-RU")}
                  <span className="text-2xl ml-1">₽</span>
                </p>
              </div>
            </div>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-900">
                  Выберите размер
                </p>
                <button
                  onClick={() => setSizeGuideOpen(!sizeGuideOpen)}
                  className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                >
                  <Ruler size={12} /> Таблица размеров
                </button>
              </div>
              {sizeGuideOpen && (
                <div className="bg-[#F5F5F3] rounded-2xl p-4 mb-4 border border-gray-200">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-gray-300">
                        {["Размер", "Грудь", "Талия", "Бёдра"].map((h) => (
                          <th
                            key={h}
                            className="pb-2 text-[10px] font-black uppercase tracking-widest text-gray-400 text-left"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["XS", "82–86", "62–66", "88–92"],
                        ["S", "86–90", "66–70", "92–96"],
                        ["M", "90–94", "70–74", "96–100"],
                        ["L", "94–98", "74–78", "100–104"],
                        ["XL", "98–102", "78–82", "104–108"],
                        ["XXL", "102–108", "82–88", "108–114"],
                      ].map(([size, ...vals]) => (
                        <tr
                          key={size}
                          className="border-b border-gray-100 last:border-0"
                        >
                          <td className="py-2 font-black text-[11px]">
                            {size}
                          </td>
                          {vals.map((v, i) => (
                            <td
                              key={i}
                              className="py-2 text-gray-500 font-medium"
                            >
                              {v}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
               
              {product.sizes && product.sizes.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`relative min-w-[56px] h-14 px-4 rounded-2xl border-2 text-sm font-black uppercase tracking-wider transition-all duration-200 ${
                        selectedSize === size
                          ? "bg-black text-white border-black scale-[0.96]"
                          : "bg-white text-gray-700 border-gray-200 hover:border-black hover:scale-[0.98]"
                      }`}
                    >
                      {size}
                      {selectedSize === size && (
                        <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-yellow-400 rounded-full border-2 border-white" />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-2xl p-4 text-center">
                  <p className="text-sm text-gray-400 font-bold">
                    Размеры не указаны
                  </p>
                </div>
              )}
               
              {!selectedSize && product.sizes?.length > 0 && (
                <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mt-3">
                  ↑ Выберите размер чтобы добавить в корзину
                </p>
              )}
            </div>
    
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-300 ${
                added
                  ? "bg-green-500 text-white scale-[0.98]"
                  : selectedSize
                    ? "bg-black text-white hover:bg-yellow-400 hover:text-black active:scale-[0.97]"
                    : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            >
              {added ? (
                <>
                  <Check size={18} /> Добавлено в корзину!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Добавить в корзину
                </>
              )}
            </button>
          
            {product.description && (
              <div className="mt-8 pt-8 border-t border-gray-100">
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 mb-3">
                  О товаре
                </p>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>
            )}
          
            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 mb-4">
                Детали
              </p>
              <div className="grid grid-cols-2 gap-3">
                {product.brand && (
                  <div className="bg-[#F5F5F3] rounded-2xl px-4 py-3">
                    <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">
                      Бренд
                    </p>
                    <p className="text-sm font-black uppercase tracking-wide">
                      {product.brand}
                    </p>
                  </div>
                )}
                {product.category && (
                  <div className="bg-[#F5F5F3] rounded-2xl px-4 py-3">
                    <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">
                      Тип
                    </p>
                    <p className="text-sm font-black uppercase tracking-wide">
                      {product.category}
                    </p>
                  </div>
                )}
                {product.sizes?.length > 0 && (
                  <div className="col-span-2 bg-[#F5F5F3] rounded-2xl px-4 py-3">
                    <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">
                      Все доступные размеры
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((s: string) => (
                        <span
                          key={s}
                          className="bg-white border border-gray-200 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
           
            <div className="mt-10 flex items-center gap-3">
              <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white font-black italic text-sm flex-shrink-0">
                SB
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest">
                  Street Beat
                </p>
                <p className="text-[10px] text-gray-400 font-bold">
                  Оригинальный товар · Быстрая доставка
                </p>
              </div>
            </div>
          </div>
           
        </div>
      </div>
      <Footer />
    </div>
  );
}

"use client";
import Navbar from "@/components/layout/Navbar";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ShoppingBag, ArrowLeft, Check } from "lucide-react";
export default function ShoesProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!id) return;
    fetch(`/api/shoes/${id}`)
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
    setTimeout(() => setAdded(false), 2000);
  };
  const images = product
    ? [product.image, product.hoverImage].filter(Boolean)
    : [];
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-gray-300 font-black italic uppercase text-xl animate-pulse">
            Загрузка...
          </div>
        </div>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-96 gap-4">
          <p className="text-gray-400 font-bold uppercase">Товар не найден</p>
          <button
            onClick={() => router.back()}
            className="bg-black text-white px-6 py-3 rounded-xl font-bold text-xs uppercase"
          >
            Назад
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white">
      <Navbar /> 
      <div className="px-6 md:px-14 mt-6">
        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 hover:text-black transition-colors"
          >
            <ArrowLeft size={14} /> Назад
          </button>
          <span>/</span>
          <span>Одежда</span>
          <span>/</span>
          <span className="text-black font-bold truncate max-w-[200px]">
            {product.title}
          </span>
        </div>
         
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          <div className="flex gap-4">
            {images.length > 1 && (
              <div className="flex flex-col gap-3">
                {images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i
                        ? "border-black"
                        : "border-gray-100 hover:border-gray-300"
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex-1 aspect-[3/4] rounded-3xl overflow-hidden bg-[#f5f5f3]">
              <img
                src={images[activeImage]}
                className="w-full h-full object-cover"
                alt={product.title}
              />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex gap-2 mb-4 flex-wrap">
              {product.brand && (
                <span className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  {product.brand}
                </span>
              )}
              {product.category && (
                <span className="bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  {product.category}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-tight mb-4">
              {product.title}
            </h1>

            <p className="text-3xl font-black italic mb-8">
              {Number(product.price).toLocaleString("ru-RU")} ₽
            </p>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Размер
                </p>
                {!selectedSize && (
                  <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">
                    Выберите размер
                  </p>
                )}
              </div>
               
              {product.sizes && product.sizes.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] h-12 px-3 rounded-xl border-2 text-sm font-black uppercase tracking-wider transition-all ${
                        selectedSize === size
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-700 border-gray-200 hover:border-black hover:text-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 font-medium">
                  Размеры не указаны
                </p>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                added
                  ? "bg-green-500 text-white"
                  : selectedSize
                    ? "bg-black text-white hover:bg-yellow-400 hover:text-black"
                    : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            >
              {added ? (
                <>
                  <Check size={18} /> Добавлено в корзину
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Добавить в корзину
                </>
              )}
            </button>

            {product.description && (
              <div className="mt-8 pt-8 border-t border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                  О товаре
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
              {product.brand && (
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Бренд
                  </p>
                  <p className="text-sm font-black uppercase">
                    {product.brand}
                  </p>
                </div>
              )}
              {product.category && (
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Тип
                  </p>
                  <p className="text-sm font-black uppercase">
                    {product.category}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
         
        <div className="h-20" />
      </div>
    </div>
  );
}

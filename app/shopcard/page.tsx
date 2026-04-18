"use client";

import { useAuth } from "@/app/auth/AuthContext";
import Navbar from "@/components/layout/Navbar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ShopCardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [cart, setCart] = useState<any[]>([]);

  // 1. Загрузка данных и проверка прав
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth");
    }

    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Ошибка чтения корзины", e);
      }
    }
  }, [user, loading, router]);

  // 2. Функция удаления товара
  const handleRemove = (id: any, size: string) => {
    const updatedCart = cart.filter(item => !(item.id === id && item.size === size));
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // 3. Расчет общей суммы (защищенный от NaN)
  const totalCartPrice = cart.reduce((acc, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    return acc + (price * qty);
  }, 0);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-[1200px] mx-auto px-5 py-10 md:py-16">
        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-12">
          Ваша корзина
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* ЛЕВАЯ ЧАСТЬ: СПИСОК ТОВАРОВ */}
          <div className="lg:col-span-2 space-y-6">
            {cart.length > 0 ? (
              cart.map((item, idx) => {
                // Принудительное преобразование для каждой карточки
                const itemPrice = Number(item.price) || 0;
                const itemQty = Number(item.quantity) || 1;

                return (
                  <div 
                    key={`${item.id}-${idx}`} 
                    className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* Изображение */}
                    <div className="w-32 h-32 bg-[#F5F5F3] rounded-2xl overflow-hidden flex-shrink-0">
                      <img 
                        src={item.img || "/placeholder.png"} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Инфо */}
                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                        Размер: {item.size}
                      </p>
                      <h3 className="font-black uppercase text-lg leading-tight mb-2">
                        {item.name || "Без названия"}
                      </h3>
                      <p className="font-black text-xl italic">
                        {itemPrice > 0 
                          ? `${(itemPrice * itemQty).toLocaleString('ru-RU')} ₽` 
                          : "Цена не указана"}
                      </p>
                    </div>

                    {/* Кол-во и Удаление */}
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                          {itemPrice.toLocaleString('ru-RU')} ₽ x {itemQty}
                        </p>
                      </div>
                      <button 
                        onClick={() => handleRemove(item.id, item.size)}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-20 text-center bg-[#F5F5F3] rounded-[40px] border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-black uppercase tracking-widest">Корзина пуста</p>
              </div>
            )}
          </div>

          {/* ПРАВАЯ ЧАСТЬ: ИТОГО */}
          <div className="relative">
            <div className="sticky top-24 bg-white p-8 rounded-[35px] border-2 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-3xl font-black uppercase italic mb-8">Итого</h3>
              
              <div className="space-y-5 mb-10">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">Товары ({cart.length})</span>
                  <span className="font-bold text-gray-500">
                    {totalCartPrice.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">Доставка</span>
                  <span className="text-green-500 font-black text-[11px] uppercase tracking-widest">Бесплатно</span>
                </div>
                <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em]">К оплате</span>
                  <span className="text-4xl font-black italic tracking-tighter leading-none">
                    {totalCartPrice.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
              </div>

              <button 
  onClick={() => router.push("/checkout")}
  className="w-full bg-black text-white py-6 rounded-2xl ..."
>
  Оформить заказ
</button>
              
              <div className="mt-8 flex flex-col items-center gap-2">
                <p className="text-[9px] text-gray-300 font-black uppercase tracking-[0.3em]">
                  Street Beat • Original Goods
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
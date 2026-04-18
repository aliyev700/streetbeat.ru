import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#eff1f3] text-[#1a1a1a] py-16 px-4 md:px-10 border-t border-gray-200">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12 mb-16">
          
          {/* Column 1: О компании */}
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">О компании</h4>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Вакансии</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Контакты</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Магазины</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Новости</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">О нас</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Обратная связь</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Оферта</a>
          </div>

          {/* Column 2: Помощь */}
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Помощь</h4>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Где мой заказ?</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Доставка и оплата</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Обмен и возврат</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Программа привилегий</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Подобрать размер</a>
          </div>

          {/* Column 3: Бренды */}
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Бренды</h4>
            <a href="#" className="font-bold text-[13px] hover:text-black">STREETBEAT</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">The North Face</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">New Balance</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Nike</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Salomon</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">PUMA</a>
          </div>

          {/* Column 4: Магазин */}
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Магазин</h4>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Новая коллекция</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Кроссовки</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Кеды</a>
            <a href="#" className="text-[13px] text-gray-500 hover:text-black transition-colors">Аксессуары</a>
          </div>

          {/* Column 5 & 6: Newsletter & Apps */}
          <div className="col-span-2 flex flex-col gap-8 lg:pl-10">
            <div>
              <p className="font-bold text-[15px] mb-4 leading-snug max-w-[300px]">
                Узнавайте первыми о новинках и акциях — подпишитесь на нашу рассылку 💚
              </p>
              <div className="relative border-b border-gray-400 focus-within:border-black transition-all pb-1">
                <input 
                  type="email" 
                  placeholder="Адрес электронной почты" 
                  className="w-full bg-transparent outline-none text-sm py-2 placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="h-10 px-4 bg-black rounded-md flex items-center gap-2 font-bold text-white text-[10px] cursor-pointer hover:bg-zinc-800 transition-all">
                <img className='h-4 w-4 invert' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlWz3rhcfyGbOeSz7hia_8jDvItoffVekeKQ&s" alt="" /> 
                App Store
              </div>
              <div className="h-10 px-4 bg-black rounded-md flex items-center gap-2 font-bold text-white text-[10px] cursor-pointer hover:bg-zinc-800 transition-all">
                <img className='h-5 w-5 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmTZY8O-RieDDzSlR_A6Uwc3HIWqW7Ao19Tw&s" alt="" /> 
                Google Play
              </div>
              <div className="h-10 px-4 bg-black rounded-md flex items-center gap-2 font-bold text-white text-[10px] cursor-pointer hover:bg-zinc-800 transition-all">
                <img className='h-4 w-4' src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/RuStore_logo.svg/1280px-RuStore_logo.svg.png" alt="" /> 
                RuStore
              </div>
            </div>

            {/* Payment Logos */}
            <div className="flex items-center gap-6 opacity-80">
               <img src="https://upload.wikimedia.org/wikipedia/ru/c/c7/%D0%A1%D0%91%D0%9F_%D0%BB%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF.svg" className="h-8" alt="СБП" />
               <img src="https://static.insales-cdn.com/images/products/1/6947/711400227/dolyami-logo-black.png" className="h-5" alt="Долями" />
            </div>
          </div>
        </div>

        {/* Bottom Bar: Группа компаний */}
        <div className="pt-10 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <span className="font-black italic text-xl tracking-tighter">re:Store</span>
            <span className="font-bold text-xl tracking-tight uppercase">GalaxyStore</span>
            <span className="font-medium text-sm">МИР КУБИКОВ</span>
            <span className="font-black text-red-600 tracking-tighter italic text-xl uppercase">Amazing Red</span>
          </div>
          <div className="text-gray-400 text-[11px] font-medium">
            © 2026 Street Beat. Все права защищены.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
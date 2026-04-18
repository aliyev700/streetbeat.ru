"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const brands = [
  {
    name: "STREETBEAT",
    img: "https://static.street-beat.ru/upload/iblock/94e/ste0062qf22qd0bn25xetibenv04nae8.svg",
  },
  {
    name: "New Balance",
    img: "https://static.street-beat.ru/upload/iblock/d0c/d0cce4e2fba49304d25a39de2a9ef5d6.svg",
  },
  {
    name: "The North Face",
    img: "https://static.street-beat.ru/upload/iblock/be7/be79be54f63add76b08e75dc6eedbfa7.svg",
  },
  {
    name: "Nike",
    img: "https://static.street-beat.ru/upload/iblock/3b4/3b4fe7d256fd066693ce400192ab81cc.svg",
  },
  {
    name: "PUMA",
    img: "https://static.street-beat.ru/upload/iblock/6d1/6d1d3460d534fc88703e6575b9cecd9c.svg",
  },
  {
    name: "Reebok",
    img: "https://static.street-beat.ru/upload/iblock/d55/d55a5fbd0229c15d868a16f562e9df03.svg",
  },
  {
    name: "adidas",
    img: "https://static.street-beat.ru/upload/iblock/ea2/ea28052b0d88d010a96b1bc1bc27f3e0.svg",
  },
  {
    name: "Stussy",
    img: "https://static.street-beat.ru/upload/iblock/94e/ste0062qf22qd0bn25xetibenv04nae8.svg",
  },
  {
    name: "Vans",
    img: "https://static.street-beat.ru/upload/iblock/d0c/d0cce4e2fba49304d25a39de2a9ef5d6.svg",
  },
  {
    name: "Timberland",
    img: "https://static.street-beat.ru/upload/iblock/be7/be79be54f63add76b08e75dc6eedbfa7.svg",
  },
];

export default function BrandSwiper() {
  return (
    <div className="relative w-full max-w-6xl mx-auto px-12 py-4">
      <style>{`
        .brand-swiper .swiper-button-next,
        .brand-swiper .swiper-button-prev {
          width: 36px;
          height: 36px;
          background: white;
          border-radius: 50%;
          border: 1px solid #e5e7eb;
          box-shadow: 0 1px 4px rgba(0,0,0,0.1);
          color: #374151;
        }
        .brand-swiper .swiper-button-next:after,
        .brand-swiper .swiper-button-prev:after {
          font-size: 12px;
          font-weight: 700;
        }
        .brand-swiper .swiper-button-next {
          right: -48px;
        }
        .brand-swiper .swiper-button-prev {
          left: -48px;
        }
        .brand-swiper .swiper-button-disabled {
          opacity: 0.3;
        }
      `}</style>

      <Swiper
        modules={[Navigation]}
        navigation={true}
        spaceBetween={0}
        slidesPerView={7}
        breakpoints={{
          0: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 7 },
        }}
        className="brand-swiper"
      >
        {brands.map((brand) => (
          <SwiperSlide key={brand.name}>
            <div className="flex flex-col items-center justify-center gap-2 cursor-pointer group px-2">
              <div className="h-14 flex items-center justify-center">
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="max-h-12 max-w-25 object-contain grayscale group-hover:grayscale-0 transition-all duration-200"
                />
              </div>
              <span className="text-[10px] tracking-widest text-gray-400 uppercase group-hover:text-gray-700 transition-colors duration-200 font-medium text-center">
                {brand.name}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
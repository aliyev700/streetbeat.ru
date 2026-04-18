"use client";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { useState, useRef } from "react";
function Slider({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  const startXRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const total = images.length;
  const goTo = (idx: number) =>
    setActive(Math.max(0, Math.min(idx, total - 1)));
  const onTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (startXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - startXRef.current;
    if (Math.abs(dx) > 40) dx < 0 ? goTo(active + 1) : goTo(active - 1);
    startXRef.current = null;
  };
  const onMouseDown = (e: React.MouseEvent) => {
    startXRef.current = e.clientX;
    isDraggingRef.current = false;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (
      startXRef.current !== null &&
      Math.abs(e.clientX - startXRef.current) > 5
    )
      isDraggingRef.current = true;
  };
  const onMouseUp = (e: React.MouseEvent) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    if (isDraggingRef.current && Math.abs(dx) > 40)
      dx < 0 ? goTo(active + 1) : goTo(active - 1);
    startXRef.current = null;
    isDraggingRef.current = false;
  };
  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-900 select-none cursor-grab active:cursor-grabbing"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{
          width: `${total * 100}%`,
          transform: `translateX(-${(active / total) * 100}%)`,
        }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="h-full flex-shrink-0"
            style={{ width: `${100 / total}%` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover pointer-events-none"
              draggable={false}
            />
          </div>
        ))}
      </div>
       
      {active > 0 && (
        <button
          onClick={() => goTo(active - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="w-4 h-4 text-black"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}
      {active < total - 1 && (
        <button
          onClick={() => goTo(active + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="w-4 h-4 text-black"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      )}
       
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === active ? "bg-white scale-125" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
// ─── Page ─────────────────────────────────────────────────────────────────────
export default function NikePromoPage() {
  const BASE =
    "https://static.street-beat.ru/upload/static/sb/promo/vesna-2026-ilia-makarov-nike";
  return (
    <>
    <Navbar />
   
    <div className=" items-center  bg-black font-sans">
       
      {/* ── BILLBOARD ─────────────────────────────────────────────────────── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/images/billboard.jpg`}
        alt="Илья Макаров в коллекции Nike"
        className="w-full object-cover max-h-[90vh]"
      />
       
      {/* ── INTRO TEXT ────────────────────────────────────────────────────── */}
      <div className="  mx-auto px-4 py-12 md:py-16">
        <p className="text-base md:text-lg text-cen leading-relaxed text-neutral-400">
          Илья Макаров стал героем рекламной кампании, приуроченной к
          поступлению новой коллекций Nike в Street Beat. Особое место в съемке
          уделено окружающим нас вещам, вызывающим ностальгию. В кадре знакомый
          многим интерьер квартиры, где на нескольких десятках квадратных метров
          рядом с людьми живут вещи из разных эпох. Многие из них сейчас стали
          классикой, которая создает основу образа жизни горожан.
        </p>
      </div>
       
      {/* ── VIDEO ─────────────────────────────────────────────────────────── */}
      <div className="  mx-auto  mb-16">
        <video
          src={`${BASE}/video/intro.mp4`}
          className="w-full aspect-video flex items-center justify-center align-middle object-cover"
          autoPlay
          muted
          playsInline
          loop
        />
      </div>
       
      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1 — TECH FLEECE
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="mb-50 mt-12 md:mb-28">
        <div className=" px-12 grid md:grid-cols-2 items-stretch">
          {/* Slider */}


          <img src="https://static.street-beat.ru/upload/static/sb/promo/vesna-2026-ilia-makarov-nike/images/slider-cover-1-02.jpg" alt="" />


    
          {/* Text */}
          <div className="bg-neutral-900 p-8 md:p-12 flex items-center">
            <p className="text-sm md:text-base leading-relaxed text-neutral-400">
              Классические силуэты Nike — основа образа многих жителей городов,
              которая не теряет актуальность с годами. На Илье костюм Nike Tech
              Fleece из 2010-х, который занял достойное место в классической
              линейке бренда. В кадре — знаковые кроссовки Nike Air Force 1,
              разработанные в восьмидесятых и Nike Air Max 90, которые были
              выпущены в самом начале девяностых.
            </p>
          </div>
        </div>
         {/* Products */}
        <div className=" mx-auto px-4 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="https://street-beat.ru/d/tolstovki-nike-hv0949-010/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-1-01.png`}
                alt=""
                className="w-full h-full  object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike Tech Fleece
              <br />
              Windrunner Full-Zip
            </p>
            <p className="text-sm font-bold text-white">17 999 ₽</p>
          </a>
          <a
            href="https://street-beat.ru/d/tolstovki-nike-hv0949-063/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-1-02.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike Tech Fleece
              <br />
              Windrunner Full-Zip
            </p>
            <p className="text-sm font-bold text-white">17 999 ₽</p>
          </a>
          <a
            href="https://street-beat.ru/d/bryuki-nike-hv0959-010/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-1-03.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike Tech
              <br />
              Fleece Joggers
            </p>
            <p className="text-sm font-bold text-white">14 999 ₽</p>
          </a>
          <a
            href="https://street-beat.ru/d/bryuki-nike-hv0959-063/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-1-04.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike Tech
              <br />
              Fleece Joggers
            </p>
            <p className="text-sm font-bold text-white">14 999 ₽</p>
          </a>
        </div>
      </section>
       
      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2 — AIR FORCE (reversed)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="mb-20 md:mb-28">
        <div className="mx-auto px-4 grid md:grid-cols-2 items-stretch">
          {/* Text — left on desktop */}
          <div className="bg-neutral-900 p-8 md:p-12 flex items-center order-2 md:order-1">
            <p className="text-sm md:text-base leading-relaxed text-neutral-400">
              Nike Air Force были разработаны дизайнером Брюсом Килгором и
              впервые выпущены в 1982 году. Модель стала первыми баскетбольными
              кроссовками с технологией амортизации Nike Air — специальные
              воздушные баллоны, интегрированные в подошву обуви для поглощения
              ударной нагрузки на стопу. Силуэт быстро перешел с площадок NBA в
              уличную моду, став иконой хип-хоп культуры и одной из самых
              продаваемых моделей в истории бренда.
            </p>
          </div>
          {/* Slider — right on desktop */}
          <div className="order-1 md:order-2">
            <Slider
              images={[
                `${BASE}/images/slider-cover-2-01.jpg`,
                `${BASE}/images/slider-cover-2-02.jpg`,
                `${BASE}/images/slider-cover-2-03.jpg`,
                `${BASE}/images/slider-cover-2-04.jpg`,
              ]}
            />
          </div>
        </div>
         {/* Products */}
        <div className=" mx-auto px-4 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="https://street-beat.ru/d/krossovki-nike-ct2302-100/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-2-01.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike
              <br />
              Air Force 1 &apos;07
            </p>
            <p className="text-sm font-bold text-white">22 999 ₽</p>
          </a>
          <a
            href="https://street-beat.ru/d/krossovki-nike-ct2302-002/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-2-02.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike
              <br />
              Air Force 1 &apos;07
            </p>
            <p className="text-sm font-bold text-white">22 999 ₽</p>
          </a>
          <a
            href="https://street-beat.ru/d/krossovki-nike-cw2288-111/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-2-03.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike
              <br />
              Air Force 1 &apos;07
            </p>
            <p className="text-sm font-bold text-white">22 999 ₽</p>
          </a>
          <a
            href="https://street-beat.ru/d/krossovki-nike-dv3808-112/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center gap-2"
          >
            <div className="w-full aspect-square bg-white overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/images/product-2-04.png`}
                alt=""
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xs text-neutral-400 font-medium leading-snug">
              Nike
              <br />
              Air Force 1 &apos;07
            </p>
            <p className="text-sm font-bold text-white">22 999 ₽</p>
          </a>
        </div>
      </section>
       
    


        <div className="max-w-9xl mx-auto px-4 mb-20">
        <a
          href="https://street-beat.ru/cat/nike/new/"
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
        src={`${BASE}/images/more.jpg`}
        alt="Больше Nike в каталоге"
        className="w-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
          />
        </a>
      </div>
       
    </div>

    <Footer />
     </>
  );
}

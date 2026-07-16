import React from "react";
import { Palmtree, Clock, MapPin, Coffee, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="relative bg-[#faf7f2] overflow-hidden border-b border-brand-teal/10 pb-8 sm:pb-12" dir="rtl">
      {/* Visual Menu-Inspired Dripping Glaze/Cream Layers at the absolute top */}
      <div className="absolute top-0 left-0 right-0 h-40 z-0 select-none pointer-events-none opacity-90">
        <svg
          viewBox="0 0 1440 280"
          className="w-full h-full object-cover scale-x-[-1]"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Teal Wave Layer */}
          <path
            fill="#52b2b2"
            d="M0,0 C120,50 180,240 320,180 C440,130 520,30 640,90 C760,150 820,250 940,200 C1060,150 1140,50 1260,120 C1320,150 1380,240 1440,240 L1440,0 L0,0 Z"
          />
          {/* White Accent Wave */}
          <path
            fill="#ffffff"
            d="M0,0 C140,40 220,180 340,150 C460,120 540,60 660,120 C780,180 840,140 960,110 C1080,80 1160,120 1280,70 L1440,0 L0,0 Z"
            opacity="0.3"
          />
          {/* Pink Dripping Cream Layer */}
          <path
            fill="#ea5e9c"
            d="M0,0 C100,50 120,140 240,120 C360,100 420,40 500,80 C580,120 640,180 720,140 C800,100 880,40 980,60 C1080,80 1140,140 1200,110 L1440,0 L0,0 Z"
            opacity="0.85"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-28 sm:pt-36 relative z-10 flex flex-col items-center text-center">
        {/* Floating Brand Logo with Palm Trees */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-4 bg-white/40 blur-xl rounded-full group-hover:bg-brand-pink/10 transition duration-500" />
          <div className="relative bg-white border-4 border-[#52b2b2] rounded-full p-6 shadow-xl w-32 h-32 sm:w-36 sm:h-36 flex flex-col items-center justify-center">
            {/* Palm Trees representation */}
            <div className="flex gap-1.5 text-emerald-500 justify-center">
              <Palmtree className="w-8 h-8 rotate-[-12deg]" />
              <Palmtree className="w-8 h-8 rotate-[12deg] -mr-3" />
            </div>
            {/* Branded "Two Tree" */}
            <h1 className="font-serif text-2xl sm:text-3xl text-brand-pink leading-none tracking-tight -mt-0.5 select-none font-bold">
              Two Tree
            </h1>
            <span className="font-sans text-[10px] uppercase tracking-widest text-brand-teal font-extrabold">
              Sweet Time
            </span>
          </div>

          {/* Slogan Badges */}
          <div className="absolute -right-20 top-2 -rotate-[15deg] hidden lg:block bg-brand-pink text-white text-xs px-3 py-1.5 rounded-full font-serif font-semibold shadow-md border-2 border-white">
            Made with Love ♡
          </div>
          <div className="absolute -left-20 top-12 rotate-[10deg] hidden lg:block bg-brand-teal text-white text-xs px-3 py-1.5 rounded-full font-sans font-bold shadow-md border-2 border-white">
            Eat waffles. Sleep. Repeat. 🧇
          </div>
        </div>

        {/* Main Header Arabic Heading */}
        <div className="max-w-3xl space-y-3">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-800 tracking-tight leading-tight">
              <span className="text-brand-teal"> Two Tree</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
            أشهى الحلويات وجميع أصناف الوافل، الكريب، فوندان كيك، ركن دبي الجديد بالبستاشيو والكنافة، والعصائر والمشروبات الباردة والساخنة بلمسة فريدة وسريعة!
          </p>
        </div>

        {/* Location & Time Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mt-6 pb-2">
          {/* Tenth of Ramadan Address Badge */}
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-brand-teal/25 text-neutral-700 text-sm font-bold shadow-sm hover:border-brand-teal transition">
            <span className="flex h-2.5 w-2.5 rounded-full bg-brand-teal animate-pulse" />
            <MapPin className="w-4 h-4 text-brand-teal" />
            <span>مدينة العاشر من رمضان، مصر 🇪🇬</span>
          </div>

          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-brand-pink/25 text-neutral-700 text-sm font-bold shadow-sm hover:border-brand-pink transition">
            <Clock className="w-4 h-4 text-brand-pink" />
            <span>خدمة التوصيل السريع لجميع المجاورات</span>
          </div>

          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-amber-400/35 text-amber-800 text-sm font-bold shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span>أصناف دبي بالبيستاشيو هنا! 💚</span>
          </div>
        </div>

        {/* Slogans carousel style marquee for screen depth */}
        <div className="mt-6 flex gap-6 text-xs text-neutral-500 font-bold overflow-hidden opacity-85 select-none font-mono">
          <span>“When in doubt, Eat waffles.”</span>
          <span className="text-brand-pink">•</span>
          <span>“A life without waffles is like a day without smiles.”</span>
          <span className="text-brand-teal">•</span>
          <span>“Yummy & Tasty Sweetness”</span>
        </div>
      </div>
    </header>
  );
}

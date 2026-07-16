import React from "react";
import { MenuItem } from "../types";
import { PlusCircle, Flame, Star, Trophy, Sparkles } from "lucide-react";

interface CardItemProps {
  key?: React.Key;
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}

export default function CardItem({ item, onSelect }: CardItemProps) {
  return (
    <div 
      className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 border border-neutral-100 hover:border-brand-teal/20 group flex flex-col h-full relative"
      dir="rtl"
    >
      {/* Absolute Badges */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
        {item.isSpecial && (
          <span className="bg-gradient-to-r from-brand-pink to-pink-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-md flex items-center gap-1">
            <Trophy className="w-3 h-3 fill-white" />
            توقيع تو تري 👑
          </span>
        )}
        {item.tags && item.tags.map((tag, idx) => (
          <span 
            key={idx} 
            className="bg-white/95 text-neutral-800 backdrop-blur-xs text-[9px] font-extrabold px-2.5 py-1 rounded-full shadow-sm border border-neutral-100 flex items-center gap-1.5"
          >
            {tag.includes("جديد") && <Flame className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />}
            {tag.includes("طلباً") && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
            <span>{tag}</span>
          </span>
        ))}
      </div>

      {/* Image Block */}
      <div className="relative aspect-video overflow-hidden bg-neutral-100 flex-shrink-0">
        <img 
          src={item.image} 
          alt={item.arabicName} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info Block */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {/* Category */}
          <span className="text-[10px] font-bold text-neutral-400 font-sans tracking-wide">
            {item.category}
          </span>
          
          {/* Main Titles */}
          <div className="flex items-start justify-between gap-2.5">
            <div>
              <h3 className="text-base sm:text-lg font-black text-neutral-800 tracking-tight leading-snug group-hover:text-brand-teal transition">
                {item.arabicName}
              </h3>
              <p className="text-[10px] sm:text-xs text-neutral-400 font-mono font-medium mt-0.5 select-none">
                {item.name}
              </p>
            </div>
            
            {/* Price section */}
            <div className="flex flex-col items-end flex-shrink-0">
              <span className="text-brand-pink text-lg font-black tracking-tight leading-none font-mono">
                {item.price}
              </span>
              <span className="text-[9px] text-neutral-400 font-bold mt-1 font-sans">
                جنيه مصري
              </span>
            </div>
          </div>

          {/* Description */}
          {item.arabicDescription && (
            <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed pt-1.5 font-medium">
              {item.arabicDescription}
            </p>
          )}
        </div>

        {/* Purchase Buttons */}
        <div className="pt-4 mt-auto">
          <button
            onClick={() => onSelect(item)}
            id={`order-btn-${item.id}`}
            className="w-full bg-[#faf7f2] hover:bg-[#52b2b2] text-neutral-700 hover:text-white border-2 border-[#52b2b2]/20 hover:border-[#52b2b2] font-black text-xs sm:text-sm py-2.5 px-3 rounded-2xl transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-97 select-none hover:shadow-md cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>أضف وتخصيص للأوردر</span>
          </button>
        </div>
      </div>
    </div>
  );
}

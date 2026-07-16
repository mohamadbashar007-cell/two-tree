import React from "react";
import { MenuCategory } from "../types";

interface MenuSelectorProps {
  selectedCategory: string;
  onSelectCategory: (category: MenuCategory) => void;
}

const CATEGORY_EMOJIS: Record<string, string> = {
  [MenuCategory.DUBAI]: "💚 أصناف دبي",
  [MenuCategory.LA5BTETAA]: "👑 لخبطيطة",
  [MenuCategory.BREAKFAST]: "🍳 فطور تو تري",
  [MenuCategory.CROISSANT]: "🥐 كرواسون & بوكس",
  [MenuCategory.WAFFLES]: "🧇 الوافلز",
  [MenuCategory.CREPES]: "🥞 الكريب",
  [MenuCategory.PANCAKES]: "🥞 البان كيك",
  [MenuCategory.FONDANT]: "🍰 فوندانت كيك",
  [MenuCategory.FRUIT_SALAD]: "🍓 سلطة الفواكه",
  [MenuCategory.SPECIAL_FRUITS]: "🍍 فواكه ممتازة",
  [MenuCategory.MILKSHAKES]: "🥛 ميلك شيك",
  [MenuCategory.COCKTAILS]: "🍹 كوكتيلات",
  [MenuCategory.SMOOTHIES]: "🥤 سموذي",
  [MenuCategory.JUICES]: "🍊 عصائر ومشروبات",
  [MenuCategory.ICED_COFFEE]: "❄️ قهوة مثلجة",
  [MenuCategory.HOT_DRINKS]: "☕ مشروبات ساخنة",
  [MenuCategory.ICE_CREAM]: "🍨 آيس كريم",
};

export default function MenuSelector({ selectedCategory, onSelectCategory }: MenuSelectorProps) {
  const categories = Object.values(MenuCategory);

  return (
    <div className="w-full bg-white border-y border-neutral-100 shadow-sm sticky top-0 z-40 py-3.5" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-2 justify-between">
          <span className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest block px-1">
            تصنيفات منيو تو تري (Two Tree)
          </span>
          <span className="text-xs font-bold text-brand-teal animate-pulse h-2.5 flex items-center">
            ← مرر لليمين واليسار للتصفح ←
          </span>
        </div>
        
        {/* Horizontally scrollable list */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin scrollbar-thumb-brand-teal/40 no-scrollbar touch-pan-x select-none">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const emojiAndLabel = CATEGORY_EMOJIS[category] || category;
            
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                id={`cat-btn-${category.replace(/\s+/g, '-')}`}
                className={`flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform active:scale-95 shadow-sm border ${
                  isSelected
                    ? "bg-[#52b2b2] text-white border-[#52b2b2] font-extrabold drip-shadow scale-102"
                    : "bg-[#faf7f2]/70 text-neutral-600 hover:text-brand-teal hover:bg-[#52b2b2]/5 border-neutral-200/50"
                }`}
              >
                {emojiAndLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

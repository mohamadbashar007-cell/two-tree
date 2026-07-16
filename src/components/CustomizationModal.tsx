import React, { useState, useEffect } from "react";
import { X, Plus, Minus, ShoppingBag, MessageSquare, Coffee, Trophy } from "lucide-react";
import { MenuItem, CartItemOption } from "../types";

interface CustomizationModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, options: CartItemOption) => void;
}

export default function CustomizationModal({ item, onClose, onAddToCart }: CustomizationModalProps) {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [chocolateType, setChocolateType] = useState<'milk' | 'white' | 'dark' | 'lotus' | 'pistachio' | 'mix' | ''>('milk');
  const [addIceCream, setAddIceCream] = useState(false);
  const [extraCream, setExtraCream] = useState(false);
  const [extraNuts, setExtraNuts] = useState(false);
  const [notes, setNotes] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);

  // Reset states when item changes
  useEffect(() => {
    setQuantity(1);
    setChocolateType(item.category.includes("دبي") ? 'pistachio' : 'milk');
    setAddIceCream(false);
    setExtraCream(false);
    setExtraNuts(false);
    setNotes("");
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 200);
    return () => clearTimeout(timer);
  }, [item]);

  // Pricing calculations
  const basePrice = item.price;
  const iceCreamPrice = addIceCream ? 25 : 0;
  const creamPrice = extraCream ? 20 : 0;
  const nutsPrice = extraNuts ? 15 : 0;
  
  const singleItemPrice = basePrice + iceCreamPrice + creamPrice + nutsPrice;
  const totalPrice = singleItemPrice * quantity;

  const handleAdd = () => {
    const selectedOptions: CartItemOption = {
      chocolateType: chocolateType,
      addIceCream,
      extraCream,
      extraNuts,
      notes: notes.trim()
    };
    onAddToCart(item, quantity, selectedOptions);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" dir="rtl">
      {/* Black Translucent Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        {/* Modal Box */}
        <div 
          className={`relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 transform border-2 border-brand-teal/20 ${
            isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"
          }`}
        >
          {/* Top Wave/Header */}
          <div className="relative bg-gradient-to-l from-brand-teal to-[#64c9c9] text-white p-6">
            <button 
              onClick={onClose}
              id="close-custom-modal"
              className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition active:scale-90"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              {item.isSpecial && (
                <span className="bg-amber-400 text-amber-950 text-[10px] uppercase font-black px-2 py-1 rounded-full animate-pulse shadow-sm flex items-center gap-1">
                  <Trophy className="w-3 h-3 fill-amber-950" />
                  أصلي 👑
                </span>
              )}
              <h3 className="text-xl font-extrabold tracking-tight">
                أضف لمستك الخاصة وجربها بمزاج
              </h3>
            </div>
            <p className="text-white/80 text-xs mt-1 font-medium">Customize your sweet style!</p>
          </div>

          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            {/* Visual Header Item Box */}
            <div className="flex gap-4 p-3 bg-brand-cream/60 rounded-2xl border border-brand-teal/10">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-20 h-20 object-cover rounded-xl shadow-sm bg-neutral-100 flex-shrink-0"
              />
              <div className="space-y-1">
                <h4 className="text-lg font-extrabold text-neutral-800">{item.arabicName}</h4>
                <p className="text-xs text-neutral-500 font-mono font-medium">{item.name}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-brand-pink text-base font-black">{item.price} ج.م</span>
                  {item.tags && item.tags.slice(0, 2).map((t, i) => (
                    <span key={i} className="bg-brand-teal/10 text-brand-teal text-[10px] px-2 py-0.5 rounded-md font-bold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Selection 1: Primary Chocolate / Sauce */}
            <div className="space-y-2.5">
              <label className="text-sm font-extrabold text-neutral-700 flex items-center gap-1.5">
                <span className="w-1.5 h-3 bg-brand-pink rounded-full block" />
                اختر الصوص الأساسي:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: "milk", label: "🍫 شوكولاتة بالحليب" },
                  { id: "white", label: "🥛 شوكولاتة بيضاء" },
                  { id: "dark", label: "🖤 شوكولاتة داكنة" },
                  { id: "lotus", label: "🍪 صوص اللوتس" },
                  { id: "pistachio", label: "💚 فستق حلبي (بستاشيو)" },
                  { id: "mix", label: "🌈 مكس صوصات الخاص" }
                ].map((choc) => (
                  <button
                    key={choc.id}
                    onClick={() => setChocolateType(choc.id as any)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold transition border text-right flex items-center justify-between ${
                      chocolateType === choc.id
                        ? "bg-brand-pink/10 text-brand-pink border-brand-pink font-extrabold shadow-xs"
                        : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300"
                    }`}
                  >
                    <span>{choc.label}</span>
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center p-0.5 ${
                      chocolateType === choc.id ? "border-brand-pink" : "border-neutral-300"
                    }`}>
                      {chocolateType === choc.id && <span className="w-full h-full bg-brand-pink rounded-full" />}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selection 2: Extra Add-ons */}
            <div className="space-y-2.5">
              <label className="text-sm font-extrabold text-neutral-700 flex items-center gap-1.5">
                <span className="w-1.5 h-3 bg-brand-teal rounded-full block" />
                إضافات لزيادة السعادة (اختياري):
              </label>
              <div className="space-y-2">
                {/* Ice Cream */}
                <div 
                  onClick={() => setAddIceCream(!addIceCream)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition ${
                    addIceCream ? "bg-brand-teal/5 border-brand-teal/40" : "bg-white border-neutral-200/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🍨</span>
                    <div>
                      <h5 className="text-xs font-bold text-neutral-800">بولة آيس كريم فانيليا كريمي</h5>
                      <p className="text-[10px] text-neutral-400">آيس كريم فانيليا فاخر وبارد جداً</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-700 font-mono bg-neutral-100 px-2.5 py-1 rounded-md">
                    +25 ج.م
                  </span>
                </div>

                {/* Real Qeshta */}
                <div 
                  onClick={() => setExtraCream(!extraCream)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition ${
                    extraCream ? "bg-brand-teal/5 border-brand-teal/40" : "bg-white border-neutral-200/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🥛</span>
                    <div>
                      <h5 className="text-xs font-bold text-neutral-800">قشطة بلدي طبيعية طبيعية</h5>
                      <p className="text-[10px] text-neutral-400">قشطة غنية تذوب في الفم</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-700 font-mono bg-neutral-100 px-2.5 py-1 rounded-md">
                    +20 ج.م
                  </span>
                </div>

                {/* Extra nuts */}
                <div 
                  onClick={() => setExtraNuts(!extraNuts)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition ${
                    extraNuts ? "bg-brand-teal/5 border-brand-teal/40" : "bg-white border-neutral-200/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🥜</span>
                    <div>
                      <h5 className="text-xs font-bold text-neutral-800">مكسرات مشكلة مقرمشة مع لوز</h5>
                      <p className="text-[10px] text-neutral-400">فستق، لوز، بندق مبشور طازج</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-700 font-mono bg-neutral-100 px-2.5 py-1 rounded-md">
                    +15 ج.م
                  </span>
                </div>
              </div>
            </div>

            {/* Note Input */}
            <div className="space-y-2">
              <label className="text-sm font-extrabold text-neutral-700 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-neutral-400" />
                ملاحظات خاصة للفرع:
              </label>
              <textarea
                placeholder="مثال: الشوكولاتة زيادة، السكر خفيف، توصيل بدون رن جرس..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={150}
                className="w-full text-xs p-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-brand-teal h-14 resize-none bg-neutral-50/50"
              />
            </div>
          </div>

          {/* Bottom Call Action and Price Banner */}
          <div className="bg-neutral-50 border-t border-neutral-200/80 p-5 flex items-center justify-between gap-4">
            {/* Quantity Controller */}
            <div className="flex items-center border border-neutral-300 rounded-full bg-white p-1 shadow-xs">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-600 active:scale-90"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-extrabold text-neutral-800 font-mono">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-600 active:scale-90"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Total Price & Add Button */}
            <button
              onClick={handleAdd}
              className="flex-1 bg-brand-pink text-white hover:bg-brand-pink/90 font-extrabold text-sm py-3 px-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 active:scale-98 pink-drip-shadow"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>إضافة للطلب بقيمة {totalPrice} ج.م</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

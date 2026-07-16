import React, { useState } from "react";
import { X, ShoppingBag, ShoppingCart, Trash2, MapPin, Send, MessageSquare, Timer, Bike, CheckCircle2, Award } from "lucide-react";
import { CartItem, OrderDetails } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

const TENTH_NEIGHBORHOODS = [
  "المجاورة الأولى (الحي الأول)",
  "المجاورة الثانية (الحي الأول)",
  "المجاورة الثالثة (الحي الأول)",
  "المجاورة السابعة (الحي الأول)",
  "الأردنية (وسط المدينة)",
  "صيدناوي والممشى التجاري",
  "المجاورة العاشرة (الحي الثاني)",
  "المجاورة الرابعة عشر (الحي الثاني)",
  "إسكان الشباب (الحي الأول/الثاني)",
  "المجاورة الرابعة والعشرون (الحي الثالث)",
  "الحي الثاني والثلاثون (الحي الرابع)",
  "المجاورة الخامسة والأربعون",
  "منطقة ابني بيتك",
  "الحي المتميز والصفوة",
  "المنطقة الصناعية (A1/A2/B1/B2)"
];

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [customer, setCustomer] = useState<OrderDetails>({
    name: "",
    phone: "",
    deliveryMethod: "delivery",
    neighborhood: TENTH_NEIGHBORHOODS[4], // Default to el-Ordonia
    addressDetails: "",
    notes: ""
  });

  const [orderState, setOrderState] = useState<'idle' | 'tracking'>('idle');
  const [trackerStep, setTrackerStep] = useState(0);

  // Subtotal calculations
  const subtotal = cart.reduce((acc, item) => acc + item.totalPrice, 0);
  const deliveryFee = customer.deliveryMethod === "delivery" ? 15 : 0; // 15 EGP for Tenth of Ramadan delivery delivery
  const grandTotal = subtotal + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleDeliveryMethodChange = (method: 'delivery' | 'takeaway') => {
    setCustomer(prev => ({ ...prev, deliveryMethod: method }));
  };

  const generateWhatsAppMessage = () => {
    let orderLines = cart.map((ci, idx) => {
      const opts = ci.options;
      let optStr = [];
      if (opts.chocolateType) {
        const chocLabel: Record<string, string> = {
          milk: "شوكولاتة حليب 🍫",
          white: "شوكولاتة بيضاء 🥛",
          dark: "شوكولاتة داكنة 🖤",
          lotus: "صوص لوتس 🍪",
          pistachio: "بستاشيو فستق 💚",
          mix: "مكس صوصات 🌈"
        };
        optStr.push(`الصوص: ${chocLabel[opts.chocolateType] || opts.chocolateType}`);
      }
      if (opts.addIceCream) optStr.push("بولة آيس كريم فانيليا (+25 ج.م) 🍨");
      if (opts.extraCream) optStr.push("قشطة بلدي طبيعية (+20 ج.م) 🥛");
      if (opts.extraNuts) optStr.push("مكسرات ولوز مقرمش (+15 ج.م) 🥜");
      if (opts.notes) optStr.push(`ملاحظة الشيف: (${opts.notes})`);

      const optText = optStr.length > 0 ? `\n   👈 ${optStr.join(" | ")}` : "";
      return `${idx + 1}. ${ci.item.arabicName} × ${ci.quantity} (${ci.totalPrice} ج.م)${optText}`;
    }).join("\n");

    const receipt = `🌴 طلبك الحلو طالع من منيو Two Tree (Sweet Time) 🌴
----------------------------------------
👤 الاسم: ${customer.name}
📞 الهاتف: ${customer.phone}
🛠 طريقة الاستلام: ${customer.deliveryMethod === "delivery" ? "🚀 توصيل لعنوان" : "🚶 استلام سفري من المحل"}
${customer.deliveryMethod === "delivery" ? `📍 المنطقة بالعاشر: ${customer.neighborhood}
🏡 تفاصيل العنوان: ${customer.addressDetails}` : "📍 سأستلم من فرع الأردنية بالعاشر من رمضان"}
${customer.notes ? `📝 ملاحظة عامة: ${customer.notes}` : ""}
----------------------------------------
🛒 الطلبات بالتفصيل:
${orderLines}
----------------------------------------
💵 إجمالي الحساب: ${grandTotal} ج.م (شامل التوصيل المتكامل بالعاشر)
----------------------------------------
⭐ شكراً لاختيارك تو تري! أرجو تأكيد تحضير الأوردر.`;

    return encodeURIComponent(receipt);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Send WhatsApp order
    const waUrl = `https://wa.me/201222334455?text=${generateWhatsAppMessage()}`;
    window.open(waUrl, "_blank");

    // Initiate the fun Live Delivery Simulator Tracker
    setOrderState('tracking');
    setTrackerStep(1);

    // Simulate cooking, packing, riding, delivered
    setTimeout(() => setTrackerStep(2), 6000); // Package status
    setTimeout(() => setTrackerStep(3), 13000); // Rider status
    setTimeout(() => setTrackerStep(4), 22000); // Delivered!
  };

  const handleResetOrderTracker = () => {
    setOrderState('idle');
    setTrackerStep(0);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" dir="rtl">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="absolute inset-y-0 left-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white flex flex-col shadow-2xl relative border-r border-brand-teal/20">
          
          {/* Header */}
          <div className="bg-brand-teal text-white p-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-white animate-bounce" />
              <h3 className="font-extrabold text-lg">أوردرك وسلة المشتريات</h3>
              <span className="bg-brand-pink text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {cart.length} أصناف
              </span>
            </div>
            <button 
              onClick={onClose}
              id="close-cart-btn"
              className="text-white hover:bg-white/20 p-1.5 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ACTIVE ORDERING STATE VIEW */}
          {orderState === 'tracking' ? (
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#faf7f2]/50">
              <div className="text-center space-y-3">
                <div className="inline-flex bg-brand-teal/10 p-4 rounded-full text-brand-teal">
                  <Bike className="w-10 h-10 animate-pulse" />
                </div>
                <h4 className="text-xl font-extrabold text-[#52b2b2]">محاكي التوصيل التفاعلي لـ تو تري 🛵</h4>
                <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                  تم إرسال الطلب بنجاح للواتساب الخاص بالفرع بالعاشر من رمضان! تابع مراحل تحضير ودليفري الأوردر الآن:
                </p>
              </div>

              {/* Step Tracking Graph */}
              <div className="relative border-r-3 border-neutral-200 mr-4 pr-6 space-y-6">
                
                {/* Step 1: Standard accepted */}
                <div className="relative">
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 1 ? "bg-emerald-500 animate-ping" : "bg-neutral-300"
                  }`} />
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 1 ? "bg-emerald-500" : "bg-neutral-300"
                  }`} />
                  <h5 className="text-sm font-extrabold text-neutral-850">١. تم استلام وتأكيد الطلب 🌴</h5>
                  <p className="text-xs text-neutral-500">يقوم الفرع الآن بمراجعة الرسالة لترتيب المقادير بفرع الأردنية بالعاشر.</p>
                </div>

                {/* Step 2: Preparing and cooking */}
                <div className="relative">
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 2 ? "bg-emerald-500 animate-ping" : "bg-neutral-300"
                  }`} />
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 2 ? "bg-emerald-500" : "bg-neutral-300"
                  }`} />
                  <h5 className={`text-sm font-extrabold ${trackerStep >= 2 ? "text-neutral-800" : "text-neutral-400"}`}>
                    ٢. جاري خبز وتزيين الحلويات 🧇🔥
                  </h5>
                  <p className="text-xs text-neutral-500">نسخن الماكينات الآن لخبز الوافل، كريب دبي بالبستاشيو ولخبطيطة بالصوصات الساخنة.</p>
                </div>

                {/* Step 3: Cruising through 10th of Ramadan roads */}
                <div className="relative">
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 3 ? "bg-emerald-500 animate-ping" : "bg-neutral-300"
                  }`} />
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 3 ? "bg-emerald-500" : "bg-neutral-300"
                  }`} />
                  <h5 className={`text-sm font-extrabold ${trackerStep >= 3 ? "text-neutral-800" : "text-neutral-400"}`}>
                    ٣. السائق في طريقه إليك 🛵✨
                  </h5>
                  <p className="text-xs text-neutral-500">
                    الدليفري في الطريق الآن! يمر السائق من طريق السادات، متجهاً للمجاورة {customer.neighborhood} لتسليمها دافئة وغنية.
                  </p>
                </div>

                {/* Step 4: Delivered successfully */}
                <div className="relative">
                  <div className={`absolute -right-[31px] top-0 w-5 h-5 rounded-full border-4 border-white shadow-xs ${
                    trackerStep >= 4 ? "bg-emerald-500" : "bg-neutral-300"
                  }`} />
                  <h5 className={`text-sm font-extrabold ${trackerStep >= 4 ? "text-neutral-800" : "text-neutral-400"}`}>
                    ٤. تم التسليم! بالهناء والشفاء 🎉❤
                  </h5>
                  <p className="text-xs text-neutral-500">وصل طعم السعادة لبيتك. نتمنى لك أوقاتاً ممتعة ولذيذة مع عائلتك!</p>
                </div>
              </div>

              {trackerStep === 4 && (
                <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl text-center space-y-3">
                  <Award className="w-8 h-8 text-emerald-600 block mx-auto" />
                  <h4 className="text-base font-extrabold text-emerald-800">صحتين وعافية يا باشا! 🥳</h4>
                  <p className="text-xs text-emerald-700 leading-normal">
                    نتمنى أن تكون لخبطيطة وحلويات دبي ووافل السعادة من تو تري قد نالت إعجابك! يسعدنا جداً خدمتك دائماً في العاشر من رمضان.
                  </p>
                  <button
                    onClick={handleResetOrderTracker}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-full transition w-full shadow-sm"
                  >
                    بدء طلب جديد وتصفح الكافيه
                  </button>
                </div>
              )}

              {trackerStep < 4 && (
                <div className="text-center pt-2 bg-brand-cream/40 p-4 rounded-xl border border-brand-teal/10 flex items-center gap-3 justify-center">
                  <Timer className="w-5 h-5 text-brand-teal animate-spin" />
                  <span className="text-xs font-extrabold text-neutral-600">
                    جاري التحديث الذكي والتحضير الفوري... الرجاء الانتظار
                  </span>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Product list block */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-80 text-center space-y-4">
                    <span className="text-5xl">🧇</span>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-neutral-800">سلتك خالية من حلويات تو تري</h4>
                      <p className="text-xs text-neutral-500">أضف بعض الوافل، الكريب أو أصناف دبي الفاخرة للاستمتاع بوقتك!</p>
                    </div>
                  </div>
                ) : (
                  cart.map((ci) => {
                    const opts = ci.options;
                    return (
                      <div 
                        key={ci.cartId}
                        className="bg-[#faf7f2]/50 p-3 rounded-2xl border border-neutral-100 flex gap-3 relative hover:border-brand-teal/10 active:bg-neutral-50"
                      >
                        {/* Image */}
                        <img 
                          src={ci.item.image} 
                          alt={ci.item.arabicName} 
                          className="w-16 h-16 object-cover rounded-xl bg-neutral-100 shadow-xs flex-shrink-0"
                        />
                        {/* Info */}
                        <div className="flex-1 space-y-1">
                          <h4 className="text-sm font-extrabold text-neutral-800">{ci.item.arabicName}</h4>
                          
                          {/* Selections text */}
                          {(opts.chocolateType || opts.addIceCream || opts.extraCream || opts.extraNuts) && (
                            <div className="flex flex-wrap gap-1 text-[10px] text-neutral-500 bg-white/60 p-1.5 rounded-lg border border-neutral-150">
                              {opts.chocolateType && (
                                <span className="bg-brand-pink/5 text-brand-pink font-bold px-1 rounded">
                                  صوص {opts.chocolateType}
                                </span>
                              )}
                              {opts.addIceCream && <span className="bg-brand-teal/5 text-brand-teal font-bold px-1 rounded">+آيس كريم</span>}
                              {opts.extraCream && <span className="bg-amber-500/5 text-amber-700 font-bold px-1 rounded">+قشطة</span>}
                              {opts.extraNuts && <span className="bg-emerald-500/5 text-emerald-800 font-bold px-1 rounded">+مكسرات</span>}
                            </div>
                          )}

                          {opts.notes && (
                            <p className="text-[10px] text-neutral-500 italic flex items-center gap-1.5 pt-0.5">
                              <MessageSquare className="w-3 h-3 text-neutral-400" />
                              <span>علّقت: {opts.notes}</span>
                            </p>
                          )}

                          <div className="flex items-center justify-between pt-1">
                            <span className="text-brand-pink text-sm font-black font-mono">{ci.totalPrice} ج.م</span>
                            
                            {/* Quantity controller */}
                            <div className="flex items-center border border-neutral-200 rounded-full bg-white px-2 py-0.5">
                              <button 
                                onClick={() => onUpdateQuantity(ci.cartId, ci.quantity - 1)}
                                className="text-xs text-neutral-500 font-black px-1.5"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-extrabold w-5 text-center">{ci.quantity}</span>
                              <button 
                                onClick={() => onUpdateQuantity(ci.cartId, ci.quantity + 1)}
                                className="text-xs text-neutral-500 font-black px-1.5"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button 
                          onClick={() => onRemoveItem(ci.cartId)}
                          className="absolute top-2 left-2 text-neutral-400 hover:text-red-500 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Order Delivery Information Form Context */}
              {cart.length > 0 && (
                <form onSubmit={handlePlaceOrder} className="bg-neutral-50 border-t border-neutral-200 p-5 space-y-4 flex-shrink-0">
                  <div className="text-xs font-extrabold text-neutral-500 uppercase tracking-widest">
                    شحن وتأكيد الطلب السريع بالعاشر
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDeliveryMethodChange('delivery')}
                      className={`py-2 px-3 rounded-xl border text-xs font-extrabold text-center transition ${
                        customer.deliveryMethod === "delivery"
                          ? "bg-brand-teal text-white border-brand-teal"
                          : "bg-white text-neutral-600 border-neutral-300"
                      }`}
                    >
                      🚀 دليفري للمنزل (+15ج.م)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeliveryMethodChange('takeaway')}
                      className={`py-2 px-3 rounded-xl border text-xs font-extrabold text-center transition ${
                        customer.deliveryMethod === "takeaway"
                          ? "bg-brand-teal text-white border-brand-teal"
                          : "bg-white text-neutral-600 border-neutral-300"
                      }`}
                    >
                      🚶‍♂️ استلام سفري من الفرع
                    </button>
                  </div>

                  {/* Customer Information */}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700 block">عبد الله/فنان (الاسم الكريم):</label>
                      <input 
                        type="text" 
                        name="name"
                        value={customer.name}
                        onChange={handleInputChange}
                        required
                        placeholder="اكتب اسمك لتجهيز الطلب باسمك"
                        className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-brand-teal"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700 block">رقم هاتفك (واتساب لتنسيق السائق):</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={customer.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="مثال: 01150xxxxx"
                        className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-brand-teal font-mono text-right"
                      />
                    </div>

                    {customer.deliveryMethod === "delivery" && (
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-neutral-700 block">المجاورة/المنطقة بالعاشر:</label>
                          <select 
                            name="neighborhood"
                            value={customer.neighborhood}
                            onChange={handleInputChange}
                            className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-brand-teal block"
                          >
                            {TENTH_NEIGHBORHOODS.map((nh, i) => (
                              <option key={i} value={nh}>{nh}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-neutral-700 block">تفاصيل العنوان بالتفصيل (عمارة، شارع، شقة):</label>
                          <input 
                            type="text" 
                            name="addressDetails"
                            value={customer.addressDetails}
                            onChange={handleInputChange}
                            required
                            placeholder="مثال: عمارة ١٠، بجوار صيدلية النور، المجاورة السابعة"
                            className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-brand-teal"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Summary Block and Dispatch Button */}
                  <div className="border-t border-neutral-200/80 pt-3 space-y-1.5 font-sans">
                    <div className="flex justify-between text-neutral-500 text-xs font-medium">
                      <span>قيمة طلبات المنيو:</span>
                      <span className="font-mono">{subtotal} ج.م</span>
                    </div>
                    {customer.deliveryMethod === "delivery" && (
                      <div className="flex justify-between text-neutral-500 text-xs font-medium">
                        <span>قيمة خدمة التوصيل بالعاشر:</span>
                        <span className="font-mono">15 ج.م</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-850 font-black text-sm pt-1 hover:text-brand-pink transition">
                      <span>إجمالي الحساب الإجمالي:</span>
                      <span className="font-mono text-brand-pink text-base">{grandTotal} ج.م</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl transition text-xs sm:text-sm flex items-center justify-center gap-2 group shadow-md"
                  >
                    <Send className="w-4 h-4 text-white group-hover:translate-x-[-4px] transition-transform" />
                    <span>إرسال وتأكيد الطلب الفوري عبر واتساب 💬</span>
                  </button>
                </form>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}

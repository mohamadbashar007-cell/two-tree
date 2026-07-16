/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import MenuSelector from "./components/MenuSelector";
import CardItem from "./components/CardItem";
import CustomizationModal from "./components/CustomizationModal";
import CartDrawer from "./components/CartDrawer";
import AssistantChat from "./components/AssistantChat";
import { MENU_ITEMS } from "./data/menu";
import { MenuItem, MenuCategory, CartItem, CartItemOption } from "./types";
import { ShoppingCart, Compass, Search, Instagram, Phone, Trees, Heart, MapPin, Sparkles } from "lucide-react";

export default function App() {
  // Application State
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>(MenuCategory.DUBAI);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Persistent cart via localStorage (highly recommended for local UX)
  useEffect(() => {
    const savedCart = localStorage.getItem("twotree_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("twotree_cart", JSON.stringify(updatedCart));
  };

  // Cart operations
  const handleAddToCart = (item: MenuItem, quantity: number, options: CartItemOption) => {
    // Generate unique cart item ID based on chosen details/add-ons to prevent conflicts
    const optionKey = `${item.id}-${options.chocolateType || ""}-${options.addIceCream ? "ice" : ""}-${
      options.extraCream ? "cream" : ""
    }-${options.extraNuts ? "nuts" : ""}-${options.notes || ""}`;

    const existingIndex = cart.findIndex((ci) => ci.cartId === optionKey);
    
    // Pricing multiplier calculation
    const extraPrice = (options.addIceCream ? 25 : 0) + (options.extraCream ? 20 : 0) + (options.extraNuts ? 15 : 0);
    const unitPrice = item.price + extraPrice;
    
    if (existingIndex > -1) {
      const updated = [...cart];
      const newQty = updated[existingIndex].quantity + quantity;
      updated[existingIndex].quantity = newQty;
      updated[existingIndex].totalPrice = newQty * unitPrice;
      saveCartToStorage(updated);
    } else {
      const newCartItem: CartItem = {
        cartId: optionKey,
        item,
        quantity,
        options,
        totalPrice: quantity * unitPrice
      };
      saveCartToStorage([...cart, newCartItem]);
    }

    // Toggle open the cart drawer to show items immediately!
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(cartId);
      return;
    }
    const updated = cart.map((ci) => {
      if (ci.cartId === cartId) {
        const extraPrice = (ci.options.addIceCream ? 25 : 0) + (ci.options.extraCream ? 20 : 0) + (ci.options.extraNuts ? 15 : 0);
        const unitPrice = ci.item.price + extraPrice;
        return {
          ...ci,
          quantity,
          totalPrice: quantity * unitPrice,
        };
      }
      return ci;
    });
    saveCartToStorage(updated);
  };

  const handleRemoveCartItem = (cartId: string) => {
    const filtered = cart.filter((ci) => ci.cartId !== cartId);
    saveCartToStorage(filtered);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  // Filter items based on chosen category and search text query
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = item.category === selectedCategory;
    const matchesSearch = 
      item.arabicName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.arabicDescription && item.arabicDescription.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return searchQuery ? matchesSearch : matchesCategory;
  });

  const cartItemsCount = cart.reduce((acc, ci) => acc + ci.quantity, 0);
  const cartTotalPrice = cart.reduce((acc, ci) => acc + ci.totalPrice, 0);

  return (
    <div className="min-h-screen bg-[#faf7f2] font-sans antialiased text-neutral-800 selection:bg-brand-teal/20 selection:text-brand-teal" dir="rtl">
      
      {/* Top Floating Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-teal/10 shadow-xs px-4 py-3 select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-[#52b2b2] text-white p-2 rounded-2xl shadow-sm group-hover:rotate-12 transition duration-300">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-lg font-black text-brand-pink tracking-tight leading-none">Two Tree</span>
              <span className="text-[9px] font-extrabold text-[#52b2b2] block tracking-widest leading-none uppercase">Sweet Time</span>
            </div>
          </div>

          {/* Search Input Bar (Desktop helper) */}
          <div className="relative max-w-xs w-full hidden md:block">
            <input
              type="text"
              placeholder="ابحث بالاسم أو المكونات (مثال: أوريو, بستاشيو)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs w-full pl-3 pr-8 py-2 border border-neutral-200 focus:outline text-neutral-700 bg-neutral-50 focus:bg-white focus:border-brand-teal rounded-full"
            />
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-2.5" />
          </div>

          {/* Cart triggers */}
          <button
            onClick={() => setIsCartOpen(true)}
            id="navbar-cart-trigger"
            className="relative bg-brand-pink/10 hover:bg-brand-pink text-brand-pink hover:text-white px-4 py-2 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 transition duration-300 transform active:scale-95 shadow-2xs select-none cursor-pointer border border-brand-pink/20 hover:border-brand-pink"
          >
            <ShoppingCart className="w-4 h-4 animate-pulse" />
            <span className="hidden sm:inline">سلة الطلبات</span>
            {cartItemsCount > 0 ? (
              <span className="bg-brand-pink text-white hover:bg-white hover:text-brand-pink text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center font-mono animate-bounce border border-white">
                {cartItemsCount}
              </span>
            ) : (
              <span className="text-[10px] opacity-80">(0)</span>
            )}
            {cartTotalPrice > 0 && (
              <span className="border-r border-brand-pink/30 hover:border-white/30 pr-2 font-mono font-black">
                {cartTotalPrice} ج.م
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Header banner Section */}
      <Header />

      {/* Category selector rail (Sticky top-12 underneath navbar) */}
      <div className="sticky top-[53px] z-40">
        <MenuSelector 
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSearchQuery(""); // Clear search to show filtered category items
            setSelectedCategory(cat);
          }}
        />
      </div>

      {/* Main product area */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        
        {/* Mobile Search input helper */}
        <div className="relative w-full max-w-md mx-auto mb-8 block md:hidden">
          <input
            type="text"
            placeholder="ابحث بالمنيو (مثال: لخبطيطة، بستاشيو، كريب)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-xs w-full pl-3 pr-9 py-3 border border-neutral-200 focus:outline text-neutral-700 bg-white focus:border-brand-teal rounded-2xl shadow-3xs"
          />
          <Search className="w-4 h-4 text-neutral-400 absolute right-3.5 top-3.5" />
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-8 border-b border-brand-teal/15 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-3 w-3 rounded-full bg-[#52b2b2] animate-ping" />
            <span className="flex h-3 w-3 rounded-full bg-[#52b2b2]" />
            <h2 className="text-xl sm:text-2xl font-black text-neutral-800">
              {searchQuery ? `نتائج البحث عن (${searchQuery})` : selectedCategory}
            </h2>
          </div>
          <span className="text-xs font-bold text-neutral-450 bg-brand-cream border border-brand-teal/20 px-3 py-1 rounded-full flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink fill-brand-pink animate-spin" />
            <span>حلويات طازجة ومعدة للطلب</span>
          </span>
        </div>

        {/* Grid display items */}
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 bg-white rounded-3xl border border-neutral-100 p-8 shadow-3xs">
            <span className="text-5xl">🥺</span>
            <div className="space-y-1 max-w-md">
              <h4 className="font-extrabold text-neutral-800 text-lg">لم نعثر على هذا الصنف!</h4>
              <p className="text-xs text-neutral-500">
                جرب البحث بكلمة أخرى أو تصفح التصنيفات الغنية من الشريط العلوي ككريب دبي أو لخبطيطة السحرية.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(MenuCategory.DUBAI);
              }}
              className="mt-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-extrabold text-xs px-5 py-2.5 rounded-full transition shadow-sm"
            >
              عرض لستة أصناف دبي الشهيرة
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <CardItem
                key={item.id}
                item={item}
                onSelect={(itm) => setCustomizingItem(itm)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Styled Brand Footer in Arabic */}
      <footer className="bg-neutral-900 text-neutral-400 mt-20 border-t-4 border-brand-pink py-12" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Col 1: Brand details and hours */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="bg-[#52b2b2] text-white p-2 rounded-xl">
                <Trees className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-lg font-black tracking-wider text-white">Two Tree Sweet Time</span>
            </div>
            <p className="text-xs leading-relaxed font-medium">
              أرق وألذ كافيه في مدينة العاشر من رمضان لصناعة حلويات الوافل والكريب، بجانب اختراعاتنا المسلية ومنيو دبي الغني بالبستاشيو والكرسبي كنافة.
            </p>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-pink" />
                <span className="font-mono">+20 122 233 4455</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-teal" />
                <span>فرع الأردنية، الممشى التجاري بجوار صيدناوي، العاشر من رمضان</span>
              </div>
            </div>
          </div>

          {/* Col 2: Tenth neighborhoods fast delivery callouts */}
          <div className="space-y-3.5">
            <h4 className="text-white text-sm font-extrabold flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-brand-pink fill-brand-pink" />
              مناطق توصيل الدليفري السريع بالعاشر:
            </h4>
            <p className="text-xs leading-relaxed">
              نوفر خدمة دليفري مجهزة وحرارية لجميع الأحياء والمجاورات لضمان وصول الوافل والكريب مقرمشاً وغرقاناً بالصوصات:
            </p>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
              {["المجاورة الأولى", "السابعة", "صيدناوي", "إسكان الشباب", "المجاورة ٢٤", "المتميز", "ابني بيتك", "غرب سوميد"].map((loc, idx) => (
                <span key={idx} className="bg-neutral-800 text-neutral-300 px-2 py-1 rounded-md border border-neutral-700/50">
                  {loc} 🚀
                </span>
              ))}
            </div>
          </div>

          {/* Col 3: Social & App credentials */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-extrabold">تابع أوقاتنا السعيدة 📸</h4>
            <p className="text-xs leading-relaxed">
              تابع حسابنا على إنستجرام وفيسبوك لتشاهد استعراضات طاجن الوافل الناري، وأحدث العروض والعلب العائلية السعيدة!
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="bg-neutral-800 hover:bg-[#ea5e9c]/20 hover:text-[#ea5e9c] p-2.5 rounded-full transition text-neutral-300 border border-neutral-700 hover:border-[#ea5e9c]"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="tel:+2010203040" 
                className="bg-neutral-800 hover:bg-[#52b2b2]/20 hover:text-[#52b2b2] p-2.5 rounded-full transition text-neutral-300 border border-neutral-700 hover:border-[#52b2b2]"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
            <div className="text-[10px] text-neutral-500 flex items-center gap-1">
              <span>جميع الحقوق محفوظة للكافيه © ٢٠٢٦</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span>صنع بحب لزبائن العاشر من رمضان</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Smart AI Chatbot assistent overlay Widget */}
      <AssistantChat />

      {/* Custom item customization pop-up Modal */}
      {customizingItem && (
        <CustomizationModal
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Right slid-in shopping Cart review and checkout drawer overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  arabicName: string;
  price: number;
  category: string;
  arabicDescription?: string;
  isSpecial?: boolean;
  image?: string;
  tags?: string[]; // e.g. ["الأكثر_طلباً", "جديد_دبي", "قنبلة"]
}

export interface CartItemOption {
  chocolateType?: 'milk' | 'white' | 'dark' | 'lotus' | 'pistachio' | 'mix' | '';
  addIceCream?: boolean;
  extraCream?: boolean;
  extraNuts?: boolean;
  notes?: string;
}

export interface CartItem {
  cartId: string; // unique cart ID combining item ID and options
  item: MenuItem;
  quantity: number;
  options: CartItemOption;
  totalPrice: number;
}

export interface OrderDetails {
  name: string;
  phone: string;
  deliveryMethod: 'delivery' | 'takeaway';
  neighborhood: string; // Tenth of Ramadan neighborhoods
  addressDetails: string;
  notes?: string;
}

export enum MenuCategory {
  DUBAI = "أصناف دبي (البيستاشيو)",
  LA5BTETAA = "لخبطيطة السحرية",
  BREAKFAST = "الفطور (Breakfast)",
  CROISSANT = "كرواسون & بوكس العيلة",
  WAFFLES = "الوافل (Waffles)",
  CREPES = "الكريب (Crepes)",
  PANCAKES = "البان كيك (Pancakes)",
  FONDANT = "فوندان كيك",
  FRUIT_SALAD = "سلطة الفواكه",
  SPECIAL_FRUITS = "فواكه مميزة (Ashaty)",
  MILKSHAKES = "ميلك شيك (Milkshake)",
  COCKTAILS = "الكوكتيلات (Cocktails)",
  SMOOTHIES = "السموذي (Smoothie)",
  JUICES = "العصائر والمشروبات",
  ICED_COFFEE = "القهوة المثلجة",
  HOT_DRINKS = "المشروبات الساخنة",
  ICE_CREAM = "الآيس كريم"
}

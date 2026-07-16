import { MenuItem, MenuCategory } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // ==================== أصناف دبي ====================
  {
    id: "dubai-bomb",
    name: "Bomb Dubai",
    arabicName: "بومب دبي",
    price: 160,
    category: MenuCategory.DUBAI,
    arabicDescription: "سلطة الفواكه الغنية مع القشطة الطازجة، الكريمة، الكنافة المقرمشة، مكس البستاشيو وصوص الشوكولاتة الداكنة والبستاشيو الفاخر",
    isSpecial: true,
    tags: ["جديد 🔥", "بيستاشيو 💚", "الأكثر طلباً 🌟"],
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-heba-cake",
    name: "Heba Dubai Cake",
    arabicName: "كيك هبة دبي",
    price: 150,
    category: MenuCategory.DUBAI,
    arabicDescription: "كيك شوكولاتة فوندانت غني مع حشوة الكنافة المقرمشة والبستاشيو، مغطى بالكامل بصوص الشوكولاتة الغامقة وصوص الفستق الحلبي",
    isSpecial: true,
    tags: ["جديد 🔥", "بيستاشيو 💚"],
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-pancake",
    name: "Pancake Dubai",
    arabicName: "بان كيك دبي",
    price: 110,
    category: MenuCategory.DUBAI,
    arabicDescription: "قطعتين من البان كيك الذهبي الهش، محشوة ومغطاه بالكنافة المقرمشة، صوص البستاشيو الكريمي، وشوكولاتة بلجيكية فاخرة",
    tags: ["جديد 🔥"],
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-mini-pancake",
    name: "Mini Pancake Dubai",
    arabicName: "ميني بان كيك دبي",
    price: 120,
    category: MenuCategory.DUBAI,
    arabicDescription: "12 قطعة من ميني بان كيك اللذيذة مغطاة بالكنافة الذهبية الغنية، البستاشيو المطحون، وصوص الشوكولاتة اللذيذ والدسم",
    tags: ["مشاركة 👥", "جديد 🔥"],
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-waffle",
    name: "Dubai Waffle",
    arabicName: "وافل دبي",
    price: 120,
    category: MenuCategory.DUBAI,
    arabicDescription: "وافل بلجيكي مقرمش محشو ومغطى بالكنافة المقرمشة الذهبية، الكاجو، البستاشيو وصوص الفستق الغني مع الشوكولاتة",
    tags: ["جديد 🔥", "مقرمش 🤤"],
    image: "https://images.unsplash.com/photo-1562376502-6f769499c886?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-witch",
    name: "Witch Dubai",
    arabicName: "ويتش دبي",
    price: 150,
    category: MenuCategory.DUBAI,
    arabicDescription: "ساندوتش وافل ويتش محشو بالفواكه الطازجة المشكلة، الكنافة المحمصة، دبل بستاشيو وشوكولاتة بلجيكية غنية",
    isSpecial: true,
    tags: ["جديد 🔥", "قنبلة فواكه 🍓"],
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-fish",
    name: "Dubai Fish",
    arabicName: "سمكة دبي",
    price: 120,
    category: MenuCategory.DUBAI,
    arabicDescription: "8 وافلز صغيرة على شكل سمكات ذهبية ممتلئة بشوكولاتة نوتيلا، كنافة مقرمشة، وصوص البستاشيو الغني",
    tags: ["جديد 🔥", "للأطفال والكبار 💖"],
    image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-crepe",
    name: "Dubai Crepe",
    arabicName: "كريب دبي",
    price: 120,
    category: MenuCategory.DUBAI,
    arabicDescription: "كريب فرنسي طازج ورقيق محشو بالكنافة الغنية وزبدة البستاشيو الفاخرة، ومغطى بتموجات الشوكولاتة البيضاء والداكنة والفستق",
    tags: ["جديد 🔥"],
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "dubai-two-tree-crepe",
    name: "Two Tree Crepe Dubai",
    arabicName: "تو تري كريب دبي",
    price: 150,
    category: MenuCategory.DUBAI,
    arabicDescription: "الخلطة الملكية من كريب تو تري محشوة بالكامل بكنافة مقرمشة، موز وفراولة طازجة، وصوص البستاشيو الفاخر وشوكولاتة الحليب المميزة",
    isSpecial: true,
    tags: ["جديد 🔥", "توصية الشيف ⭐"],
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== لخبطيطة ====================
  {
    id: "la5btetaa",
    name: "La5btetaa",
    arabicName: "لخبطيطة تو تري",
    price: 100,
    category: MenuCategory.LA5BTETAA,
    arabicDescription: "طبق السعادة والسر الخاص بنا! شوكلت كيك غرقانة ومتسقية بالحليب الساخن، مع قطع وافل بلجيكي، فيتوتشيني كريب رقيق، غرقان بـ ٣ أنواع شوكولاتة (شوكولاتة بالحليب، شوكولاتة بيضاء، لوتس دافئ) ومزين بشوكلت شيبس مقرمش",
    isSpecial: true,
    tags: ["توقيع كافيه تو تري 👑", "غرقان شوكولاتة 🍫", "الأكثر مبيعاً 🏆"],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الفطور ====================
  {
    id: "breakfast-two-tree",
    name: "Two Tree Breakfast",
    arabicName: "فطور تو تري المتكامل",
    price: 120,
    category: MenuCategory.BREAKFAST,
    arabicDescription: "فطور فريدين متكامل: بيض أومليت طازج، جبنة رومي، جبنة مثلثات، لبنة كريمية، مسبحة شامية، لانشون فراخ ولحمة، جبنة شلل، زيتون مخلل، عسل بالقشطة، شوكولاتة ومربى، مع قطعة وافل دافئة، بان كيك هش، خبز طازج، وكوب شاي ساخن وممتع",
    isSpecial: true,
    tags: ["وجبة كاملة 🍳", "فطار ملوكي 👑"],
    image: "https://images.unsplash.com/photo-1496041870309-78245f2163cd?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الكرواسون وبوكس العيلة ====================
  {
    id: "croissant-mix-cheese",
    name: "Mix Cheese Croissant",
    arabicName: "كرواسون مكس تشيز",
    price: 70,
    category: MenuCategory.CROISSANT,
    arabicDescription: "كرواسون فرنسي هش غني بالزبدة، محشو بمزيج رائع من الأجبان الذائبة مع الطماطم والخيار الطازج",
    tags: ["سناكس 🥐"],
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "croissant-romy",
    name: "Romy Cheese Croissant",
    arabicName: "كرواسون جبن رومي",
    price: 70,
    category: MenuCategory.CROISSANT,
    arabicDescription: "كرواسون بحشوة الجبنة الرومي المصرية الفاخرة المحمصة قليلاً بالداخل مع شرائح الطماطم الطازجة والخيار",
    tags: ["سناكس 🥐"],
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "croissant-jam-cream",
    name: "Jam and Cream Croissant",
    arabicName: "كرواسون قشطة ومربى",
    price: 70,
    category: MenuCategory.CROISSANT,
    arabicDescription: "كرواسون حلو محشي بالقشطة البلدي الغنية مع مربى الفراولة اللذيذة ومزين بقطعة فاكهة طازجة",
    tags: ["حلو 🍓"],
    image: "https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "family-box",
    name: "Family Box",
    arabicName: "بوكس العيلة السعيد",
    price: 400,
    category: MenuCategory.CROISSANT,
    arabicDescription: "علبة ضخمة للمشاركة واللمة الحلوة تحتوي على: فيتوتشيني كريب رائع، سوشي كريب بالموز، كريب سوشي كيك، قطع وافل بلجيكي دافئة، قطع وافل، قطع فواكه طازجة غنية، ويقدم معه 4 صوصات دافئة ممتازة (شوكولاتة الحليب، شوكولاتة بيضاء، كراميل، لوتس مطحون دافئ)",
    isSpecial: true,
    tags: ["للمشاركة 👥", "بوكس العيلة 🎉"],
    image: "https://images.unsplash.com/photo-1571115177098-24ec4209b535?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الوافل ====================
  {
    id: "waffle-wich",
    name: "Wich Waffle",
    arabicName: "ويتش وافل فواكه",
    price: 115,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل على شكل ساندوتش محشو بالفواكه الطازجة المشكلة ومغطى بالكامل بشوكولاتة نوتيلا الغنية",
    tags: ["الأكثر مبيعاً 🧇"],
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-oreo",
    name: "Oreo Waffle",
    arabicName: "اوريو وافل",
    price: 110,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل بلجيكي مغطى بقطع بسكويت الأوريو المطحون وهرم من شوكولاتة نوتيلا والشوكولاتة البيضاء اللذيذة",
    image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-tajin",
    name: "Tajin Waffle (Fire Waffle)",
    arabicName: "طاجن وافل نار",
    price: 115,
    category: MenuCategory.WAFFLES,
    arabicDescription: "طاجن دافئ غني بقطع الوافل اللذيذة وشرائح الموز الناضجة غرقانة بصوص الشوكولاتة الفاخرة وسر التقديم الناري الممتاز",
    tags: ["سبيشيال 🔥"],
    image: "https://images.unsplash.com/photo-1584001311041-3da397d98341?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-stick",
    name: "Waffle Stick",
    arabicName: "وافل ستيك ثنائي",
    price: 50,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل ممتع وسهل التناول على سيخ، مغطى بخطوط متناسقة من شوكولاتة الحليب والشوكولاتة البيضاء المذابة",
    tags: ["خفيف 🍭"],
    image: "https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-ice",
    name: "Ice Waffle",
    arabicName: "وافل آيس كريم",
    price: 110,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل ساخن مقرمش مغطى بصوص الشوكولاتة الدافئ، تعلوه بولة ضخمة من آيس كريم الفانيليا الغني",
    tags: ["منعش ❄️"],
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-lotus",
    name: "Lotus Waffle",
    arabicName: "لوتس وافل بلجيكي",
    price: 95,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل مغطى بكريمة زبدة اللوتس البلجيكية مع رشات سخية من بسكويت اللوتس المقرمش ومسحوق القرفة",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-chocolate",
    name: "Chocolate Waffle",
    arabicName: "شوكولاتة وافل كلاسيك",
    price: 85,
    category: MenuCategory.WAFFLES,
    arabicDescription: "الوافل البلجيكي الذهبي الكلاسيكي مغطى بالكامل بطبقة سميكة ولذيذة من الشوكولاتة البلجيكية الدافئة",
    image: "https://images.unsplash.com/photo-1525203135335-74d272fc8d9c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-caramel",
    name: "Caramel Waffle",
    arabicName: "وافل كراميل دافئ",
    price: 95,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل ذهبي هش مغطى بخطوط متقاطعة من صوص الكراميل الكريمي الغني والشوكولاتة البيضاء الناعمة",
    image: "https://images.unsplash.com/photo-1546964112-9c3f0bca7b8a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-castle",
    name: "Castle Waffle",
    arabicName: "كاسل وافل الأصلي",
    price: 130,
    category: MenuCategory.WAFFLES,
    arabicDescription: "قلعة السعادة! وافل مغطى بأربع قطع شوكولاتة فاخرة ومختلفة (بستاشيو، نوتيلا، شوكولاتة بيضاء، لوتس) لنكهات تأخذك في عالم آخر",
    tags: ["سبيشيال 👑", "٤ نكهات 🎉"],
    image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "waffle-bomb",
    name: "Bomb Waffle",
    arabicName: "بومب وافل قنبلة",
    price: 130,
    category: MenuCategory.WAFFLES,
    arabicDescription: "وافل ملكي محشو ومغطى بالقشطة البلدية الطازجة، قطع فواكه متنوعة، وشوكولاتة بلجيكية دافئة",
    tags: ["دسم ولذيذ 🤤"],
    image: "https://images.unsplash.com/photo-1598214813590-c6460613dc0a?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الكريب ====================
  {
    id: "crepe-chocolate",
    name: "Chocolate Crepe",
    arabicName: "كريب شوكولاتة كلاسيك",
    price: 85,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب فرنسي دافئ مغطى بالشوكولاتة البلجيكية الفاخرة الموزعة بفن وتناسق",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-pillow",
    name: "Pillow Crepe",
    arabicName: "بيلو كريب (الوسادة)",
    price: 120,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب على شكل وسادة ممتلئة ودافئة، محشو بالداخل بقطع الموز وقشطة بلدي طازجة مغطاة بصوص الشوكولاتة البلجيكية الممتعة",
    tags: ["حشوة ممتازة ⭐"],
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-two-tree",
    name: "Two Tree Crepe",
    arabicName: "تو تري كريب بالفواكه",
    price: 115,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب كلاسيكي رقيق مغطى بتشكيلة من الفواكه الاستوائية والمحلية، مغمور بالشوكولاتة بالحليب والشوكولاتة البيضاء",
    tags: ["منعش ولذيذ 🍓"],
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-pouch",
    name: "Pouch Crepe",
    arabicName: "بقجة كريب السعادة",
    price: 125,
    category: MenuCategory.CREPES,
    arabicDescription: "يقدم مع الاستعراض المميز! كريب على شكل بقجة محشو بالفواكه الطازجة المشكلة والقشطة البلدي الغنية ومغطى بالشوكولاتة الساخنة والمكسرات",
    tags: ["استعراضي 🎉"],
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-lotus",
    name: "Lotus Crepe",
    arabicName: "لوتس كريب رول",
    price: 100,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب فرنسي طازج مطوي بعناية ومغطى بزبدة بسكويت اللوتس المذابة الفاخرة ورذاذ من البسكويت البلجيكي المطحون",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-crispy",
    name: "Crispy Crepe",
    arabicName: "كرسبي كريب بارد",
    price: 120,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب كرسبي فريد ومميز محشو ببولة آيس كريم فانيليا ورقاقات الكرسبي المقرمشة، غرقان بمزيج الشوكولاتة وخطوط الكاكاو",
    tags: ["بارد ومقرمش ❄️"],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-club",
    name: "Crepe Club",
    arabicName: "كريب كلوب الفاخر",
    price: 135,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب فرنسي محشو بخلطة مذهلة من القشطة البلدي، شرائح الكيوي، التفاح، الموز، رشة قرفة دافئة، غرقان في الشوكولاتة البلجيكية اللذيذة",
    tags: ["خلطة غنية 🍓"],
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-sushi",
    name: "Sushi Crepe (14 Pcs)",
    arabicName: "سوشي كريب بالموز",
    price: 125,
    category: MenuCategory.CREPES,
    arabicDescription: "رول كريب مقطع على شكل قطع سوشي يابانية (يكفي لـ 14 قطعة دائرية ممتعة) محشو بالموز الطازج والبلجيك شوكلت الغنية",
    tags: ["مشاركة 👥", "ممتع للأكل 🥢"],
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-fettuccine",
    name: "Fettuccine Crepe",
    arabicName: "فيتوتشيني كريب الأصلي",
    price: 130,
    category: MenuCategory.CREPES,
    arabicDescription: "يقدم مع الاستعراض الساخن! كريب رقيق جداً مقطع على هيئة شرائح النودلز الإيطالية غرقان في دوش من الشوكولاتة الدافئة مع بولة ايس كريم كبيرة",
    tags: ["الأكثر تميزاً ⭐"],
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-oreo",
    name: "Oreo Crepe",
    arabicName: "اوريو كريب شوكولاتة",
    price: 120,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب دافئ مع كمية ضخمة من بسكويت الأوريو المطحون المقرمش، مغمور بالشوكولاتة الغامقة والبيضاء المذابة",
    image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "crepe-caramel",
    name: "Caramel Crepe",
    arabicName: "كريب كراميل كلاسيك",
    price: 100,
    category: MenuCategory.CREPES,
    arabicDescription: "كريب رقيق وخفيف مغطى بخطوط متقاطعة رائعة من الكراميل اللذيذ الدافئ والشوكولاتة البيضاء السكرية",
    image: "https://images.unsplash.com/photo-1546964112-9c3f0bca7b8a?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== البان كيك ====================
  {
    id: "pancake-honey-cream",
    name: "Honey and Cream Pancake",
    arabicName: "بان كيك عسل وقشطة",
    price: 95,
    category: MenuCategory.PANCAKES,
    arabicDescription: "قطعتين من البان كيك الذهبي الهش محشوة بالقشطة البلدي الطبيعية ومغمورة بالعسل الطبيعي النقي",
    tags: ["طبيعي ومغذي 🍯"],
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pancake-chocolate",
    name: "Chocolate Pancake",
    arabicName: "شوكولاتة بان كيك ثنائي",
    price: 80,
    category: MenuCategory.PANCAKES,
    arabicDescription: "قطعتين مذهلتين من البان كيك مغطاة بالكامل بصوص الشوكولاتة الناعمة والدافئة",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pancake-mini-12",
    name: "Mini Pancake (12 Pcs)",
    arabicName: "ميني بان كيك (12 قطعة)",
    price: 90,
    category: MenuCategory.PANCAKES,
    arabicDescription: "12 قطعة صغيرة من ميني بان كيك مدهشة وشهية غارقة بصوصات الشوكولاتة المنوعة لمذاق لا ينسى باللمة",
    tags: ["مشاركة 👥"],
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pancake-mini-6",
    name: "Mini Pancake (6 Pcs)",
    arabicName: "ميني بان كيك (6 قطع)",
    price: 60,
    category: MenuCategory.PANCAKES,
    arabicDescription: "6 قطع ميني بان كيك سريعة وممتازة مغطاة بالشوكولاتة للتسالي اللذيذة",
    tags: ["خفيف 🍭"],
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== سلطة الفواكه ====================
  {
    id: "fruit-salad-bomb",
    name: "Bomb Fruit Salad",
    arabicName: "بومب سلطة فواكه",
    price: 150,
    category: MenuCategory.FRUIT_SALAD,
    arabicDescription: "سلطة فواكه طبيعية مشكلة غنية بالقشطة البلدي الثقيلة، الكريمة، الشوكولاتة البلجيكية، وقطرات اللبن المكثف المحلى",
    tags: ["دسم مميز 🤤", "قنبلة 💣"],
    image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "fruit-salad-original",
    name: "Original Fruit Salad",
    arabicName: "سلطة فواكه أوريجينال",
    price: 120,
    category: MenuCategory.FRUIT_SALAD,
    arabicDescription: "طبق كلاسيكي من قطع الفواكه الطازجة والموسمية المشكلة مع الكريمة المخفوقة الغنية",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "fruit-salad-chocolate",
    name: "Chocolate Fruit Salad",
    arabicName: "سلطة فواكه بالشوكولاتة",
    price: 135,
    category: MenuCategory.FRUIT_SALAD,
    arabicDescription: "قطع الفواكه الطازجة والمقرمشة مغمورة غرق غرق بصوص الشوكولاتة البلجيكية الدافئة الفاخرة مع الكريمة السكرية",
    image: "https://images.unsplash.com/photo-1543157148-f68f2ea22b3b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "fruit-salad-qeshta",
    name: "Qeshta Fruit Salad",
    arabicName: "سلطة فواكه بالقشطة",
    price: 135,
    category: MenuCategory.FRUIT_SALAD,
    arabicDescription: "فواكه طبيعية مشكلة ومفرومة تعلوها طبقة سميكة ولذيذة من القشطة البلدي الطازجة المصفاة مع الكريما",
    tags: ["بلدي أصلي 🇪🇬"],
    image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== فواكه مميزة (Ashaty) ====================
  {
    id: "ashaty-fruit",
    name: "Ashaty Fruit",
    arabicName: "قشاطي فواكه ملوكي",
    price: 140,
    category: MenuCategory.SPECIAL_FRUITS,
    arabicDescription: "قشاطي تو تري الشهيرة: قطع الفواكه الاستوائية والموسمية الغنية بالكريما، القشطة البلدي الفاخرة، صوص الفراولة الطازة واللبن المكثف المحلى المثير",
    tags: ["سبيشيال 👑", "طاقة وحيوية 💪"],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "ashaty-chocolate",
    name: "Ashaty Chocolate",
    arabicName: "قشاطي شوكولاتة دبل",
    price: 140,
    category: MenuCategory.SPECIAL_FRUITS,
    arabicDescription: "قطع الفواكه المشكلة الطازجة مع الكريما المخفوقة وهرم القشطة البلدي الممتازة وصوص الشوكولاتة الساخن واللبن المكثف المحلى",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "ashaty-banana",
    name: "Ashaty Banana",
    arabicName: "قشاطي موز باللبن",
    price: 140,
    category: MenuCategory.SPECIAL_FRUITS,
    arabicDescription: "قطع من الموز الطازج المغذي مع الكريمة الباردة والقشطة البلدي، يصب عليها عصير الموز باللبن المكثف ومخفوق الحليب الممتاز",
    tags: ["موز غني 🍌"],
    image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "ashaty-embrator",
    name: "Embrator",
    arabicName: "الإمبراطور",
    price: 140,
    category: MenuCategory.SPECIAL_FRUITS,
    arabicDescription: "الخلطة الكبرى لعرش الإمبراطورية: قطع الفواكه مع الكريما والقشطة، صوص الفراولة الدسم ومخفوق الفراولة الطبيعي المركز والمنعش",
    tags: ["ملكي 👑"],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "ashaty-tropical",
    name: "Tropical",
    arabicName: "تروبيكال منعش",
    price: 140,
    category: MenuCategory.SPECIAL_FRUITS,
    arabicDescription: "مزيج منعش من استوائيات العالم: قطع فواكه متنوعة، كريما مخفوقة، قشطة، عصير المانجو الثقيل الطبيعي، ومخفوق الفانيليا البارد اللذيذ",
    tags: ["منعش استوائي 🌴"],
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== ميلك شيك ====================
  {
    id: "milkshake-vanilla",
    name: "Vanilla Milkshake",
    arabicName: "فانيليا ميلك شيك",
    price: 90,
    category: MenuCategory.MILKSHAKES,
    arabicDescription: "ميلك شيك بارد سميك ومخفوق جيدا مع آيس كريم فانيليا فائق الجودة والحليب البارد مع كريمة مخفوقة بالأعلى",
    image: "https://images.unsplash.com/photo-1534724962637-251a764bcfd5?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "milkshake-chocolate",
    name: "Chocolate Milkshake",
    arabicName: "شوكولاتة ميلك شيك",
    price: 90,
    category: MenuCategory.MILKSHAKES,
    arabicDescription: "ميلك شيك مخفوق مع آيس كريم شوكولاتة داكنة وحليب كامل الدسم وصوص الكاكاو الغني اللذيذ",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "milkshake-strawberry",
    name: "Strawberry Milkshake",
    arabicName: "فراولة ميلك شيك كلاسيكي",
    price: 90,
    category: MenuCategory.MILKSHAKES,
    arabicDescription: "ميلك شيك فراولة مميز ومنعش مخفوق بالآيس كريم الفراولة اللذيذ مع خطوط صوص التوت بالأرجاء",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "milkshake-blueberry",
    name: "Blueberry Milkshake",
    arabicName: "بلوبيري ميلك شيك دسم",
    price: 90,
    category: MenuCategory.MILKSHAKES,
    arabicDescription: "توت بري منعش مخفوق مع الحليب وآيس كريم الفانيليا الفخم وصوص التوت البري الأزرق اللذيذ",
    image: "https://images.unsplash.com/photo-1534724962637-251a764bcfd5?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "milkshake-oreo",
    name: "Oreo Milkshake",
    arabicName: "اوريو ميلك شيك الشهير",
    price: 90,
    category: MenuCategory.MILKSHAKES,
    arabicDescription: "مخفوق بسكويت أوريو المفضل لدى الجميع مع الحليب، آيس كريم الفانيليا وقطع أوريو مقرمشة مع كريمة من الأعلى والمارشميلو",
    tags: ["الأعلى في التقييم ⭐"],
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "milkshake-lotus",
    name: "Lotus Milkshake",
    arabicName: "لوتس ميلك شيك بلجيكي",
    price: 90,
    category: MenuCategory.MILKSHAKES,
    arabicDescription: "مخفوق بسكويت اللوتس الرهيب مع زبدة اللوتس ومخفوق الحليب اللذيذ وآيس كريم الكراميل",
    image: "https://images.unsplash.com/photo-1534724962637-251a764bcfd5?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الكوكتيلات ====================
  {
    id: "cocktail-banana-strawberry",
    name: "Banana Strawberry Milk",
    arabicName: "كوكتيل موز باللبن والفراولة",
    price: 95,
    category: MenuCategory.COCKTAILS,
    arabicDescription: "المزيج الكلاسيكي المنعش والمغذي من شرائح الموز وحبات الفراولة الطبيعية المخفوقة مع اللبن ومكعبات الثلج",
    image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "cocktail-two-tree",
    name: "Two Tree Cocktail",
    arabicName: "كوكتيل تو تري الأصلي",
    price: 95,
    category: MenuCategory.COCKTAILS,
    arabicDescription: "كوكتيل كافيه الخاص: مزيج منعش غني ومكثف من مكس الفواكه الاستوائية الطازجة المفرومة والمقطعة",
    tags: ["سبيشيال 👑"],
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "cocktail-banana-milk",
    name: "Banana Milk",
    arabicName: "عصير موز باللبن دسم",
    price: 95,
    category: MenuCategory.COCKTAILS,
    arabicDescription: "قطع الموز الكاملة المخفوقة مع اللبن الدسم المثلج، محلى برشة عسل طبيعي خفيفة وسريعة",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "cocktail-dafa",
    name: "Dafa Cocktail",
    arabicName: "كوكتيل دفا الثلاثي",
    price: 95,
    category: MenuCategory.COCKTAILS,
    arabicDescription: "مزيج منعش من ٣ طبقات متناسقة وجميلة: موز نقي، مانجو مصري ثقيل، وفراولة حمراء معسلة وطبيعية",
    tags: ["٣ طبقات 🌈"],
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "cocktail-avocado",
    name: "Honey Cream Avocado",
    arabicName: "أفوكادو بالعسل والقشطة واللوز",
    price: 120,
    category: MenuCategory.COCKTAILS,
    arabicDescription: "أفوكادو مخفوق جيداً دسم وثقيل، تعلوه طبقة من القشطة البلدي الغنية، مغمور بالعسل الطبيعي النقي والمكسرات لمد الجسم بالطاقة الكاملة",
    tags: ["صحي 💪", "طاقة 🔥"],
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "cocktail-mango-kiwi",
    name: "Mango Kiwi",
    arabicName: "كوكتيل مانجو كيوي رائع",
    price: 120,
    category: MenuCategory.COCKTAILS,
    arabicDescription: "المزيج المنعش وغير التقليدي من عصير المانجو الحلوة الثقيلة مع لسعة الكيوي الأخضر الحامض الطبيعي والشرائذ المنعشة",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== المشروبات الساخنة والقهوة ====================
  {
    id: "hot-tea",
    name: "Tea",
    arabicName: "كوب شاي أحمر كلاسيك",
    price: 35,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "الشاي المصري التقليدي الأصيل مخمر ومقدم ساخناً مميزاً في كوب زجاجي بمزاج",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-turkish",
    name: "Turkish Coffee",
    arabicName: "قهوة تركي فاخرة",
    price: 40,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "بن تركي محمص ممتاز مغلي بعناية مطبوخ ببطء مع وش سميك ورائع ورائحة فواحة جداً",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-espresso",
    name: "Espresso",
    arabicName: "اسبريسو مفرد (Single)",
    price: 40,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "شوت اسبريسو مركز غني ومستخلص بعناية من حبوب البن الإيطالية المحمصة بنسبة تركيز عالية للأوقات الصعبة",
    image: "https://images.unsplash.com/photo-1510707513156-47a7260614ab?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-espresso-double",
    name: "Espresso Double",
    arabicName: "اسبريسو دبل مزدوج (Double)",
    price: 65,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "شوتين مركزين من الاسبريسو الثقيل الغني لجرعة إضافية من التركيز والنشاط والروقان",
    image: "https://images.unsplash.com/photo-1510707513156-47a7260614ab?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-cappuccino",
    name: "Cappuccino",
    arabicName: "كابوتشينو كلاسيك إيطالي",
    price: 70,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "اسبريسو منسق مع حليب ساخن ورغوة حليب ناعمة كثيفة غنية ومزينة برذاذ الشوكولاتة والكاكاو بلطف",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-latte",
    name: "Café Latte",
    arabicName: "كافيه لاتيه ناعم",
    price: 70,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "شوت اسبريسو مع كمية وفيرة من الحليب المبخر اللذيذ ورغوة مخملية رقيقة وممتعة جداً",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-spanish",
    name: "Spanish Latte",
    arabicName: "سبانش لاتيه دافئ",
    price: 75,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "اسبريسو فاخر ممزوج مع الحليب المبخر والحليب المكثف المحلى الغني الذي يعطيه طعماً كريمياً معتدل الحلاوة لروقان متكامل",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "hot-two-tree-mocha",
    name: "Two Tree Mocha",
    arabicName: "موكا تو تري المميزة",
    price: 75,
    category: MenuCategory.HOT_DRINKS,
    arabicDescription: "مزج ملكي دافئ يجمع بين الشوكولاتة الفاخرة الخاصة بتو تري وشوت اسبريسو غني مع الحليب ورغوة مذهلة",
    tags: ["سبيشيال 👑"],
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الأيس كوفي ====================
  {
    id: "iced-spanish-latte",
    name: "Iced Spanish Latte",
    arabicName: "ايس سبانش لاتيه",
    price: 85,
    category: MenuCategory.ICED_COFFEE,
    arabicDescription: "اسبريسو بارد مستخلص وممزوج مع حليب مكثف محلى كريمي، لبن باريد ومكعبات ثلج منعشة ليرطب قلبك بالصيف",
    tags: ["منعش جداً ❄️", "الأكثر مبيعاً 🏆"],
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "iced-two-tree-mocha",
    name: "Two Tree Ice Mocha",
    arabicName: "تو تري ايس موكا",
    price: 85,
    category: MenuCategory.ICED_COFFEE,
    arabicDescription: "شوكولاتة تو تري الخاصة المخلوطة مع اسبريسو قوي مركز، لبن بارد مثلج ومكعبات ثلج مع الكريمة والكاكاو الفواح والأكثر رغوة من تو تري",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== فوندان كيك ====================
  {
    id: "fondant-oreo",
    name: "Oreo Fondant Cake",
    arabicName: "اوريو فوندانت كيك مدهر",
    price: 95,
    category: MenuCategory.FONDANT,
    arabicDescription: "كيك الفوندانت الساخن اللذيذ المشهور بحشوته السائلة، مغطى بالكامل بالشوكولاتة البلجيكية وكسيرات بسكويت الأوريو اللذيذ",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600"
  },

  // ==================== الآيس كريم ====================
  {
    id: "icecream-chocolamo",
    name: "Chocolamo",
    arabicName: "شو كولامو دبل شيك",
    price: 110,
    category: MenuCategory.ICE_CREAM,
    arabicDescription: "كوب زجاجي ضخم مليء ببولات آيس كريم الشوكولاتة الداكنة الكثيفة مع الكريمة المخفوقة السكرية ورقائق الشوكولاتة المحمصة الممتازة",
    tags: ["عشاق الشوكولاتة 🍫"],
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600"
  }
];

export const CATEGORIES_LIST = Object.values(MenuCategory);

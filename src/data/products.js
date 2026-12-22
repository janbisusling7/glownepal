// Sample data: the 5 categories and 16 beauty products the shop starts with.
// Prices are in Nepali Rupees (NPR). The admin page can add, edit and delete products later.

export const categories = [
  { key: 'Skincare', zh: '护肤' },
  { key: 'Makeup', zh: '彩妆' },
  { key: 'Hair Care', zh: '护发' },
  { key: 'Body Care', zh: '身体护理' },
  { key: 'Beauty Tools', zh: '美容工具' }
]

export const sampleProducts = [
  {
    id: 1,
    name: 'Hydrating Sunscreen Essence SPF50+ PA++++',
    nameZh: '水感防晒精华 SPF50+',
    brand: 'Lotus Dew',
    category: 'Skincare',
    price: 1450,
    oldPrice: 1650,
    rating: 4.8,
    reviews: 326,
    stock: 40,
    featured: true,
    images: ['/images/skincare.jpg'],
    description:
      'A lightweight, watery sunscreen that protects against UVA and UVB without a white cast. Perfect for daily use under makeup, even in strong mountain sun.',
    howToUse:
      'Apply generously as the last step of your morning skincare, 15 minutes before going out. Reapply every 2–3 hours when outdoors.',
    ingredients:
      'Water, Ethylhexyl Methoxycinnamate, Glycerin, Niacinamide, Centella Asiatica Extract, Hyaluronic Acid, Tocopherol.'
  },
  {
    id: 2,
    name: 'Niacinamide Brightening Face Serum 30ml',
    nameZh: '烟酰胺焕亮精华液',
    brand: 'Jade Petal',
    category: 'Skincare',
    price: 2200,
    rating: 4.7,
    reviews: 214,
    stock: 25,
    featured: true,
    images: ['/images/skincare.jpg'],
    description:
      'A 5% niacinamide serum that helps even out skin tone, fade dark spots and control oil. Gentle enough for everyday use.',
    howToUse:
      'After toner, apply 2–3 drops to the face and pat gently until absorbed. Use morning and night, followed by moisturiser.',
    ingredients:
      'Water, Niacinamide (5%), Glycerin, Butylene Glycol, Sodium Hyaluronate, Panthenol, Allantoin.'
  },
  {
    id: 3,
    name: 'Hyaluronic Acid Moisturising Sheet Masks (10 pcs)',
    nameZh: '玻尿酸补水面膜（10片）',
    brand: 'Lotus Dew',
    category: 'Skincare',
    price: 1100,
    oldPrice: 1300,
    rating: 4.6,
    reviews: 489,
    stock: 60,
    featured: true,
    images: ['/images/skincare.jpg'],
    description:
      'Soft cotton sheet masks soaked in hyaluronic acid essence. Gives tired, dry skin an instant boost of moisture in 15 minutes.',
    howToUse:
      'After cleansing, unfold the mask and place it on your face for 15–20 minutes. Remove and pat the remaining essence into your skin. Use 2–3 times a week.',
    ingredients: 'Water, Glycerin, Sodium Hyaluronate, Trehalose, Aloe Barbadensis Leaf Extract, Allantoin.'
  },
  {
    id: 4,
    name: 'Rice Water Brightening Toner 200ml',
    nameZh: '大米焕亮爽肤水',
    brand: 'Jade Petal',
    category: 'Skincare',
    price: 1250,
    rating: 4.5,
    reviews: 158,
    stock: 35,
    featured: false,
    images: ['/images/skincare.jpg'],
    description:
      'A milky toner made with fermented rice water. Softens the skin and prepares it for serum and moisturiser.',
    howToUse:
      'Pour onto a cotton pad or your palms and press gently onto clean skin, morning and night.',
    ingredients: 'Oryza Sativa (Rice) Water, Glycerin, Galactomyces Ferment Filtrate, Betaine, Panthenol.'
  },
  {
    id: 5,
    name: 'Gentle Cleansing Oil 150ml',
    nameZh: '温和卸妆油',
    brand: 'Lotus Dew',
    category: 'Skincare',
    price: 1700,
    rating: 4.6,
    reviews: 97,
    stock: 20,
    featured: false,
    images: ['/images/skincare.jpg'],
    description:
      'Melts away sunscreen, makeup and waterproof mascara, then rinses off clean without leaving skin tight or greasy.',
    howToUse:
      'Pump 2–3 times onto dry hands and massage over a dry face. Add a little water to emulsify, then rinse. Follow with a foam cleanser.',
    ingredients: 'Caprylic/Capric Triglyceride, Jojoba Seed Oil, Camellia Seed Oil, Polyglyceryl-2 Oleate, Tocopherol.'
  },
  {
    id: 6,
    name: 'Velvet Matte Lipstick – Rose Red',
    nameZh: '丝绒哑光口红 – 玫瑰红',
    brand: 'Peach Blossom',
    category: 'Makeup',
    price: 1250,
    oldPrice: 1450,
    rating: 4.8,
    reviews: 572,
    stock: 50,
    featured: true,
    images: ['/images/makeup.jpg'],
    description:
      'A rich, velvety matte lipstick with full colour in one swipe. Comfortable, long-lasting and does not dry out the lips.',
    howToUse:
      'Apply directly from the bullet, starting at the centre of the lips and moving outwards. For a soft look, dab on with your finger.',
    ingredients: 'Isododecane, Dimethicone, Kaolin, Shea Butter, Vitamin E, Colour pigments (CI 15850, CI 77491).'
  },
  {
    id: 7,
    name: 'Cushion Foundation SPF35 – Natural',
    nameZh: '气垫粉底 SPF35（自然色）',
    brand: 'Peach Blossom',
    category: 'Makeup',
    price: 2650,
    rating: 4.5,
    reviews: 203,
    stock: 18,
    featured: false,
    images: ['/images/makeup.jpg'],
    description:
      'A light, dewy cushion foundation with medium coverage and SPF35. Comes with a refill-ready compact and puff.',
    howToUse:
      'Press the puff gently into the cushion and dab onto the face from the centre outwards. Build up a second layer where needed.',
    ingredients: 'Water, Cyclopentasiloxane, Titanium Dioxide, Glycerin, Niacinamide, Iron Oxides.'
  },
  {
    id: 8,
    name: 'Waterproof Curling Mascara',
    nameZh: '防水卷翘睫毛膏',
    brand: 'Peach Blossom',
    category: 'Makeup',
    price: 950,
    rating: 4.4,
    reviews: 311,
    stock: 45,
    featured: false,
    images: ['/images/makeup.jpg'],
    description:
      'Lifts and holds curl all day. Smudge-proof and waterproof, so it survives humid monsoon days.',
    howToUse:
      'Curl lashes first, then wiggle the brush from the root to the tips. Add a second coat while still wet. Remove with cleansing oil.',
    ingredients: 'Isododecane, Trimethylsiloxysilicate, Beeswax, Carnauba Wax, Iron Oxides (CI 77499).'
  },
  {
    id: 9,
    name: '12-Colour Eyeshadow Palette – Peach Garden',
    nameZh: '十二色眼影盘 – 桃花园',
    brand: 'Peach Blossom',
    category: 'Makeup',
    price: 1850,
    rating: 4.7,
    reviews: 267,
    stock: 22,
    featured: true,
    images: ['/images/makeup.jpg'],
    description:
      'Twelve soft peach, rose and gold shades in matte and shimmer finishes. Easy to blend for both daily and festive looks.',
    howToUse:
      'Use matte shades all over the lid and in the crease, then press a shimmer shade onto the centre of the lid with your fingertip.',
    ingredients: 'Talc, Mica, Magnesium Stearate, Dimethicone, Silica, Colour pigments.'
  },
  {
    id: 10,
    name: 'Ginger Anti-Hair-Fall Shampoo 500ml',
    nameZh: '生姜防脱洗发水',
    brand: 'Silk Cloud',
    category: 'Hair Care',
    price: 1350,
    rating: 4.5,
    reviews: 402,
    stock: 30,
    featured: false,
    images: ['/images/haircare.jpg'],
    description:
      'A warming ginger shampoo that cleans the scalp and helps reduce hair fall caused by breakage.',
    howToUse: 'Massage into wet hair and scalp for 1–2 minutes, then rinse well. Use 3–4 times a week.',
    ingredients: 'Water, Sodium Laureth Sulfate, Zingiber Officinale (Ginger) Root Extract, Panthenol, Polygonum Multiflorum Extract.'
  },
  {
    id: 11,
    name: 'Camellia Hair Repair Oil 80ml',
    nameZh: '山茶花护发精油',
    brand: 'Silk Cloud',
    category: 'Hair Care',
    price: 1150,
    rating: 4.7,
    reviews: 188,
    stock: 28,
    featured: true,
    images: ['/images/haircare.jpg'],
    description:
      'A light, non-greasy hair oil that tames frizz, adds shine and protects ends from heat styling.',
    howToUse: 'Warm 1–2 pumps in your palms and smooth over damp or dry hair, focusing on the ends.',
    ingredients: 'Cyclopentasiloxane, Camellia Japonica Seed Oil, Argan Oil, Dimethiconol, Fragrance.'
  },
  {
    id: 12,
    name: 'Keratin Repair Hair Mask 250g',
    nameZh: '角蛋白修护发膜',
    brand: 'Silk Cloud',
    category: 'Hair Care',
    price: 1250,
    rating: 4.6,
    reviews: 134,
    stock: 26,
    featured: false,
    images: ['/images/haircare.jpg'],
    description:
      'A rich weekly treatment for dry, coloured or damaged hair. Leaves hair soft, smooth and easier to comb.',
    howToUse: 'After shampoo, apply to the lengths of your hair, leave for 5–10 minutes, then rinse.',
    ingredients: 'Water, Cetearyl Alcohol, Hydrolysed Keratin, Shea Butter, Behentrimonium Chloride, Silk Protein.'
  },
  {
    id: 13,
    name: 'Peach Glow Body Lotion 400ml',
    nameZh: '蜜桃亮肤身体乳',
    brand: 'Petal Bath',
    category: 'Body Care',
    price: 1300,
    rating: 4.6,
    reviews: 245,
    stock: 32,
    featured: false,
    images: ['/images/bodycare.jpg'],
    description:
      'A sweet peach-scented body lotion that absorbs quickly and keeps skin soft through dry winter days.',
    howToUse: 'Massage onto the body after showering, while the skin is still slightly damp.',
    ingredients: 'Water, Glycerin, Shea Butter, Niacinamide, Prunus Persica (Peach) Fruit Extract, Fragrance.'
  },
  {
    id: 14,
    name: 'Sea Salt Body Scrub 300g',
    nameZh: '海盐身体磨砂膏',
    brand: 'Petal Bath',
    category: 'Body Care',
    price: 1150,
    rating: 4.4,
    reviews: 119,
    stock: 24,
    featured: false,
    images: ['/images/bodycare.jpg'],
    description:
      'Fine sea salt crystals in a nourishing oil base buff away dry, rough skin on elbows, knees and feet.',
    howToUse: 'On wet skin, massage in circles for 1–2 minutes, then rinse. Use 1–2 times a week.',
    ingredients: 'Sea Salt, Sweet Almond Oil, Coconut Oil, Shea Butter, Vitamin E, Fragrance.'
  },
  {
    id: 15,
    name: 'Rose Quartz Face Roller & Gua Sha Set',
    nameZh: '玫瑰石英滚轮刮痧套装',
    brand: 'Jade Petal',
    category: 'Beauty Tools',
    price: 1600,
    oldPrice: 1900,
    rating: 4.8,
    reviews: 156,
    stock: 15,
    featured: true,
    images: ['/images/bodycare.jpg'],
    description:
      'A natural rose quartz roller and gua sha stone for a relaxing facial massage that helps reduce morning puffiness.',
    howToUse:
      'Apply serum or face oil first. Roll or glide upwards and outwards from the centre of the face, 5 times per area.',
    ingredients: 'Natural rose quartz stone, zinc alloy frame. Comes in a gift box.'
  },
  {
    id: 16,
    name: '10-Piece Makeup Brush Set',
    nameZh: '十件套化妆刷',
    brand: 'Peach Blossom',
    category: 'Beauty Tools',
    price: 1750,
    rating: 4.6,
    reviews: 208,
    stock: 20,
    featured: false,
    images: ['/images/bodycare.jpg'],
    description:
      'Soft synthetic brushes for foundation, powder, blush, eyeshadow and lips, with a pink travel pouch.',
    howToUse:
      'Use the large brushes for face products and the small ones for eyes. Wash with mild shampoo once a week and dry flat.',
    ingredients: 'Synthetic fibre bristles, wooden handles, aluminium ferrules.'
  }
]

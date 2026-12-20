
// ==========================================
// ZOYAS FRAGRANCE — IMPROVED FRONTEND
// ==========================================

const $ = (id) => document.getElementById(id);


// ==========================================
// 1. PRODUCTS
// ==========================================

const products = [

  // NORMAL PERFUMES

  {
    id: 1,
    name: "NOIRÉ VÉLOR",
    category: "Men",
    size: "100ml",
    price: 299,
    tag: "BESTSELLER",
    desc: "A dark and elegant fragrance for the confident modern gentleman.",
    notes: "Black Pepper · Amber · Cedarwood · Musk",
    image: "mens.1.png"
  },
   {
    id: 8,
    name: "VANTHOR",
    category: "Men",
    size: "100ml",
    price: 199,
    tag: "BESTSELLER",
    desc: "A powerful and bold scent that leaves a lasting impression.",
    notes: "Bergamot · Leather · Oud · Vetiver",
    image: "mens.2.png"
  },
    {
    id: 5,
    name: "AUREVAN",
    category: "Men",
    size: "100ml",
    price: 105,
    tag: "BESTSELLER",
    desc: "A warm and luxurious fragrance with a refined royal character.",
    notes: "Saffron · Amber · Sandalwood · Vanilla",
    image: "mens.3.png"
  },
  {
    id: 5,
    name: "SOVRAN",
    category: "Men",
    size: "100ml",
    price: 155,
    tag: "BESTSELLER",
    desc: "A sophisticated fragrance crafted for men who command attention.",
    notes: "Bergamot · Lavender · Tonka Bean · Musk",
    image: "mens.4.png"
  },

  {
    id: 51,
    name: "ÉLVARON",
    category: "Men",
    size: "100ml",
    price: 99,
    tag: "SIGNATURE",
    desc: "A smooth and elegant scent with timeless masculine appeal.",
    notes: "Cardamom · Iris · Cedarwood · Amber",
    image: "mens.5.png"
  },

   {
    id: 52,
    name: "ORVÉN",
    category: "Men",
    size: "100ml",
    price: 80,
    tag: "SIGNATURE",
    desc: "A fresh and refined fragrance for effortless everyday elegance.",
    notes: "Lemon · Neroli · Vetiver · White Musk",
    image: "mens.6.png"
  },

   {
    id: 53,
    name: "OUDÉRAN",
    category: "Men",
    size: "100ml",
    price: 140,
    tag: "SIGNATURE",
    desc: "A deep oriental fragrance with a rich and luxurious presence.",
    notes: "Oud · Rose · Incense · Amber",
    image: "mens.7.png"
  },

  {
    id: 54,
    name: "AMBRÉON",
    category: "Men",
    size: "100ml",
    price: 160,
    tag: "SIGNATURE",
    desc: "A warm and captivating fragrance with irresistible depth.",
    notes: "Amber · Cinnamon · Patchouli · Vanilla",
    image: "mens.8.png"
  },

  {
    id: 55,
    name: "VELQOR",
    category: "Men",
    size: "100ml",
    price: 109,
    tag: "NEW ARRIVAL",
    desc: "A modern and magnetic fragrance with a bold masculine edge.",
    notes: "Grapefruit · Black Pepper · Leather · Musk",
    image: "mens.9.png"
  },

   {
    id: 56,
    name: "AZUREN",
    category: "Men",
    size: "100ml",
    price: 99,
    tag: "NEW ARRIVAL",
    desc: "A refreshing and sophisticated scent inspired by oceanic elegance.",
    notes: "Marine Accord · Bergamot · Lavender · Cedarwood",
    image: "mens.10.png"
  },
  
   {
    id: 57,
    name: "ZAYRÉ",
    category: "Men",
    size: "100ml",
    price: 70,
    tag: "NEW ARRIVAL",
    desc: "A distinctive fragrance combining freshness with timeless luxury.",
    notes: "Mandarin · Pink Pepper · Amber · Sandalwood",
    image: "mens.11.png"
  },

   {
    id: 58,
    name: "DRAEVON",
    category: "Men",
    size: "100ml",
    price: 130,
    tag: "NEW ARRIVAL",
    desc: "An intense and mysterious fragrance for the fearless gentleman.",
    notes: "Black Pepper · Tobacco · Oud · Leather",
    image: "mens.12.png"
  },

  {
    id: 59,
    name: "RAVÉLOR",
    category: "Men",
    size: "100ml",
    price: 89,
    tag: "POPULAR",
    desc: "A rich and charismatic scent with an effortlessly elegant finish.",
    notes: "Apple · Cardamom · Patchouli · Tonka Bean",
    image: "mens.13.png"
  },

  {
    id: 60,
    name: "THÉVOR",
    category: "Men",
    size: "100ml",
    price: 180,
    tag: "POPULAR",
    desc: "A refined and clean fragrance designed for understated sophistication.",
    notes: "Green Tea · Bergamot · Vetiver · Musk",
    image: "mens.14.png"
  },

  {
    id: 61,
    name: "SOLVÉRAN",
    category: "Men",
    size: "100ml",
    price: 160,
    tag: "POPULAR",
    desc: "A radiant and luxurious fragrance with warm golden undertones.",
    notes: "Mandarin · Saffron · Amber · Vanilla",
    image: "mens.15.png"
  },
   {
    id: 62,
    name: "NOXAR",
    category: "Men",
    size: "100ml",
    price: 155,
    tag: "POPULAR",
    desc: "A dark and powerful scent with an unforgettable mysterious character.",
    notes: "Incense · Oud · Black Musk · Patchouli",
    image: "mens.16.png"
  },

  {
    id: 63,
    name: "CAVÉRON",
    category: "Men",
    size: "100ml",
    price: 120,
    tag: "EXCLUSIVE",
    desc: "A confident and polished fragrance with a rich masculine character.",
    notes: "Clary Sage · Leather · Cedarwood · Amber",
    image: "mens.17.png"
  },

  {
    id: 64,
    name: "ALVÉRON",
    category: "Men",
    size: "100ml",
    price: 110,
    tag: "EXCLUSIVE",
    desc: "A smooth and timeless fragrance for the modern sophisticated man.",
    notes: "Bergamot · Geranium · Sandalwood · Musk",
    image: "mens.18.png"
  },

    {
    id: 65,
    name: "ZÉVOR",
    category: "Men",
    size: "100ml",
    price: 105,
    tag: "EXCLUSIVE",
    desc: "A bold and energetic fragrance with a distinctive luxurious trail.",
    notes: "Ginger · Grapefruit · Vetiver · Amber",
    image: "mens.19.png"
  },

   {
    id: 66,
    name: "VÉRANTIS",
    category: "Men",
    size: "100ml",
    price: 79,
    tag: "EXCLUSIVE",
    desc: "An exclusive and elegant fragrance with a deep, memorable finish.",
    notes: "Saffron · Rose · Oud · Sandalwood",
    image: "mens.20.png"
  },


  // ================
  // WOMEN SECTION //
  // ===================

  {
    id: 2,
    name: "ROSE ÉTERNELLE",
    category: "Women",
    size: "80ml",
    price: 249,
    tag: "BESTSELLER",
    desc: "A timeless expression of femininity and romance. Delicate Bulgarian rose blends with luminous fruits and sensual woods.",
    notes: "Bulgarian Rose, Peony, Turkish Rose",
    image: "women.1.png"
  },
  {
    id: 4,
    name: "VELVET BLOSSOM",
    category: "Women",
    size: "75ml",
    price: 110,
    tag: "BESTSELLER",
    desc: "A graceful blend of velvety florals and creamy sweetness. This sophisticated fragrance captures the beauty of blooming.",
    notes: "Magnolia, Orange Blossom, Violet",
    image: "women.2.png"
  },
   {
    id: 7,
    name: "GOLDEN PETALS",
    category: "Women",
    size: "80ml",
    price: 98,
    tag: "BESTSELLER",
    desc: "Inspired by golden sunlight touching delicate petals, this fragrance combines sparkling citrus with elegant white florals.",
    notes: "- Ylang-Ylang, Jasmine, Yellow Freesia",
    image: "women.3.png"
  },

  {
    id: 7,
    name: "BLUSH ROYALE",
    category: "Women",
    size: "80ml",
    price: 120,
    tag: "BESTSELLER",
    desc: "A beautiful fusion of delicate fruits, romantic florals and creamy sophistication. Blush Royale is designed for the woman.",
    notes: "Raspberry, Pink Grapefruit, Peach",
    image: "women.4.png"
  },

  {
    id: 70,
    name: "JASMINE ÉLIXIR",
    category: "Women",
    size: "80ml",
    price: 105,
    tag: "SIGNATURE",
    desc: "An enchanting composition built around the intoxicating beauty of jasmine. Fresh green accents lead into an exquisite floral heart.",
    notes: "Green Mandarin, Petitgrain, Lemon Blossom",
    image: "women.5.png"
  },

   {
    id: 71,
    name: "PINK OBSESSION",
    category: "Women",
    size: "80ml",
    price: 88,
    tag: "SIGNATURE",
    desc: "Playful yet irresistibly sophisticated, Pink Obsession combines juicy fruits with delicate blossoms a deliciously soft vanilla finish.",
    notes: "Strawberry, Pink Guava, Blood Orange",
    image: "women.6.png"
  },

  {
    id: 72,
    name: "CRYSTAL BLOOM",
    category: "Women",
    size: "80ml",
    price: 115,
    tag: "SIGNATURE",
    desc: "A refreshing interpretation of modern luxury. Cool aquatic accords meet delicate transparent florals, creating an airy fragrance.",
    notes: "Water Lily, Blue Lotus, Muguet",
    image: "women.7.png"
  },
   {
    id: 73,
    name: "VANILLA EMPRESS",
    category: "Women",
    size: "80ml",
    price: 100,
    tag: "SIGNATURE",
    desc: "A rich and comforting fragrance that celebrates the beauty of vanilla. Delicate spices and creamy gourmand accords create.",
    notes: "Bourbon Vanilla, Heliotrope, Cinnamon Blossom",
    image: "women.8.png"
  },

  {
    id: 74,
    name: "SCARLET DESIRE",
    category: "Women",
    size: "80ml",
    price: 125,
    tag: "NEW ARRIVAL",
    desc: "Bold, passionate and unforgettable. Scarlet Desire reveals a seductive combination of dark fruits, luxurious florals and rich amber.",
    notes: "Black Cherry, Saffron, Blood Orange",
    image: "women.9.png"
  },

  {
    id: 75,
    name: "MOONLIT ROSE",
    category: "Women",
    size: "80ml",
    price: 92,
    tag: "NEW ARRIVAL",
    desc: "Inspired by the quiet beauty of a moonlit garden, this fragrance blends cool aromatic freshness with velvety rose and a mysterious.",
    notes: "Midnight Rose, Iris, Violet",
    image: "women.10.png"
  },
  {
    id: 76,
    name: "BELLE AMOUR",
    category: "Women",
    size: "80ml",
    price: 108,
    tag: "NEW ARRIVAL",
    desc: "A celebration of love and timeless beauty. Juicy peach and sparkling citrus melt into romantic florals, while a delicate creamy base.",
    notes: "- White Peach, Mandarin, Pink Pepper",
    image: "women.11.png"
  },

  {
    id: 77,
    name: "PEARL ESSENCE",
    category: "Women",
    size: "80ml",
    price: 95,
    tag: "NEW ARRIVAL",
    desc: "Pure, delicate and effortlessly refined. Pearl Essence captures the elegance of luminous white florals with a soft powdery finish.",
    notes: "White Tea, Bergamot, Pear Blossom",
    image: "women.12.png"
  },
 
  {
    id: 78,
    name: "BlOSSOM MYSTIQUE",
    category: "Women",
    size: "80ml",
    price: 118,
    tag: "POPULAR",
    desc: "An alluring floral composition with an touch of mystery. Delicate purple blossoms meet exotic spices and velvety woods.",
    notes: "Iris, Purple Orchid, Heliotrope",
    image: "women.13.png"
  },
  {
    id: 79,
    name: "ROSE MAJESTY",
    category: "Women",
    size: "80ml",
    price: 135,
    tag: "POPULAR",
    desc: "A majestic interpretation of the world's most treasured flower. Luxurious rose accords are elevated by rare spices, velvety woods.",
    notes: "- Taif Rose, Bulgarian Rose, Geranium",
    image: "women.14.png"
  },

  {
    id: 80,
    name: "SWEET ALLURE",
    category: "Women",
    size: "80ml",
    price: 85,
    tag: "POPULAR",
    desc: "A charming blend of delicious sweetness and delicate elegance. Sweet fruits, soft florals and warm caramel create a delightful fragrance.",
    notes: "Orange Blossom, Honeysuckle, Caramel",
    image: "women.15.png"
  },

  {
    id: 81,
    name: "IMPERIAL BLOOM",
    category: "Women",
    size: "80ml",
    price: 145,
    tag: "POPULAR",
    desc: "A statement of exceptional sophistication. Fresh green accords unfold into exotic blossoms and luxurious woods, creating a rich and distinguished.",
    notes: "Tuberose, Champaca, Jasmine",
    image: "women.16.png"
  },

  {
    id: 82,
    name: "FLEUR DE LUXE",
    category: "Women",
    size: "80ml",
    price: 112,
    tag: "EXCLUSIVE",
    desc: "A sophisticated fragrance inspired by fresh blossoms and crystal-clear elegance. Bright citrus and delicate florals create a refreshing opening.",
    notes: "Freesia, Lotus Flower, Magnolia",
    image: "women.17.png"
  },

  {
    id: 83,
    name: "GOLDEN DESIRE",
    category: "Women",
    size: "80ml",
    price: 130,
    tag: "EXCLUSIVE",
    desc: "An opulent fragrance with a warm golden character. Spiced citrus opens into exotic florals before revealing a sophisticated blend of rich resins.",
    notes: "Mandarin Zest, Pink Pepper, Nutmeg",
    image: "women.18.png"
  },

  {
    id: 84,
    name: "VELVET ORCHID",
    category: "Women",
    size: "80ml",
    price: 105,
    tag: "EXCLUSIVE",
    desc: "Deep, elegant and beautifully mysterious. Exotic orchid meets dark berries and velvety florals, while a rich blend of patchouli and creamy woods.",
    notes: "Dark Patchouli, Cocoa, Vanilla, Suede",
    image: "women.19.png"
  },

  {
    id: 85,
    name: "QUEEN'S ELEGANCE",
    category: "Women",
    size: "80ml",
    price: 155,
    tag: "EXCLUSIVE",
    desc: "The ultimate expression of regal femininity. An exquisite composition of precious florals, radiant fruits and luxurious woods, crafted for a woman.",
    notes: "White Oud, Madagascan Vanilla, Golden Amber, Musk",
    image: "women.20.png"
  },



// ===============
//     unisex //
// ==================
  {
     id: 3,
    name: "AUREVAN",
    category: "Unisex",
    size: "100ml",
    price: 145,
    tag: "BESTSELLER",
    desc: "AUREVAN is a luxurious unisex fragrance blending fresh citrus, warm amber and creamy woods for an elegant, unforgettable scent.",
    notes: "Jasmine · Cardamom · Lavender",
    image: "unisex.1.png"
  },

  {
    id: 6,
    name: "NOIRÉL",
    category: "Unisex",
    size: "100ml",
    price: 110,
    tag: "BESTSELLER",
    desc: "NOIRÉL is a captivating unisex fragrance blending spicy freshness, delicate florals and deep woody notes.",
    notes: "Black Pepper, Bergamot, Saffron",
    image: "unisex.2.png"
  },

   {
    id: 6,
    name: "SÉLVORA",
    category: "Unisex",
    size: "100ml",
    price: 125,
    tag: "BESTSELLER",
    desc: "SÉLVORA is an elegant unisex fragrance blending fresh fruits, delicate florals and warm woody notes .",
    notes: "Jasmine, Orange Blossom, Rose",
    image: "unisex.3.png"
  },

  {
    id: 6,
    name: "AMBRÉVA",
    category: "Unisex",
    size: "100ml",
    price: 105,
    tag: "BESTSELLER",
    desc: "AMBRÉVA is a captivating unisex fragrance combining fresh citrus, aromatic herbs and warm amber for a naturally elegant scent.",
    notes: "Clary Sage, Lavender, Geranium",
    image: "unisex.4.png"
  },
 
  {
    id: 90,
    name: "OUDÉLIS",
    category: "Unisex",
    size: "100ml",
    price: 145,
    tag: "SIGNATURE",
    desc: "OUDÉLIS is a luxurious unisex fragrance blending rich oud, warm spices and smooth amber for a deep, captivating scent.",
    notes: "Saffron, Bergamot, Pink Pepper",
    image: "unisex.5.png"
  },

  {
    id: 91,
    name: "VELORA",
    category: "Unisex",
    size: "100ml",
    price: 98,
    tag: "SIGNATURE",
    desc: "VELORA is a captivating unisex fragrance combining delicate florals, fresh fruits and soft musk for a graceful scent.",
    notes: "Lavender, Iris, White Jasmine",
    image: "unisex.6.png"
  },

  {
    id: 92,
    name: "ÉLVARO",
    category: "Unisex",
    size: "100ml",
    price: 115,
    tag: "SIGNATURE",
    desc: "ÉLVARO is a refreshing unisex fragrance blending crisp citrus, aquatic freshness and smooth woody notes for a scent.",
    notes: "Lemon, Bergamot, Marine Accord",
    image: "unisex.7.png"
  },

  {
    id: 93,
    name: "ZENORA",
    category: "Unisex",
    size: "100ml",
    price: 90,
    tag: "SIGNATURE",
    desc: "ZENORA is a beautiful unisex fragrance blending sparkling citrus, soft florals and creamy musk for a fresh.",
    notes: "Peony, Jasmine, Orange Blossom",
    image: "unisex.8.png"
  },

  {
    id: 94,
    name: "ORVÉN",
    category: "Unisex",
    size: "100ml",
    price: 120,
    tag: "NEW ARRIVAL",
    desc: "ORVÉN is a sophisticated unisex fragrance combining rich spices, smooth woods and warm amber for a bold yet elegant scent.",
    notes: "Cedarwood, Iris, Nutmeg",
    image: "unisex.9.png"
  },
  {
    id: 95,
    name: "MYSTÉRA",
    category: "Unisex",
    size: "100ml",
    price: 135,
    tag: "NEW ARRIVAL",
    desc: "MYSTÉRA is an enchanting unisex fragrance blending exotic spices, elegant florals and rich amber woods for a mysterious scent.",
    notes: "Violet, Rose, Jasmine",
    image: "unisex.10.png"
  },
  {
    id: 96,
    name: "AURELIS",
    category: "Unisex",
    size: "100ml",
    price: 108,
    tag: "NEW ARRIVAL",
    desc: "AURELIS is a timeless unisex fragrance blending sparkling citrus, delicate florals elegant and luxurious scent.",
    notes: "Bergamot, Mandarin, Neroli",
    image: "unisex.11.png"
  },
  {
    id: 97,
    name: "SOVÉRA",
    category: "Unisex",
    size: "100ml",
    price: 115,
    tag: "NEW ARRIVAL",
    desc: "SOVÉRA is a refreshing unisex fragrance combining crisp green notes, naturally elegant and luxurious scent.",
    notes: "White Jasmine, Green Tea, Freesia",
    image: "unisex.12.png"
  },
  {
    id: 98,
    name: "ÉNVOIR",
    category: "Unisex",
    size: "100ml",
    price: 130,
    tag: "POPULAR",
    desc: "ÉNVOIR is a sophisticated unisex fragrance blending crisp citrus, elegant and unforgettable experience.",
    notes: "Bergamot, Black Pepper, Lavender, Iris, Vetiver, Amber & Musk.",
    image: "unisex.13.png"
  },
  {
    id: 99,
    name: "LUMÉRA",
    category: "Unisex",
    size: "100ml",
    price: 100,
    tag: "POPULAR",
    desc: "LUMÉRA is a radiant unisex fragrance blending juicy fruits, delicate florals and creamy vanilla for a soft, elegant and captivating scent.",
    notes: "Peach, Mandarin, Bergamot, Jasmine, Rose, Vanilla & White Musk.",
    image: "unisex.14.png"
  },
  {
    id: 100,
    name: "AMARÉN",
    category: "Unisex",
    size: "100ml",
    price: 125,
    tag: "POPULAR",
    desc: "AMARÉN is a luxurious unisex fragrance combining warm spices, rich amber and creamy woods for a bold scent.",
    notes: "Saffron, Bergamot, Cinnamon, Rose, Amber, Vanilla & Sandalwood.",
    image: "unisex.15.png"
  },
  {
    id: 101,
    name: "OROVÉL",
    category: "Unisex",
    size: "100ml",
    price: 140,
    tag: "POPULAR",
    desc: "OROVÉL is an exquisite unisex fragrance blending sparkling citrus, luxurious florals and rich woody accords for a experience.",
    notes: "Bergamot, Saffron, Orange Blossom, Rose, Amber, Vanilla & Oud.",
    image: "unisex.16.png"
  },
  {
    id: 102,
    name: "VÉLUNE",
    category: "Unisex",
    size: "100ml",
    price: 95,
    tag: "EXCLUSIVE",
    desc: "VÉLUNE is an elegant unisex fragrance blending delicate florals, fresh fruits and soft creamy musk for a graceful scent.",
    notes: "Pear, Bergamot, Lavender, Iris, Jasmine, Vanilla & White Musk.",
    image: "unisex.17.png"
  },
  {
    id: 103,
    name: "ZÉRAVO",
    category: "Unisex",
    size: "100ml",
    price: 118,
    tag: "EXCLUSIVE",
    desc: "ZÉRAVO is a refreshing unisex fragrance blending crisp citrus, aromatic herbs and smooth woody accords for a clean scent.",
    notes: "Grapefruit, Lemon, Mint, Geranium, Cedarwood, Vetiver & White Musk.",
    image: "unisex.18.png"
  },
  {
    id: 104,
    name: "AVÉRON",
    category: "Unisex",
    size: "100ml",
    price: 150,
    tag: "EXCLUSIVE",
    desc: "AVÉRON is an opulent unisex fragrance blending exotic spices, rich woods and warm amber for a powerful, elegant scent.",
    notes: "Bergamot, Saffron, Cardamom, Rose, Oud, Amber & Sandalwood.",
    image: "unisex.19.png"
  },

  {
    id: 105,
    name: "ÉSSORA",
    category: "Unisex",
    size: "100ml",
    price: 105,
    tag: "EXCLUSIVE",
    desc: "ÉSSORA is a refined unisex fragrance blending fresh citrus, delicate florals and warm musk for a smooth, elegant and timeless scent.",
    notes: "Mandarin, Bergamot, Neroli, Jasmine, Amber, Vanilla & White Musk.",
    image: "unisex.20.png"
  },


  // SEPARATE GIFT COLLECTION

  {
    id: 201,
    name: "The Golden Gift",
    category: "Gift",
    size: "Gift Edition",
    price: 499,
    tag: "LUXURY GIFT",
    desc: "Premium Perfume – 100ml .Mini Perfume – 10ml .Luxury Scented Candle .Luxury Soap .Greeting Card",
    notes: "A beautiful gift selection.",
    image: "gift.1.png",
    isGift: true
  },
  {
    id: 202,
    name: "Royal Gift Box",
    category: "Gift",
    size: "Gift Edition",
    price: 599,
    tag: "EXCLUSIVE",
    desc: "Premium Perfume – 100ml .Mini Perfume – 10ml .Luxury Body Lotion .Perfumed Soap .Greeting Card",
    notes: "Luxury fragrance gift box.",
    image: "gift.2.png",
    isGift: true
  },
  {
    id: 203,
    name: "Signature Gift",
    category: "Gift",
    size: "Gift Edition",
    price: 399,
    tag: "SIGNATURE",
    desc: "Signature Perfume – 100ml .Mini Perfume – 10ml .Luxury Scented Candle .   Greeting Card",
    notes: "An elegant fragrance selection.",
    image: "gift.3.png",
    isGift: true
  },
  {
    id: 204,
    name: "The Prestige Collection",
    category: "Gift",
    size: "Gift Edition",
    price: 999,
    tag: "PREMIUM",
    desc: "2 Premium Perfumes – 100ml .2 Mini Perfumes – 10ml .Luxury Body Lotion .Scented Candle .Perfumed Soap .",
    notes: "A luxurious gift collection.",
    image: "gift.4.png",
    isGift: true
  }

];


// ==========================================
// 2. CURRENCY SETTINGS
// ==========================================

const exchangeRates = {
  GBP: 1,
  EUR: 1.15,
  USD: 1.30
};

const currencyLocales = {
  GBP: "en-GB",
  EUR: "de-DE",
  USD: "en-US"
};

function getSavedCurrency() {
  try {
    const saved = localStorage.getItem("zoyasCurrency");
    return Object.hasOwn(exchangeRates, saved) ? saved : "GBP";
  } catch {
    return "GBP";
  }
}

let currentCurrency = getSavedCurrency();

let activeFilter = "All";


// ==========================================
// 3. SAFE LOCAL STORAGE
// ==========================================

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Unable to save website data:", error);
  }
}


// CART DATA

let bagItems = readStorage("zoyasBag", []);

if (!Array.isArray(bagItems)) {
  bagItems = [];
}

bagItems = bagItems
  .filter(item =>
    item &&
    products.some(p => p.id === Number(item.id)) &&
    Number.isFinite(Number(item.qty)) &&
    Number(item.qty) > 0
  )
  .reduce((result, item) => {

    const id = Number(item.id);
    const qty = Math.floor(Number(item.qty));

    // Ignore invalid quantities

    if (qty < 1) return result;

    const existing = result.find(x => x.id === id);

    if (existing) {
      existing.qty += qty;
    } else {
      result.push({ id, qty });
    }

    return result;

  }, []);


// WISHLIST DATA

let wishlist = readStorage("zoyasWishlist", []);

if (!Array.isArray(wishlist)) {
  wishlist = [];
}

wishlist = [...new Set(
  wishlist
    .map(Number)
    .filter(id => products.some(p => p.id === id))
)];


// ==========================================
// 4. CURRENCY FORMAT
// ==========================================

function money(value) {

  return new Intl.NumberFormat(
    currencyLocales[currentCurrency],
    {
      style: "currency",
      currency: currentCurrency
    }
  ).format(value * exchangeRates[currentCurrency]);

}


// ==========================================
// 5. SAVE DATA
// ==========================================

function saveBag() {
  writeStorage("zoyasBag", bagItems);
}

function saveWishlist() {
  writeStorage("zoyasWishlist", wishlist);
}


// ==========================================
// 6. TOAST MESSAGE
// ==========================================

function showToast(message) {

  const toast = $("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);

}


// ==========================================
// 7. SEARCH HELPER
// ==========================================

function getSearchTerm() {

  return $("searchInput")?.value
    .trim()
    .toLowerCase() || "";

}

function matchesSearch(product, term) {

  if (!term) return true;

  const searchableText = [
    product.name,
    product.category,
    product.size,
    product.desc,
    product.notes,
    product.tag
  ].join(" ").toLowerCase();

  return searchableText.includes(term);

}


// ==========================================
// 8. PRODUCT CARD
// ==========================================

function createProductCard(p, isGift = false) {

  return `

    <article class="product-card">

     <div class="product-image">

  <button
    type="button"
    class="product-view-button"
    data-view="${p.id}"
    aria-label="View details for ${p.name}"
  >
    <img
      src="${p.image}"
      alt="${p.isGift
        ? p.name + " luxury fragrance gift"
        : p.name + " " + p.category + " luxury perfume " + p.size}"
      loading="lazy"
    >
  </button>

  <span class="product-tag">${p.tag}</span>

  <button
    type="button"
    class="wishlist-btn"
    data-wish="${p.id}"
    aria-label="Add ${p.name} to wishlist"
  >
    ${wishlist.includes(p.id) ? "♥" : "♡"}
  </button>

</div>

      <div class="product-info">

        <span class="product-category">

          ${isGift
            ? "ZOYAS GIFT COLLECTION"
            : p.category.toUpperCase() + " · " + p.size}

        </span>

        <h3>${p.name}</h3>

        <p>${p.desc}</p>

        <div class="product-price">
          ${money(p.price)}
        </div>

        <button class="add-button" data-add="${p.id}">
          ADD TO BAG
        </button>

      </div>

    </article>

  `;

}

// PRODUCTS SHOWN IN ALL TAB

const allTabProductIds = new Set([
  1, 2, 3, 4, 5, 6, 7, 8
]);
// ==========================================
// 9. DISPLAY NORMAL PRODUCTS
// ==========================================


function renderProducts() {

  const grid = $("productGrid");

  if (!grid) return;

  const term = getSearchTerm();

  let list = products.filter(p =>
    !p.isGift &&
    (
      activeFilter === "All"
        ? allTabProductIds.has(p.id)
        : p.category === activeFilter
    ) &&
    matchesSearch(p, term)
  );

  const sort = $("sortSelect")?.value;

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  grid.innerHTML = list.length
    ? list.map(p => createProductCard(p)).join("")
    : '<p class="empty-cart">No fragrances found. Try another search.</p>';

}


// ==========================================
// 10. DISPLAY GIFTS SEPARATELY
// ==========================================

function renderGiftProducts() {

  const grid = $("giftProductGrid");

  if (!grid) return;

  const term = getSearchTerm();

  const gifts = products.filter(p =>
    p.isGift && matchesSearch(p, term)
  );

  grid.innerHTML = gifts.length
    ? gifts.map(p => createProductCard(p, true)).join("")
    : '<p class="empty-cart">No gifts found. Try another search.</p>';

}


// ==========================================
// 11. DISPLAY CART
// ==========================================

function renderCart() {

  const cartCount = $("cartCount");
  const cartItems = $("cartItems");
  const cartSubtotal = $("cartSubtotal");

  const totalQuantity = bagItems.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (cartItems) {

    cartItems.innerHTML = bagItems.length

      ? bagItems.map(item => {

          const p = products.find(x => x.id === item.id);

          if (!p) return "";

          return `

            <div class="cart-line">

              <img
  src="${p.image}"
  alt="${p.isGift
    ? p.name + " luxury fragrance gift"
    : p.name + " " + p.category + " luxury perfume " + p.size}"
  loading="lazy"
>

              <div>

                <h4>${p.name}</h4>

                <small>${money(p.price)}</small>

                <div class="quantity-controls">

                  <button
                    data-qty="${p.id}"
                    data-change="-1"
                    aria-label="Decrease quantity">

                    −

                  </button>

                  <span>${item.qty}</span>

                  <button
                    data-qty="${p.id}"
                    data-change="1"
                    aria-label="Increase quantity">

                    +

                  </button>

                </div>

              </div>

              <button
                class="remove-btn"
                data-remove="${p.id}">

                REMOVE

              </button>

            </div>

          `;

        }).join("")

      : '<p class="empty-cart">Your shopping bag is currently empty.</p>';

  }

  const subtotal = bagItems.reduce((sum, item) => {

    const p = products.find(x => x.id === item.id);

    return sum + (p ? p.price * item.qty : 0);

  }, 0);

  if (cartSubtotal) {
    cartSubtotal.textContent = money(subtotal);
  }

}


// ==========================================
// 12. ADD PRODUCT TO CART
// ==========================================

function addToBag(id) {

  const product = products.find(p => p.id === id);

  if (!product) return;

  const found = bagItems.find(item => item.id === id);

  if (found) {
    found.qty++;
  } else {
    bagItems.push({
      id,
      qty: 1
    });
  }

  saveBag();
  renderCart();

  showToast(product.name + " added to your bag");

}


// ==========================================
// 13. DRAWER MANAGEMENT
// ==========================================

function updateOverlay() {

  const overlay = $("overlay");

  if (!overlay) return;

  const cartOpen = $("cartDrawer")?.classList.contains("open");
  const wishlistOpen = $("wishlistDrawer")?.classList.contains("open");

  overlay.classList.toggle(
    "show",
    Boolean(cartOpen || wishlistOpen)
  );

}


function openCart() {

  $("wishlistDrawer")?.classList.remove("open");

  $("cartDrawer")?.classList.add("open");

  updateOverlay();

}


function closeCart() {

  $("cartDrawer")?.classList.remove("open");

  updateOverlay();

}


function openWishlist() {

  $("cartDrawer")?.classList.remove("open");

  renderWishlist();

  $("wishlistDrawer")?.classList.add("open");

  updateOverlay();

}


function closeWishlist() {

  $("wishlistDrawer")?.classList.remove("open");

  updateOverlay();

}


function closeAllDrawers() {

  $("cartDrawer")?.classList.remove("open");

  $("wishlistDrawer")?.classList.remove("open");

  updateOverlay();

}


// ==========================================
// 14. PRODUCT DETAILS MODAL
// ==========================================

function openProduct(id) {

  const p = products.find(x => x.id === id);

  const modal = $("productModal");
  const content = $("modalContent");

  if (!p || !modal || !content) return;

  content.innerHTML = `

    <div class="modal-product">

      <img
  src="${p.image}"
  alt="${p.isGift
    ? p.name + " luxury fragrance gift"
    : p.name + " " + p.category + " luxury perfume " + p.size}"
  loading="lazy"
>

      <div>

        <span class="product-category">

          ${p.isGift
            ? "ZOYAS GIFT COLLECTION"
            : p.category.toUpperCase() + " · " + p.size}

        </span>

        <h2>${p.name}</h2>

        <strong>${money(p.price)}</strong>

        <p>${p.desc}</p>

        <p>
          <b>${p.isGift ? "GIFT DETAILS" : "FRAGRANCE NOTES"}</b><br>
          ${p.notes}
        </p>

        <button
          class="button button-gold"
          data-modal-add="${p.id}">

          ADD TO BAG

        </button>

      </div>

    </div>

  `;

  modal.classList.add("show");

$("modalClose")?.focus();

}


function closeModal() {

  $("productModal")?.classList.remove("show");

}

// ==========================================
// PRODUCT MODAL — KEYBOARD FOCUS TRAP
// ==========================================

$("productModal")?.addEventListener("keydown", e => {

  if (e.key !== "Tab") return;

  const modal = $("productModal");

  const focusableElements = modal.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (e.shiftKey && document.activeElement === firstElement) {

    e.preventDefault();
    lastElement.focus();

  } else if (!e.shiftKey && document.activeElement === lastElement) {

    e.preventDefault();
    firstElement.focus();

  }

});

// ==========================================
// CART DRAWER — KEYBOARD FOCUS TRAP
// ==========================================

$("cartDrawer")?.addEventListener("keydown", e => {

  if (e.key !== "Tab") return;

  const drawer = $("cartDrawer");

  const focusableElements = drawer.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (e.shiftKey && document.activeElement === firstElement) {

    e.preventDefault();
    lastElement.focus();

  } else if (!e.shiftKey && document.activeElement === lastElement) {

    e.preventDefault();
    firstElement.focus();

  }

});




// ==========================================
// WISHLIST DRAWER — KEYBOARD FOCUS TRAP
// ==========================================

$("wishlistDrawer")?.addEventListener("keydown", e => {

  if (e.key !== "Tab") return;

  const drawer = $("wishlistDrawer");

  const focusableElements = drawer.querySelectorAll(
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (e.shiftKey && document.activeElement === firstElement) {
    e.preventDefault();
    lastElement.focus();
  } else if (!e.shiftKey && document.activeElement === lastElement) {
    e.preventDefault();
    firstElement.focus();
  }

});

// ==========================================
// 15. WISHLIST
// ==========================================

function renderWishlist() {

  const count = $("wishlistCount");
  const items = $("wishlistItems");

  if (count) {
    count.textContent = wishlist.length;
  }

  if (!items) return;

  if (wishlist.length === 0) {

    items.innerHTML =
      '<p class="empty-cart">Your wishlist is currently empty.</p>';

    return;

  }

  items.innerHTML = wishlist.map(id => {

    const p = products.find(product => product.id === id);

    if (!p) return "";

    return `

      <div class="wishlist-line">

      <img
  src="${p.image}"
  alt="${p.isGift
    ? p.name + " luxury fragrance gift"
    : p.name + " " + p.category + " luxury perfume " + p.size}"
  loading="lazy"
>

        <div class="wishlist-product-info">

          <h4>${p.name}</h4>

          <small>${money(p.price)}</small>

          <button
            class="wishlist-add-btn"
            data-wishlist-add="${p.id}">

            ADD TO BAG

          </button>

          <button
            class="wishlist-remove-btn"
            data-wishlist-remove="${p.id}">

            REMOVE

          </button>

        </div>

      </div>

    `;

  }).join("");

}


function toggleWishlist(id) {

  const exists = wishlist.includes(id);

  wishlist = exists
    ? wishlist.filter(x => x !== id)
    : [...wishlist, id];

  saveWishlist();

  renderProducts();
  renderGiftProducts();
  renderWishlist();

  showToast(
    exists
      ? "Removed from wishlist"
      : "Saved to wishlist"
  );

}


// ==========================================
// 16. ALL CLICK EVENTS
// ==========================================

document.addEventListener("click", e => {

  // ADD TO BAG

  const add = e.target.closest("[data-add]");

  if (add) {

    addToBag(Number(add.dataset.add));

    return;

  }


  // ADD FROM PRODUCT DETAILS

  const modalAdd = e.target.closest("[data-modal-add]");

  if (modalAdd) {

    addToBag(Number(modalAdd.dataset.modalAdd));

    closeModal();

    return;

  }


  // WISHLIST BUTTON

  const wish = e.target.closest("[data-wish]");

  if (wish) {

    toggleWishlist(Number(wish.dataset.wish));

    return;

  }


  // OPEN PRODUCT DETAILS

  const view = e.target.closest("[data-view]");

  if (view) {

    openProduct(Number(view.dataset.view));

    return;

  }


  // CART QUANTITY

  const qty = e.target.closest("[data-qty]");

  if (qty) {

    const id = Number(qty.dataset.qty);

    const change = Number(qty.dataset.change);

    const item = bagItems.find(x => x.id === id);

    if (item && (change === 1 || change === -1)) {

      item.qty += change;

      if (item.qty <= 0) {
        bagItems = bagItems.filter(x => x.id !== id);
      }

    }

    saveBag();
    renderCart();

    return;

  }


  // REMOVE FROM CART

  const removeCart = e.target.closest("[data-remove]");

  if (removeCart) {

    const id = Number(removeCart.dataset.remove);

    bagItems = bagItems.filter(x => x.id !== id);

    saveBag();
    renderCart();

    showToast("Product removed from bag");

    return;

  }


  // REMOVE FROM WISHLIST

  const removeWish = e.target.closest("[data-wishlist-remove]");

  if (removeWish) {

    const id = Number(removeWish.dataset.wishlistRemove);

    wishlist = wishlist.filter(x => x !== id);

    saveWishlist();

    renderWishlist();
    renderProducts();
    renderGiftProducts();

    showToast("Removed from wishlist");

    return;

  }


  // WISHLIST TO CART

  const wishlistAdd = e.target.closest("[data-wishlist-add]");

  if (wishlistAdd) {

    addToBag(Number(wishlistAdd.dataset.wishlistAdd));

    return;

  }


  // COLLECTION LINKS

  const filterLink = e.target.closest("[data-filter-link]");

  if (filterLink) {

    activeFilter = filterLink.dataset.filterLink;

    document.querySelectorAll(".filter-btn").forEach(b => {

      b.classList.toggle(
        "active",
        b.dataset.filter === activeFilter
      );

    });

    renderProducts();

    $("shop")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    return;

  }

});




// ==========================================
// 17. FILTER BUTTONS
// ==========================================

$("filterTabs")?.addEventListener("click", e => {

  const button = e.target.closest("[data-filter]");

  if (!button) return;

  activeFilter = button.dataset.filter;

  document.querySelectorAll(".filter-btn").forEach(b => {

    b.classList.toggle("active", b === button);

  });

  renderProducts();

});


// ==========================================
// 18. SORT PRODUCTS
// ==========================================

$("sortSelect")?.addEventListener(
  "change",
  renderProducts
);



// ==========================================
// 19. SMART SEARCH WITH AUTO SCROLL
// ==========================================

$("searchInput")?.addEventListener("input", () => {

  const term = getSearchTerm();

  renderProducts();
  renderGiftProducts();

  if (!term) return;

  const normalMatches = products.some(p =>
    !p.isGift && matchesSearch(p, term)
  );

  const giftMatches = products.some(p =>
    p.isGift && matchesSearch(p, term)
  );

  let target = null;

  if (normalMatches) {
    target = $("productGrid");
  } else if (giftMatches) {
    target = $("giftProductGrid");
  }

  if (target) {

    setTimeout(() => {

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }, 100);

  }

});


$("searchToggle")?.addEventListener("click", () => {

  const panel = $("searchPanel");

  if (!panel) return;

  panel.classList.toggle("show");

  if (panel.classList.contains("show")) {

    setTimeout(() => {
      $("searchInput")?.focus();
    }, 100);

  }

});


// ==========================================
// 20. CART BUTTONS
// ==========================================

$("cartToggle")?.addEventListener("click", openCart);

$("cartClose")?.addEventListener("click", closeCart);


// ==========================================
// 21. WISHLIST BUTTONS
// ==========================================

$("wishlistToggle")?.addEventListener("click", openWishlist);

$("wishlistClose")?.addEventListener("click", closeWishlist);


// OVERLAY

$("overlay")?.addEventListener("click", closeAllDrawers);


// ==========================================
// 22. PRODUCT MODAL
// ==========================================

$("modalClose")?.addEventListener("click", closeModal);

$("productModal")?.addEventListener("click", e => {

  if (e.target === $("productModal")) {
    closeModal();
  }

});


// ==========================================
// 23. ESCAPE KEY
// ==========================================

document.addEventListener("keydown", e => {

  if (e.key === "Escape") {

    closeAllDrawers();

    closeModal();

    closeCheckout();

    // Close mobile navigation

    $("mainNav")?.classList.remove("open");

    $("menuToggle")?.setAttribute("aria-expanded", "false");

    $("menuToggle")?.setAttribute("aria-label", "Open menu");

    // Close search panel

    $("searchPanel")?.classList.remove("show");

  }

});


// ==========================================
// 24. MOBILE MENU ACCESSIBILITY
// ==========================================

const menuToggle = $("menuToggle");
const mainNav = $("mainNav");

menuToggle?.addEventListener("click", () => {

  const isOpen = mainNav?.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(Boolean(isOpen))
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );

});


// Close menu when a navigation link is clicked

document.querySelectorAll("#mainNav a").forEach(link => {

  link.addEventListener("click", () => {

    mainNav?.classList.remove("open");

    menuToggle?.setAttribute("aria-expanded", "false");

    menuToggle?.setAttribute("aria-label", "Open menu");

  });

});


// ==========================================
// 25. CURRENCY SELECTOR
// ==========================================

const currencySelect = $("currencySelect");

if (currencySelect) {

  currencySelect.value = currentCurrency;

  currencySelect.addEventListener("change", e => {

    const selected = e.target.value;

    if (!Object.hasOwn(exchangeRates, selected)) {

      e.target.value = currentCurrency;

      return;

    }

    currentCurrency = selected;

    try {
      localStorage.setItem("zoyasCurrency", currentCurrency);
    } catch (error) {
      console.warn("Currency preference could not be saved.");
    }

    renderProducts();
    renderGiftProducts();
    renderCart();
    renderWishlist();

    showToast("Currency changed to " + currentCurrency);

  });

}


// ==========================================
// 26. NEWSLETTER
// ==========================================

$("newsletterForm")?.addEventListener("submit", e => {

  e.preventDefault();

  const message = $("newsletterMessage");

  if (message) {

    message.textContent =
      "Thank you for subscribing! (Demo only — connect an email service to collect subscribers.)";

  }

  e.target.reset();

});




// ==========================================
// 27. PREMIUM CHECKOUT SYSTEM
// ==========================================


// Calculate subtotal in GBP

function getCheckoutSubtotal() {

  return bagItems.reduce((sum, item) => {

    const product = products.find(p => p.id === item.id);

    return sum + (product ? product.price * item.qty : 0);

  }, 0);

}


// Calculate delivery charges in GBP

function getCheckoutShipping() {

  const deliveryMethod = document.querySelector(
    'input[name="deliveryMethod"]:checked'
  )?.value || "standard";

  const subtotal = getCheckoutSubtotal();

  if (deliveryMethod === "express") {
    return 9.95;
  }

  return subtotal >= 100 ? 0 : 4.95;

}


// Update checkout summary

function updateCheckoutSummary() {

  const itemsContainer = $("checkoutItems");

  if (!itemsContainer) return;

  itemsContainer.innerHTML = bagItems.length

    ? bagItems.map(item => {

        const p = products.find(x => x.id === item.id);

        if (!p) return "";

        return `

          <div class="checkout-item">

            <img
  src="${p.image}"
  alt="${p.isGift
    ? p.name + " luxury fragrance gift"
    : p.name + " " + p.category + " luxury perfume " + p.size}"
  loading="lazy"
>

            <div class="checkout-item-info">

              <strong>${p.name}</strong>

              <small>Quantity: ${item.qty}</small>

            </div>

            <span class="checkout-item-price">
              ${money(p.price * item.qty)}
            </span>

          </div>

        `;

      }).join("")

    : '<p class="empty-cart">Your bag is empty.</p>';


  const subtotal = getCheckoutSubtotal();

  const shipping = getCheckoutShipping();

  const total = subtotal + shipping;


  $("checkoutSubtotal").textContent = money(subtotal);

  $("checkoutShipping").textContent =
    shipping === 0 ? "FREE" : money(shipping);

  $("checkoutTotal").textContent = money(total);

}


// CUSTOM COUNTRY INPUT

$("customerCountry")?.addEventListener("change", e => {

  const customCountry = $("customCountry");

  if (!customCountry) return;

  const isOther = e.target.value === "Other";

  customCountry.hidden = !isOther;
  customCountry.required = isOther;

  if (!isOther) {
    customCountry.value = "";
  }

});


// ==========================================
// CHECKOUT — OPEN & CLOSE
// ==========================================

// Open checkout

function openCheckout() {

  if (bagItems.length === 0) {

    showToast("Your shopping bag is empty");

    return;

  }

  closeCart();

  $("checkoutForm").hidden = false;

  $("checkoutConfirmation").hidden = true;

  updateCheckoutSummary();

  $("checkoutModal")?.classList.add("show");

  document.body.style.overflow = "hidden";

  $("checkoutClose")?.focus();

}


// Close checkout

function closeCheckout() {

  $("checkoutModal")?.classList.remove("show");

  document.body.style.overflow = "";

  $("checkoutButton")?.focus();

}


// ==========================================
// CHECKOUT — KEYBOARD FOCUS TRAP
// ==========================================

$("checkoutModal")?.addEventListener("keydown", e => {

  if (e.key !== "Tab") return;

  const modal = $("checkoutModal");

  const focusableElements = Array.from(
    modal.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(element => element.getClientRects().length > 0);

  const firstElement = focusableElements[0];

  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (e.shiftKey && document.activeElement === firstElement) {

    e.preventDefault();

    lastElement.focus();

  } else if (!e.shiftKey && document.activeElement === lastElement) {

    e.preventDefault();

    firstElement.focus();

  }

});


// ==========================================
// CHECKOUT BUTTON
// ==========================================

$("checkoutButton")?.addEventListener("click", openCheckout);


// Close checkout button

$("checkoutClose")?.addEventListener("click", closeCheckout);


// Continue shopping button

$("checkoutDone")?.addEventListener("click", () => {

  closeCheckout();

  $("checkoutForm")?.reset();

  $("checkoutForm").hidden = false;

  $("checkoutConfirmation").hidden = true;

});


// ==========================================
// UPDATE TOTAL WHEN DELIVERY CHANGES
// ==========================================

document.querySelectorAll(
  'input[name="deliveryMethod"]'
).forEach(input => {

  input.addEventListener("change", updateCheckoutSummary);

});


// ==========================================
// PAYMENT METHOD SELECTION
// ==========================================

document.querySelectorAll(
  'input[name="paymentMethod"]'
).forEach(input => {

  input.addEventListener("change", () => {

    showToast(
      input.value === "card"
        ? "Card payment selected"
        : "Bank transfer selected"
    );

  });

});


// ==========================================
// PAY NOW — PAYMENT GATEWAY NOT CONNECTED
// ==========================================

$("checkoutForm")?.addEventListener("submit", e => {

  e.preventDefault();

  if (bagItems.length === 0) {

    showToast("Your shopping bag is empty");

    closeCheckout();

    return;

  }

  const paymentMethod = document.querySelector(
    'input[name="paymentMethod"]:checked'
  )?.value || "card";


  if (paymentMethod === "card") {

    showToast(
      "Card payment gateway is not connected yet. No payment taken."
    );

  } else if (paymentMethod === "bank") {

    showToast(
      "Bank transfer setup is not connected yet. No order placed."
    );

  }

});


// ==========================================
// CLOSE CHECKOUT BY CLICKING OUTSIDE
// ==========================================

$("checkoutModal")?.addEventListener("click", e => {

  if (e.target === $("checkoutModal")) {

    closeCheckout();

  }

});

// ==========================================
// 28. HEADER SCROLL EFFECT
// ==========================================

const header = document.querySelector(".site-header");

if (header) {

  const updateHeader = () => {

    header.classList.toggle(
      "scrolled",
      window.scrollY > 10
    );

  };

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

}


// ==========================================
// 29. INITIALIZE WEBSITE
// ==========================================

saveBag();
saveWishlist();

renderProducts();
renderGiftProducts();
renderCart();
renderWishlist();


// ==========================================
// END OF ZOYAS FRAGRANCE JAVASCRIPT
// ==========================================
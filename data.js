window.SW_DATA = {
  CONFIG: {
    brand: "Summer Wears",
    tagline: "Wear The Summer. Own Every Season.",
    whatsappRaw: "2349043478732",
    whatsappDisplay: "+234 904 347 8732",
    email: "[ADD YOUR EMAIL HERE]",
    instagram: "@summerwears.ng",
    freeDeliveryThreshold: 150000,
    fees: { lagos: 4500, interstate: 7500, express: 8000, pickup: 0 },
    promos: { SUMMER10: 0.10, VIP15: 0.15 }
  },
  FALLBACK_IMG:
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#FAF7F2"/><rect x="16" y="16" width="368" height="468" fill="none" stroke="#C9A24B" stroke-width="1"/><text x="200" y="245" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#111111">SUMMER WEARS</text><text x="200" y="275" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#C9A24B" letter-spacing="3">EDITORIAL ARCHIVE</text></svg>'
    ),
  STATES: [
    "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
    "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT Abuja","Gombe",
    "Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos",
    "Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
    "Taraba","Yobe","Zamfara"
  ],
  CATEGORIES: [
    { name: "Dresses", img: "https://images.unsplash.com/photo-1678801869142-488f27d9b42a?auto=format&fit=crop&w=800&q=80" },
    { name: "Unisex Sets", img: "https://images.unsplash.com/photo-1774005906344-57048d3f5856?auto=format&fit=crop&w=800&q=80" },
    { name: "Jewelry", img: "https://images.unsplash.com/photo-1758995115682-1452a1a9e35b?auto=format&fit=crop&w=800&q=80" },
    { name: "Bags", img: "https://images.unsplash.com/photo-1786727869306-7109e903ec05?auto=format&fit=crop&w=800&q=80" },
    { name: "Accessories", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80" },
    { name: "Shoes", img: "https://images.unsplash.com/photo-1627388484741-74dcc56ec343?auto=format&fit=crop&w=800&q=80" }
  ],
  PRODUCTS: [
    {
      id: "sw-01", name: "Golden Hour Maxi Dress", price: 85000, category: "Dresses", gender: "Women", tag: "Best Seller",
      sizes: ["XS","S","M","L","XL","XXL"], colors: ["Terracotta","Ivory"], swatches: ["#E86A33","#FAF7F2"], trending: true, bestseller: true,
      desc: "Fluid sun-washed linen maxi silhouette with sculpted drape for golden-hour evenings.",
      images: ["https://images.unsplash.com/photo-1678801869142-488f27d9b42a?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1779675398219-1e1047723d18?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-02", name: "Sunset Satin Slip Dress", price: 62000, category: "Dresses", gender: "Women", tag: "Trending",
      sizes: ["XS","S","M","L","XL"], colors: ["Sunset Coral","Champagne"], swatches: ["#D95F38","#C9A24B"], trending: true, bestseller: false,
      desc: "Bias-cut silk-touch satin slip dress with delicate adjustable straps and subtle sheen.",
      images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1678801869142-488f27d9b42a?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-03", name: "Ivory Linen Summer Dress", price: 58000, category: "Dresses", gender: "Women", tag: "Best Seller",
      sizes: ["XS","S","M","L","XL","XXL"], colors: ["Ivory White","Warm Sand"], swatches: ["#F7F3EA","#D7C8B2"], trending: false, bestseller: true,
      desc: "Breathable heavyweight organic linen tailored for effortless daytime elegance.",
      images: ["https://images.unsplash.com/photo-1779675398219-1e1047723d18?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1779154266208-1f8d8d236829?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-04", name: "Bold Floral Midi Dress", price: 70000, category: "Dresses", gender: "Women", tag: "New In",
      sizes: ["XS","S","M","L","XL"], colors: ["Botanical Ivory","Sunset Print"], swatches: ["#EDE4D3","#E86A33"], trending: false, bestseller: false,
      desc: "Statement botanical midi crafted from crisp cotton poplin with structured bodice.",
      images: ["https://images.unsplash.com/photo-1637457511475-dbd940671c69?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1603740400854-129d37c6ff4f?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-05", name: "Classic Summer Co-ord Set", price: 95000, category: "Unisex Sets", gender: "Unisex", tag: "Best Seller",
      sizes: ["XS","S","M","L","XL","XXL"], colors: ["Ivory","Deep Black"], swatches: ["#FAF7F2","#111111"], trending: true, bestseller: true,
      desc: "Relaxed resort camp-collar shirt paired with wide-leg drawstring linen trousers.",
      images: ["https://images.unsplash.com/photo-1774005906344-57048d3f5856?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1776633734832-ca4ad72e203a?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-06", name: "Linen Oversized Shirt", price: 45000, category: "Unisex Sets", gender: "Unisex", tag: "Trending",
      sizes: ["XS","S","M","L","XL","XXL"], colors: ["Crisp Ivory","Sandstone"], swatches: ["#FFFFFF","#D6C5AF"], trending: true, bestseller: false,
      desc: "Architectural drop-shoulder linen shirt built for layering across every season.",
      images: ["https://images.unsplash.com/photo-1792433413663-31eb3dccf89f?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1776633734216-26b0dbcf61d1?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-07", name: "Unisex Cargo Shorts", price: 38000, category: "Unisex Sets", gender: "Men", tag: "New In",
      sizes: ["S","M","L","XL","XXL"], colors: ["Beige","Olive Stone"], swatches: ["#CBBBA0","#6F6C58"], trending: false, bestseller: false,
      desc: "Tailored cotton-twill utility shorts featuring concealed gusset pockets and clean hem.",
      images: ["https://images.unsplash.com/photo-1792007194806-72a27dd975b0?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1792433413663-31eb3dccf89f?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-08", name: "Woven Summer Tote Bag", price: 42000, category: "Bags", gender: "Unisex", tag: "Best Seller",
      sizes: ["One Size"], colors: ["Natural Raffia","Tan Trim"], swatches: ["#D7BD8E","#8C5A32"], trending: false, bestseller: true,
      desc: "Hand-plaited artisanal raffia tote trimmed with vegetable-tanned leather straps.",
      images: ["https://images.unsplash.com/photo-1786727869306-7109e903ec05?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1685528052059-1990cba99f84?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-09", name: "Gold Chain Sunglasses", price: 28000, category: "Accessories", gender: "Unisex", tag: "Trending",
      sizes: ["One Size"], colors: ["Gold / Amber","Obsidian"], swatches: ["#C9A24B","#111111"], trending: false, bestseller: false,
      desc: "UV400 tinted geometric frames accented with detachable champagne-gold temple chain.",
      images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1588768897961-332c50c55d18?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-10", name: "Straw Bucket Hat", price: 25000, category: "Accessories", gender: "Unisex", tag: "New In",
      sizes: ["S","M","L"], colors: ["Natural Straw","Ivory Ribbon"], swatches: ["#DEC79B","#FAF7F2"], trending: false, bestseller: false,
      desc: "Packable tight-weave palm straw bucket hat with wide sun-shielding brim.",
      images: ["https://images.unsplash.com/photo-1779646250711-ef62269e306c?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1711292230260-8cbde6a3a7d7?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-11", name: "Gold Layered Necklace Set", price: 35000, category: "Jewelry", gender: "Unisex", tag: "Trending",
      sizes: ["One Size"], colors: ["18K Gold Vermeil"], swatches: ["#C9A24B"], trending: false, bestseller: false,
      desc: "Dual-tier water-resistant 18K gold-plated chain pairing herringbone and medallion links.",
      images: ["https://images.unsplash.com/photo-1758995115682-1452a1a9e35b?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-12", name: "Chunky Gold Hoops", price: 18000, category: "Jewelry", gender: "Women", tag: "New In",
      sizes: ["One Size"], colors: ["Champagne Gold"], swatches: ["#C9A24B"], trending: false, bestseller: false,
      desc: "Sculptural lightweight hollow hoops plated in tarnish-resistant champagne gold.",
      images: ["https://images.unsplash.com/photo-1771173652661-8245a9d94095?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1778182544519-47e71398c6fb?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-13", name: "Pearl & Gold Bracelet", price: 22000, category: "Jewelry", gender: "Unisex", tag: "Limited",
      sizes: ["S","M","L"], colors: ["Pearl / Gold"], swatches: ["#F4EFE6","#C9A24B"], trending: false, bestseller: false,
      desc: "Baroque freshwater pearls interlocked with hand-polished gold vermeil links.",
      images: ["https://images.unsplash.com/photo-1770721478216-3e5dbbe8dcc2?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1777286577770-8032341c7e4d?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-14", name: "Statement Summer Ring", price: 15000, category: "Jewelry", gender: "Unisex", tag: "New In",
      sizes: ["S","M","L"], colors: ["Brushed Gold"], swatches: ["#C9A24B"], trending: false, bestseller: false,
      desc: "Bold organic signet ring finished with high-gloss champagne gold plating.",
      images: ["https://images.unsplash.com/photo-1778759335424-8e6a02c47db0?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1777286577770-8032341c7e4d?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-15", name: "Leather Summer Sandals", price: 55000, category: "Shoes", gender: "Unisex", tag: "Trending",
      sizes: ["S","M","L","XL","XXL"], colors: ["Cognac / Ivory","Espresso"], swatches: ["#8F4F27","#332319"], trending: false, bestseller: false,
      desc: "Cushioned artisanal calf-leather cross-strap slides engineered for warm-weather poise.",
      images: ["https://images.unsplash.com/photo-1627388484741-74dcc56ec343?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1602678959647-330ed5dc886e?auto=format&fit=crop&w=900&q=80"]
    },
    {
      id: "sw-16", name: "Mini Crossbody Bag", price: 48000, category: "Bags", gender: "Unisex", tag: "New In",
      sizes: ["One Size"], colors: ["Stone Grey","Warm Taupe"], swatches: ["#9C968D","#6D5C4B"], trending: false, bestseller: false,
      desc: "Architectural compact pebble-leather crossbody with gold-tone clasp hardware.",
      images: ["https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1685528052059-1990cba99f84?auto=format&fit=crop&w=900&q=80"]
    }
  ],
  LOOKBOOK: [
    { title: "Look 01 — Solar Silk", note: "Sunset Satin Slip paired with Chunky Gold Hoops.", productId: "sw-02", img: "https://images.unsplash.com/photo-1794905797536-07177d90b94c?auto=format&fit=crop&w=900&q=80" },
    { title: "Look 02 — Riviera Linen", note: "Ivory Linen Summer Dress & Straw Bucket Hat.", productId: "sw-03", img: "https://images.unsplash.com/photo-1779154266208-1f8d8d236829?auto=format&fit=crop&w=900&q=80" },
    { title: "Look 03 — Resort Tailoring", note: "Linen Oversized Shirt styled relaxed for coastal heat.", productId: "sw-06", img: "https://images.unsplash.com/photo-1776633734832-ca4ad72e203a?auto=format&fit=crop&w=900&q=80" },
    { title: "Look 04 — Architectural Ease", note: "Classic Summer Co-ord Set in Crisp Ivory.", productId: "sw-05", img: "https://images.unsplash.com/photo-1776633734216-26b0dbcf61d1?auto=format&fit=crop&w=900&q=80" },
    { title: "Look 05 — Liquid Gold", note: "Layered 18K vermeil chains & Pearl Bracelet.", productId: "sw-11", img: "https://images.unsplash.com/photo-1777286577770-8032341c7e4d?auto=format&fit=crop&w=900&q=80" },
    { title: "Look 06 — Jetset Carry", note: "Mini Crossbody Bag with daytime essentials.", productId: "sw-16", img: "https://images.unsplash.com/photo-1685528052059-1990cba99f84?auto=format&fit=crop&w=900&q=80" }
  ],
  TESTIMONIALS: [
    { name: "Amaka O., Ikoyi", quote: "The Classic Co-ord Set drapes like couture. Wore it in Victoria Island and London without a wrinkle." },
    { name: "Tobi A., Abuja", quote: "Finally a Nigerian luxury label where unisex sizing is effortless and delivery arrived in 48 hours." },
    { name: "Zainab M., Lekki", quote: "The Golden Hour Maxi and Gold Hoops turned heads all evening. Packaging felt like a Paris maison." }
  ]
};
import { Product } from "@/contexts/CartContext";

export const categories = [
  { id: "electronics", name: "Elektronik", icon: "📱", color: "from-blue-500 to-cyan-500" },
  { id: "fashion", name: "Fashion", icon: "👗", color: "from-pink-500 to-rose-500" },
  { id: "home", name: "Rumah", icon: "🏠", color: "from-amber-500 to-orange-500" },
  { id: "beauty", name: "Kecantikan", icon: "💄", color: "from-purple-500 to-fuchsia-500" },
  { id: "sports", name: "Olahraga", icon: "⚽", color: "from-green-500 to-emerald-500" },
  { id: "food", name: "Makanan", icon: "🍔", color: "from-red-500 to-orange-500" },
  { id: "toys", name: "Mainan", icon: "🧸", color: "from-yellow-500 to-amber-500" },
  { id: "automotive", name: "Otomotif", icon: "🚗", color: "from-slate-500 to-zinc-500" },
];

export const products: Product[] = [
  // Electronics
  { id: "1", name: "iPhone 15 Pro Max 256GB", price: 19999000, originalPrice: 22999000, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80", category: "electronics", rating: 4.9, sold: 12500, seller: "Apple Official", description: "iPhone 15 Pro Max dengan chip A17 Pro, kamera 48MP, dan layar Super Retina XDR.", variants: [{ name: "Warna", options: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"] }, { name: "Storage", options: ["256GB", "512GB", "1TB"] }] },
  { id: "2", name: "Samsung Galaxy S24 Ultra", price: 17499000, originalPrice: 19999000, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80", category: "electronics", rating: 4.8, sold: 8900, seller: "Samsung Official", description: "Galaxy S24 Ultra dengan S Pen terintegrasi dan AI Galaxy." },
  { id: "7", name: "Sony WH-1000XM5 Headphones", price: 4999000, originalPrice: 5999000, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80", category: "electronics", rating: 4.9, sold: 9200, seller: "Sony Official", description: "Headphone noise-cancelling terbaik di kelasnya dengan suara Hi-Res Audio." },
  { id: "10", name: "iPad Pro M2 12.9 inch", price: 16999000, originalPrice: 18999000, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80", category: "electronics", rating: 4.8, sold: 6700, seller: "Apple Official", description: "iPad Pro dengan chip M2 dan layar Liquid Retina XDR." },
  { id: "13", name: "MacBook Air M3 15 inch", price: 21499000, originalPrice: 23999000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80", category: "electronics", rating: 4.9, sold: 4300, seller: "Apple Official", description: "MacBook Air dengan chip M3, layar 15 inch Liquid Retina, dan baterai hingga 18 jam." },
  { id: "14", name: "Samsung 55\" QLED 4K Smart TV", price: 8999000, originalPrice: 12499000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80", category: "electronics", rating: 4.7, sold: 3100, seller: "Samsung Official", description: "Smart TV QLED 4K dengan Quantum Dot dan SmartThings." },
  { id: "15", name: "AirPods Pro 2nd Gen", price: 3799000, originalPrice: 4299000, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&q=80", category: "electronics", rating: 4.8, sold: 18200, seller: "Apple Official", description: "AirPods Pro generasi ke-2 dengan Active Noise Cancellation dan USB-C." },
  { id: "16", name: "Nintendo Switch OLED", price: 5199000, originalPrice: 5699000, image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&q=80", category: "electronics", rating: 4.7, sold: 7600, seller: "Nintendo Store", description: "Nintendo Switch dengan layar OLED 7 inch vibrant." },

  // Fashion
  { id: "3", name: "Nike Air Max 90 Premium", price: 2199000, originalPrice: 2899000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "fashion", rating: 4.7, sold: 5600, seller: "Nike Store", variants: [{ name: "Ukuran", options: ["40", "41", "42", "43", "44"] }], description: "Sepatu ikonik dengan desain klasik dan kenyamanan premium." },
  { id: "8", name: "Uniqlo Airism Cotton T-Shirt", price: 199000, originalPrice: 299000, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", category: "fashion", rating: 4.5, sold: 45000, seller: "Uniqlo Official", description: "Kaos dengan teknologi Airism yang sejuk dan nyaman." },
  { id: "11", name: "Samsonite Koper Cabin 20 inch", price: 3450000, originalPrice: 4500000, image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400&q=80", category: "fashion", rating: 4.7, sold: 3400, seller: "Samsonite Official", description: "Koper cabin ringan dan kokoh untuk perjalanan bisnis." },
  { id: "17", name: "Levi's 501 Original Jeans", price: 1299000, originalPrice: 1699000, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", category: "fashion", rating: 4.6, sold: 8900, seller: "Levi's Official", description: "Celana jeans klasik 501 original fit." },
  { id: "18", name: "Ray-Ban Aviator Classic", price: 2599000, originalPrice: 3100000, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80", category: "fashion", rating: 4.8, sold: 6200, seller: "Ray-Ban Store", description: "Kacamata hitam aviator ikonik dengan lensa polarized." },
  { id: "19", name: "Zara Blazer Slim Fit", price: 1499000, originalPrice: 1999000, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", category: "fashion", rating: 4.5, sold: 4100, seller: "Zara Official", description: "Blazer slim fit modern untuk tampilan formal maupun kasual." },

  // Home
  { id: "4", name: "Dyson V15 Detect Vacuum", price: 9899000, originalPrice: 11999000, image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&q=80", category: "home", rating: 4.9, sold: 3200, seller: "Dyson Official", description: "Vacuum cleaner canggih dengan laser detect teknologi." },
  { id: "12", name: "Philips Air Fryer HD9252", price: 1599000, originalPrice: 2199000, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80", category: "home", rating: 4.6, sold: 11200, seller: "Philips Home", description: "Air fryer dengan teknologi Rapid Air untuk memasak tanpa minyak." },
  { id: "20", name: "IKEA KALLAX Rak 4x2", price: 1899000, originalPrice: 2299000, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", category: "home", rating: 4.5, sold: 5600, seller: "IKEA Indonesia", description: "Rak multifungsi 4x2 untuk penyimpanan rapi." },
  { id: "21", name: "Xiaomi Robot Vacuum S10+", price: 4299000, originalPrice: 5499000, image: "https://images.unsplash.com/photo-1603618090561-412154b4bd1b?w=400&q=80", category: "home", rating: 4.7, sold: 2800, seller: "Xiaomi Official", description: "Robot vacuum dengan navigasi LDS dan mopping otomatis." },

  // Beauty
  { id: "5", name: "SK-II Facial Treatment Essence 230ml", price: 2350000, originalPrice: 2890000, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80", category: "beauty", rating: 4.8, sold: 15000, seller: "SK-II Official", description: "Essence wajah dengan PITERA™ untuk kulit bercahaya." },
  { id: "22", name: "Estée Lauder Advanced Night Repair", price: 1890000, originalPrice: 2350000, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80", category: "beauty", rating: 4.9, sold: 9800, seller: "Estée Lauder", description: "Serum malam dengan teknologi Chronolux™ Power Signal." },
  { id: "23", name: "MAC Lipstick Ruby Woo", price: 399000, originalPrice: 450000, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&q=80", category: "beauty", rating: 4.7, sold: 22000, seller: "MAC Cosmetics", description: "Lipstik matte ikonik warna merah klasik." },
  { id: "24", name: "Laneige Water Sleeping Mask", price: 459000, originalPrice: 550000, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80", category: "beauty", rating: 4.6, sold: 16500, seller: "Laneige Official", description: "Masker tidur dengan Sleeping Microbiome™ technology." },

  // Sports
  { id: "6", name: "Adidas Ultraboost Light", price: 2800000, originalPrice: 3200000, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80", category: "sports", rating: 4.6, sold: 7800, seller: "Adidas Store", description: "Sepatu lari ringan dengan teknologi Boost terbaru." },
  { id: "25", name: "Yoga Mat Premium 6mm", price: 459000, originalPrice: 650000, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80", category: "sports", rating: 4.5, sold: 8200, seller: "Fitness World", description: "Matras yoga premium anti-slip dengan ketebalan 6mm." },
  { id: "26", name: "Garmin Forerunner 265", price: 6299000, originalPrice: 7199000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", category: "sports", rating: 4.8, sold: 3400, seller: "Garmin Official", description: "Smartwatch GPS running dengan AMOLED display." },

  // Food
  { id: "27", name: "Kopi Arabika Toraja 500g", price: 185000, originalPrice: 250000, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80", category: "food", rating: 4.8, sold: 12400, seller: "Kopi Nusantara", description: "Biji kopi arabika premium dari Toraja, Sulawesi." },
  { id: "28", name: "Cokelat Artisan Dark 70%", price: 89000, originalPrice: 120000, image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&q=80", category: "food", rating: 4.7, sold: 7600, seller: "Choco Craft", description: "Cokelat hitam artisan dengan kakao 70% premium." },
  { id: "29", name: "Madu Hutan Asli 650ml", price: 175000, originalPrice: 220000, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80", category: "food", rating: 4.6, sold: 9300, seller: "Madu Asli", description: "Madu hutan murni tanpa campuran, kaya antioksidan." },

  // Toys
  { id: "9", name: "LEGO Technic Lamborghini", price: 6499000, originalPrice: 7999000, image: "https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=400&q=80", category: "toys", rating: 4.9, sold: 2100, seller: "LEGO Store", description: "Set LEGO Technic Lamborghini Sián FKP 37 dengan 3696 pieces." },
  { id: "30", name: "Gundam RG Unicorn 1/144", price: 650000, originalPrice: 799000, image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400&q=80", category: "toys", rating: 4.8, sold: 4500, seller: "Hobby Japan", description: "Model kit Gundam Real Grade Unicorn skala 1/144." },
  { id: "31", name: "Rubik's Cube GAN 356 M", price: 459000, originalPrice: 550000, image: "https://images.unsplash.com/photo-1591991731833-b4807cf7ef94?w=400&q=80", category: "toys", rating: 4.7, sold: 3200, seller: "Cube Store", description: "Speed cube magnetik profesional untuk kompetisi." },

  // Automotive
  { id: "32", name: "Dashcam 4K VIOFO A229", price: 3899000, originalPrice: 4599000, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80", category: "automotive", rating: 4.8, sold: 2100, seller: "Auto Gadget", description: "Dashcam 4K dual channel dengan GPS dan WiFi." },
  { id: "33", name: "Car Air Purifier Xiaomi", price: 899000, originalPrice: 1299000, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=400&q=80", category: "automotive", rating: 4.5, sold: 5600, seller: "Xiaomi Official", description: "Pembersih udara mobil dengan HEPA filter dan PM2.5 display." },
];

export const flashSaleProducts = products.filter((_, i) => [0, 2, 4, 8, 12, 15, 20, 25].includes(i));

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
};

export const getDiscount = (price: number, originalPrice?: number) => {
  if (!originalPrice) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

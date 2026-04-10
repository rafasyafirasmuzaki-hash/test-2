export interface Review {
  id: string;
  productId: string;
  userName: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  photos: string[];
  helpful: number;
  variant?: string;
}

export const reviews: Review[] = [
  { id: "r1", productId: "1", userName: "Andi Pratama", avatar: "https://i.pravatar.cc/40?img=1", rating: 5, date: "2026-03-28", comment: "iPhone nya mantap banget! Kamera jernih, performa cepat. Pengiriman juga cepat dan aman.", photos: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&q=60", "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=200&q=60"], helpful: 24, variant: "Natural Titanium · 256GB" },
  { id: "r2", productId: "1", userName: "Siti Nurhaliza", avatar: "https://i.pravatar.cc/40?img=5", rating: 4, date: "2026-03-25", comment: "Bagus sih tapi harga agak mahal. Kualitas build premium, layar sangat tajam.", photos: ["https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=200&q=60"], helpful: 12 },
  { id: "r3", productId: "1", userName: "Budi Santoso", avatar: "https://i.pravatar.cc/40?img=3", rating: 5, date: "2026-03-20", comment: "Worth it! Battery tahan seharian penuh. Cocok untuk produktivitas dan gaming.", photos: [], helpful: 8 },
  { id: "r4", productId: "2", userName: "Diana Putri", avatar: "https://i.pravatar.cc/40?img=9", rating: 5, date: "2026-03-30", comment: "S Pen-nya sangat berguna! Layar lebar dan kamera zoom luar biasa.", photos: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200&q=60"], helpful: 18 },
  { id: "r5", productId: "2", userName: "Rizky Hidayat", avatar: "https://i.pravatar.cc/40?img=12", rating: 4, date: "2026-03-22", comment: "Samsung terbaik saat ini, AI-nya berguna banget. Agak berat tapi worth it.", photos: [], helpful: 7 },
  { id: "r6", productId: "3", userName: "Mega Ayu", avatar: "https://i.pravatar.cc/40?img=16", rating: 5, date: "2026-04-01", comment: "Sepatunya nyaman banget! Warna persis seperti di foto. Packaging rapi.", photos: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=60", "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=200&q=60"], helpful: 31, variant: "Ukuran 42" },
  { id: "r7", productId: "3", userName: "Fajar Ramadhan", avatar: "https://i.pravatar.cc/40?img=7", rating: 4, date: "2026-03-18", comment: "Design bagus, cushioning empuk. Sedikit sempit di bagian toe box.", photos: [], helpful: 5 },
  { id: "r8", productId: "5", userName: "Lina Marlina", avatar: "https://i.pravatar.cc/40?img=20", rating: 5, date: "2026-03-27", comment: "Kulit wajah jadi lebih glowing setelah pakai 2 minggu! Recommended banget.", photos: ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=60"], helpful: 42 },
  { id: "r9", productId: "7", userName: "Hendra Wijaya", avatar: "https://i.pravatar.cc/40?img=11", rating: 5, date: "2026-04-02", comment: "Noise cancelling terbaik yang pernah saya coba. Suara detail dan bass mantap.", photos: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&q=60"], helpful: 19 },
  { id: "r10", productId: "9", userName: "Tommy Lim", avatar: "https://i.pravatar.cc/40?img=8", rating: 5, date: "2026-03-15", comment: "LEGO set paling keren! Detail luar biasa, proses rakit seru banget.", photos: ["https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=200&q=60", "https://images.unsplash.com/photo-1560961911-ba7ef651a56c?w=200&q=60"], helpful: 27 },
  { id: "r11", productId: "4", userName: "Rina Susanti", avatar: "https://i.pravatar.cc/40?img=25", rating: 5, date: "2026-03-29", comment: "Vacuum terbaik! Laser detect-nya keren banget bisa lihat debu yang ga kelihatan.", photos: [], helpful: 15 },
  { id: "r12", productId: "6", userName: "Kevin Surya", avatar: "https://i.pravatar.cc/40?img=14", rating: 4, date: "2026-04-03", comment: "Ringan banget, nyaman buat lari jauh. Boost-nya berasa empuk.", photos: ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&q=60"], helpful: 11 },
  // Generic reviews for products without specific ones
  { id: "r13", productId: "8", userName: "Nadia Fitriani", avatar: "https://i.pravatar.cc/40?img=29", rating: 5, date: "2026-03-31", comment: "Bahannya adem banget, cocok buat iklim Indonesia. Beli 5 sekaligus!", photos: [], helpful: 33 },
  { id: "r14", productId: "10", userName: "Arief Wicaksono", avatar: "https://i.pravatar.cc/40?img=33", rating: 5, date: "2026-04-01", comment: "iPad Pro M2 luar biasa performanya. Buat editing video smooth banget.", photos: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&q=60"], helpful: 22 },
  { id: "r15", productId: "27", userName: "Dewi Kartika", avatar: "https://i.pravatar.cc/40?img=44", rating: 5, date: "2026-03-26", comment: "Aroma kopinya harum banget! Rasa smooth, tidak terlalu asam. Best coffee ever.", photos: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&q=60"], helpful: 16 },
];

export const getProductReviews = (productId: string) => reviews.filter(r => r.productId === productId);

export const getAverageRating = (productId: string) => {
  const productReviews = getProductReviews(productId);
  if (productReviews.length === 0) return 0;
  return productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
};

export const getRatingDistribution = (productId: string) => {
  const productReviews = getProductReviews(productId);
  const dist = [0, 0, 0, 0, 0];
  productReviews.forEach(r => dist[r.rating - 1]++);
  return dist;
};

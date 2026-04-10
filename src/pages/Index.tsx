import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap, Sparkles, Truck, Shield, CreditCard, Headphones, Star, TrendingUp, Gift, Loader2, ChevronLeft, ChevronRight, Flame, Eye } from "lucide-react";
import { categories, flashSaleProducts, products } from "@/data/products";
import { formatPrice } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useEffect, useState, useRef, useCallback } from "react";
import heroBanner from "@/assets/hero-banner.jpg";

const FlashSaleTimer = () => {
  const [time, setTime] = useState({ h: 5, m: 23, s: 45 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex items-center gap-1">
      {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="gradient-primary rounded-lg px-2.5 py-1 text-sm font-bold text-primary-foreground shadow-glow">{v}</span>
          {i < 2 && <span className="font-bold text-primary">:</span>}
        </span>
      ))}
    </div>
  );
};

const features = [
  { icon: Truck, title: "Gratis Ongkir", desc: "Untuk semua pesanan" },
  { icon: Shield, title: "100% Original", desc: "Garansi produk asli" },
  { icon: CreditCard, title: "Pembayaran Aman", desc: "Berbagai metode bayar" },
  { icon: Headphones, title: "CS 24/7", desc: "Bantuan kapan saja" },
];

const promoSlides = [
  {
    title: "MEGA SALE",
    subtitle: "Diskon Hingga 70%",
    desc: "Belanja sekarang dan nikmati cashback tambahan untuk pengguna baru!",
    cta: "Belanja Sekarang",
    link: "/products",
    gradient: "from-primary via-accent to-primary",
    icon: Flame,
  },
  {
    title: "FLASH DEAL",
    subtitle: "Produk Terbatas",
    desc: "Harga spesial hanya berlaku 24 jam. Jangan sampai kehabisan!",
    cta: "Lihat Flash Deal",
    link: "/products?cat=electronics",
    gradient: "from-warning via-sale to-warning",
    icon: Zap,
  },
  {
    title: "NEW ARRIVAL",
    subtitle: "Koleksi Terbaru 2026",
    desc: "Temukan gaya terkini dari brand-brand ternama dunia.",
    cta: "Jelajahi Koleksi",
    link: "/products?cat=fashion",
    gradient: "from-accent via-primary to-accent",
    icon: Sparkles,
  },
];

const promoCards = [
  { title: "Cashback 50%", desc: "Pengguna baru", icon: Gift, gradient: "from-primary to-accent" },
  { title: "Trending Now", desc: "Produk terpopuler", icon: TrendingUp, gradient: "from-accent to-primary" },
  { title: "Best Seller", desc: "Paling laris", icon: Star, gradient: "from-primary to-primary" },
];

const heroProducts = products.slice(0, 8);

// Live activity ticker
const liveActivities = [
  "Budi dari Jakarta membeli iPhone 15 Pro Max",
  "Sari dari Bandung menambahkan Nike Air Max ke keranjang",
  "Andi dari Surabaya memberi rating ⭐5 untuk Galaxy S24",
  "Lisa dari Yogya membeli Sony WH-1000XM5",
  "Reza dari Medan mendapat cashback Rp500.000",
  "Dewi dari Bali membeli AirPods Pro 2nd Gen",
];

const LiveActivityTicker = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setIdx(p => (p + 1) % liveActivities.length), 3500);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="overflow-hidden h-6 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-success animate-pulse" />
          {liveActivities[idx]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// Promo Carousel
const PromoCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => setCurrent(p => (p + 1) % promoSlides.length), 4000);
    return () => clearInterval(interval);
  }, [paused]);

  const slide = promoSlides[current];

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.4 }}
          className={`bg-gradient-to-br ${slide.gradient} p-6 md:p-10 text-primary-foreground min-h-[180px] md:min-h-[220px] flex flex-col justify-center relative`}
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <slide.icon className="h-6 w-6" />
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">{slide.subtitle}</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">{slide.title}</h2>
            <p className="mt-2 text-sm md:text-base opacity-85 max-w-md">{slide.desc}</p>
            <Link to={slide.link} className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-2.5 text-sm font-bold text-foreground shadow-lg transition-all hover:scale-105">
              {slide.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav dots & arrows */}
      <button onClick={() => setCurrent(p => (p - 1 + promoSlides.length) % promoSlides.length)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-primary-foreground/20 backdrop-blur-sm p-1.5 text-primary-foreground hover:bg-primary-foreground/40 transition-colors">
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button onClick={() => setCurrent(p => (p + 1) % promoSlides.length)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-primary-foreground/20 backdrop-blur-sm p-1.5 text-primary-foreground hover:bg-primary-foreground/40 transition-colors">
        <ChevronRight className="h-4 w-4" />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {promoSlides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-primary-foreground" : "w-2 bg-primary-foreground/40"}`} />
        ))}
      </div>
    </div>
  );
};

const ParallaxHero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        if (rect.bottom > 0) setScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live viewer count
  const [viewers, setViewers] = useState(1247);
  useEffect(() => {
    const interval = setInterval(() => setViewers(v => v + Math.floor(Math.random() * 5) - 2), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={heroRef} className="relative overflow-hidden min-h-[520px] md:min-h-[600px]">
      <div className="absolute inset-0 gradient-hero" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
        <img src={heroBanner} alt="" width={1920} height={800} className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" />
      </div>


      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-10" />

      <div className="container relative z-20 flex flex-col items-center justify-center text-center min-h-[520px] md:min-h-[600px]" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground backdrop-blur-md mb-5">
            <Sparkles className="h-4 w-4" /> Promo Spesial Bulan Ini
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-primary-foreground md:text-6xl lg:text-7xl tracking-tight drop-shadow-lg">
            SMANTI<br />
            <span style={{ color: "hsl(50, 95%, 65%)" }}>STORE</span>
          </h1>
          <p className="mt-5 text-base text-primary-foreground/85 md:text-lg max-w-lg mx-auto leading-relaxed">
            Temukan jutaan produk berkualitas dengan harga terjangkau. Gratis ongkir & cashback setiap hari.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-7 py-3.5 font-bold text-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl">
              Mulai Belanja <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/products?cat=electronics" className="inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/30 bg-primary-foreground/10 px-7 py-3.5 font-semibold text-primary-foreground backdrop-blur-sm transition-all hover:bg-primary-foreground/20">
              Lihat Promo
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }} className="mt-10 flex gap-6 md:gap-10">
          {[
            { value: "10M+", label: "Pengguna" },
            { value: "50M+", label: "Produk" },
            { value: "99%", label: "Kepuasan" },
          ].map(stat => (
            <div key={stat.label} className="text-primary-foreground text-center">
              <p className="text-xl md:text-3xl font-bold">{stat.value}</p>
              <p className="text-xs opacity-70">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Live viewers badge */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur-md px-4 py-1.5 border border-primary-foreground/20">
          <Eye className="h-3.5 w-3.5 text-primary-foreground" />
          <span className="text-xs text-primary-foreground font-medium">{viewers.toLocaleString()} orang sedang belanja</span>
        </motion.div>
      </div>
    </section>
  );
};
// Cycle through real products — keeps valid IDs so product detail pages work
const generateMoreProducts = (offset: number, perPage: number) => {
  return Array.from({ length: perPage }, (_, i) => {
    const idx = (offset + i) % products.length;
    return products[idx];
  });
};

const Index = () => {
  const [visibleProducts, setVisibleProducts] = useState(products.slice(0, 18));
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(() => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setVisibleProducts(prev => {
        const more = generateMoreProducts(prev.length, 12);
        return [...prev, ...more];
      });
      setPage(p => p + 1);
      setLoading(false);
    }, 600);
  }, [loading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 0.1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore]);
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Parallax Hero - Product Showcase */}
      <ParallaxHero />

      {/* Features bar */}
      <section className="border-b border-border bg-card shadow-sm">
        <div className="container py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-secondary"
              >
                <div className="rounded-xl gradient-primary p-2.5 shadow-glow">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-sliding Promo Carousel */}
      <section className="container py-6">
        <PromoCarousel />
      </section>

      {/* Live Activity Ticker + Promo Cards */}
      <section className="container py-4">
        <div className="mb-4 rounded-xl border border-border bg-card px-4 py-2.5">
          <LiveActivityTicker />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {promoCards.map((promo, i) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to="/products" className={`block rounded-2xl bg-gradient-to-br ${promo.gradient} p-5 text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-xl`}>
                <promo.icon className="h-8 w-8 mb-2 opacity-80" />
                <p className="font-display text-lg font-bold">{promo.title}</p>
                <p className="text-sm opacity-80">{promo.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container py-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Kategori</h2>
          <Link to="/products" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
            Lihat Semua <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 flex gap-3 overflow-x-auto no-scrollbar md:grid md:grid-cols-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className="shrink-0 w-[72px] md:w-auto"
            >
              <Link
                to={`/products?cat=${cat.id}`}
                className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary/40 group w-full"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                <span className="text-[10px] font-medium text-center leading-tight">{cat.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="bg-gradient-to-r from-sale/5 via-warning/5 to-sale/5">
        <div className="container py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Zap className="h-6 w-6 fill-sale text-sale animate-pulse-sale" />
                <h2 className="font-display text-2xl font-bold">Flash Sale</h2>
              </div>
              <FlashSaleTimer />
            </div>
            <Link to="/products" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              Lihat Semua <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {flashSaleProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container py-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">🏆 Terlaris Minggu Ini</h2>
          <Link to="/products?sort=sold" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
            Lihat Semua <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {[...products].sort((a, b) => b.sold - a.sold).slice(0, 6).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container py-4">
        <div className="gradient-primary rounded-3xl p-8 md:p-14 text-center relative overflow-hidden shadow-glow">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
          <div className="relative">
            <img src="/logo-smanti.jpg" alt="SMANTI" className="h-14 w-14 rounded-2xl mx-auto mb-4 border-2 border-white/20 shadow-lg" />
            <h2 className="font-display text-2xl md:text-4xl font-bold text-primary-foreground tracking-tight">Jadi Seller di SMANTI STORE</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-md mx-auto">Mulai bisnis online-mu sekarang. Gratis daftar, jutaan pelanggan menanti!</p>
            <Link to="/seller" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-8 py-3.5 font-bold text-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl">
              Mulai Jualan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="container py-8">
        <h2 className="font-display text-2xl font-bold">Rekomendasi Untukmu</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visibleProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i < 18 ? i : 0} />
          ))}
        </div>

        {/* Infinite scroll loader */}
        <div ref={loaderRef} className="flex items-center justify-center py-10">
          {loading ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-primary">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-sm font-medium">Memuat produk lainnya...</span>
            </motion.div>
          ) : (
            <p className="text-xs text-muted-foreground">Scroll untuk melihat lebih banyak produk</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-8">
        <div className="container py-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <img src="/logo-smanti.jpg" alt="SMANTI" className="h-9 w-9 rounded-xl object-cover shadow-sm" />
                <h3 className="font-brand text-lg">SMANTI STORE</h3>
              </div>
              <p className="text-sm text-muted-foreground">Platform belanja online terpercaya dengan jutaan produk berkualitas.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Layanan</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/settings" className="hover:text-primary transition-colors">Bantuan</Link></li>
                <li><Link to="/settings" className="hover:text-primary transition-colors">Pengembalian</Link></li>
                <li><Link to="/settings" className="hover:text-primary transition-colors">Pengiriman</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/settings" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
                <li><Link to="/settings" className="hover:text-primary transition-colors">Karir</Link></li>
                <li><Link to="/settings" className="hover:text-primary transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Ikuti Kami</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
            © 2026 SMANTI STORE. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

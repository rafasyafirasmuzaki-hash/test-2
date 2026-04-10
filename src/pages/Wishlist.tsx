import { Heart, Bell, BellRing, TrendingDown, Trash2, ShoppingCart, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { products, formatPrice, getDiscount } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

const priceDropAlerts = [
  { productId: "1", oldPrice: 22999000, newPrice: 19999000, date: "2 jam lalu" },
  { productId: "7", oldPrice: 5999000, newPrice: 4999000, date: "5 jam lalu" },
  { productId: "3", oldPrice: 2899000, newPrice: 2199000, date: "1 hari lalu" },
  { productId: "9", oldPrice: 7999000, newPrice: 6499000, date: "2 hari lalu" },
];

const Wishlist = () => {
  const { wishlist, toggleWishlist, addItem } = useCart();
  const wishedProducts = products.filter(p => wishlist.includes(p.id));
  const [notifyIds, setNotifyIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"wishlist" | "alerts">("wishlist");

  const toggleNotify = (id: string) => {
    setNotifyIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      toast.success(next.includes(id) ? "Notifikasi harga aktif!" : "Notifikasi dimatikan");
      return next;
    });
  };

  const relevantAlerts = priceDropAlerts.filter(a => wishlist.includes(a.productId));

  return (
    <div className="container py-6 min-h-[70vh]">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="font-display text-2xl font-bold flex items-center gap-2">
          <Heart className="h-6 w-6 fill-sale text-sale" /> Wishlist Saya
          <Badge className="bg-sale/10 text-sale border-0">{wishedProducts.length}</Badge>
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Simpan produk favorit & dapatkan notifikasi saat harga turun</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { key: "wishlist" as const, label: "Produk Favorit", icon: Heart, count: wishedProducts.length },
          { key: "alerts" as const, label: "Harga Turun", icon: TrendingDown, count: relevantAlerts.length },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${activeTab === tab.key ? "gradient-primary text-primary-foreground shadow-glow" : "bg-secondary hover:bg-secondary/80"}`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
            {tab.count > 0 && (
              <span className={`rounded-full px-1.5 py-0.5 text-xs ${activeTab === tab.key ? "bg-primary-foreground/20" : "bg-primary/10 text-primary"}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "wishlist" && (
          <motion.div key="wishlist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {wishedProducts.length === 0 ? (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="rounded-2xl border-2 border-dashed border-border bg-card p-12 text-center">
                <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground/20" />
                <h3 className="font-display text-lg font-bold mb-2">Wishlist Kosong</h3>
                <p className="text-sm text-muted-foreground mb-6">Simpan produk yang kamu suka untuk membelinya nanti</p>
                <Link to="/products" className="inline-flex items-center gap-2 gradient-primary rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform">
                  Jelajahi Produk <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ) : (
              <div className="space-y-3">
                {wishedProducts.map((product, i) => {
                  const discount = getDiscount(product.price, product.originalPrice);
                  const isNotified = notifyIds.includes(product.id);
                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: i * 0.05 }}
                      className="group flex gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:shadow-lg hover:-translate-y-0.5"
                    >
                      <Link to={`/product/${product.id}`} className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                        {discount > 0 && (
                          <Badge className="absolute left-1 top-1 bg-sale text-sale-foreground border-0 text-[10px] px-1.5">-{discount}%</Badge>
                        )}
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${product.id}`}>
                          <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors">{product.name}</h3>
                        </Link>
                        <p className="text-xs text-muted-foreground mt-0.5">{product.seller}</p>
                        <div className="flex items-baseline gap-2 mt-1.5">
                          <span className="font-bold text-primary">{formatPrice(product.price)}</span>
                          {product.originalPrice && (
                            <span className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => { addItem(product); toast.success("Ditambahkan ke keranjang!"); }}
                            className="flex items-center gap-1.5 rounded-lg gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:shadow-glow transition-all"
                          >
                            <ShoppingCart className="h-3 w-3" /> Beli
                          </button>
                          <button
                            onClick={() => toggleNotify(product.id)}
                            className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${isNotified ? "border-warning bg-warning/10 text-warning" : "border-border hover:border-primary/50"}`}
                            title="Notifikasi harga turun"
                          >
                            {isNotified ? <BellRing className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                            {isNotified ? "Aktif" : "Alert"}
                          </button>
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-1.5 text-xs font-medium text-destructive transition-all hover:bg-destructive/10"
                          >
                            <Trash2 className="h-3 w-3" /> Hapus
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "alerts" && (
          <motion.div key="alerts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {relevantAlerts.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-border bg-card p-12 text-center">
                <TrendingDown className="h-16 w-16 mx-auto mb-4 text-muted-foreground/20" />
                <h3 className="font-display text-lg font-bold mb-2">Belum Ada Notifikasi</h3>
                <p className="text-sm text-muted-foreground">Tambahkan produk ke wishlist dan aktifkan alert harga</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-4 rounded-xl bg-primary/5 border border-primary/20 p-3">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <p className="text-sm"><span className="font-semibold">Kabar baik!</span> Ada {relevantAlerts.length} produk wishlist-mu yang harganya turun</p>
                </div>
                {relevantAlerts.map((alert, i) => {
                  const product = products.find(p => p.id === alert.productId);
                  if (!product) return null;
                  const dropPct = Math.round(((alert.oldPrice - alert.newPrice) / alert.oldPrice) * 100);
                  return (
                    <motion.div
                      key={alert.productId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4"
                    >
                      <Link to={`/product/${product.id}`} className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                      </Link>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <Link to={`/product/${product.id}`}>
                            <h3 className="font-medium text-sm hover:text-primary transition-colors">{product.name}</h3>
                          </Link>
                          <Badge className="bg-sale text-sale-foreground border-0 text-xs flex-shrink-0">
                            <TrendingDown className="h-3 w-3 mr-1" />-{dropPct}%
                          </Badge>
                        </div>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="font-bold text-primary">{formatPrice(alert.newPrice)}</span>
                          <span className="text-xs text-muted-foreground line-through">{formatPrice(alert.oldPrice)}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">{alert.date}</span>
                          <button
                            onClick={() => { addItem(product); toast.success("Ditambahkan ke keranjang!"); }}
                            className="flex items-center gap-1 gradient-primary rounded-lg px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm"
                          >
                            <ShoppingCart className="h-3 w-3" /> Beli Sekarang
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Wishlist;

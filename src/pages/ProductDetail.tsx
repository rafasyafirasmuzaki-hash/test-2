import { useParams, Link } from "react-router-dom";
import { products, formatPrice, getDiscount } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";
import ProductReviews from "@/components/ProductReviews";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addItem, wishlist, toggleWishlist } = useCart();
  const [qty, setQty] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <p className="text-lg">Produk tidak ditemukan</p>
        <Link to="/products" className="mt-4 inline-block text-primary hover:underline">Kembali ke produk</Link>
      </div>
    );
  }

  const discount = getDiscount(product.price, product.originalPrice);
  const isWished = wishlist.includes(product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);

  const handleAdd = () => {
    addItem(product, qty, selectedVariants);
    toast.success(`${product.name} ditambahkan ke keranjang!`);
  };

  return (
    <div className="container py-6">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Image */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative overflow-hidden rounded-2xl border border-border">
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
          {discount > 0 && (
            <Badge className="absolute left-4 top-4 bg-sale text-sale-foreground border-0 text-sm font-bold px-3 py-1">
              -{discount}%
            </Badge>
          )}
        </motion.div>

        {/* Info */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <p className="text-sm text-muted-foreground">{product.seller}</p>
          <h1 className="mt-1 font-display text-2xl font-bold md:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-warning text-warning" />
              <span className="font-semibold">{product.rating}</span>
            </div>
            <span className="text-muted-foreground">|</span>
            <span className="text-sm text-muted-foreground">{product.sold.toLocaleString()} terjual</span>
          </div>

          <div className="mt-4 rounded-xl bg-secondary p-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                  <Badge className="bg-sale/10 text-sale border-0">-{discount}%</Badge>
                </>
              )}
            </div>
          </div>

          {/* Variants */}
          {product.variants?.map(variant => (
            <div key={variant.name} className="mt-4">
              <p className="text-sm font-semibold mb-2">{variant.name}</p>
              <div className="flex flex-wrap gap-2">
                {variant.options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSelectedVariants(prev => ({ ...prev, [variant.name]: opt }))}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${selectedVariants[variant.name] === opt ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-sm font-semibold">Jumlah</span>
            <div className="flex items-center gap-2 rounded-lg border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2 hover:bg-secondary transition-colors"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-2 hover:bg-secondary transition-colors"><Plus className="h-4 w-4" /></button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button onClick={handleAdd} className="gradient-primary flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
              <ShoppingCart className="h-5 w-5" /> Tambah ke Keranjang
            </button>
            <button onClick={() => toggleWishlist(product.id)} className={`rounded-xl border border-border p-3.5 transition-all hover:border-sale ${isWished ? "bg-sale/10" : ""}`}>
              <Heart className={`h-5 w-5 ${isWished ? "fill-sale text-sale" : ""}`} />
            </button>
            <button className="rounded-xl border border-border p-3.5 transition-all hover:border-primary">
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          {/* Features */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: "Gratis Ongkir" },
              { icon: Shield, label: "Garansi Resmi" },
              { icon: RotateCcw, label: "7 Hari Retur" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 rounded-lg border border-border p-3 text-center">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>

          {product.description && (
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Deskripsi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Reviews */}
      <ProductReviews productId={product.id} rating={product.rating} />

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold mb-6">Produk Serupa</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;

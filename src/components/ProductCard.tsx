import { Link } from "react-router-dom";
import { Product } from "@/contexts/CartContext";
import { useCart } from "@/contexts/CartContext";
import { formatPrice, getDiscount } from "@/data/products";
import { Heart, Star, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addItem, wishlist, toggleWishlist } = useCart();
  const discount = getDiscount(product.price, product.originalPrice);
  const isWished = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border/60 card-hover"
      style={{ boxShadow: "var(--shadow-sm)" }}
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-secondary/40" style={{ aspectRatio: "1" }}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />

        {discount > 0 && (
          <div className="absolute left-3 top-3">
            <span className="gradient-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wide">
              -{discount}%
            </span>
          </div>
        )}

        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className={`absolute right-3 top-3 rounded-full p-2 transition-all duration-200 ${
            isWished
              ? "bg-sale/90 text-white"
              : "bg-card/80 text-muted-foreground backdrop-blur-sm hover:bg-card hover:text-sale"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isWished ? "fill-current" : ""}`} />
        </button>

        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <button
            onClick={(e) => { e.preventDefault(); addItem(product); }}
            className="w-full gradient-primary py-2.5 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Tambah ke Keranjang
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-3.5">
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest truncate mb-1">
          {product.seller}
        </p>
        <Link to={`/product/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium leading-snug hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2.5 flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="ml-1.5 text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs">
            <Star className="h-3 w-3 fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" />
            <span className="font-semibold text-foreground">{product.rating}</span>
          </div>
        </div>

        <div className="mt-1 text-[11px] text-muted-foreground">
          {product.sold.toLocaleString()} terjual
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

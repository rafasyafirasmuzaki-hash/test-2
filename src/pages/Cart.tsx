import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/data/products";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Cart = () => {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center py-20 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
        <h2 className="mt-4 font-display text-2xl font-bold">Keranjang Kosong</h2>
        <p className="mt-2 text-muted-foreground">Yuk mulai belanja!</p>
        <Link to="/products" className="gradient-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground">
          Belanja Sekarang <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Keranjang ({items.length})</h1>
        <button onClick={clearCart} className="text-sm text-destructive hover:underline">Hapus Semua</button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {items.map(item => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-4 rounded-xl border border-border bg-card p-4"
              >
                <Link to={`/product/${item.product.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                  <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product.id}`} className="font-medium hover:text-primary line-clamp-2">{item.product.name}</Link>
                  <p className="mt-1 text-sm text-muted-foreground">{item.product.seller}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-bold text-primary">{formatPrice(item.product.price)}</span>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-lg border border-border">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 hover:bg-secondary"><Minus className="h-3 w-3" /></button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 hover:bg-secondary"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => removeItem(item.product.id)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="rounded-xl border border-border bg-card p-6 h-fit sticky top-28">
          <h3 className="font-display text-lg font-bold">Ringkasan Belanja</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal ({items.length} produk)</span><span>{formatPrice(totalPrice)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Ongkos Kirim</span><span className="text-success font-medium">Gratis</span></div>
            <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
              <span>Total</span><span className="text-primary">{formatPrice(totalPrice)}</span>
            </div>
          </div>
          <Link to="/checkout" className="gradient-primary mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
            Checkout <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;

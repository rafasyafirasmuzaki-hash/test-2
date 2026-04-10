import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/data/products";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, CreditCard, Truck, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const steps = ["Alamat", "Pengiriman", "Pembayaran", "Konfirmasi"];

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const [address, setAddress] = useState({ name: "", phone: "", street: "", city: "", postal: "" });

  if (items.length === 0) {
    return (
      <div className="container py-20 text-center">
        <p className="text-lg">Keranjang kosong</p>
        <Link to="/products" className="mt-4 inline-block text-primary hover:underline">Belanja dulu</Link>
      </div>
    );
  }

  const handleComplete = () => {
    clearCart();
    toast.success("Pesanan berhasil dibuat! 🎉");
    navigate("/");
  };

  const stepIcons = [MapPin, Truck, CreditCard, CheckCircle2];

  return (
    <div className="container py-6">
      <Link to="/cart" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> Kembali ke keranjang
      </Link>
      <h1 className="font-display text-3xl font-bold">Checkout</h1>

      {/* Progress */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {steps.map((s, i) => {
          const Icon = stepIcons[i];
          return (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${i <= step ? "gradient-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`h-0.5 w-8 rounded-full ${i < step ? "gradient-primary" : "bg-border"}`} />}
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-xl border border-border bg-card p-6">
            {step === 0 && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold">Alamat Pengiriman</h3>
                {[
                  { key: "name", label: "Nama Lengkap", placeholder: "John Doe" },
                  { key: "phone", label: "No. Telepon", placeholder: "081234567890" },
                  { key: "street", label: "Alamat", placeholder: "Jl. Contoh No. 123" },
                  { key: "city", label: "Kota", placeholder: "Jakarta" },
                  { key: "postal", label: "Kode Pos", placeholder: "12345" },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-sm font-medium">{field.label}</label>
                    <input
                      value={address[field.key as keyof typeof address]}
                      onChange={e => setAddress(prev => ({ ...prev, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                ))}
              </div>
            )}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold">Metode Pengiriman</h3>
                {[
                  { name: "Reguler (3-5 hari)", price: "Gratis", checked: true },
                  { name: "Express (1-2 hari)", price: "Rp25.000", checked: false },
                  { name: "Same Day", price: "Rp50.000", checked: false },
                ].map((method, i) => (
                  <label key={i} className="flex items-center gap-4 rounded-lg border border-border p-4 cursor-pointer hover:border-primary transition-colors">
                    <input type="radio" name="shipping" defaultChecked={method.checked} className="accent-[hsl(var(--primary))]" />
                    <div className="flex-1">
                      <p className="font-medium">{method.name}</p>
                    </div>
                    <span className="font-semibold text-primary">{method.price}</span>
                  </label>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold">Pembayaran</h3>
                {["Transfer Bank", "Kartu Kredit/Debit", "E-Wallet (OVO, GoPay, Dana)", "COD"].map((method, i) => (
                  <label key={i} className="flex items-center gap-4 rounded-lg border border-border p-4 cursor-pointer hover:border-primary transition-colors">
                    <input type="radio" name="payment" defaultChecked={i === 0} className="accent-[hsl(var(--primary))]" />
                    <span className="font-medium">{method}</span>
                  </label>
                ))}
              </div>
            )}
            {step === 3 && (
              <div className="text-center py-8">
                <CheckCircle2 className="h-16 w-16 text-success mx-auto" />
                <h3 className="mt-4 font-display text-2xl font-bold">Konfirmasi Pesanan</h3>
                <p className="mt-2 text-muted-foreground">Total: <span className="font-bold text-primary text-lg">{formatPrice(totalPrice)}</span></p>
                <p className="text-sm text-muted-foreground mt-1">{items.length} produk</p>
              </div>
            )}
          </motion.div>

          <div className="mt-4 flex justify-between">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="rounded-xl border border-border px-6 py-2.5 font-medium transition-colors hover:bg-secondary">
                Kembali
              </button>
            )}
            <button
              onClick={() => step < 3 ? setStep(step + 1) : handleComplete()}
              className="gradient-primary ml-auto rounded-xl px-8 py-2.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
            >
              {step < 3 ? "Lanjutkan" : "Buat Pesanan"}
            </button>
          </div>
        </div>

        {/* Order summary */}
        <div className="rounded-xl border border-border bg-card p-6 h-fit sticky top-28">
          <h3 className="font-display text-lg font-bold">Pesanan</h3>
          <div className="mt-4 space-y-3 max-h-60 overflow-y-auto">
            {items.map(item => (
              <div key={item.product.id} className="flex gap-3">
                <img src={item.product.image} alt={item.product.name} className="h-12 w-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">{item.quantity}x {formatPrice(item.product.price)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-border pt-3 flex justify-between font-bold">
            <span>Total</span><span className="text-primary">{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

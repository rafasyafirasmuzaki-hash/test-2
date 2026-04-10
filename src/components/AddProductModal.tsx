import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Plus, Trash2, ImagePlus } from "lucide-react";
import { categories } from "@/data/products";

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (product: any) => void;
}

const AddProductModal = ({ open, onClose, onAdd }: AddProductModalProps) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    originalPrice: "",
    category: "electronics",
    description: "",
    seller: "Tokoku Official",
    image: "",
  });
  const [variants, setVariants] = useState<{ name: string; options: string }[]>([]);
  const [imagePreview, setImagePreview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    const product = {
      id: `custom-${Date.now()}`,
      name: form.name,
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      image: form.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      category: form.category,
      rating: 5.0,
      sold: 0,
      seller: form.seller,
      description: form.description,
      variants: variants.filter(v => v.name && v.options).map(v => ({
        name: v.name,
        options: v.options.split(",").map(o => o.trim()).filter(Boolean),
      })),
    };
    onAdd(product);
    setForm({ name: "", price: "", originalPrice: "", category: "electronics", description: "", seller: "Tokoku Official", image: "" });
    setVariants([]);
    setImagePreview("");
    onClose();
  };

  const sampleImages = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80",
    "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&q=80",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl"
          >
            <div className="sticky top-0 z-10 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Tambah Produk Baru</h2>
              <button onClick={onClose} className="rounded-full p-2 hover:bg-secondary transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image selection */}
              <div>
                <label className="text-sm font-semibold mb-2 block">Foto Produk</label>
                <div className="grid grid-cols-3 gap-2">
                  {sampleImages.map(img => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => { setForm(f => ({ ...f, image: img })); setImagePreview(img); }}
                      className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${form.image === img ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/50"}`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
                <div className="mt-2">
                  <input
                    type="url"
                    placeholder="Atau masukkan URL gambar..."
                    value={form.image}
                    onChange={e => { setForm(f => ({ ...f, image: e.target.value })); setImagePreview(e.target.value); }}
                    className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="text-sm font-semibold mb-1.5 block">Nama Produk *</label>
                <input
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Contoh: iPhone 16 Pro Max 256GB"
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Price row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-semibold mb-1.5 block">Harga (Rp) *</label>
                  <input
                    required
                    type="number"
                    value={form.price}
                    onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                    placeholder="1000000"
                    className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1.5 block">Harga Asli (Rp)</label>
                  <input
                    type="number"
                    value={form.originalPrice}
                    onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))}
                    placeholder="1500000"
                    className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-semibold mb-1.5 block">Kategori</label>
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-semibold mb-1.5 block">Deskripsi</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={3}
                  placeholder="Deskripsikan produk Anda..."
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>

              {/* Variants */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold">Varian</label>
                  <button
                    type="button"
                    onClick={() => setVariants(v => [...v, { name: "", options: "" }])}
                    className="text-xs text-primary font-medium flex items-center gap-1 hover:underline"
                  >
                    <Plus className="h-3 w-3" /> Tambah Varian
                  </button>
                </div>
                {variants.map((v, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      placeholder="Nama (Warna)"
                      value={v.name}
                      onChange={e => setVariants(vs => vs.map((vr, j) => j === i ? { ...vr, name: e.target.value } : vr))}
                      className="flex-1 rounded-lg border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-primary"
                    />
                    <input
                      placeholder="Opsi (Merah, Biru)"
                      value={v.options}
                      onChange={e => setVariants(vs => vs.map((vr, j) => j === i ? { ...vr, options: e.target.value } : vr))}
                      className="flex-[2] rounded-lg border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-primary"
                    />
                    <button type="button" onClick={() => setVariants(vs => vs.filter((_, j) => j !== i))} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full gradient-primary rounded-xl py-3 font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <Upload className="h-4 w-4" /> Publikasikan Produk
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddProductModal;

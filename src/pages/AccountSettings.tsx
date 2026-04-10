import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Store, Building2, Users, Headphones, ChevronRight, ChevronDown,
  Camera, Mail, Phone, MapPin, Globe, Shield, Bell, CreditCard,
  Lock, Eye, EyeOff, Save, Instagram, Twitter, Facebook, Youtube,
  FileText, HelpCircle, MessageSquare, Star, Award, Package
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Section = "pengguna" | "toko" | "perusahaan" | "ikuti" | "layanan";

const AccountSettings = () => {
  const [activeSection, setActiveSection] = useState<Section>("pengguna");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Pengguna Demo",
    email: "demo@tokoku.com",
    phone: "081234567890",
    gender: "Laki-laki",
    birthdate: "1995-05-15",
    address: "Jl. Sudirman No. 123, Jakarta Selatan",
  });

  const [shop, setShop] = useState({
    name: "Toko Saya Official",
    description: "Menjual berbagai produk berkualitas dengan harga terbaik",
    category: "electronics",
    city: "Jakarta Selatan",
    operationalHours: "08:00 - 22:00",
    responseTime: "< 1 jam",
  });

  const [notifications, setNotifications] = useState({
    order: true,
    promo: true,
    chat: true,
    review: false,
    newsletter: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sections: { key: Section; label: string; icon: any; desc: string }[] = [
    { key: "pengguna", label: "Pengguna", icon: User, desc: "Profil & keamanan akun" },
    { key: "toko", label: "Toko Ku", icon: Store, desc: "Pengaturan toko online" },
    { key: "perusahaan", label: "Perusahaan", icon: Building2, desc: "Info & kebijakan" },
    { key: "ikuti", label: "Ikuti Kami", icon: Users, desc: "Media sosial & komunitas" },
    { key: "layanan", label: "Layanan", icon: Headphones, desc: "Bantuan & dukungan" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="gradient-primary">
        <div className="container py-8">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">Pengaturan Akun</h1>
          <p className="text-primary-foreground/80 text-sm mt-1">Kelola profil, toko, dan preferensi Anda</p>
        </div>
      </div>

      <div className="container py-6">
        <div className="grid gap-6 md:grid-cols-[280px,1fr]">
          {/* Sidebar menu */}
          <div className="space-y-1.5">
            {sections.map(s => (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                className={`w-full flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all ${
                  activeSection === s.key
                    ? "gradient-primary text-primary-foreground shadow-glow"
                    : "bg-card border border-border hover:border-primary/30 hover:shadow-sm"
                }`}
              >
                <s.icon className="h-5 w-5 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-sm">{s.label}</p>
                  <p className={`text-xs truncate ${activeSection === s.key ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{s.desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 ml-auto shrink-0 opacity-50" />
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <AnimatePresence mode="wait">
              {/* PENGGUNA */}
              {activeSection === "pengguna" && (
                <motion.div key="pengguna" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="h-20 w-20 rounded-full gradient-primary flex items-center justify-center text-primary-foreground">
                        <User className="h-10 w-10" />
                      </div>
                      <button className="absolute -bottom-1 -right-1 rounded-full bg-primary p-1.5 text-primary-foreground shadow-md hover:scale-110 transition-transform">
                        <Camera className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold">{profile.name}</h2>
                      <p className="text-sm text-muted-foreground">{profile.email}</p>
                      <Badge className="mt-1 bg-success/10 text-success border-0 text-xs">✓ Terverifikasi</Badge>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-sm font-semibold mb-1.5 block">Nama Lengkap</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1.5 block">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1.5 block">Telepon</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1.5 block">Tanggal Lahir</label>
                      <input type="date" value={profile.birthdate} onChange={e => setProfile(p => ({ ...p, birthdate: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-semibold mb-1.5 block">Alamat</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <textarea value={profile.address} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))} rows={2} className="w-full rounded-xl border border-border bg-secondary pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div className="border-t border-border pt-5">
                    <h3 className="font-display font-bold flex items-center gap-2 mb-4"><Shield className="h-5 w-5 text-primary" /> Keamanan</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div className="flex items-center gap-3">
                          <Lock className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">Ubah Password</p>
                            <p className="text-xs text-muted-foreground">Terakhir diubah 30 hari lalu</p>
                          </div>
                        </div>
                        <button className="text-sm text-primary font-medium hover:underline">Ubah</button>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div className="flex items-center gap-3">
                          <Shield className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">Verifikasi 2 Langkah</p>
                            <p className="text-xs text-muted-foreground">Tingkatkan keamanan akun Anda</p>
                          </div>
                        </div>
                        <Badge className="bg-warning/10 text-warning border-0 text-xs">Nonaktif</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Notifications */}
                  <div className="border-t border-border pt-5">
                    <h3 className="font-display font-bold flex items-center gap-2 mb-4"><Bell className="h-5 w-5 text-primary" /> Notifikasi</h3>
                    <div className="space-y-3">
                      {([
                        { key: "order" as const, label: "Pesanan", desc: "Update status pesanan" },
                        { key: "promo" as const, label: "Promo", desc: "Penawaran dan diskon" },
                        { key: "chat" as const, label: "Chat", desc: "Pesan dari pembeli/penjual" },
                        { key: "review" as const, label: "Ulasan", desc: "Ulasan produk baru" },
                        { key: "newsletter" as const, label: "Newsletter", desc: "Tips dan berita" },
                      ]).map(n => (
                        <div key={n.key} className="flex items-center justify-between rounded-xl border border-border p-3.5">
                          <div>
                            <p className="font-medium text-sm">{n.label}</p>
                            <p className="text-xs text-muted-foreground">{n.desc}</p>
                          </div>
                          <button
                            onClick={() => setNotifications(ns => ({ ...ns, [n.key]: !ns[n.key] }))}
                            className={`relative h-6 w-11 rounded-full transition-colors ${notifications[n.key] ? "bg-primary" : "bg-border"}`}
                          >
                            <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-primary-foreground shadow transition-transform ${notifications[n.key] ? "translate-x-5" : ""}`} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button onClick={handleSave} className="gradient-primary rounded-xl px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform flex items-center gap-2">
                    <Save className="h-4 w-4" /> {saved ? "✓ Tersimpan!" : "Simpan Perubahan"}
                  </button>
                </motion.div>
              )}

              {/* TOKO KU */}
              {activeSection === "toko" && (
                <motion.div key="toko" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground">
                      <Store className="h-10 w-10" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold">{shop.name}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="bg-success/10 text-success border-0 text-xs"><Star className="h-3 w-3 mr-1" /> 4.9 Rating</Badge>
                        <Badge className="bg-primary/10 text-primary border-0 text-xs"><Award className="h-3 w-3 mr-1" /> Star Seller</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Produk", value: "33", icon: Package },
                      { label: "Pengikut", value: "12.5K", icon: Users },
                      { label: "Rating", value: "4.9", icon: Star },
                    ].map(s => (
                      <div key={s.label} className="rounded-xl border border-border bg-secondary/50 p-4 text-center">
                        <s.icon className="h-5 w-5 mx-auto text-primary mb-1.5" />
                        <p className="text-lg font-bold">{s.value}</p>
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold mb-1.5 block">Nama Toko</label>
                      <input value={shop.name} onChange={e => setShop(s => ({ ...s, name: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1.5 block">Deskripsi Toko</label>
                      <textarea value={shop.description} onChange={e => setShop(s => ({ ...s, description: e.target.value }))} rows={3} className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-semibold mb-1.5 block">Kota</label>
                        <input value={shop.city} onChange={e => setShop(s => ({ ...s, city: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                      <div>
                        <label className="text-sm font-semibold mb-1.5 block">Jam Operasional</label>
                        <input value={shop.operationalHours} onChange={e => setShop(s => ({ ...s, operationalHours: e.target.value }))} className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      </div>
                    </div>
                  </div>

                  <button onClick={handleSave} className="gradient-primary rounded-xl px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform flex items-center gap-2">
                    <Save className="h-4 w-4" /> {saved ? "✓ Tersimpan!" : "Simpan Perubahan"}
                  </button>
                </motion.div>
              )}

              {/* PERUSAHAAN */}
              {activeSection === "perusahaan" && (
                <motion.div key="perusahaan" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 space-y-6">
                  <h2 className="font-display text-xl font-bold flex items-center gap-2"><Building2 className="h-6 w-6 text-primary" /> Tentang SMANTI STORE</h2>
                  
                  <div className="rounded-xl border border-border bg-secondary/30 p-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <strong className="text-foreground">SMANTI STORE</strong> adalah platform e-commerce terkemuka di Indonesia yang menghubungkan jutaan pembeli dan penjual. Didirikan tahun 2020, kami berkomitmen memberikan pengalaman belanja online terbaik dengan harga terjangkau dan layanan berkualitas.
                    </p>
                  </div>

                  {([
                    { title: "Visi", text: "Menjadi platform e-commerce #1 di Asia Tenggara yang memberdayakan UMKM dan memberikan akses belanja mudah untuk semua.", icon: "🎯" },
                    { title: "Misi", text: "Menyediakan marketplace yang aman, terpercaya, dan inovatif. Mendukung pertumbuhan bisnis online dan memajukan ekonomi digital Indonesia.", icon: "🚀" },
                    { title: "Nilai Perusahaan", text: "Integritas • Inovasi • Kolaborasi • Customer First • Berkelanjutan", icon: "💎" },
                  ]).map(item => (
                    <div key={item.title} className="rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
                      <h3 className="font-display font-bold flex items-center gap-2 mb-2">
                        <span className="text-2xl">{item.icon}</span> {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  ))}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: "Pengguna Aktif", value: "10M+" },
                      { label: "Seller", value: "500K+" },
                      { label: "Produk", value: "50M+" },
                      { label: "Kota", value: "500+" },
                    ].map(stat => (
                      <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center">
                        <p className="text-xl font-bold text-primary">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border p-5">
                    <h3 className="font-display font-bold mb-3">📋 Kebijakan</h3>
                    <div className="space-y-2">
                      {["Syarat & Ketentuan", "Kebijakan Privasi", "Kebijakan Pengembalian", "Kebijakan Pengiriman", "Kebijakan Hak Kekayaan Intelektual"].map(p => (
                        <button key={p} className="w-full flex items-center justify-between rounded-lg px-4 py-2.5 text-sm hover:bg-secondary transition-colors">
                          <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" /> {p}</span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* IKUTI KAMI */}
              {activeSection === "ikuti" && (
                <motion.div key="ikuti" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 space-y-6">
                  <h2 className="font-display text-xl font-bold flex items-center gap-2"><Users className="h-6 w-6 text-primary" /> Ikuti Kami</h2>
                  <p className="text-sm text-muted-foreground">Tetap terhubung dan dapatkan update terbaru dari Tokoku!</p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {([
                     { name: "Instagram", handle: "@smantistore", followers: "2.5M", icon: Instagram, color: "from-purple-500 to-pink-500", url: "https://instagram.com" },
                       { name: "Twitter / X", handle: "@smantistore", followers: "890K", icon: Twitter, color: "from-blue-400 to-blue-600", url: "https://twitter.com" },
                       { name: "Facebook", handle: "SMANTI STORE", followers: "3.1M", icon: Facebook, color: "from-blue-600 to-blue-800", url: "https://facebook.com" },
                       { name: "YouTube", handle: "SMANTI TV", followers: "1.2M", icon: Youtube, color: "from-red-500 to-red-700", url: "https://youtube.com" },
                    ]).map(social => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-xl border border-border p-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
                      >
                        <div className={`rounded-xl bg-gradient-to-br ${social.color} p-3 text-white`}>
                          <social.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{social.name}</p>
                          <p className="text-xs text-muted-foreground">{social.handle}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm">{social.followers}</p>
                          <p className="text-xs text-muted-foreground">Pengikut</p>
                        </div>
                      </a>
                    ))}
                  </div>

                  <div className="rounded-xl gradient-primary p-6 text-center text-primary-foreground">
                    <h3 className="font-display text-lg font-bold mb-2">🎉 Gabung Komunitas SMANTI!</h3>
                    <p className="text-sm opacity-80 mb-4">Diskusi, berbagi tips, dan dapatkan promo eksklusif bersama 100K+ member</p>
                    <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-2.5 font-semibold text-foreground text-sm hover:scale-105 transition-transform">
                      Gabung Sekarang <ChevronRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="rounded-xl border border-border p-5">
                    <h3 className="font-display font-bold mb-3">📧 Newsletter</h3>
                    <p className="text-sm text-muted-foreground mb-3">Dapatkan tips belanja dan promo eksklusif langsung ke inbox Anda</p>
                    <div className="flex gap-2">
                      <input placeholder="Masukkan email Anda..." className="flex-1 rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      <button className="gradient-primary rounded-xl px-5 py-2.5 font-semibold text-primary-foreground text-sm hover:scale-105 transition-transform">
                        Langganan
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* LAYANAN */}
              {activeSection === "layanan" && (
                <motion.div key="layanan" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 space-y-6">
                  <h2 className="font-display text-xl font-bold flex items-center gap-2"><Headphones className="h-6 w-6 text-primary" /> Pusat Layanan</h2>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {([
                      { title: "Pusat Bantuan", desc: "FAQ dan panduan lengkap", icon: HelpCircle, color: "bg-blue-500/10 text-blue-500" },
                      { title: "Live Chat", desc: "Chat dengan CS 24/7", icon: MessageSquare, color: "bg-green-500/10 text-green-500" },
                      { title: "Telepon", desc: "021-1234-5678", icon: Phone, color: "bg-purple-500/10 text-purple-500" },
                      { title: "Email", desc: "cs@tokoku.com", icon: Mail, color: "bg-orange-500/10 text-orange-500" },
                    ]).map(item => (
                      <button key={item.title} className="flex items-center gap-4 rounded-xl border border-border p-4 hover:shadow-md hover:-translate-y-0.5 transition-all text-left">
                        <div className={`rounded-xl p-3 ${item.color}`}>
                          <item.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border p-5">
                    <h3 className="font-display font-bold mb-4">❓ Pertanyaan Umum (FAQ)</h3>
                    <div className="space-y-2">
                      {([
                        { q: "Bagaimana cara membuat akun?", a: "Klik tombol 'Daftar' di halaman utama, masukkan email dan password, lalu verifikasi email Anda." },
                        { q: "Bagaimana cara melacak pesanan?", a: "Buka menu 'Pesanan Saya' di profil Anda, klik pesanan yang ingin dilacak untuk melihat status real-time." },
                        { q: "Bagaimana cara mengembalikan barang?", a: "Ajukan pengembalian dalam 7 hari setelah barang diterima melalui halaman detail pesanan." },
                        { q: "Metode pembayaran apa saja yang tersedia?", a: "Kami menerima kartu kredit/debit, transfer bank, e-wallet (GoPay, OVO, DANA), dan COD." },
                        { q: "Bagaimana cara menjadi seller?", a: "Buka Seller Center di menu navigasi, lalu ikuti langkah pendaftaran seller yang mudah." },
                      ]).map((faq, i) => (
                        <FaqItem key={i} question={faq.q} answer={faq.a} />
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-border p-5">
                    <h3 className="font-display font-bold mb-3">📝 Kirim Masukan</h3>
                    <p className="text-sm text-muted-foreground mb-3">Bantu kami meningkatkan layanan untuk Anda</p>
                    <textarea placeholder="Tulis masukan atau saran Anda..." rows={3} className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none mb-3" />
                    <button className="gradient-primary rounded-xl px-5 py-2.5 font-semibold text-primary-foreground text-sm hover:scale-105 transition-transform flex items-center gap-2">
                      <Send className="h-4 w-4" /> Kirim Masukan
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

const Send = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />
  </svg>
);

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-secondary/50 transition-colors text-left">
        <span>{question}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="px-4 pb-3 text-sm text-muted-foreground">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccountSettings;

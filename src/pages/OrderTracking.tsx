import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Truck, CheckCircle2, MapPin, Clock, Search, ArrowLeft, Box, Warehouse, Home, Phone, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface TrackingStep {
  icon: React.ElementType;
  title: string;
  desc: string;
  time: string;
  location: string;
  completed: boolean;
}

const demoOrders = [
  {
    id: "SMT-20260401-0012",
    product: "iPhone 15 Pro Max 256GB",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&h=100&fit=crop",
    status: "in_transit",
    courier: "JNE Express",
    estimatedArrival: "7 April 2026",
    origin: "Jakarta Selatan",
    destination: "Surabaya, Jawa Timur",
    steps: [
      { icon: CheckCircle2, title: "Pesanan Dikonfirmasi", desc: "Pembayaran telah diverifikasi", time: "1 Apr, 10:23", location: "SMANTI STORE", completed: true },
      { icon: Box, title: "Dikemas Penjual", desc: "Produk sedang dikemas dengan aman", time: "1 Apr, 14:05", location: "Gudang Jakarta Selatan", completed: true },
      { icon: Warehouse, title: "Di Gudang Sortir", desc: "Paket tiba di pusat sortir", time: "2 Apr, 08:30", location: "Hub JNE Cakung, Jakarta Timur", completed: true },
      { icon: Truck, title: "Dalam Pengiriman", desc: "Paket sedang dikirim ke kota tujuan", time: "3 Apr, 06:15", location: "Transit Semarang", completed: true },
      { icon: MapPin, title: "Sampai di Kota Tujuan", desc: "Paket tiba di kota penerima", time: "4 Apr, 11:00", location: "Hub JNE Surabaya", completed: false },
      { icon: Home, title: "Diterima", desc: "Paket diterima oleh penerima", time: "—", location: "Alamat penerima", completed: false },
    ] as TrackingStep[],
  },
  {
    id: "SMT-20260329-0008",
    product: "Nike Air Max 270 React",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop",
    status: "delivered",
    courier: "SiCepat REG",
    estimatedArrival: "2 April 2026",
    origin: "Bandung, Jawa Barat",
    destination: "Yogyakarta, DIY",
    steps: [
      { icon: CheckCircle2, title: "Pesanan Dikonfirmasi", desc: "Pembayaran berhasil", time: "29 Mar, 09:10", location: "SMANTI STORE", completed: true },
      { icon: Box, title: "Dikemas Penjual", desc: "Produk dikemas", time: "29 Mar, 15:30", location: "Bandung", completed: true },
      { icon: Warehouse, title: "Di Gudang Sortir", desc: "Paket disortir", time: "30 Mar, 07:20", location: "Hub SiCepat Bandung", completed: true },
      { icon: Truck, title: "Dalam Pengiriman", desc: "Paket dikirim", time: "31 Mar, 05:00", location: "Transit Semarang", completed: true },
      { icon: MapPin, title: "Sampai di Kota Tujuan", desc: "Paket tiba", time: "1 Apr, 10:45", location: "Hub SiCepat Yogyakarta", completed: true },
      { icon: Home, title: "Diterima", desc: "Diterima oleh: Budi S.", time: "2 Apr, 14:20", location: "Yogyakarta", completed: true },
    ] as TrackingStep[],
  },
];

const shippingZones = [
  { region: "Jabodetabek", estimate: "1-2 hari", cost: "Rp8.000 - Rp15.000", couriers: ["JNE", "SiCepat", "AnterAja", "Grab Express"] },
  { region: "Jawa & Bali", estimate: "2-4 hari", cost: "Rp10.000 - Rp25.000", couriers: ["JNE", "J&T", "SiCepat", "TIKI"] },
  { region: "Sumatera", estimate: "3-5 hari", cost: "Rp18.000 - Rp35.000", couriers: ["JNE", "J&T", "POS Indonesia"] },
  { region: "Kalimantan", estimate: "4-6 hari", cost: "Rp22.000 - Rp40.000", couriers: ["JNE", "J&T", "POS Indonesia"] },
  { region: "Sulawesi", estimate: "4-7 hari", cost: "Rp25.000 - Rp45.000", couriers: ["JNE", "J&T", "POS Indonesia"] },
  { region: "Papua & Maluku", estimate: "7-14 hari", cost: "Rp35.000 - Rp80.000", couriers: ["JNE", "POS Indonesia"] },
  { region: "Nusa Tenggara", estimate: "4-7 hari", cost: "Rp20.000 - Rp42.000", couriers: ["JNE", "J&T", "POS Indonesia"] },
];

const OrderTracking = () => {
  const [trackingId, setTrackingId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(demoOrders[0]);
  const [activeTab, setActiveTab] = useState<"tracking" | "zones">("tracking");

  const statusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]";
      case "in_transit": return "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "delivered": return "Terkirim";
      case "in_transit": return "Dalam Pengiriman";
      default: return "Diproses";
    }
  };

  const activeStepIndex = selectedOrder.steps.findIndex(s => !s.completed);
  const progress = activeStepIndex === -1 ? 100 : (activeStepIndex / selectedOrder.steps.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4" /> Kembali
        </Link>

        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold">📦 Lacak Pesanan</h1>
          <p className="text-muted-foreground mt-1">Pantau status pengiriman pesananmu secara real-time</p>
        </motion.div>

        {/* Tabs */}
        <div className="mt-6 flex gap-2">
          {[
            { key: "tracking" as const, label: "Lacak Pesanan", icon: Package },
            { key: "zones" as const, label: "Wilayah Pengiriman", icon: MapPin },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${activeTab === tab.key ? "gradient-primary text-primary-foreground shadow-glow" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
            >
              <tab.icon className="h-4 w-4" /> {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "tracking" ? (
            <motion.div key="tracking" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              {/* Search */}
              <div className="mt-6 relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  value={trackingId}
                  onChange={e => setTrackingId(e.target.value)}
                  placeholder="Masukkan No. Resi atau ID Pesanan..."
                  className="w-full rounded-2xl border border-border bg-card pl-12 pr-4 py-3.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-sm"
                />
              </div>

              {/* Order cards */}
              <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
                {demoOrders.map(order => (
                  <motion.button
                    key={order.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedOrder(order)}
                    className={`shrink-0 rounded-2xl border-2 p-4 text-left transition-all min-w-[260px] ${selectedOrder.id === order.id ? "border-primary bg-primary/5 shadow-glow" : "border-border bg-card hover:border-primary/40"}`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={order.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold truncate">{order.product}</p>
                        <p className="text-xs text-muted-foreground">{order.id}</p>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusColor(order.status)}`}>
                        {statusLabel(order.status)}
                      </span>
                      <span className="text-xs text-muted-foreground">{order.courier}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Progress bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold">{selectedOrder.product}</h3>
                    <p className="text-sm text-muted-foreground">{selectedOrder.courier} • Estimasi: {selectedOrder.estimatedArrival}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusColor(selectedOrder.status)}`}>
                    {statusLabel(selectedOrder.status)}
                  </span>
                </div>

                {/* Route info */}
                <div className="flex items-center gap-3 text-sm mb-6 p-3 rounded-xl bg-secondary/50">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">{selectedOrder.origin}</span>
                  <div className="flex-1 border-t-2 border-dashed border-primary/30 relative">
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2"
                      animate={{ left: `${Math.min(progress, 90)}%` }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      <Truck className="h-5 w-5 text-primary -translate-x-1/2" />
                    </motion.div>
                  </div>
                  <Home className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">{selectedOrder.destination}</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 rounded-full bg-secondary overflow-hidden mb-8">
                  <motion.div
                    className="h-full gradient-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>

                {/* Timeline */}
                <div className="relative">
                  {selectedOrder.steps.map((step, i) => {
                    const Icon = step.icon;
                    const isActive = activeStepIndex === i;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex gap-4 pb-6 last:pb-0"
                      >
                        {/* Line + dot */}
                        <div className="flex flex-col items-center">
                          <motion.div
                            animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                            transition={isActive ? { repeat: Infinity, duration: 2 } : {}}
                            className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
                              step.completed
                                ? "gradient-primary border-transparent shadow-glow"
                                : isActive
                                ? "border-primary bg-primary/10 shadow-glow"
                                : "border-border bg-secondary"
                            }`}
                          >
                            <Icon className={`h-5 w-5 ${step.completed ? "text-primary-foreground" : isActive ? "text-primary" : "text-muted-foreground"}`} />
                            {isActive && (
                              <motion.div
                                className="absolute inset-0 rounded-full border-2 border-primary"
                                animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                              />
                            )}
                          </motion.div>
                          {i < selectedOrder.steps.length - 1 && (
                            <div className={`w-0.5 flex-1 mt-1 ${step.completed ? "bg-primary" : "bg-border"}`} />
                          )}
                        </div>

                        {/* Content */}
                        <div className={`flex-1 pb-2 ${!step.completed && !isActive ? "opacity-50" : ""}`}>
                          <div className="flex items-start justify-between">
                            <div>
                              <p className={`font-semibold ${isActive ? "text-primary" : ""}`}>{step.title}</p>
                              <p className="text-sm text-muted-foreground mt-0.5">{step.desc}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> {step.time}
                                </span>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <MapPin className="h-3 w-3" /> {step.location}
                                </span>
                              </div>
                            </div>
                            {step.completed && <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-border">
                  <button className="inline-flex items-center gap-2 rounded-xl gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
                    <Phone className="h-4 w-4" /> Hubungi Kurir
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary">
                    <Star className="h-4 w-4" /> Beri Rating
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div key="zones" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {shippingZones.map((zone, i) => (
                  <motion.div
                    key={zone.region}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-2xl border border-border bg-card p-5 transition-all hover:shadow-lg hover:border-primary/30 group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="rounded-xl gradient-primary p-2.5 shadow-glow group-hover:scale-110 transition-transform">
                        <MapPin className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <h3 className="font-display font-bold text-lg">{zone.region}</h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Estimasi</span>
                        <span className="font-semibold text-primary">{zone.estimate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Biaya</span>
                        <span className="font-semibold">{zone.cost}</span>
                      </div>
                      <div className="pt-2 border-t border-border">
                        <p className="text-xs text-muted-foreground mb-1.5">Kurir tersedia:</p>
                        <div className="flex flex-wrap gap-1">
                          {zone.couriers.map(c => (
                            <span key={c} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">{c}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OrderTracking;

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Eye,
  Package, Plus, Edit2, Trash2, BarChart3, ArrowUpRight, Star,
  Calendar, Filter, Download, Bell
} from "lucide-react";
import { products as defaultProducts, formatPrice, categories } from "@/data/products";
import { Product } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import AddProductModal from "@/components/AddProductModal";
import { toast } from "sonner";

const revenueData = [
  { month: "Jan", revenue: 45000000, orders: 120 },
  { month: "Feb", revenue: 52000000, orders: 145 },
  { month: "Mar", revenue: 48000000, orders: 132 },
  { month: "Apr", revenue: 61000000, orders: 178 },
  { month: "Mei", revenue: 55000000, orders: 156 },
  { month: "Jun", revenue: 67000000, orders: 198 },
  { month: "Jul", revenue: 72000000, orders: 215 },
  { month: "Agu", revenue: 69000000, orders: 204 },
  { month: "Sep", revenue: 78000000, orders: 234 },
  { month: "Okt", revenue: 85000000, orders: 258 },
  { month: "Nov", revenue: 92000000, orders: 289 },
  { month: "Des", revenue: 105000000, orders: 342 },
];

const categoryData = [
  { name: "Elektronik", value: 42, color: "hsl(210, 90%, 55%)" },
  { name: "Fashion", value: 25, color: "hsl(340, 82%, 52%)" },
  { name: "Kecantikan", value: 18, color: "hsl(280, 70%, 55%)" },
  { name: "Rumah", value: 15, color: "hsl(38, 92%, 50%)" },
];

const recentOrders = [
  { id: "ORD-8842", customer: "Anita Sari", product: "iPhone 15 Pro Max", amount: 19999000, status: "completed", date: "2 jam lalu" },
  { id: "ORD-8841", customer: "Budi Pratama", product: "Nike Air Max 90", amount: 2199000, status: "shipping", date: "5 jam lalu" },
  { id: "ORD-8840", customer: "Citra Dewi", product: "SK-II Essence", amount: 2350000, status: "processing", date: "8 jam lalu" },
  { id: "ORD-8839", customer: "Dimas Adi", product: "MacBook Air M3", amount: 21499000, status: "completed", date: "12 jam lalu" },
  { id: "ORD-8838", customer: "Elsa Putri", product: "AirPods Pro 2", amount: 3799000, status: "shipping", date: "1 hari lalu" },
  { id: "ORD-8837", customer: "Fajar Nugraha", product: "Levi's 501 Jeans", amount: 1299000, status: "completed", date: "1 hari lalu" },
];

const statusMap: Record<string, { label: string; class: string }> = {
  completed: { label: "Selesai", class: "bg-success/10 text-success border-0" },
  shipping: { label: "Dikirim", class: "bg-primary/10 text-primary border-0" },
  processing: { label: "Diproses", class: "bg-warning/10 text-warning border-0" },
  cancelled: { label: "Dibatalkan", class: "bg-destructive/10 text-destructive border-0" },
};

const kpiCards = [
  { title: "Total Pendapatan", value: "Rp 819 Jt", change: "+23.5%", up: true, icon: DollarSign, color: "text-success" },
  { title: "Total Pesanan", value: "2,471", change: "+18.2%", up: true, icon: ShoppingBag, color: "text-primary" },
  { title: "Pengunjung", value: "48,293", change: "+12.8%", up: true, icon: Eye, color: "text-accent" },
  { title: "Pelanggan Baru", value: "1,847", change: "-3.1%", up: false, icon: Users, color: "text-warning" },
];

type Tab = "overview" | "products" | "orders";

const SellerDashboard = () => {
  const [tab, setTab] = useState<Tab>("overview");
  const [productSearch, setProductSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [customProducts, setCustomProducts] = useState<Product[]>([]);

  const sellerProducts = [...customProducts, ...defaultProducts.slice(0, 16)];
  const filteredProducts = productSearch
    ? sellerProducts.filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()))
    : sellerProducts;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">Seller Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">Selamat datang kembali, <span className="font-semibold text-foreground">SMANTI STORE Official</span> 👋</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative rounded-full p-2.5 border border-border hover:bg-secondary transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-sale animate-pulse" />
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="gradient-primary rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground flex items-center gap-2 shadow-glow hover:scale-[1.02] transition-transform"
              >
                <Plus className="h-4 w-4" /> Tambah Produk
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-1 border-b border-border -mb-px">
            {([
              { key: "overview", label: "Ringkasan", icon: BarChart3 },
              { key: "products", label: "Produk", icon: Package },
              { key: "orders", label: "Pesanan", icon: ShoppingBag },
            ] as const).map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.key
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-6">
        {tab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {kpiCards.map((kpi, i) => (
                <motion.div
                  key={kpi.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{kpi.title}</p>
                    <div className={`rounded-lg bg-secondary p-2 ${kpi.color}`}>
                      <kpi.icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-2 text-2xl font-bold">{kpi.value}</p>
                  <div className={`mt-1 flex items-center gap-1 text-xs font-medium ${kpi.up ? "text-success" : "text-destructive"}`}>
                    {kpi.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {kpi.change} dari bulan lalu
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Chart */}
              <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display font-bold">Pendapatan</h3>
                    <p className="text-xs text-muted-foreground">12 bulan terakhir</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary transition-colors flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> 2025
                    </button>
                    <button className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary transition-colors">
                      <Download className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(158, 64%, 40%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(158, 64%, 40%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
                    <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" tickFormatter={v => `${(v / 1000000).toFixed(0)}Jt`} />
                    <Tooltip formatter={(v: number) => formatPrice(v)} labelStyle={{ fontWeight: 600 }} />
                    <Area type="monotone" dataKey="revenue" stroke="hsl(158, 64%, 40%)" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Category Pie */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-display font-bold mb-1">Penjualan per Kategori</h3>
                <p className="text-xs text-muted-foreground mb-4">Distribusi penjualan</p>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                      {categoryData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => `${v}%`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-2 space-y-2">
                  {categoryData.map(cat => (
                    <div key={cat.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: cat.color }} />
                        <span>{cat.name}</span>
                      </div>
                      <span className="font-semibold">{cat.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Orders Chart */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-display font-bold mb-1">Jumlah Pesanan</h3>
              <p className="text-xs text-muted-foreground mb-4">Tren pesanan per bulan</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
                  <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                  <Tooltip />
                  <Bar dataKey="orders" fill="hsl(195, 85%, 42%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Orders */}
            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center justify-between p-5 pb-3">
                <h3 className="font-display font-bold">Pesanan Terbaru</h3>
                <button onClick={() => setTab("orders")} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                  Lihat Semua <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Pelanggan</TableHead>
                    <TableHead className="hidden sm:table-cell">Produk</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Waktu</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map(order => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-xs font-semibold">{order.id}</TableCell>
                      <TableCell className="font-medium">{order.customer}</TableCell>
                      <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">{order.product}</TableCell>
                      <TableCell className="font-semibold">{formatPrice(order.amount)}</TableCell>
                      <TableCell>
                        <Badge className={statusMap[order.status].class}>{statusMap[order.status].label}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{order.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}

        {tab === "products" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  placeholder="Cari produk..."
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 pl-10"
                />
                <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2">
                <button className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-secondary transition-colors flex items-center gap-2">
                  <Filter className="h-4 w-4" /> Filter
                </button>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="gradient-primary rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground flex items-center gap-2 shadow-glow"
                >
                  <Plus className="h-4 w-4" /> Tambah Produk
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produk</TableHead>
                    <TableHead>Harga</TableHead>
                    <TableHead className="hidden sm:table-cell">Kategori</TableHead>
                    <TableHead className="hidden md:table-cell">Rating</TableHead>
                    <TableHead>Terjual</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map(product => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="h-12 w-12 rounded-lg object-cover" />
                          <div className="min-w-0">
                            <p className="font-medium text-sm truncate max-w-[200px]">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.seller}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-sm">{formatPrice(product.price)}</TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge variant="secondary" className="text-xs">{categories.find(c => c.id === product.category)?.name}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {product.rating}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{product.sold.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <button className="rounded-lg p-2 hover:bg-secondary transition-colors" title="Edit">
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                          </button>
                          <button className="rounded-lg p-2 hover:bg-destructive/10 transition-colors" title="Hapus">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}

        {tab === "orders" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Pesanan</TableHead>
                    <TableHead>Pelanggan</TableHead>
                    <TableHead>Produk</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Waktu</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map(order => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono text-xs font-semibold">{order.id}</TableCell>
                      <TableCell className="font-medium">{order.customer}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{order.product}</TableCell>
                      <TableCell className="font-semibold">{formatPrice(order.amount)}</TableCell>
                      <TableCell>
                        <Badge className={statusMap[order.status].class}>{statusMap[order.status].label}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{order.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}
      </div>
      <AddProductModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(product) => {
          setCustomProducts(prev => [product, ...prev]);
          toast.success("Produk berhasil ditambahkan! 🎉");
        }}
      />
    </div>
  );
};

export default SellerDashboard;

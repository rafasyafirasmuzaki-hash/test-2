import { User, Package, Heart, MapPin, CreditCard, Bell, Settings, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { products, formatPrice } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const Profile = () => {
  const { wishlist } = useCart();
  const wishedProducts = products.filter(p => wishlist.includes(p.id));

  const menuItems = [
    { icon: Package, label: "Pesanan Saya", desc: "Lihat riwayat pesanan", link: "/settings" },
    { icon: Heart, label: "Wishlist", desc: `${wishlist.length} produk`, link: "/wishlist" },
    { icon: MapPin, label: "Alamat", desc: "Kelola alamat pengiriman", link: "/settings" },
    { icon: CreditCard, label: "Pembayaran", desc: "Metode pembayaran", link: "/settings" },
    { icon: Bell, label: "Notifikasi", desc: "Pengaturan notifikasi", link: "/settings" },
    { icon: Settings, label: "Pengaturan", desc: "Akun & keamanan", link: "/settings" },
  ];

  return (
    <div className="container py-6">
      {/* Profile header */}
      <div className="rounded-2xl gradient-primary p-6 md:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm">
            <User className="h-8 w-8" />
          </div>
          <div className="text-primary-foreground">
            <h1 className="font-display text-2xl font-bold">Pengguna Demo</h1>
            <p className="text-sm opacity-80">demo@tokoku.com</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Menu */}
        <div className="space-y-2">
          {menuItems.map(({ icon: Icon, label, desc, link }) => (
            <Link key={label} to={link} className="flex w-full items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:shadow-md hover:-translate-y-0.5">
              <div className="rounded-lg bg-primary/10 p-2.5">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium">{label}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </Link>
          ))}
          <Link to="/settings" className="flex w-full items-center gap-4 rounded-xl border border-destructive/20 bg-card p-4 text-destructive transition-all hover:bg-destructive/5">
            <div className="rounded-lg bg-destructive/10 p-2.5"><LogOut className="h-5 w-5" /></div>
            <span className="font-medium">Keluar</span>
          </Link>
        </div>

        {/* Wishlist preview */}
        <div>
          <h2 className="font-display text-lg font-bold mb-4">Wishlist</h2>
          {wishedProducts.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
              <Heart className="h-10 w-10 mx-auto mb-2 opacity-30" />
              <p>Belum ada produk di wishlist</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {wishedProducts.slice(0, 4).map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

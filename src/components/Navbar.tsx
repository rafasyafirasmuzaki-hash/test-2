import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Heart, User, Sun, Moon, Package, LogOut, Menu, X, Store } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import { toast } from "sonner";

const navLinks = [
  { to: "/products", label: "Semua Produk" },
  { to: "/products?cat=electronics", label: "Elektronik" },
  { to: "/products?cat=fashion", label: "Fashion" },
  { to: "/products?cat=beauty", label: "Kecantikan" },
  { to: "/products?cat=home", label: "Rumah" },
  { to: "/products?cat=sports", label: "Olahraga" },
];

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, signOut } = useAuth();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    toast.success("Berhasil keluar!");
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileMenu(false); }, [location.pathname]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border/80 shadow-sm" : "border-b border-transparent"} bg-background/90 backdrop-blur-xl`}>
      {/* Announcement bar */}
      <div className="gradient-hero px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white/90">
        ✦ Flash Sale — Diskon hingga 70% &nbsp;·&nbsp;
        <Link to="/products" className="underline underline-offset-2 hover:text-white transition-colors">
          Belanja Sekarang
        </Link>
      </div>

      {/* Main nav */}
      <div className="container flex items-center gap-3 py-3.5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src="/logo-smanti.jpg"
            alt="SMANTI"
            className="h-9 w-9 rounded-xl object-cover shadow-sm transition-transform group-hover:scale-105"
          />
          <span className="font-brand text-lg hidden sm:block tracking-tight">
            <span className="text-gradient">SMANTI</span>
            <span className="text-foreground"> STORE</span>
          </span>
        </Link>

        <SearchAutocomplete />

        {/* Action icons */}
        <div className="flex items-center">
          <button
            onClick={() => setDark(!dark)}
            className="rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <Link to="/wishlist" className="rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground hidden sm:flex">
            <Heart className="h-[18px] w-[18px]" />
          </Link>

          <Link
            to="/cart"
            className="relative rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-0.5 -top-0.5 gradient-primary text-white h-4.5 w-4.5 flex items-center justify-center rounded-full text-[10px] font-bold leading-none"
                  style={{ width: "18px", height: "18px", fontSize: "10px" }}
                >
                  {totalItems > 9 ? "9+" : totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <div className="hidden sm:flex items-center">
            <Link to="/orders" className="rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground">
              <Package className="h-[18px] w-[18px]" />
            </Link>
            <Link to="/seller" className="rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground">
              <Store className="h-[18px] w-[18px]" />
            </Link>
            <Link to="/settings" className="rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground">
              <User className="h-[18px] w-[18px]" />
            </Link>
            {user && (
              <button onClick={handleLogout} className="rounded-full p-2.5 transition-colors hover:bg-secondary text-muted-foreground hover:text-destructive">
                <LogOut className="h-[18px] w-[18px]" />
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-full p-2.5 transition-colors hover:bg-secondary sm:hidden text-muted-foreground"
          >
            {mobileMenu ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      {/* Category nav */}
      <nav className="container hidden md:flex items-center gap-1 pb-2.5">
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              location.pathname + location.search === link.to
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-border bg-background sm:hidden"
          >
            <div className="container flex flex-col py-3 gap-0.5">
              {[
                ...navLinks,
                { to: "/wishlist", label: "Wishlist" },
                { to: "/orders", label: "Lacak Pesanan" },
                { to: "/seller", label: "Seller Center" },
                { to: "/settings", label: "Pengaturan" },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <button
                  onClick={handleLogout}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-left text-destructive hover:bg-destructive/5 transition-colors mt-1"
                >
                  Keluar
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Eye, EyeOff, ArrowRight, Lock, User } from "lucide-react";
import { useNavigate, Navigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
  const { user, loading, signInWithEmail, signUpWithEmail } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const updateForm = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  if (!loading && user) return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "register" && form.password !== form.confirmPassword) {
      toast.error("Password tidak cocok!");
      return;
    }
    setSubmitting(true);
    try {
      if (mode === "login") {
        const { error } = await signInWithEmail(form.email, form.password);
        if (error) { toast.error(error.message); return; }
        toast.success("Login berhasil! 🎉");
        navigate("/");
      } else {
        const { error } = await signUpWithEmail(form.email, form.password, form.name);
        if (error) { toast.error(error.message); return; }
        toast.success("Registrasi berhasil! 🎉");
        navigate("/");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden items-center justify-center" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-primary-foreground p-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="mx-auto mb-8 w-28 h-28 rounded-3xl overflow-hidden shadow-glow border-4 border-white/20"
          >
            <img src="/logo-smanti.jpg" alt="SMANTI" className="w-full h-full object-cover" />
          </motion.div>
          <h2 className="font-brand text-4xl mb-4">SMANTI STORE</h2>
          <p className="text-lg opacity-80 max-w-sm mx-auto">Platform belanja online terpercaya dengan jutaan produk berkualitas</p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { val: "10M+", label: "Pengguna" },
              { val: "50M+", label: "Produk" },
              { val: "99%", label: "Kepuasan" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.15 }}
                className="rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15 p-4"
              >
                <p className="text-2xl font-bold">{stat.val}</p>
                <p className="text-xs opacity-70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary-foreground/5"
            style={{ width: 60 + i * 40, height: 60 + i * 40 }}
            animate={{
              x: [0, 30 * (i % 2 === 0 ? 1 : -1), 0],
              y: [0, 20 * (i % 2 === 0 ? -1 : 1), 0],
            }}
            transition={{ repeat: Infinity, duration: 6 + i, ease: "easeInOut" }}
            initial={{ top: `${15 + i * 15}%`, left: `${10 + i * 18}%` }}
          />
        ))}
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <img src="/logo-smanti.jpg" alt="SMANTI" className="h-10 w-10 rounded-xl object-cover shadow-sm" />
            <span className="font-brand text-xl">
              <span className="text-gradient">SMANTI</span>
              <span className="text-foreground"> STORE</span>
            </span>
          </div>

          <div className="mb-2">
            <h1 className="font-display text-2xl font-bold tracking-tight">
              {mode === "login" ? "Selamat Datang!" : "Buat Akun Baru"}
            </h1>
          </div>
          <p className="text-muted-foreground mb-8">
            {mode === "login" ? "Masuk untuk melanjutkan belanja" : "Daftar dan mulai belanja sekarang"}
          </p>

          {/* Mode toggle */}
          <div className="flex rounded-xl bg-secondary p-1 mb-6">
            {(["login", "register"] as const).map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition-all ${mode === m ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}
              >
                {m === "login" ? "Masuk" : "Daftar"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="wait">
              {mode === "register" && (
                <motion.div key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <label className="text-sm font-medium mb-1.5 block">Nama Lengkap</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      value={form.name}
                      onChange={e => updateForm("name", e.target.value)}
                      placeholder="Nama kamu"
                      required
                      className="w-full rounded-xl border border-border bg-card pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => updateForm("email", e.target.value)}
                  placeholder="email@example.com"
                  required
                  className="w-full rounded-xl border border-border bg-card pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={e => updateForm("password", e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-border bg-card pl-11 pr-11 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {mode === "register" && (
                <motion.div key="confirm" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <label className="text-sm font-medium mb-1.5 block">Konfirmasi Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="password"
                      value={form.confirmPassword}
                      onChange={e => updateForm("confirmPassword", e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={6}
                      className="w-full rounded-xl border border-border bg-card pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full gradient-primary rounded-xl py-3.5 font-bold text-primary-foreground shadow-glow transition-all hover:shadow-xl disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
              ) : (
                <>
                  {mode === "login" ? "Masuk" : "Daftar Sekarang"}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
            <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-primary font-semibold hover:underline">
              {mode === "login" ? "Daftar" : "Masuk"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;

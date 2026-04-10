import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Clock, X, TrendingUp, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { formatPrice } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

const HISTORY_KEY = "smanti_search_history";
const MAX_HISTORY = 8;

const getHistory = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveHistory = (term: string) => {
  const history = getHistory().filter(h => h !== term);
  history.unshift(term);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
};

const trendingSearches = ["iPhone 15", "Nike Air Max", "SK-II", "MacBook", "AirPods", "Levi's"];

const SearchAutocomplete = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<string[]>(getHistory());
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const suggestions = query.length >= 2
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = useCallback((term: string) => {
    if (!term.trim()) return;
    saveHistory(term.trim());
    setHistory(getHistory());
    setQuery("");
    setOpen(false);
    navigate(`/products?search=${encodeURIComponent(term.trim())}`);
  }, [navigate]);

  const removeHistory = (term: string) => {
    const updated = getHistory().filter(h => h !== term);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    setHistory(updated);
  };

  const clearHistory = () => {
    localStorage.removeItem(HISTORY_KEY);
    setHistory([]);
  };

  return (
    <div ref={ref} className="relative flex-1 max-w-2xl">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={e => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={e => { if (e.key === "Enter") handleSearch(query); }}
        placeholder="Cari produk, brand, atau kategori..."
        className="w-full rounded-full border border-border bg-secondary px-10 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-glow"
      />
      {query && (
        <button onClick={() => { setQuery(""); inputRef.current?.focus(); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-border bg-card shadow-lg overflow-hidden z-50"
          >
            {suggestions.length > 0 && (
              <div className="p-2">
                <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Produk</p>
                {suggestions.map(product => (
                  <button
                    key={product.id}
                    onClick={() => { setOpen(false); setQuery(""); navigate(`/product/${product.id}`); }}
                    className="flex items-center gap-3 w-full rounded-lg px-3 py-2 text-left transition-colors hover:bg-secondary"
                  >
                    <img src={product.image} alt={product.name} className="h-10 w-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{product.name}</p>
                      <p className="text-xs text-primary font-semibold">{formatPrice(product.price)}</p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
                <button
                  onClick={() => handleSearch(query)}
                  className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-primary font-medium hover:bg-secondary transition-colors"
                >
                  <Search className="h-3.5 w-3.5" />
                  Lihat semua hasil untuk "{query}"
                </button>
              </div>
            )}

            {query.length < 2 && (
              <div className="p-2">
                {history.length > 0 && (
                  <>
                    <div className="flex items-center justify-between px-3 py-1.5">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Riwayat Pencarian</p>
                      <button onClick={clearHistory} className="text-xs text-primary hover:underline">Hapus</button>
                    </div>
                    {history.map(term => (
                      <div key={term} className="flex items-center gap-2 group">
                        <button
                          onClick={() => handleSearch(term)}
                          className="flex items-center gap-2 flex-1 rounded-lg px-3 py-2 text-sm hover:bg-secondary transition-colors text-left"
                        >
                          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                          {term}
                        </button>
                        <button onClick={() => removeHistory(term)} className="p-1.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-secondary transition-all">
                          <X className="h-3 w-3 text-muted-foreground" />
                        </button>
                      </div>
                    ))}
                  </>
                )}
                <div className="mt-1">
                  <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> Trending
                  </p>
                  <div className="flex flex-wrap gap-1.5 px-3 py-1.5">
                    {trendingSearches.map(term => (
                      <button
                        key={term}
                        onClick={() => handleSearch(term)}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium hover:border-primary hover:text-primary transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {query.length >= 2 && suggestions.length === 0 && (
              <div className="p-6 text-center">
                <p className="text-sm text-muted-foreground">Tidak ada produk ditemukan untuk "{query}"</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchAutocomplete;

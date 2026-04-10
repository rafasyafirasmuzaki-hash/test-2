import { useSearchParams, Link } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";
import { SlidersHorizontal, Grid3X3, LayoutList, Search } from "lucide-react";

const Products = () => {
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get("cat");
  const searchParam = searchParams.get("search");
  const [selectedCat, setSelectedCat] = useState(catParam || "all");
  const [sortBy, setSortBy] = useState("popular");
  const [gridCols, setGridCols] = useState<"grid" | "list">("grid");

  useEffect(() => {
    if (catParam) setSelectedCat(catParam);
  }, [catParam]);

  const filtered = useMemo(() => {
    let result = selectedCat === "all" ? products : products.filter(p => p.category === selectedCat);
    if (searchParam) {
      const q = searchParam.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    switch (sortBy) {
      case "price-low": result = [...result].sort((a, b) => a.price - b.price); break;
      case "price-high": result = [...result].sort((a, b) => b.price - a.price); break;
      case "rating": result = [...result].sort((a, b) => b.rating - a.rating); break;
      case "sold": result = [...result].sort((a, b) => b.sold - a.sold); break;
    }
    return result;
  }, [selectedCat, sortBy, searchParam]);

  return (
    <div className="container py-6">
      <div className="flex items-center gap-3">
        <h1 className="font-display text-3xl font-bold">
          {searchParam ? `Hasil: "${searchParam}"` : "Produk"}
        </h1>
      </div>

      {/* Filters - Row 1: Categories */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setSelectedCat("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${selectedCat === "all" ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
        >
          Semua
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCat(cat.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${selectedCat === cat.id ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Filters - Row 2: Sort + View toggle */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{filtered.length} produk</p>
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm outline-none"
          >
            <option value="popular">Terpopuler</option>
            <option value="price-low">Harga Terendah</option>
            <option value="price-high">Harga Tertinggi</option>
            <option value="rating">Rating Tertinggi</option>
            <option value="sold">Terlaris</option>
          </select>
          <button onClick={() => setGridCols("grid")} className={`rounded-lg p-2 transition-colors ${gridCols === "grid" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"}`}>
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button onClick={() => setGridCols("list")} className={`rounded-lg p-2 transition-colors ${gridCols === "list" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"}`}>
            <LayoutList className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Results */}
      <div className={`mt-4 grid gap-3 ${gridCols === "grid" ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : "grid-cols-1 sm:grid-cols-2"}`}>
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <Search className="h-12 w-12 mx-auto text-muted-foreground/40 mb-4" />
          <p className="text-lg font-medium text-muted-foreground">Tidak ada produk ditemukan</p>
          <Link to="/products" className="mt-4 inline-block text-primary hover:underline" onClick={() => setSelectedCat("all")}>
            Lihat semua produk
          </Link>
        </div>
      )}
    </div>
  );
};

export default Products;

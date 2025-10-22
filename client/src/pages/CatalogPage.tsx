import { useState } from "react";
import { useFetchProducts } from "../hooks/useFetchProducts";
import { ProductCard } from "../components/ProductCard";
import { SkeletonCard } from "../components/SkeletonCard";
import { SearchInput } from "../components/SearchInput";
import { BrandSelect } from "../components/BrandSelect";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const { products, loading } = useFetchProducts(search, brand);

  const brands = [...new Set(products.map((p) => p.brand))];

  return (
    <main className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Каталог автозапчастин</h1>

      <div className="flex flex-col md:flex-row mb-6 gap-2">
        <SearchInput value={search} onChange={setSearch} />
        <BrandSelect value={brand} onChange={setBrand} brands={brands} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}

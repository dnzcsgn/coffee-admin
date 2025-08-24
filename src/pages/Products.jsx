import { useMemo, useState } from "react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

export default function Products() {
  const { products, loading } = useStore();
  const [term, setTerm] = useState("");

  const filtered = useMemo(() => {
    if (!term) return products;
    const t = term.toLowerCase();
    return products.filter((p) =>
      [p.name, p.description, p.origin].some((f) =>
        String(f).toLowerCase().includes(t),
      ),
    );
  }, [products, term]);

  return (
    <section className="container">
      <div className="row">
        <h2>Products</h2>
        <SearchBar onChange={setTerm} />
      </div>
      {loading ? (
        <p>Loading…</p>
      ) : filtered.length ? (
        <div className="grid three">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p>No products found.</p>
      )}
    </section>
  );
}

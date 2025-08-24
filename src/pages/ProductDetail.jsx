import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/mockApi";
import { useStore } from "../context/StoreContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { patchProduct } = useStore();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const priceRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await getProductById(id);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        if (!cancelled) setProduct(data);
      } catch (e) {
        if (!cancelled) setError(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    if (!product) return;
    const form = new FormData(e.currentTarget);
    const patch = Object.fromEntries(form.entries());
    patch.price = Number(patch.price);
    const updated = await patchProduct(product.id, patch);
    setProduct(updated);
    priceRef.current?.focus();
  }

  if (loading)
    return (
      <section className="container">
        <p>Loading…</p>
      </section>
    );
  if (error || !product)
    return (
      <section className="container">
        <p>Product not found.</p>
      </section>
    );

  return (
    <section className="container">
      <h2>Manage: {product.name}</h2>
      <div className="panel">
        <p>
          <strong>Origin:</strong> {product.origin}
        </p>
        <p>
          <strong>Current Price:</strong> ${Number(product.price).toFixed(2)}
        </p>
      </div>

      <form className="form" onSubmit={handleUpdate}>
        <div className="grid two">
          <label>
            Name
            <input name="name" defaultValue={product.name} />
          </label>
          <label>
            Origin
            <input name="origin" defaultValue={product.origin} />
          </label>
        </div>
        <label>
          Description
          <textarea
            name="description"
            defaultValue={product.description}
            rows={3}
          />
        </label>
        <label>
          Price
          <input
            ref={priceRef}
            type="number"
            step="0.01"
            min="0"
            name="price"
            defaultValue={product.price}
          />
        </label>
        <button type="submit">Save Changes</button>
      </form>
    </section>
  );
}

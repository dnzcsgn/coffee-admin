import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getProducts,
  getStoreInfo,
  createProduct,
  updateProduct,
} from "../api/mockApi";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [storeInfo, setStoreInfo] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      setLoading(true);
      try {
        const [storeRes, productRes] = await Promise.all([
          getStoreInfo(),
          getProducts(),
        ]);
        const store = await storeRes.json();
        const coffee = await productRes.json();
        if (!cancelled) {
          setStoreInfo(store);
          setProducts(coffee);
        }
      } catch (e) {
        if (!cancelled) setError(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  async function addProduct(payload) {
    const res = await createProduct(payload);
    const created = await res.json();
    setProducts((prev) => [...prev, created]);
    return created;
  }

  async function patchProduct(id, patch) {
    const res = await updateProduct(id, patch);
    const updated = await res.json();
    setProducts((prev) =>
      prev.map((p) => (String(p.id) === String(id) ? updated : p)),
    );
    return updated;
  }

  const value = useMemo(
    () => ({ storeInfo, products, loading, error, addProduct, patchProduct }),
    [storeInfo, products, loading, error],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

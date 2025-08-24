import { useEffect, useId, useState } from "react";
import useDebouncedValue from "../hooks/useDebouncedValue";

export default function SearchBar({ onChange }) {
  const id = useId();
  const [q, setQ] = useState("");
  const debounced = useDebouncedValue(q, 250);

  useEffect(() => {
    onChange?.(debounced);
  }, [debounced, onChange]);

  return (
    <div className="search">
      <label htmlFor={id}>Search products</label>
      <input
        id={id}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="e.g. Vanilla"
      />
    </div>
  );
}

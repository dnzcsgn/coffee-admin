import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function NewProduct() {
  const { addProduct } = useStore();
  const navigate = useNavigate();
  const nameRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.price = Number(payload.price);
    const created = await addProduct(payload);
    navigate(`/products/${created.id}`);
  }

  return (
    <section className="container">
      <h2>Add New Product</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="grid two">
          <label>
            Name
            <input
              name="name"
              ref={nameRef}
              required
              placeholder="e.g. Espresso Roast"
            />
          </label>
          <label>
            Origin
            <input name="origin" required placeholder="e.g. Ethiopia" />
          </label>
        </div>
        <label>
          Description
          <textarea
            name="description"
            rows={3}
            required
            placeholder="Flavor notes, roast, etc."
          />
        </label>
        <label>
          Price
          <input
            type="number"
            step="0.01"
            min="0"
            name="price"
            required
            placeholder="e.g. 11.50"
          />
        </label>
        <button type="submit">Create Product</button>
      </form>
    </section>
  );
}

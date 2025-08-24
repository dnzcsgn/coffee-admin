import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card" data-testid={`product-${product.id}`}>
      <header>
        <h3>{product.name}</h3>
        <span className="price">${Number(product.price).toFixed(2)}</span>
      </header>
      <p className="muted">{product.origin}</p>
      <p>{product.description}</p>
      <footer>
        <Link to={`/products/${product.id}`}>Manage</Link>
      </footer>
    </div>
  );
}

import { useStore } from "../context/StoreContext";

export default function Landing() {
  const { storeInfo, loading } = useStore();
  const store = storeInfo?.[0];
  return (
    <section className="container">
      <h2>Welcome to {loading ? "…" : store?.name}</h2>
      <p>{store?.description}</p>
      <div className="grid two">
        <div className="panel">
          <h3>What is this?</h3>
          <p>This is the admin portal SPA for managing our coffee products.</p>
        </div>
        <div className="panel">
          <h3>Key actions</h3>
          <ul>
            <li>Search & view products</li>
            <li>Add new products</li>
            <li>Update pricing & details</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Navbar({ cartCount }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "black", color: "white", padding: "15px 30px" }}>
      <h2 style={{ margin: 0 }}>MyStore 🛍️</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <span>Home</span>
        <span>Products</span>
        <span>Cart ({cartCount})</span>
      </div>
    </div>
  );
}

export default Navbar;
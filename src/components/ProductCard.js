import { Link } from "react-router-dom";

function ProductCard({ id, name, price, category, image, onAddToCart }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", width: "250px", margin: "10px", textAlign: "center" }}>
      <img src={image} alt={name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
      <h3>{name}</h3>
      <p style={{ color: "gray" }}>{category}</p>
      <p style={{ fontWeight: "bold" }}>₹{price.toLocaleString("en-IN")}</p>
      <button onClick={onAddToCart} style={{ background: "black", color: "white", padding: "10px", border: "none", borderRadius: "5px", marginRight: "10px" }}>
        Add to Cart
      </button>
      <Link to={`/products/${id}`}>
        <button style={{ background: "white", color: "black", padding: "10px", border: "1px solid black", borderRadius: "5px" }}>
          View Details
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;
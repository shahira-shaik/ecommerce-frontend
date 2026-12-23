import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // URL lo vachina id tho product ni find chey
  const product = products.find((p) => p.id === Number(id));

  // Product lekapothe - Not Found chupinchu
  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
        <Link to="/">
          <button style={{ background: "black", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px" }}>
            Back to Products
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "600px", margin: "30px auto", textAlign: "center", border: "1px solid #ddd", borderRadius: "10px", padding: "20px" }}>
      <img src={product.image} alt={product.name} style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "10px" }} />
      <h2>{product.name}</h2>
      <p style={{ fontWeight: "bold", fontSize: "20px" }}>Price: ₹{product.price.toLocaleString("en-IN")}</p>
      <p>Category: {product.category}</p>
      <p>Description: {product.description}</p>

      <p>Quantity:</p>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
        <button onClick={() => { if (quantity > 1) setQuantity(quantity - 1); }} style={{ padding: "5px 15px", fontSize: "18px" }}>-</button>
        <span style={{ fontSize: "18px" }}>{quantity}</span>
        <button onClick={() => setQuantity(quantity + 1)} style={{ padding: "5px 15px", fontSize: "18px" }}>+</button>
      </div>

      <br />
      <button onClick={() => onAddToCart(quantity)} style={{ background: "black", color: "white", padding: "12px 25px", border: "none", borderRadius: "5px" }}>
        Add to Cart
      </button>

      <br /><br />
      <Link to="/">Back to Products</Link>
    </div>
  );
}

export default ProductDetails;
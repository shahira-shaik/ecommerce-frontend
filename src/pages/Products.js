import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ onAddToCart }) {
  return (
    <div>
      <h2 style={{ textAlign: "center", paddingTop: "20px" }}>Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
            onAddToCart={() => onAddToCart(1)}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
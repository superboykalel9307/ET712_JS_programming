import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ cart, onAddToCart }) {
  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">THE STORE</p>
        <h1>Our Products</h1>
        <p>Choose an item below and add it to your cart.</p>
      </div>
      <section className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            isInCart={cart.some((item) => item.id === product.id)}
          />
        ))}
      </section>
      <section className="note">
        <h2>Curious Note: Shopping online</h2>
        <p>
          Online shopping carts let people collect products before checking
          out. React can update the cart on the page without reloading it.
        </p>
      </section>
    </main>
  );
}

export default Products;
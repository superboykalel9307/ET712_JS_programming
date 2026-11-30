function ProductCard({ product, onAddToCart, isInCart }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <button onClick={() => onAddToCart(product)} disabled={isInCart}>
            {isInCart ? "Already Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

function Cart({ cart, onRemoveFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>Shopping Cart</h1>
        <p>Review your selected products below.</p>
      </div>

      {cart.length === 0 ? (
        <section className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add a product to see it here.</p>
          <Link className="button-link" to="/products">View Products</Link>
        </section>
      ) : (
        <section className="cart-panel">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={onRemoveFromCart}
            />
          ))}
          <div className="cart-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </section>
      )}

      <section className="note">
        <h2>Curious Note: Adding up a cart</h2>
        <p>
          JavaScript's reduce() method can combine all the item prices into
          one total.
        </p>
      </section>
    </main>
  );
}

export default Cart;
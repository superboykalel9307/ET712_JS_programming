import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">WELCOME TO THE STORE</p>
          <h1>Kal-el's Curious Cart</h1>
          <p>
            Explore useful technology products, learn a few curious facts, and
            try out a simple online shopping cart.
          </p>
          <Link className="button-link" to="/products">Browse Products</Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
          alt="Technology products on a desk"
        />
      </section>
      <section className="note">
        <h2>Curious Note: How does React work?</h2>
        <p>
          React builds user interfaces from reusable components. It also uses
          a Virtual DOM to help update the parts of a page that need to change.
        </p>
      </section>
    </main>
  );
}

export default Home;
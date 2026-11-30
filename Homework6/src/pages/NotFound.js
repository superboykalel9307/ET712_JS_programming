import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page not-found">
      <img
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"
        alt="Computer circuit board"
      />
      <p className="eyebrow">404 ERROR</p>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button-link" to="/">Return Home</Link>
      <section className="note">
        <h2>Curious Note: Website routes</h2>
        <p>
          A route connects a web address to the page or component that should
          appear when someone visits that address.
        </p>
      </section>
    </main>
  );
}

export default NotFound;
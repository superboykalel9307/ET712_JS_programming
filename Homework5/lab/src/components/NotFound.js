import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <p className="error-number">404</p>
      <h1>Page Not Found</h1>
      <p>Sorry, the page you're looking for does not exist.</p>
      <Link className="primary-button" to="/">Return to Home</Link>
    </section>
  );
}

export default NotFound;

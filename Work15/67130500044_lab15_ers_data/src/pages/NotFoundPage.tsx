import { Link } from "react-router";

const NotFoundPage = () => (
  <div className="page">
    <div className="empty-state">
      <span className="empty-state__icon" aria-hidden="true">
        &#129300;
      </span>
      <h3>Page not found</h3>
      <p>The page you are looking for does not exist.</p>
      <Link className="button button--primary" to="/events">
        Back to events
      </Link>
    </div>
  </div>
);

export default NotFoundPage;

import { Link } from "react-router";

export default function AppHeader() {
  return (
    <header className="app-header">
      <h1 className="app-header__brand">FlowFest</h1>

      <div className="app-header__actions">
        <Link className="avatar" to={"/events"}>
          <span aria-hidden="true">&#128197;</span>
        </Link>

        <Link className="avatar" to={"/admin/events"}>
          <span aria-hidden="true">&#128100;</span>
        </Link>
      </div>
    </header>
  );
}

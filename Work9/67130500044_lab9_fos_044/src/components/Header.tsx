import { NavLink } from "react-router";

export function Header() {
  return (
    <header className="header">
      <h1>Food Ordering System</h1>
      <div className="header-actions">
        <nav className="view-switch">
          <NavLink className="view-button" to="/">
            🍽️ สั่งอาหาร
          </NavLink>
          <NavLink className="view-button" to="/admin">
            ⚙️ จัดการรายการอาหาร
          </NavLink>        </nav>
      </div>
    </header>
  );
}

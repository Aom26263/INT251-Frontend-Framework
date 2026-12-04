import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="error-page">
      <h1>404 Page not found!</h1>
      <Link to="/products" className="button primary">
        กลับไปหน้ารายการสินค้า
      </Link>
    </div>
  );
}

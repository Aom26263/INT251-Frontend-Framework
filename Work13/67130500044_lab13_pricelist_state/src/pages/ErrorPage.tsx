import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

export default function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="error-page">
      {notFound ? (
        <h1>404 Page not found!</h1>
      ) : (
        <>
          <h1>เกิดข้อผิดพลาด</h1>
          <p>{error instanceof Error ? error.message : 'Unknown error'}</p>
        </>
      )}
      <Link to="/products" className="button primary">
        กลับไปหน้ารายการสินค้า
      </Link>
    </div>
  );
}

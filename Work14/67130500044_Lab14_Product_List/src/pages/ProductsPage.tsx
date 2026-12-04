import { Form, Link, Outlet, useLoaderData } from 'react-router';
import { productsLoader } from '../loaders/productLoader';

const formatPrice = (price: number) =>
  price.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ProductsPage() {
  const { products } = useLoaderData<typeof productsLoader>();

  return (
    <section>
      <div className="page-title">
        <h1>รายการสินค้า</h1>
        <Link to="/products/new" className="button primary">
          + เพิ่มสินค้า
        </Link>
      </div>

      {/* Form for /products/new or /products/:id appears here */}
      <Outlet />

      <table className="product-table">
        <thead>
          <tr>
            <th>รหัสสินค้า</th>
            <th>ชื่อสินค้า</th>
            <th className="num">ราคา (บาท)</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan={4} className="empty">
                ยังไม่มีสินค้า
              </td>
            </tr>
          )}
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td className="num">{formatPrice(p.price)}</td>
              <td className="actions">
                <Link to={`/products/${p.id}`} className="button">
                  แก้ไข
                </Link>
                <Form
                  method="post"
                  action={`/products/${p.id}/delete`}
                  onSubmit={(e) => {
                    if (!confirm(`ยืนยันการลบ "${p.name}" ?`)) {
                      e.preventDefault();
                    }
                  }}
                >
                  <button type="submit" className="button danger">
                    ลบ
                  </button>
                </Form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

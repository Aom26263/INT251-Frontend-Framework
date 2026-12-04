import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router';
import RootLayout from './layouts/RootLayout';
import ProductsPage from './pages/ProductsPage';
import ProductForm from './pages/ProductForm';
import NotFoundPage from './pages/NotFoundPage';
import { createProduct, deleteProduct, getProducts, updateProduct } from './api/productAPI';
import type { Product, ProductInput } from './types';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // READ: load the list once when the app mounts
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setProducts(await getProducts(controller.signal));
      } catch (err) {
        // ignore if the request was cancelled
        if (!controller.signal.aborted) alert((err as Error).message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort(); // cleanup (runs twice in StrictMode dev)
  }, []);

  // CREATE
  async function handleCreate(input: ProductInput) {
    try {
      const created = await createProduct(input); // server returns the item with its new id
      setProducts((prev) => [...prev, created]);
      navigate('/products');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Cannot create product');
    }
  }

  // UPDATE
  async function handleUpdate(input: ProductInput, id?: string) {
    try {
      const updated = await updateProduct(id!, input); // id always exists on /products/:id
      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      navigate('/products');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Cannot update product');
    }
  }

  // DELETE
  async function handleDelete(product: Product) {
    if (!confirm(`ยืนยันการลบ "${product.name}" ?`)) return;
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      navigate('/products');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Cannot delete product');
    }
  }

  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* "/" -> "/products" */}
        <Route index element={<Navigate to="/products" replace />} />

        {/* list + <Outlet /> for the form */}
        <Route
          path="products"
          element={
            <ProductsPage products={products} isLoading={isLoading} onDelete={handleDelete} />
          }
        >
          <Route path="new" element={<ProductForm onSave={handleCreate} />} />
          <Route path=":id" element={<ProductForm onSave={handleUpdate} />} />
        </Route>

        {/* any other path */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

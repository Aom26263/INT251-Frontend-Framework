import { createBrowserRouter, redirect } from 'react-router';
import RootLayout from './layouts/RootLayout';
import ProductsPage from './pages/ProductsPage';
import { productsLoader } from './loaders/productLoader';
import ProductForm from './pages/ProductForm';
import { createProductAction, deleteProductAction, updateProductAction } from './actions/productActions';
import ErrorPage from './pages/ErrorPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, loader: () => redirect('/products') },
      {
        path: 'products',
        element: <ProductsPage />,
        loader: productsLoader,
        children: [
          { path: 'new', element: <ProductForm />, action: createProductAction },
          { path: ':id', element: <ProductForm />, loader: productsLoader, action: updateProductAction },
          { path: ':id/delete', action: deleteProductAction },
        ],
      },
    ],
  },
]);

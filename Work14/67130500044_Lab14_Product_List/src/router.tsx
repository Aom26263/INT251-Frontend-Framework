import { createBrowserRouter, redirect } from 'react-router';
import ProductsPage from './pages/ProductsPage';
import { productLoader, productsLoader } from './loaders/productLoader';
import RootLayout from './layouts/RootLayout';
import ProductForm from './pages/ProductForm';
import {
  createProductAction,
  updateProductAction,
  deleteProductAction,
} from './actions/productActions';
import ErrorPage from './pages/ErrorPage';
import LoadingScreen from './components/LoadingScreen';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <LoadingScreen />,
    children: [
      { index: true, loader: () => redirect('/products') },
      {
        path: 'products',
        element: <ProductsPage />,
        loader: productsLoader,
        children: [
          {
            path: 'new',
            element: <ProductForm />,
            action: createProductAction,
          },
          {
            path: ':id',
            element: <ProductForm />,
            loader: productLoader,
            action: updateProductAction,
          },
          {
            path: ':id/delete',
            action: deleteProductAction,
          },
        ],
      },
    ],
  },
]);

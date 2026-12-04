import { data, type LoaderFunctionArgs } from 'react-router';
import { getProduct, getProducts } from '../api/productAPI';
import { HttpError } from '../api/client';

export async function productsLoader({ request }: LoaderFunctionArgs) {
await new Promise((resolve) => setTimeout(resolve, 2000));
  const products = await getProducts(request.signal);
  return { products };
}

export async function productLoader({ params, request }: LoaderFunctionArgs) {
  try {
    const product = await getProduct(params.id, request.signal);
    return { product };
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw data('Product not found', { status: 404 });
    }
  }
}

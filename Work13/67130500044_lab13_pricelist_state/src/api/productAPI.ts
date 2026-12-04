import { request } from './client';
import type { Product, ProductInput } from '../types';

// READ   -> GET /products
export function getProducts(signal?: AbortSignal) {
  return request<Product[]>('/products', { signal });
}

// READ   -> GET /products/:id
export function getProduct(id: string, signal?: AbortSignal) {
  return request<Product>(`/products/${id}`, { signal });
}

// CREATE -> POST /products   (json-server generates a random id)
export function createProduct(product: ProductInput) {
  return request<Product>('/products', { method: 'POST', body: JSON.stringify(product) });
}

// UPDATE -> PUT /products/:id
export function updateProduct(id: string, product: ProductInput) {
  return request<Product>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(product) });
}

// DELETE -> DELETE /products/:id
export function deleteProduct(id: string) {
  return request<Product>(`/products/${id}`, { method: 'DELETE' });
}

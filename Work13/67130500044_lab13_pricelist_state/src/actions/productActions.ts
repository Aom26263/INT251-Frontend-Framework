import { redirect, type ActionFunctionArgs } from 'react-router';
import type {  ProductInput } from '../types';
import { createProduct } from '../api/productAPI';


function readProductForm(formData: FormData): {product?: ProductInput} {
  const name = String(formData.get('name')??'').trim();
  const price = Number(String(formData.get('price')??'').trim());
  return { product: { name: name, price: price}}
}

export async function createProductAction({request} : ActionFunctionArgs) {
  const {product } = readProductForm(await request.formData());
  await createProduct(product)
  return redirect('/products');
}

export async function updateProductAction({params, request}: ActionFunctionArgs) {
  
}

export async function deleteProductAction({params}: ActionFunctionArgs) {
  
}
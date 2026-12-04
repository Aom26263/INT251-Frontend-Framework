import { redirect, type ActionFunctionArgs } from 'react-router';
import type { ProductErrors, ProductInput } from '../types';
import { createProduct, deleteProduct, updateProduct } from '../api/productAPI';

function readProductForm(formData: FormData): { product?: ProductInput; errors?: ProductErrors } {
  const name = String(formData.get('name') ?? '').trim();
  const priceText = String(formData.get('price') ?? '').trim();
  const price = Number(priceText)
  
  const errors: ProductErrors = {};
  if (!name) errors.name = 'กรุณากรอกชื่อสินค้า';
  if (!priceText) errors.price = 'กรุณากรอกราคา';
  else if (Number.isNaN(price) || price < 0) errors.price = 'ราคาต้องเก็บตัวเลขตั้งเเต่ 0 ขึ้นไป';
  if (Object.keys(errors).length > 0) return {errors}; 

  return { product: { name: name, price: price } };
}

export async function createProductAction({ request }: ActionFunctionArgs) {
  const { product, errors } = readProductForm(await request.formData());
  if (errors) return {errors};
  await createProduct(product);
  return redirect('/products');
}

export async function updateProductAction({ params, request }: ActionFunctionArgs) {
  const {product, errors} = readProductForm(await request.formData());
  if (errors) return {errors};
  await updateProduct(params.id, product);
  return redirect('/products');
}

export async function deleteProductAction({ params }: ActionFunctionArgs) {
  await deleteProduct(params.id);
  return redirect('/products');
}

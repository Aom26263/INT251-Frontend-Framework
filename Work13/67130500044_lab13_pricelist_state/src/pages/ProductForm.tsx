import { Form, Link, useActionData, useNavigation } from 'react-router';
import type { ProductActionData } from '../types';

export default function ProductForm() {
const id: number | null = null;
const actionData = useActionData<ProductActionData>() 
const errors = actionData?.errors;
const navigation = useNavigation();
const isSaving = navigation.state === 'submitting';
  return (
    <Form className="product-form" method="POST" noValidate>
      <h2>{id ? `แก้ไขสินค้า #${id}` : 'เพิ่มสินค้า'}</h2>

      <label>
        ชื่อสินค้า
        <input name="name" />
      </label>
      {errors?.name && <p className="form-error">{errors?.name}</p>}

      <label>
        ราคา (บาท)
        <input
          name="price"
          type="number"
          step="0.01"
          min="0"
        />
      </label>
      {errors?.price && <p className="form-error">{errors?.price}</p>}

      <div className="form-buttons">
        <button type="submit" className="button primary" disabled={isSaving}>
          {isSaving ? 'กำลังบันทึก...' : 'บันทึก'}
        </button>
        <Link to="/products" className="button">
          ยกเลิก
        </Link>
      </div>
    </Form>
  );
}

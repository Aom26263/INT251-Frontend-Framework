import React, { useEffect, useState } from "react";
import type { FoodCategory, FoodItem } from "../../type";
import { useParams } from "react-router";
import { getfood } from '../../api/foodAPI';

interface FormData {
  name: string;
  description: string;
  price: number;
  categoryId: string;
  imageUrl: string;
}

const initialData: FormData = {
  name: "",
  description: "",
  price: 0,
  categoryId: "",
  imageUrl: "",
};

function generateId(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 20);
  const suffix = Date.now().toString(36).slice(-4);
  return `${base || 'food'}-${suffix}`;
}

export default function FoodForm({
  categories,
  onBack,
  onSave,
}: {
  categories: FoodCategory[];
  onBack: () => void;
  onSave: (food: FoodItem) => void;
}) {
  const [data, setData] = useState<FormData>(initialData);
  const { foodId } = useParams();
  const isEditing = foodId != null;
  // let editedFood: FoodItem = null;

  // useEffect(() => {
    // if (!foodId) return;
    // const editedFood = foods.find((f) => f.id === foodId);
    // if (editedFood) {
      // setData({
        // name: editedFood.name,
        // description: editedFood.description,
        // price: editedFood.price,
        // categoryId: editedFood.categoryId,
        // imageUrl: editedFood.imageUrl,
      // });
    // }
  // }, [foodId]);
  useEffect(() => {
    const controller = new AbortController();
    async function loadFood(id: string) {
      try {
        const { id: _id, ...food } = await getfood(id, controller.signal);
        setData(food);
      } catch(err) {
        if (!controller.signal.aborted) {
          alert((err as Error).message);
        }
      }
    }
    if (!foodId) {
      setData(initialData);
    } else {
      loadFood(foodId);
    }
    return () => controller.abort();
  }, [foodId]);

  function handleChange(
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const foodItem: FoodItem = {
      id: foodId ? foodId : generateId(data.name),
      name: data.name,
      description: data.description,
      price: Number(data.price),
      categoryId: data.categoryId,
      imageUrl: data.imageUrl,
    };
    onSave(foodItem);
  }

  function handleCancel() {
    if (foodId) {
      onBack();
    } else {
      setData(initialData);
    }
  }

  return (
    <section className="admin-panel">
      <section className="admin-section">
        <button className="admin-button back" onClick={onBack}>
          ← กลับไปรายการอาหาร
        </button>
        <div className="form-header">
          <h3>{isEditing ? "เเก้ไขรายการอาหาร" : "เพิ่มรายการใหม่"}</h3>
          {!isEditing && <p>กรอกข้อมูลอาหารใหม่เเล้วบันทึกเพื่อเพิ่มในระบบ</p>}
        </div>
      </section>
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label>
            ชื่ออาหาร<span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder=" เช่น ผัดกะเพราหมูสับ"
            name="name"
            value={data.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label>
            คำอธิบาย<span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder=" เช่น เสริฟพร้อมไข่ดาว"
            name="description"
            value={data.description}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label>
              ราคาอาหาร<span className="required">*</span>
            </label>
            <input
              type="number"
              placeholder="55"
              name="price"
              value={data.price}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label>
              ประเภท<span className="required">*</span>
            </label>
            <select
              name="categoryId"
              value={data.categoryId}
              onChange={handleChange}
            >
              <option value="" disabled>
                -- เลือกประเภท --
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.emoji} {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-field">
          <label>URL รูปภาพ</label>
          <input
            type="text"
            placeholder="/images/krapao.svg"
            name="imageUrl"
            value={data.imageUrl}
            onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="admin-button primary">
            {isEditing ? "เเก้ไขรายการ" : "เพิ่มรายการ"}
          </button>
          <button
            type="button"
            className="admin-button secondary"
            onClick={handleCancel}
          >
            ยกเลิก
          </button>
        </div>
      </form>
    </section>
  );
}

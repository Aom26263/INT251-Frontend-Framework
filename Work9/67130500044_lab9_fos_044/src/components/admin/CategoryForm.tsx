import React, { useEffect, useState } from "react";
import type { FoodCategory } from "../../type";
import { useParams } from "react-router";
import { getCategory } from "../../api/categoryAPI";

interface FormData {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

const initialData: FormData = {
  id: "",
  name: "",
  emoji: "",
  description: "",
};

export default function CategoryForm({
  onBack,
  onSave,
}: {
  onBack: () => void;
  onSave: (category: FoodCategory) => void;
}) {
  const [data, setData] = useState<FormData>(initialData);
  const { categoryId } = useParams();
  const isEditing = categoryId != null;

  useEffect(() => {
    const controller = new AbortController();
    async function loadCategory(id: string) {
      try {
        const category = await getCategory(id, controller.signal);
        setData({ ...initialData, ...category });
      } catch (err) {
        if (!controller.signal.aborted) {
          alert((err as Error).message);
        }
      }
    }
    if (!categoryId) {
      setData(initialData);
    } else {
      loadCategory(categoryId);
    }
    return () => controller.abort();
  }, [categoryId]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const category: FoodCategory = {
      id: categoryId ? categoryId : data.id.trim(),
      name: data.name,
      emoji: data.emoji,
      description: data.description,
    };
    onSave(category);
  }

  function handleCancel() {
    if (categoryId) {
      onBack();
    } else {
      setData(initialData);
    }
  }

  return (
    <section className="admin-panel">
      <section className="admin-section">
        <button className="admin-button back" onClick={onBack}>
          ← กลับไปรายการประเภท
        </button>
        <div className="form-header">
          <h3>{isEditing ? "เเก้ไขประเภทอาหาร" : "เพิ่มประเภทใหม่"}</h3>
          {!isEditing && <p>กรอกข้อมูลประเภทใหม่เเล้วบันทึกเพื่อเพิ่มในระบบ</p>}
        </div>
      </section>
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label>
            รหัสประเภท<span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder=" เช่น main"
            name="id"
            value={data.id}
            onChange={handleChange}
            disabled={isEditing}
          />
        </div>
        <div className="form-row">
          <div className="form-field">
            <label>
              ชื่อประเภท<span className="required">*</span>
            </label>
            <input
              type="text"
              placeholder=" เช่น อาหารหลัก"
              name="name"
              value={data.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label>อีโมจิ</label>
            <input
              type="text"
              placeholder="🍛"
              name="emoji"
              value={data.emoji}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-field">
          <label>คำอธิบาย</label>
          <input
            type="text"
            placeholder=" เช่น เมนูอาหารหลักประจำวัน"
            name="description"
            value={data.description}
            onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="admin-button primary">
            {isEditing ? "เเก้ไขประเภท" : "เพิ่มประเภท"}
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

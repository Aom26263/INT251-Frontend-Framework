import type { FoodCategory, FoodItem } from "../../type";
import { Link } from "react-router";

export default function CategoryPanel({
  categories,
  foods,
}: {
  categories: FoodCategory[];
  foods: FoodItem[];
}) {
  function countFoods(categoryId: string) {
    return foods.filter((food) => food.categoryId === categoryId).length;
  }

  return (
    <section className="admin-panel">
      <div className="admin-header">
        <div>
          <h2 className="admin-title">จัดการประเภทอาหาร</h2>
          <p className="admin-subtitle">
            <span>ทั้งหมด {categories.length} รายการ</span>
          </p>
        </div>
        <Link className="admin-button primary" to="/admin/categories/add">
          + เพิ่มประเภทอาหาร
        </Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>อีโมจิ</th>
            <th>ชื่อประเภท</th>
            <th>รหัส</th>
            <th>คำอธิบาย</th>
            <th>จำนวนเมนู</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td className="admin-category-emoji">{category.emoji}</td>
              <td className="admin-food-name">{category.name}</td>
              <td className="admin-food-id">{category.id}</td>
              <td>
                <span className="admin-food-description">
                  {category.description}
                </span>
              </td>
              <td>
                <span className="admin-food-category">
                  {countFoods(category.id)} รายการ
                </span>
              </td>
              <td>
                <div className="admin-actions">
                  <Link
                    className="admin-button edit"
                    to={`/admin/categories/${category.id}`}
                  >
                    แก้ไข
                  </Link>
                  <Link
                    className="admin-button delete"
                    to={`/admin/categories/${category.id}/delete`}
                  >
                    ลบ
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

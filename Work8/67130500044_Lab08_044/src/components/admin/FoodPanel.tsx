import { useMemo } from "react";
import type { FoodCategory, FoodItem } from "../../type";
import AdminHeader from "./AdminHeader";
import { Link, useNavigate } from "react-router";

export default function FoodPanel({
  foods,
  categories,
}: {
  foods: FoodItem[];
  categories: FoodCategory[];
}) {
  const navigate = useNavigate();
  const categoryMap = useMemo(() => {
    const map = new Map<string, FoodCategory>();
    categories.forEach((category) => {
      map.set(category.id, category);
    });
    return map;
  }, [categories]);
  // const [view, setView] = useState<"list" | "form">("list");
  // const openList = () => {
  // setView("list");
  // };
  // function handleSave(food: FoodItem) {
  // console.log("call handleSave");
  // console.log(food);
  // }
  // if (view === "form") {
  // return (
  // <section className="admin-panel">
  // <FoodForm categories={Categories} onBack={openList} onSave={handleSave}/>
  // </section>
  // );
  // }

  // const openAddForm = () => {
  // setView("form");
  // };
  return (
    <section className="admin-panel">
      <AdminHeader openAddForm={() => navigate("/admin/foods/add")}>
        <span>ทั้งหมด {foods.length} รายการ</span>
      </AdminHeader>

      <table className="admin-table">
        <thead>
          <tr>
            <th>รูป</th>
            <th>ซื้ออาหาร</th>
            <th>ประเภท</th>
            <th>ราคา</th>
            <th>คำอธิบาย</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((food) => {
            const category = categoryMap.get(food.categoryId);
            return (
              <tr key={food.id}>
                <td>
                  <img
                    className="admin-thumb"
                    src={food.imageUrl}
                    alt={food.id}
                  />
                </td>
                <td className="admin-food-name">{food.name}</td>
                <td>
                  <span className="admin-food-category">
                    {category
                      ? `${category.emoji} ${category.name}`
                      : food.categoryId}
                  </span>
                </td>
                <td className="admin-food-price">{food.price}</td>
                <td>
                  <span className="admin-food-description">
                    {food.description}
                  </span>
                </td>
                <td>
                  <div className="admin-actions">
                    <Link
                      className="admin-button edit"
                      to={`/admin/foods/${food.id}`}
                    >
                      แก้ไข
                    </Link>
                    <Link className="admin-button delete" to={`/admin/foods/${food.id}/delete`}>ลบ</Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

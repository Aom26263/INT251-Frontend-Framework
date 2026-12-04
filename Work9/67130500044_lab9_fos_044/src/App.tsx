import { useEffect, useState } from "react";
import type { FoodCategory, FoodItem } from "./type";
import { Navigate, Route, Routes, useNavigate } from "react-router";
import FoodPanel from "./components/admin/FoodPanel";
import FoodForm from "./components/admin/FoodForm";
import { Categories as initialCategories } from "./menuData";
import { OrderPage } from "./pages/OrderPage";
import { AdminPage } from "./pages/AdminPage";
import { FoodDelete } from "./components/admin/FoodDelete";
import { createFood, deleteFood, getFoods, updateFood } from "./api/foodAPI";
import CategoryPanel from "./components/admin/CategoryPanel";
import CategoryForm from "./components/admin/CategoryForm";
import { CategoryDelete } from "./components/admin/CategoryDelete";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "./api/categoryAPI";

export default function App() {
  let initialFoods: FoodItem[] = [];
  const [foods, setFoods] = useState<FoodItem[]>(initialFoods);
  const [categories, setCategories] =
    useState<FoodCategory[]>(initialCategories);
  const navigate = useNavigate();
  useEffect(() => {
    const controller = new AbortController();
    async function loadData() {
      try {
        const [initialFoods, initialCategories] = await Promise.all([
          getFoods(controller.signal),
          getCategories(controller.signal),
        ]);
        setFoods(initialFoods);
        setCategories(initialCategories);
      } catch (err) {
        console.log((err as Error).message);
      }
    }
    loadData();
  }, []);
  async function handleSaveFood(newFood: FoodItem) {
    try {
      const { id, ...newFoodNoId } = newFood;
      const createdFood = await createFood(newFoodNoId);
      setFoods((prev) => [...prev, createdFood]);
      navigate("/admin/foods");
    } catch (err) {
      alert(err instanceof Error ? err.message : "cannot create food");
    }
  }

  async function handleDeleteFood(id: string) {
    if (id) {
      if (confirm(`ต้องการลบ รายการอาหาร ${id}?`)) {
        try {
          await deleteFood(id);
          setFoods((prev) => prev.filter((food) => food.id != id));
        } catch (err) {
          alert(err instanceof Error ? err.message : "cannot delete food");
        }
      }
      navigate("/admin/foods");
    }
  }

    async function handleUpdateFood(existFood: FoodItem) {
      try {
        const { id, ...foodNoId } = existFood;
        const updatedFood = await updateFood(id, foodNoId);
        setFoods((prev) =>
          prev.map((food) => (food.id == existFood.id ? updatedFood : food)),
        );
        navigate("/admin/foods");
      } catch (err) {
        alert(err instanceof Error ? err.message : "cannot update food");
      }
    }

  async function handleSaveCategory(newCategory: FoodCategory) {
    try {
      const createdCategory = await createCategory(newCategory);
      setCategories((prev) => [...prev, createdCategory]);
      navigate("/admin/categories");
    } catch (err) {
      alert(err instanceof Error ? err.message : "cannot create category");
    }
  }

  async function handleUpdateCategory(existCategory: FoodCategory) {
    try {
      const { id, ...categoryNoId } = existCategory;
      const updatedCategory = await updateCategory(id, categoryNoId);
      setCategories((prev) =>
        prev.map((category) =>
          category.id == existCategory.id ? updatedCategory : category,
        ),
      );
      navigate("/admin/categories");
    } catch (err) {
      alert(err instanceof Error ? err.message : "cannot update category");
    }
  }

  async function handleDeleteCategory(id: string) {
    if (id) {
      if (confirm(`ต้องการลบ ประเภทอาหาร ${id}?`)) {
        try {
          await deleteCategory(id);
          setCategories((prev) => prev.filter((category) => category.id != id));
        } catch (err) {
          alert(err instanceof Error ? err.message : "cannot delete category");
        }
      }
      navigate("/admin/categories");
    }
  }

  return (
    <Routes>
      <Route path="/" element={<OrderPage foods={foods} categories={categories} />} />
      <Route path="/admin" element={<AdminPage />}>
        <Route index element={<Navigate to="/admin/foods" replace />} />
        <Route path="foods" element={<FoodPanel foods={foods} categories={categories} />} />
        <Route
          path="foods/add"
          element={
            <FoodForm
              categories={categories}
              onBack={() => navigate("/admin/foods")}
              onSave={handleSaveFood}
            />
          }
        />
        <Route
          path="foods/:foodId"
          element={
            <FoodForm
              categories={categories}
              onBack={() => navigate("/admin/foods")}
              onSave={handleUpdateFood}
            />
          }
        />
        <Route
          path="foods/:foodId/delete"
          element={<FoodDelete onDelete={handleDeleteFood} />}
        />
        <Route
          path="categories"
          element={<CategoryPanel categories={categories} foods={foods} />}
        />
        <Route
          path="categories/add"
          element={
            <CategoryForm
              onBack={() => navigate("/admin/categories")}
              onSave={handleSaveCategory}
            />
          }
        />
        <Route
          path="categories/:categoryId"
          element={
            <CategoryForm
              onBack={() => navigate("/admin/categories")}
              onSave={handleUpdateCategory}
            />
          }
        />
        <Route
          path="categories/:categoryId/delete"
          element={<CategoryDelete onDelete={handleDeleteCategory} />}
        />
      </Route>
    </Routes>
  );
}

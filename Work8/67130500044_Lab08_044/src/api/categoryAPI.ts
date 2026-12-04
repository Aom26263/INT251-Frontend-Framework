import type { FoodCategory } from "../type";
import { request } from "./client";

export const getCategories = (signal?: AbortSignal) =>
  request<FoodCategory[]>("/categories", { signal });
export const getCategory = (id: string, signal?: AbortSignal) =>
  request<FoodCategory>(`/categories/${id}`, { signal });
export const createCategory = (category: FoodCategory) =>
  request<FoodCategory>("/categories", { method: "POST", body: JSON.stringify(category) });
export const updateCategory = (id: string, category: Omit<FoodCategory, "id">) =>
  request<FoodCategory>(`/categories/${id}`, { method: "PUT", body: JSON.stringify(category) });
export const deleteCategory = (id: string) =>
  request<FoodCategory>(`/categories/${id}`, { method: "DELETE" });

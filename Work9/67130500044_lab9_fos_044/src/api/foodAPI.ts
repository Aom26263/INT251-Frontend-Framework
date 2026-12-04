import type { FoodInput, FoodItem } from "../type";
import { request } from "./client";

export const getFoods = (signal?: AbortSignal) =>
  request<FoodItem[]>("/foods", { signal });
export const getfood = (id: string, signal?: AbortSignal) =>
  request<FoodItem>(`/foods/${id}`, { signal });
export const createFood = (food: FoodInput) =>
  request<FoodItem>("/foods", { method: "POST", body: JSON.stringify(food) });
export const updateFood = (id: string, food: FoodInput) =>
  request<FoodItem>(`/foods/${id}`, { method: "PUT", body: JSON.stringify(food) });
export const deleteFood = (id: string) =>
  request<FoodItem>(`/foods/${id}`, { method: "DELETE" });

import { useState } from "react";
import type { FoodItem, CartItem, FoodCategory } from "../type.ts";
// import { Categories } from "../menuData.ts";
import { Header } from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import { FoodCard } from "../components/FoodCard.tsx";
import { CartPanel } from "../components/CartPanel.tsx";
import { CategoryTabs } from "../components/CategoryTabs.tsx";

export function OrderPage({
  foods,
  categories,
}: {
  foods: FoodItem[];
  categories: FoodCategory[];
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState("main");
  const handleOnSelect = (categoryId: string) => {
    setActiveCategoryId(categoryId);
  };
  const handleAddCart = (food: FoodItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === food.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prevCart, { ...food, quantity: 1 }];
    });
  };
  const handleIncrease = (id: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };
  const handleDecrease = (id: string) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  const handleRemove = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };
  const filteredFoods = foods.filter(
    (food: FoodItem) => food.categoryId === activeCategoryId,
  );
  return (
    <>
      <div className="App">
        <Header />
        <main className="content">
          <section className="menu-section">
            <CategoryTabs
              categories={categories}
              activeCategoryId={activeCategoryId}
              onSelect={handleOnSelect}
            />
            <div className="food-grid">
              <FoodCard foods={filteredFoods} onAdd={handleAddCart} />
            </div>
          </section>
          <CartPanel
            cart={cart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
          />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default OrderPage;

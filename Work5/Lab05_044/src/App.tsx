import "./App.css";
import { useState } from "react";
import type { FoodItem, CartItem } from "./type.ts";
import { Foods } from "./menuData.ts";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { FoodCard } from "./components/FoodCard.jsx";
import { CartPanel } from "./components/CartPanel.jsx";
import { CategoryTabs } from "./components/CategoryTabs.jsx";

function App() {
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
  const filteredFoods = Foods.filter(
    (food: FoodItem) => food.categoryId === activeCategoryId,
  );
  return (
    <>
      <div className="App">
        <Header />
        <main className="content">
          <section className="menu-section">
            <CategoryTabs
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

export default App;

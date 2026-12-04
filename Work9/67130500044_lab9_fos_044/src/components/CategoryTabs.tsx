import type { FoodCategory } from "../type";
import styles from "./CategoryTabs.module.css";

export function CategoryTabs({
  categories,
  onSelect,
  activeCategoryId,
}: {
  categories: FoodCategory[];
  onSelect: (categoryId: string) => void;
  activeCategoryId: string;
}) {
  return (
    <>
      <div className={styles.tabs} role="tablist">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`{styles.tab} ${
              activeCategoryId === category.id ? styles.active : ""
            }`}
            role="tab"
            onClick={() => onSelect(category.id)}
          >
            <span className={styles.emoji}>{category.emoji}</span>
            {category.name}
          </button>
        ))}
      </div>
    </>
  );
}

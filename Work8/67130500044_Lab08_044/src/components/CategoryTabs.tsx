import type { FoodCategory } from "../type";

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
      <div className="category-tabs" role="tablist">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-tab ${
              activeCategoryId === category.id ? "active" : ""
            }`}
            role="tab"
            onClick={() => onSelect(category.id)}
          >
            <span className="category-emoji">{category.emoji}</span>
            {category.name}
          </button>
        ))}
      </div>
    </>
  );
}
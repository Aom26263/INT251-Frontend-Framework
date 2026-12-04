import { Categories } from "../menuData.ts";

export function CategoryTabs({ onSelect, activeCategoryId }) {
  return (
    <>
      <div className="category-tabs" role="tablist">
        {Categories.map((category) => (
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
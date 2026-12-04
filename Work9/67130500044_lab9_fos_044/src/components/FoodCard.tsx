import type { FoodItem } from "../type";

export function FoodCard({
  foods,
  onAdd,
}: {
  foods: FoodItem[];
  onAdd: (food: FoodItem) => void;
}) {
  return (
    <>
      {foods.map((food) => (
        <div className="food-card" key={food.id}>
          <img
            src={food.imageUrl}
            alt={food.name}
            className="food-image"
          />

          <div className="food-body">
            <h3 className="food-name">{food.name}</h3>

            <p className="food-description">
              {food.description}
            </p>

            <div className="food-footer">
              <span className="food-price">{food.price}</span>

              <button
                className="add-button"
                onClick={() => onAdd(food)}
              >
                เพิ่ม
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
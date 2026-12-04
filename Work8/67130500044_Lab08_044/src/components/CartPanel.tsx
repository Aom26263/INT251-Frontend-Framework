import type { CartItem } from "../type";
import { CartItemRow } from "./CartItemRow";

export function CartPanel({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  cart: CartItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="cart">
      <h2 className="cart-title">รายการสั่งซื้อ</h2>

      {cart.length === 0 ? (
        <p className="cart-empty">
          ยังไม่มีรายการ เลือกเมนูเพื่อเริ่มสั่ง
        </p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onDecrease={onDecrease}
              onIncrease={onIncrease}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
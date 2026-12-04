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
    <div className="sticky top-5 w-80 p-[18px]">
      <h2 className="mt-0 mb-3.5 text-[18px] font-bold">รายการสั่งซื้อ</h2>

      {cart.length === 0 ? (
        <p className="m-0 text-[14px] text-[#7a736b]">
          ยังไม่มีรายการ เลือกเมนูเพื่อเริ่มสั่ง
        </p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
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
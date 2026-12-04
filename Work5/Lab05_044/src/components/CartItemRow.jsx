export function CartItemRow({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const totalPrice = item.price * item.quantity;

  return (
    <li className="cart-row">
      <div className="cart-row-info">
        <span className="cart-row-name">{item.name}</span>
        <span className="cart-row-price">{totalPrice}</span>
      </div>

      <div className="cart-row-actions">
        <button
          className="qty-button"
          onClick={() => onDecrease?.(item.id)}
        >
          -
        </button>

        <span className="cart-qty">{item.quantity}</span>

        <button
          className="qty-button"
          onClick={() => onIncrease?.(item.id)}
        >
          +
        </button>

        <button
          className="remove-button"
          onClick={() => onRemove?.(item.id)}
        >
          ลบ
        </button>
      </div>
    </li>
  );
}
import { MAX_ITEM_QUANTITY } from "../utils/basketStorage";

interface BasketControlsProps {
  itemName: string;
  quantity: number;
  maxQuantity?: number;
  onAdd: () => void;
  onRemove: () => void;
}

function BasketControls({
  itemName,
  quantity,
  maxQuantity = MAX_ITEM_QUANTITY,
  onAdd,
  onRemove,
}: BasketControlsProps) {
  const isAtMax = quantity >= maxQuantity;

  return (
    <div className="basket-controls">
      <div className="basket-controls-row">
        <button
          type="button"
          onClick={onRemove}
          disabled={quantity === 0}
          aria-label={`Remove one ${itemName} from basket`}
        >
          −
        </button>
        <span className="basket-qty">
          {quantity} {quantity === 1 ? "unit" : "units"}
        </span>
        <button
          type="button"
          onClick={onAdd}
          disabled={isAtMax}
          aria-label={`Add one ${itemName} to basket`}
        >
          +
        </button>
      </div>
      {isAtMax && (
        <p className="limit-indicator" role="status">
          Max {maxQuantity} units per item reached
        </p>
      )}
    </div>
  );
}

export default BasketControls;

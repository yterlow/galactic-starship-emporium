import { useNavigate } from "react-router";
import { Item } from "../data/items";
import { formatItemId, formatPrice, getImageUrl } from "../utils/itemUtils";
import CategoryBadge from "./CategoryBadge";
import BasketControls from "./BasketControls";

interface ItemDetailProps {
  item: Item;
  quantity: number;
  onAddToBasket: (id: number) => void;
  onRemoveFromBasket: (id: number) => void;
}

function ItemDetail({
  item,
  quantity,
  onAddToBasket,
  onRemoveFromBasket,
}: ItemDetailProps) {
  const navigate = useNavigate();

  return (
    <article className="detail">
      <button type="button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-body">
        <img
          src={getImageUrl(item.id)}
          alt={`${item.name} starship`}
          width="300"
        />

        <div className="detail-info">
          <p className="number">{formatItemId(item.id)}</p>
          <h2>{item.name}</h2>
          <CategoryBadge category={item.category} />

          <p className="detail-description">{item.description}</p>

          <ul className="detail-specs">
            <li>
              <strong>Manufacturer:</strong> {item.manufacturer}
            </li>
            <li>
              <strong>Model:</strong> {item.model}
            </li>
            <li>
              <strong>Crew:</strong> {item.crew.toLocaleString("en-US")}
            </li>
            <li>
              <strong>Unit Price:</strong> {formatPrice(item.price)}
            </li>
          </ul>

          <BasketControls
            itemName={item.name}
            quantity={quantity}
            onAdd={() => onAddToBasket(item.id)}
            onRemove={() => onRemoveFromBasket(item.id)}
          />
        </div>
      </div>
    </article>
  );
}

export default ItemDetail;

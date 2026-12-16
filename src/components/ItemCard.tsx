import { useState } from "react";
import { Link } from "react-router";
import { Item } from "../data/items";
import { formatItemId, formatPrice, getImageUrl } from "../utils/itemUtils";
import CategoryBadge from "./CategoryBadge";
import BasketControls from "./BasketControls";

interface ItemCardProps {
  item: Item;
  quantity: number;
  onAddToBasket: (id: number) => void;
  onRemoveFromBasket: (id: number) => void;
}

function ItemCard({
  item,
  quantity,
  onAddToBasket,
  onRemoveFromBasket,
}: ItemCardProps) {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  const cardClasses = [
    "card",
    isFavorite ? "card-favorite" : "",
    quantity > 0 ? "card-in-basket" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClasses}>
      <div>
        <Link to={`/item/${item.id}`} className="card-link">
          <img
            src={getImageUrl(item.id)}
            alt={`${item.name} starship`}
            width="180"
            height="120"
          />
          <div className="card-meta">
            <p className="number">{formatItemId(item.id)}</p>
            <CategoryBadge category={item.category} />
          </div>
          <h2>{item.name}</h2>
        </Link>
        <p className="card-price">{formatPrice(item.price)}</p>
      </div>

      <div>
        <div className="card-actions-top">
          <button
            type="button"
            className={isFavorite ? "btn-favorite-active" : ""}
            onClick={() => setIsFavorite((prev) => !prev)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? "★ Favorited" : "☆ Favorite"}
          </button>
        </div>

        <BasketControls
          itemName={item.name}
          quantity={quantity}
          onAdd={() => onAddToBasket(item.id)}
          onRemove={() => onRemoveFromBasket(item.id)}
        />
      </div>
    </article>
  );
}

export default ItemCard;

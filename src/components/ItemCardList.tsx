import { Item } from "../data/items";
import { Basket } from "../utils/basketStorage";
import ItemCard from "./ItemCard";

interface ItemCardListProps {
  items: Item[];
  basket: Basket;
  onAddToBasket: (id: number) => void;
  onRemoveFromBasket: (id: number) => void;
}

function ItemCardList({
  items,
  basket,
  onAddToBasket,
  onRemoveFromBasket,
}: ItemCardListProps) {
  return (
    <section className="grid" aria-label="Starships catalog">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          quantity={basket[item.id] ?? 0}
          onAddToBasket={onAddToBasket}
          onRemoveFromBasket={onRemoveFromBasket}
        />
      ))}
    </section>
  );
}

export default ItemCardList;

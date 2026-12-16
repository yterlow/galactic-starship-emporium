import { Link } from "react-router";
import items from "../data/items";
import { Basket, getTotalBasketUnits } from "../utils/basketStorage";
import { formatPrice } from "../utils/itemUtils";
import ItemCardList from "../components/ItemCardList";

interface BasketPageProps {
  basket: Basket;
  onAddToBasket: (id: number) => void;
  onRemoveFromBasket: (id: number) => void;
  onEmptyBasket: () => void;
}

function BasketPage({
  basket,
  onAddToBasket,
  onRemoveFromBasket,
  onEmptyBasket,
}: BasketPageProps) {
  const basketItems = items.filter((item) => (basket[item.id] ?? 0) > 0);
  const totalUnits = getTotalBasketUnits(basket);
  const totalPrice = basketItems.reduce(
    (sum, item) => sum + item.price * (basket[item.id] ?? 0),
    0
  );

  return (
    <>
      <title>My Basket | Galactic Starship Emporium</title>

      <h2>My Basket</h2>

      {basketItems.length === 0 ? (
        <div className="empty-state">
          <h3>Your basket is empty</h3>
          <p>
            Your hangar is empty. Explore the catalog to start building your
            fleet.
          </p>
          <Link to="/" className="link-button">
            Go to Catalog
          </Link>
        </div>
      ) : (
        <>
          <div className="basket-header">
            <p className="basket-summary-text">
              <strong>{basketItems.length}</strong>{" "}
              {basketItems.length === 1 ? "distinct starship" : "distinct starships"} ·{" "}
              <strong>{totalUnits}</strong>{" "}
              {totalUnits === 1 ? "total unit" : "total units"} · Total:{" "}
              <strong>{formatPrice(totalPrice)}</strong>
            </p>
            <button
              type="button"
              className="btn-danger"
              onClick={onEmptyBasket}
            >
              Empty basket
            </button>
          </div>

          <ItemCardList
            items={basketItems}
            basket={basket}
            onAddToBasket={onAddToBasket}
            onRemoveFromBasket={onRemoveFromBasket}
          />
        </>
      )}
    </>
  );
}

export default BasketPage;

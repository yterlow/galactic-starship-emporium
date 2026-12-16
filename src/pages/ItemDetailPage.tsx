import { Link, useNavigate, useParams } from "react-router";
import items from "../data/items";
import { Basket } from "../utils/basketStorage";
import ItemDetail from "../components/ItemDetail";

interface ItemDetailPageProps {
  basket: Basket;
  onAddToBasket: (id: number) => void;
  onRemoveFromBasket: (id: number) => void;
}

function ItemDetailPage({
  basket,
  onAddToBasket,
  onRemoveFromBasket,
}: ItemDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const itemId = Number(id);
  const item =
    id !== undefined && Number.isInteger(itemId)
      ? items.find((entry) => entry.id === itemId)
      : undefined;

  if (!item) {
    return (
      <>
        <title>Starship Not Found | Galactic Starship Emporium</title>
        <section className="not-found">
          <h2>Item not found</h2>
          <p>No starship with ID "{id}" is registered in our hangar. Perhaps it was destroyed in battle?</p>
          <div className="basket-controls-row centered-row">
            <button type="button" onClick={() => navigate(-1)}>
              ← Back
            </button>
            <Link to="/" className="link-button">
              Back to Catalog
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <title>{`${item.name} | Galactic Starship Emporium`}</title>
      <ItemDetail
        key={item.id}
        item={item}
        quantity={basket[item.id] ?? 0}
        onAddToBasket={onAddToBasket}
        onRemoveFromBasket={onRemoveFromBasket}
      />
    </>
  );
}

export default ItemDetailPage;

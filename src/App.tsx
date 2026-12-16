import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router";
import items from "./data/items";
import {
  Basket,
  MAX_ITEM_QUANTITY,
  getTotalBasketUnits,
  sanitizeBasket,
} from "./utils/basketStorage";
import Layout from "./components/Layout";
import CatalogPage from "./pages/CatalogPage";
import BasketPage from "./pages/BasketPage";
import ItemDetailPage from "./pages/ItemDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  const [basket, setBasket] = useState<Basket>({});
  const [isBasketLoaded, setIsBasketLoaded] = useState<boolean>(false);
  const navigate = useNavigate();

  // Native feature A: the basket lives in a JSON file managed by the main process.
  useEffect(() => {
    const api = window.electronAPI;
    if (!api) {
      setIsBasketLoaded(true);
      return;
    }

    let isCancelled = false;
    api
      .loadBasket()
      .then((stored) => {
        if (!isCancelled) {
          setBasket(sanitizeBasket(stored));
        }
      })
      .catch(() => {
        // Unreadable file: start with an empty basket.
      })
      .finally(() => {
        if (!isCancelled) {
          setIsBasketLoaded(true);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isBasketLoaded) {
      return;
    }
    window.electronAPI?.saveBasket(basket).catch(() => {
      // Saving is best effort; the in-memory basket keeps working.
    });
  }, [basket, isBasketLoaded]);

  // Native feature D: actions that start in the native application menu.
  useEffect(() => {
    const api = window.electronAPI;
    if (!api) {
      return;
    }
    const removeNavigate = api.onMenuNavigate((route) => {
      navigate(route === "basket" ? "/basket" : "/");
    });
    const removeEmpty = api.onMenuEmptyBasket(() => setBasket({}));

    return () => {
      removeNavigate();
      removeEmpty();
    };
  }, [navigate]);

  function handleAddToBasket(itemId: number) {
    const currentQuantity = basket[itemId] ?? 0;
    const item = items.find((entry) => entry.id === itemId);
    if (item && currentQuantity < MAX_ITEM_QUANTITY) {
      // Native feature C: OS notification created by the main process.
      window.electronAPI
        ?.notifyBasketAdded(item.name, currentQuantity + 1)
        .catch(() => {
          // Notifications are optional.
        });
    }

    setBasket((prev) => {
      const current = prev[itemId] ?? 0;
      if (current >= MAX_ITEM_QUANTITY) {
        return prev;
      }
      return { ...prev, [itemId]: current + 1 };
    });
  }

  function handleRemoveFromBasket(itemId: number) {
    setBasket((prev) => {
      const current = prev[itemId] ?? 0;
      if (current <= 0) {
        return prev;
      }
      if (current === 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  }

  function handleEmptyBasket() {
    setBasket({});
  }

  const totalUnits = getTotalBasketUnits(basket);

  return (
    <Routes>
      <Route element={<Layout totalUnits={totalUnits} />}>
        <Route
          path="/"
          element={
            <CatalogPage
              basket={basket}
              onAddToBasket={handleAddToBasket}
              onRemoveFromBasket={handleRemoveFromBasket}
            />
          }
        />
        <Route
          path="/basket"
          element={
            <BasketPage
              basket={basket}
              onAddToBasket={handleAddToBasket}
              onRemoveFromBasket={handleRemoveFromBasket}
              onEmptyBasket={handleEmptyBasket}
            />
          }
        />
        <Route
          path="/item/:id"
          element={
            <ItemDetailPage
              basket={basket}
              onAddToBasket={handleAddToBasket}
              onRemoveFromBasket={handleRemoveFromBasket}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;

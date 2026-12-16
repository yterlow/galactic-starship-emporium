import { useState } from "react";
import items from "../data/items";
import { Basket } from "../utils/basketStorage";
import ItemCardList from "../components/ItemCardList";

type SortCriteria = "id" | "name" | "category";

interface CatalogPageProps {
  basket: Basket;
  onAddToBasket: (id: number) => void;
  onRemoveFromBasket: (id: number) => void;
}

function CatalogPage({
  basket,
  onAddToBasket,
  onRemoveFromBasket,
}: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortCriteria>("id");
  const [isReversed, setIsReversed] = useState<boolean>(false);

  const categories = ["all", ...new Set(items.map((item) => item.category))];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesQuery = item.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "id") {
      return a.id - b.id;
    }
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
  });

  const displayedItems = isReversed ? [...sortedItems].reverse() : sortedItems;

  function handleResetFilters() {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("id");
    setIsReversed(false);
  }

  return (
    <>
      <title>Catalog | Galactic Starship Emporium</title>

      <section className="toolbar" aria-label="Catalog filters and sorting">
        <label className="filter-field filter-search" htmlFor="catalog-search">
          Search by name
          <input
            id="catalog-search"
            name="search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g. X-wing, Falcon, TIE..."
          />
        </label>

        <label className="filter-field" htmlFor="catalog-category">
          Category
          <select
            id="catalog-category"
            name="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All categories" : category}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field" htmlFor="catalog-sort">
          Sort by
          <select
            id="catalog-sort"
            name="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortCriteria)}
          >
            <option value="id">ID</option>
            <option value="name">Name (A–Z)</option>
            <option value="category">Category (A–Z)</option>
          </select>
        </label>

        <button
          type="button"
          className={isReversed ? "btn-primary" : ""}
          onClick={() => setIsReversed((prev) => !prev)}
          aria-pressed={isReversed}
        >
          {isReversed ? "Reversed order ✓" : "Reverse order"}
        </button>
      </section>

      <div className="results-bar">
        <p className="results-count">
          Showing {displayedItems.length} of {items.length} items
        </p>
      </div>

      {displayedItems.length === 0 ? (
        <div className="empty-state">
          <h2>No results found</h2>
          <p>
            No starships match your current filter or search criteria.
          </p>
          <button type="button" onClick={handleResetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <ItemCardList
          items={displayedItems}
          basket={basket}
          onAddToBasket={onAddToBasket}
          onRemoveFromBasket={onRemoveFromBasket}
        />
      )}
    </>
  );
}

export default CatalogPage;

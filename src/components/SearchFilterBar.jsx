export default function SearchFilterBar({
  categories = [],
  searchTerm = "",
  onSearchChange,
  selectedCategory = "",
  onCategoryChange,
  onlyAvailable = false,
  onToggleAvailable,
  onlyFavorites = false,
  onToggleFavorites,
  onResetFilters,
}) {
  const categoryOptions = ["Toutes", ...categories];

  return (
    <section className="filters-bar" aria-label="Recherche et filtres">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Rechercher par nom, description ou origine..."
        aria-label="Rechercher un produit"
      />

      <div className="category-buttons" role="group" aria-label="Catégories">
        {categoryOptions.map((category) => {
          const isActive =
            category === "Toutes"
              ? !selectedCategory || selectedCategory === "Toutes"
              : selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() =>
                onCategoryChange(category === "Toutes" ? "" : category)
              }
              style={{
                backgroundColor: isActive ? "#1b5e20" : "#f3f4f6",
                color: isActive ? "#ffffff" : "#111827",
                border: isActive ? "1px solid #1b5e20" : "1px solid #d1d5db",
                fontWeight: isActive ? "700" : "400",
                cursor: "pointer",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={onToggleAvailable}
        />
        En stock uniquement
      </label>

      <label>
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={onToggleFavorites}
        />
        Favoris uniquement
      </label>

      <button type="button" onClick={onResetFilters}>
        Réinitialiser
      </button>
    </section>
  );
}
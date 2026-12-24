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
  const trimmedSearch = searchTerm.trim();
  const hasActiveFilters =
    Boolean(trimmedSearch) ||
    Boolean(selectedCategory && selectedCategory !== "Toutes") ||
    Boolean(onlyAvailable) ||
    Boolean(onlyFavorites);

  const handleKeyDown = (e) => {
    if (e.key === "Escape" && searchTerm) {
      onSearchChange("");
    }
  };

  return (
    <section className="filters-bar" aria-label="Recherche et filtres">
      <div className="search-input-group">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Rechercher par nom, description ou origine..."
          aria-label="Rechercher un produit"
        />
        {searchTerm && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange("")}
            aria-label="Effacer la recherche"
            title="Effacer (Échap)"
          >
            ×
          </button>
        )}
      </div>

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
              aria-pressed={isActive}
              onClick={() =>
                onCategoryChange(category === "Toutes" ? "" : category)
              }
              style={{
                backgroundColor: isActive ? "#1b5e20" : "#f3f4f6",
                color: isActive ? "#ffffff" : "#111827",
                border: isActive ? "1px solid #1b5e20" : "1px solid #d1d5db",
                fontWeight: isActive ? 700 : 400,
                cursor: "pointer",
                transition: "background-color 150ms ease, color 150ms ease",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="filter-options">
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

        <button
          type="button"
          onClick={onResetFilters}
          disabled={!hasActiveFilters}
          style={{
            opacity: hasActiveFilters ? 1 : 0.55,
            cursor: hasActiveFilters ? "pointer" : "not-allowed",
          }}
        >
          Réinitialiser
        </button>
      </div>
    </section>
  );
}
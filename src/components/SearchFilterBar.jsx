
import styles from './SearchFilterBar.module.css';

function SearchFilterBar({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  onlyAvailable,
  setOnlyAvailable,
  onlyFavorites,
  setOnlyFavorites
}) {
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Tous');
    setOnlyAvailable(false);
    setOnlyFavorites(false);
  };

  return (
    <section className={styles.filterSection}>

      <div className={styles.top}>
        <div>
          <span className={styles.subtitle}>DÉCOUVREZ NOS PRODUITS</span>
          <h2>Explorez notre marché</h2>
          <p>Trouvez facilement les meilleurs produits de Rhamna.</p>
        </div>
      </div>

      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>⌕</span>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Rechercher par nom, description ou origine..."
        />

        {searchTerm && (
          <button
            className={styles.clearSearch}
            onClick={() => setSearchTerm('')}
          >
            ✕
          </button>
        )}
      </div>

      <div className={styles.categorySection}>
        <h3>Catégories</h3>

        <div className={styles.categories}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryButton} ${
                selectedCategory === category ? styles.active : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.options}>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
            />
            <span>En stock uniquement</span>
          </label>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(e) => setOnlyFavorites(e.target.checked)}
            />
            <span>Favoris uniquement</span>
          </label>

        </div>

        <button
          className={styles.resetButton}
          onClick={resetFilters}
        >
          ↺ Réinitialiser
        </button>
      </div>

    </section>
  );
}

export default SearchFilterBar;

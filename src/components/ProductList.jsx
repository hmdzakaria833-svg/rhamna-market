
import ProductCard from "./ProductCard";

function ProductList({
  products,
  favorites,
  selectedProductId,
  onSelectProduct,
  onToggleFavorite,
  onResetFilters
}) {

  // Vérifier si aucun produit
  if (products.length === 0) {
    return (
      <div className="empty-message">
        <h2>Aucun produit trouvé</h2>

        <p>
          Aucun produit ne correspond à votre recherche.
        </p>

        <button onClick={onResetFilters}>
          Réinitialiser les filtres
        </button>
      </div>
    );
  }

  return (
    <div className="catalog-layout">

      {products.map((product) => (

        <ProductCard
          key={product.id}
          product={product}

          isFavorite={favorites.includes(product.id)}

          isSelected={selectedProductId === product.id}

          onSelectProduct={onSelectProduct}

          onToggleFavorite={onToggleFavorite}
        />

      ))}

    </div>
  );
}

export default ProductList;

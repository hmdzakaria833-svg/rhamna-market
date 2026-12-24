
import styles from "./ProductCard.module.css";

function ProductCard({
  product,
  isFavorite,
  isSelected,
  onSelectProduct,
  onToggleFavorite
}) {

  // Stock dynamique
  let stockText = "";
  let stockColor = "";

  if (product.stock > 5) {
    stockText = "Disponible";
    stockColor = "green";
  } else if (product.stock > 0) {
    stockText = "Stock limité";
    stockColor = "orange";
  } else {
    stockText = "Rupture de stock";
    stockColor = "red";
  }

  return (
    <div
      className={`${styles.card} ${
        isSelected ? styles.selected : ""
      }`}
      onClick={() => onSelectProduct(product)}
    >

      <div className={styles.header}>
        <span className={styles.category}>
          {product.category}
        </span>

        <span
          className={styles.stock}
          style={{
            backgroundColor: stockColor
          }}
        >
          {stockText}
        </span>
      </div>

      <h3 className={styles.name}>
        {product.name}
      </h3>

      <p>
        <strong>Prix :</strong> {product.price} MAD
      </p>

      <p>
        <strong>Origine :</strong> {product.origin}
      </p>

      <p>
        <strong>Note :</strong> ⭐ {product.rating}
      </p>

      <p>
        <strong>Stock :</strong> {product.stock}
      </p>

      <div className={styles.actions}>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product);
          }}
        >
          Voir détails
        </button>

        <button
          className={styles.favorite}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
        >
          {isFavorite
            ? "❤️ Retirer Favori"
            : "🤍 Ajouter Favori"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;


import styles from './ProductDetail.module.css';

function ProductDetail({
  product,
  isFavorite,
  onToggleFavorite,
  onClose
}) {
  if (!product) return null;

  const stockStyle = {
    backgroundColor:
      product.stock === 0
        ? '#fee2e2'
        : product.stock <= 5
        ? '#fef3c7'
        : '#dcfce7',

    color:
      product.stock === 0
        ? '#dc2626'
        : product.stock <= 5
        ? '#d97706'
        : '#15803d'
  };

  const stockText =
    product.stock === 0
      ? 'Rupture de stock'
      : product.stock <= 5
      ? 'Stock limité'
      : 'En stock';

  return (
    <section className={styles.detail}>
      <div className={styles.header}>
        <h2>Détails du produit</h2>

        <button
          className={styles.close}
          onClick={onClose}
          aria-label="Fermer"
        >
          ✕
        </button>
      </div>

      <div className={styles.content}>
        <span className={styles.badge}>
          {product.badge}
        </span>

        <h3>{product.name}</h3>

        <p className={styles.category}>
          {product.category}
        </p>

        <p className={styles.description}>
          {product.description}
        </p>

        <div className={styles.info}>
          <p><strong>Origine :</strong> {product.origin}</p>
          <p><strong>Note :</strong> ⭐ {product.rating}/5</p>
          <p><strong>Prix :</strong> {product.price} MAD</p>
          <p><strong>Quantité :</strong> {product.stock}</p>
        </div>

        <span
          className={styles.stock}
          style={stockStyle}
        >
          {stockText}
        </span>

        <div className={styles.actions}>
          <button
            className={styles.favorite}
            onClick={() => onToggleFavorite(product.id)}
          >
            {isFavorite
              ? '♥ Retirer des favoris'
              : '♡ Ajouter aux favoris'}
          </button>

          <button
            className={styles.closeButton}
            onClick={onClose}
          >
            Fermer
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;

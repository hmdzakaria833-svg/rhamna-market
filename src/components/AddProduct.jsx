
import { useState } from 'react';
import styles from './AddProduct.module.css';

function AddProduct({ categories, onAddProduct, onClose }) {
  const [form, setForm] = useState({
    name: '',
    category: 'Terroir Rhamna',
    description: '',
    origin: '',
    price: '',
    rating: '5',
    stock: '',
    badge: 'Nouveau'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      origin: form.origin.trim(),
      price: Number(form.price),
      rating: Number(form.rating),
      stock: Number(form.stock),
      badge: form.badge
    };

    onAddProduct(newProduct);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <section className={styles.modal}>
        <div className={styles.header}>
          <div>
            <span className={styles.subtitle}>RHAMNA MARKET</span>
            <h2>Ajouter un produit</h2>
            <p>Remplissez les informations du nouveau produit.</p>
          </div>

          <button
            type="button"
            className={styles.close}
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Nom du produit *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ex: Huile d'olive"
                required
              />
            </div>

            <div className={styles.field}>
              <label>Catégorie *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                {categories
                  .filter((category) => category !== 'Tous')
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
            </div>

            <div className={styles.field}>
              <label>Origine *</label>
              <input
                name="origin"
                value={form.origin}
                onChange={handleChange}
                placeholder="Ex: Benguerir"
                required
              />
            </div>

            <div className={styles.field}>
              <label>Prix (MAD) *</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                placeholder="85"
                required
              />
            </div>

            <div className={styles.field}>
              <label>Quantité en stock *</label>
              <input
                type="number"
                name="stock"
                min="0"
                step="1"
                value={form.stock}
                onChange={handleChange}
                placeholder="20"
                required
              />
            </div>

            <div className={styles.field}>
              <label>Note / 5</label>
              <input
                type="number"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <label>Badge</label>
              <input
                name="badge"
                value={form.badge}
                onChange={handleChange}
                placeholder="Nouveau"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label>Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description complète du produit..."
              rows="4"
              required
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancel}
              onClick={onClose}
            >
              Annuler
            </button>

            <button type="submit" className={styles.submit}>
              + Ajouter le produit
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddProduct;

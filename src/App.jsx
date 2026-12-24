import { useState } from 'react';

import { products } from './data/products';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  // États de l'application
  const [searchTerm] = useState('');
  const [selectedCategory] = useState('Tous');
  const [onlyAvailable] = useState(false);
  const [onlyFavorites] = useState(false);
  const [selectedProduct] = useState(null);
  const [favorites] = useState([]);

  // Filtrage combiné des produits
  const filteredProducts = products.filter((product) => {
    const matchesSearch = (
      product.name +
      ' ' +
      product.description +
      ' ' +
      product.origin
    )
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'Tous' ||
      product.category === selectedCategory;

    const matchesAvailability =
      !onlyAvailable || product.stock > 0;

    const matchesFavorites =
      !onlyFavorites || favorites.includes(product.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailability &&
      matchesFavorites
    );
  });

  return (
    <>
      <Header
        totalProducts={products.length}
        visibleCount={filteredProducts.length}
        favoritesCount={favorites.length}
      />

      <main className="catalog-layout">
        <h2>Catalogue des produits</h2>

        <p>
          Produits disponibles : {filteredProducts.length}
        </p>

        <p>
          Sélection : {selectedProduct ? selectedProduct.name : 'Aucun produit'}
        </p>

        <p>
          Les composants de recherche et du catalogue seront intégrés après
          les Pull Requests de l'équipe.
        </p>
      </main>

      <Footer totalCount={products.length} />
    </>
  );
}

export default App;

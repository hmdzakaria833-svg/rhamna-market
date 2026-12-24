import { useState } from 'react';

import { products } from './data/products';

import Header from './components/Header';
import SearchFilterBar from './components/SearchFilterBar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Footer from './components/Footer';

function App() {
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Categories
  const categories = [
    'Tous',
    ...new Set(products.map((product) => product.category))
  ];

  // Add / Remove favorite
  const toggleFavorite = (id) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(id)
        ? prevFavorites.filter((item) => item !== id)
        : [...prevFavorites, id]
    );
  };

  // Combined filtering
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.origin.toLowerCase().includes(search);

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
      {/* Header */}
      <Header
        totalProducts={products.length}
        visibleCount={filteredProducts.length}
        favoritesCount={favorites.length}
      />

      <main className="app-container">

        {/* Search and Filters */}
        <SearchFilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          onlyAvailable={onlyAvailable}
          setOnlyAvailable={setOnlyAvailable}
          onlyFavorites={onlyFavorites}
          setOnlyFavorites={setOnlyFavorites}
        />

        {/* Products */}
        <ProductList
          products={filteredProducts}
          favorites={favorites}
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          onToggleFavorite={toggleFavorite}
        />

        {/* Product Details */}
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={toggleFavorite}
            onClose={() => setSelectedProduct(null)}
          />
        )}

      </main>

      {/* Footer */}
      <Footer totalCount={products.length} />
    </>
  );
}

export default App;

import { useState } from 'react';

import { products as initialProducts } from './data/products';

import Header from './components/Header';
import SearchFilterBar from './components/SearchFilterBar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import AddProduct from './components/AddProduct';
import Footer from './components/Footer';

import './App.css';

function App() {
  // Products
  const [allProducts, setAllProducts] = useState(initialProducts);

  // Search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Product details
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Favorites
  const [favorites, setFavorites] = useState([]);

  // Add product modal
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Categories
  const categories = [
    'Tous',
    ...new Set(allProducts.map((product) => product.category))
  ];

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Tous');
    setOnlyAvailable(false);
    setOnlyFavorites(false);
  };

  // Add or remove favorite
  const toggleFavorite = (id) => {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(id)
        ? previousFavorites.filter((item) => item !== id)
        : [...previousFavorites, id]
    );
  };

  // Add new product
  const handleAddProduct = (newProduct) => {
    setAllProducts((previousProducts) => [
      newProduct,
      ...previousProducts
    ]);

    setSelectedProduct(null);
    resetFilters();
  };

  // Combined filtering
  const filteredProducts = allProducts.filter((product) => {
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
      <Header
        totalProducts={allProducts.length}
        visibleCount={filteredProducts.length}
        favoritesCount={favorites.length}
      />

      <main className="app-container">

        {/* Catalogue heading and Add Product button */}
        <div className="add-product-header">
          <div>
            <h2>Notre Catalogue</h2>
            <p>
              Découvrez les meilleurs produits de RHAMNA MARKET.
            </p>
          </div>

          <button
            className="add-product-btn"
            onClick={() => setShowAddProduct(true)}
          >
            + Ajouter un produit
          </button>
        </div>

        {/* Search and filters */}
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

        {/* Product catalog */}
        <ProductList
          products={filteredProducts}
          favorites={favorites}
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          onToggleFavorite={toggleFavorite}
          onResetFilters={resetFilters}
        />

        {/* Selected product details */}
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={toggleFavorite}
            onClose={() => setSelectedProduct(null)}
          />
        )}

        {/* Add product form */}
        {showAddProduct && (
          <AddProduct
            categories={categories}
            onAddProduct={handleAddProduct}
            onClose={() => setShowAddProduct(false)}
          />
        )}

      </main>

      <Footer totalCount={allProducts.length} />
    </>
  );
}

export default App;


function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div>
            <h1>RHAMNA MARKET</h1>
            <p>Le meilleur du terroir marocain</p>
          </div>

          <div className="header-stats">
            <div className="stat-item">
              <span>Total produits</span>
              <strong>{totalProducts}</strong>
            </div>

            <div className="stat-item">
              <span>Produits affichés</span>
              <strong>{visibleCount}</strong>
            </div>

            <div className="stat-item">
              <span>Favoris</span>
              <strong>{favoritesCount}</strong>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

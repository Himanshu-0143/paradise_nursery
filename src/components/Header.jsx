import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const { getTotalItems } = useCart();
  const location = useLocation();
  const isCartPage = location.pathname === '/cart';

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">Paradise Nursery</span>
        </Link>
        <nav className="nav">
          {!isCartPage ? (
            <>
              <Link to="/products" className="nav-link">
                Products
              </Link>
              <Link to="/cart" className="cart-link">
                <span className="cart-icon">🛒</span>
                <span className="cart-count">{getTotalItems()}</span>
              </Link>
            </>
          ) : (
            <Link to="/products" className="nav-link">
              Products
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

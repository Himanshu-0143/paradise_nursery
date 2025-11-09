import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import './ShoppingCartPage.css';

const ShoppingCartPage = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    getTotalItems,
    getTotalCost,
  } = useCart();

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be implemented.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="shopping-cart-page">
        <Header />
        <div className="cart-container">
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
            <p>Add some beautiful plants to your cart!</p>
            <Link to="/products" className="continue-shopping-btn">
              Browse Plants
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart-page">
      <Header />
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>

        <div className="cart-summary">
          <p className="total-items">
            Total Items: <strong>{getTotalItems()}</strong>
          </p>
          <p className="total-cost">
            Total Cost: <strong>${getTotalCost().toFixed(2)}</strong>
          </p>
        </div>

        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">Unit Price: ${item.price.toFixed(2)}</p>
                <p className="cart-item-subtotal">
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => decreaseQuantity(item.id)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-actions">
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;

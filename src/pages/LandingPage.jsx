import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="company-info">
          <h1 className="company-name">Paradise Nursery</h1>
          <p className="company-description">
            Welcome to Paradise Nursery, where green meets serenity. We are passionate about bringing 
            nature closer to you. Our extensive collection of houseplants ranges from vibrant greens 
            to exotic blooms, each carefully selected to enhance your living space. Whether you're a 
            seasoned gardener or just starting your green journey, we have the perfect plant for you. 
            Explore our collection and discover the beauty of nature, one plant at a time.
          </p>
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

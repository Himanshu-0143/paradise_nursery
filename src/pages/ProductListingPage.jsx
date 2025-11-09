import { useState } from 'react';
import { plantsData } from '../data/plantsData';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import './ProductListingPage.css';

const ProductListingPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Aromatic', 'Succulent', 'Indoor', 'Flowering'];

  const filteredPlants =
    selectedCategory === 'All'
      ? plantsData
      : plantsData.filter((plant) => plant.category === selectedCategory);

  return (
    <div className="product-listing-page">
      <Header />
      <div className="products-container">
        <h1 className="page-title">Our Plants Collection</h1>

        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredPlants.map((plant) => (
            <ProductCard key={plant.id} plant={plant} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;

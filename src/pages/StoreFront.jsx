import { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import './StoreFront.css';

export default function StoreFront({ category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const titleMap = {
    merch: 'College Merchandise',
    stationary: 'Stationary Shop',
    canteen: 'Campus Canteen',
    books: 'Academic Books'
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/api/products?category=${category}`);
        if(response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          console.error('Error fetching products');
        }
      } catch (error) {
        console.error('Network error', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="store-container">
      <div className="store-header">
        <h2>{titleMap[category]}</h2>
        <div className="store-filters">
          <select className="filter-select">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>
      
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card glass">
              <div className="product-image">
                <span className="emoji-img">{product.image}</span>
              </div>
              <div className="product-info">
                <h4>{product.name}</h4>
                <span className="price">${product.price.toFixed(2)}</span>
              </div>
              <button className="add-cart-btn">
                <ShoppingCart size={18} /> <span>Add to Cart</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

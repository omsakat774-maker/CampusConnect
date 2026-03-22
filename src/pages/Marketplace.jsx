import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function Marketplace() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const url = categoryParam ? `/api/products?category=${categoryParam}` : '/api/products';
        const response = await fetch(url);
        if(response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Network error', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryParam]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h1 className="text-3xl font-extrabold text-textPrimary capitalize">
          {categoryParam ? `${categoryParam} Marketplace` : 'All Products'}
        </h1>
        <div className="mt-4 md:mt-0 flex space-x-4 w-full md:w-auto">
          <select className="input-field w-full md:w-64 bg-white">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-textSecondary text-lg font-medium">No products found for this category.</p>
          <Link to="/sell" className="mt-4 inline-block btn-primary">Be the first to sell!</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <Link to={`/product/${product._id}`} key={product._id} className="card group flex flex-col h-full cursor-pointer bg-white">
              <div className="h-56 bg-gray-50 flex items-center justify-center text-7xl group-hover:bg-yellow-50 transition-colors border-b border-gray-100">
                <span className="transform group-hover:scale-110 transition-transform duration-300">{product.image || '📦'}</span>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-textPrimary line-clamp-2">{product.name}</h3>
                </div>
                <p className="text-yellow-600 text-xs font-semibold uppercase tracking-wider mb-2">{product.category}</p>
                <p className="text-textSecondary text-sm mb-4 line-clamp-2">{product.description || 'No description provided.'}</p>
                
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-50">
                  <span className="text-2xl font-black text-textPrimary">${product.price.toFixed(2)}</span>
                  <button onClick={(e) => { e.preventDefault(); /* Add to cart */ }} className="btn-primary p-2 rounded-lg !py-2 !px-3 flex items-center justify-center">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

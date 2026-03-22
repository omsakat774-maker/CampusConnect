import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, UserCircle } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${id}`);
        if(response.ok) {
          const data = await response.json();
          setProduct(data);
        }
      } catch (error) {
        console.error('Error fetching product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="flex justify-center py-32"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  if (!product) {
    return <div className="text-center py-32 text-xl font-semibold">Product not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/marketplace" className="inline-flex items-center text-textSecondary hover:text-primary mb-8 transition-colors font-medium">
        <ArrowLeft size={18} className="mr-2" /> Back to Marketplace
      </Link>
      
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="md:w-1/2 bg-gray-50 flex items-center justify-center p-16 min-h-[400px] border-r border-gray-100">
          <span className="text-9xl transform hover:scale-110 transition-transform duration-500">{product.image || '📦'}</span>
        </div>
        
        {/* Details Section */}
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="uppercase tracking-wider text-sm text-yellow-600 font-bold mb-2">{product.category}</div>
          <h1 className="text-3xl sm:text-4xl font-black text-textPrimary mb-4 leading-tight">{product.name}</h1>
          <p className="text-4xl font-extrabold text-textPrimary mb-6">${product.price.toFixed(2)}</p>
          
          <div className="prose prose-sm text-textSecondary mb-8 text-base">
            <p>{product.description || 'This item does not have a detailed description. Please contact the seller for more information.'}</p>
          </div>

          <div className="flex items-center space-x-4 p-5 bg-gray-50 rounded-2xl mb-8 border border-gray-100">
            <UserCircle size={48} className="text-gray-400" />
            <div>
              <p className="text-xs font-bold text-textSecondary uppercase tracking-wider">Listed by</p>
              <p className="font-bold text-lg text-textPrimary">Student Seller</p>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button className="flex-1 btn-primary py-4 text-lg flex justify-center items-center shadow-lg shadow-yellow-200">
              Buy Now
            </button>
            <button className="flex-1 bg-white border-2 border-primary text-textPrimary font-bold py-4 rounded-lg hover:bg-yellow-50 transition-colors flex justify-center items-center">
              <ShoppingCart size={20} className="mr-2" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center py-24 bg-gray-50 rounded-[2rem] shadow-sm mb-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-yellow-100 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-yellow-100 opacity-50 blur-3xl"></div>
        
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-textPrimary tracking-tight mb-6">
            Campus Connect
          </h1>
          <p className="text-xl md:text-2xl text-textSecondary mb-10 font-light max-w-2xl mx-auto">
            Your smart campus marketplace. Buy, sell, and connect with fellow students securely.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/marketplace" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
              Shop Now
            </Link>
            <Link to="/sell" className="px-8 py-4 bg-white text-textPrimary border border-gray-200 font-semibold rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 w-full sm:w-auto">
              Start Selling
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Categories */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-textPrimary mb-8">Browse Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: 'merch', title: 'Merchandise', icon: '👕', desc: 'College apparel and gear' },
            { id: 'stationary', title: 'Stationary', icon: '📓', desc: 'Notebooks, pens, supplies' },
            { id: 'canteen', title: 'Canteen', icon: '🍔', desc: 'Food and beverages' },
            { id: 'books', title: 'Books', icon: '📚', desc: 'Textbooks and guides' }
          ].map((cat) => (
            <Link key={cat.id} to={`/marketplace?category=${cat.id}`} className="card p-8 text-center group cursor-pointer border border-gray-100 flex flex-col items-center justify-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
              <h3 className="text-xl font-bold text-textPrimary mb-2">{cat.title}</h3>
              <p className="text-textSecondary text-sm">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

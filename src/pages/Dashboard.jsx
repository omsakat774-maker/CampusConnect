import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingBag, Settings, LogOut } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('listings');
  const [myListings, setMyListings] = useState([]);
  
  useEffect(() => {
    const fetchMyListings = async () => {
      try {
        const response = await fetch('/api/products/me', {
          headers: { 'Authorization': 'Bearer mock_token_for_demo' }
        });
        if(response.ok) {
          const data = await response.json();
          setMyListings(data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchMyListings();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-6 md:sticky top-28">
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-xl font-bold text-black shadow-inner">
              JD
            </div>
            <div>
              <h2 className="font-extrabold text-textPrimary text-lg">John Doe</h2>
              <p className="text-sm font-medium text-textSecondary">student@uni.edu</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('listings')}
              className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl font-bold transition-colors ${activeTab === 'listings' ? 'bg-primary text-black shadow-sm' : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'}`}
            >
              <Package size={20} /> <span>My Listings</span>
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl font-bold transition-colors ${activeTab === 'orders' ? 'bg-primary text-black shadow-sm' : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'}`}
            >
              <ShoppingBag size={20} /> <span>My Orders</span>
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl font-bold transition-colors ${activeTab === 'settings' ? 'bg-primary text-black shadow-sm' : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'}`}
            >
              <Settings size={20} /> <span>Settings</span>
            </button>
          </nav>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 hover:text-red-700 rounded-xl font-bold transition-colors group">
              <LogOut size={20} className="group-hover:translate-x-1 transition-transform" /> <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 md:p-12 min-h-[500px]">
          <h2 className="text-3xl font-extrabold text-textPrimary mb-8 capitalize">{activeTab.replace('-', ' ')}</h2>
          
          {activeTab === 'listings' && (
            <div>
              {myListings.length === 0 ? (
                <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                  <p className="text-textSecondary mb-6 font-medium text-lg">You have no active listings.</p>
                  <Link to="/sell" className="btn-primary">Sell your first item</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {myListings.map(item => (
                    <div key={item._id} className="flex items-center p-4 border border-gray-100 rounded-2xl hover:shadow-md hover:border-transparent transition-all group bg-white">
                      <div className="h-16 w-16 bg-gray-50 rounded-xl flex items-center justify-center text-4xl mr-5 group-hover:scale-105 transition-transform">
                        {item.image}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-textPrimary text-lg">{item.name}</h4>
                        <p className="text-xs text-yellow-600 font-extrabold uppercase tracking-widest mt-1">{item.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-textPrimary text-xl mb-1">${item.price.toFixed(2)}</p>
                        <button className="text-sm text-textSecondary hover:text-red-500 font-bold transition-colors">Delist</button>
                      </div>
                    </div>
                  ))}
                  <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center sm:justify-start">
                    <Link to="/sell" className="btn-primary px-8">Add New Listing</Link>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
             <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
               <p className="text-textSecondary font-medium text-lg mb-6">You haven't placed any orders yet.</p>
               <Link to="/marketplace" className="btn-primary">Start Shopping</Link>
             </div>
          )}
          
          {activeTab === 'settings' && (
             <div className="space-y-6 max-w-md">
               <div>
                 <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Display Name</label>
                 <input type="text" className="input-field py-3 bg-gray-50" defaultValue="John Doe" />
               </div>
               <div>
                 <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Email</label>
                 <input type="email" className="input-field py-3 bg-gray-100 text-gray-500" defaultValue="student@uni.edu" disabled />
                 <p className="text-xs text-gray-400 mt-2 font-medium">To change your email, please contact support.</p>
               </div>
               <button className="btn-primary w-full py-4 mt-4 shadow-md shadow-yellow-200">Save Changes</button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

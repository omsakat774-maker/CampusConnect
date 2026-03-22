import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'Sell', path: '/sell' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black tracking-tight text-textPrimary">
                Campus<span className="text-primary">Connect</span>
              </span>
            </Link>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-4 text-sm font-bold transition-all duration-200 ${
                    isActive(link.path)
                      ? 'border-primary text-textPrimary'
                      : 'border-transparent text-textSecondary hover:border-gray-200 hover:text-textPrimary'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-3">
            <button className="p-2 rounded-full text-textSecondary hover:text-black hover:bg-yellow-50 transition-colors">
              <ShoppingCart size={22} strokeWidth={2.5} />
            </button>
            <Link to="/dashboard" className="p-2 rounded-full text-textSecondary hover:text-black hover:bg-yellow-50 transition-colors">
              <User size={22} strokeWidth={2.5} />
            </Link>
            <Link to="/login" className="btn-primary ml-2 hidden md:flex font-bold px-6 border border-yellow-500 shadow-sm">
              Sign In
            </Link>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`sm:hidden absolute w-full bg-white border-b border-gray-100 shadow-2xl transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible h-0 overflow-hidden'}`}>
        <div className="pt-2 pb-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block pl-4 pr-4 py-4 border-l-4 text-base font-bold transition-colors ${
                isActive(link.path)
                  ? 'bg-yellow-50 border-primary text-textPrimary'
                  : 'border-transparent text-textSecondary hover:bg-gray-50 hover:border-gray-300 hover:text-textPrimary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="pt-4 pb-6 border-t border-gray-100">
          <div className="flex items-center px-4 space-x-4">
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex-shrink-0">
              <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-black font-extrabold shadow-inner">
                JD
              </div>
            </Link>
            <div className="flex-1">
              <div className="text-base font-bold text-textPrimary">John Doe</div>
              <div className="text-sm font-medium text-textSecondary">student@uni.edu</div>
            </div>
            <button className="ml-auto flex-shrink-0 p-3 bg-gray-50 rounded-full text-textSecondary hover:text-textPrimary transition-colors">
              <ShoppingCart size={22} />
            </button>
          </div>
          <div className="mt-6 px-4">
             <Link to="/login" onClick={() => setIsOpen(false)} className="w-full btn-primary flex justify-center py-4 font-bold text-lg">
               Sign In
             </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

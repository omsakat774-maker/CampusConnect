import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, PenTool, Coffee, BookOpen } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Overview', icon: Home },
    { path: '/merch', label: 'College Merch', icon: ShoppingBag },
    { path: '/stationary', label: 'Stationary', icon: PenTool },
    { path: '/canteen', label: 'Canteen', icon: Coffee },
    { path: '/books', label: 'Books', icon: BookOpen },
  ];

  return (
    <aside className="sidebar glass">
      <div className="brand">
        <div className="brand-logo">
           <span className="hexagon">🍯</span>
        </div>
        <h2>Campus Connect</h2>
      </div>
      
      <nav className="nav-menu">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <item.icon size={20} className="nav-icon" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="promo-card glass">
          <h4>Honey Premium</h4>
          <p>Get free delivery on canteen orders!</p>
          <button className="btn-primary" style={{marginTop: '0.75rem', width: '100%', fontSize: '0.85rem', padding: '0.6rem'}}>Upgrade Now</button>
        </div>
      </div>
    </aside>
  );
}

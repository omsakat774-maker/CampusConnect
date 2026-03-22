import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AIChatbot from './components/AIChatbot';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import ProductDetails from './pages/ProductDetails';
import Sell from './pages/Sell';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background font-sans">
        <Navbar />
        <main className="flex-1 relative z-10 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        
        {/* Minimal Footer */}
        <footer className="bg-white border-t border-gray-100 py-8 mt-auto z-10 w-full">
          <div className="max-w-7xl mx-auto px-4 text-center text-textSecondary text-sm font-medium">
            &copy; {new Date().getFullYear()} Campus Connect. Designed for students.
          </div>
        </footer>

        <AIChatbot />
      </div>
    </Router>
  );
}

export default App;

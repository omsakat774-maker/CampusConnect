import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt', { email, password });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 card p-8">
        <div>
          <h2 className="mt-2 text-center text-3xl font-extrabold text-textPrimary">
            Welcome back
          </h2>
          <p className="mt-2 text-center text-sm text-textSecondary">
            Sign in to your Campus Connect account
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="text-textSecondary text-sm font-medium">Email address</label>
              <input 
                type="email" required 
                className="input-field mt-1"
                placeholder="student@university.edu"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <label className="text-textSecondary text-sm font-medium">Password</label>
              <input 
                type={showPassword ? 'text' : 'password'} required 
                className="input-field mt-1"
                placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
              <button 
                type="button" 
                className="absolute right-3 top-9 text-sm text-textSecondary hover:text-textPrimary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div>
            <button type="submit" className="w-full btn-primary flex justify-center py-3">
              Sign in
            </button>
          </div>
          
          <div className="mt-4">
            <button type="button" className="w-full border border-gray-300 bg-white text-textPrimary font-semibold py-3 px-4 rounded-lg shadow-sm hover:bg-gray-50 transition-all duration-200">
              Continue with Google
            </button>
          </div>
        </form>
        <div className="text-center mt-6 text-sm text-textSecondary">
          Don't have an account? <Link to="/signup" className="text-yellow-600 hover:text-yellow-500 font-bold ml-1 transition-colors">Sign up</Link>
        </div>
      </div>
    </div>
  );
}

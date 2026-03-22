import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    console.log('Signup attempt', formData);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 card p-8">
        <div>
          <h2 className="mt-2 text-center text-3xl font-extrabold text-textPrimary">
            Create an account
          </h2>
          <p className="mt-2 text-center text-sm text-textSecondary">
            Join the smartest campus marketplace
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-500 text-sm p-3 bg-red-50 rounded-lg text-center font-medium border border-red-100">{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="text-textSecondary text-sm font-medium">Full Name</label>
              <input 
                type="text" required className="input-field mt-1"
                placeholder="John Doe"
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="text-textSecondary text-sm font-medium">Email address</label>
              <input 
                type="email" required className="input-field mt-1"
                placeholder="student@university.edu"
                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="text-textSecondary text-sm font-medium">Password</label>
              <input 
                type="password" required className="input-field mt-1"
                placeholder="••••••••"
                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <label className="text-textSecondary text-sm font-medium">Confirm Password</label>
              <input 
                type="password" required className="input-field mt-1"
                placeholder="••••••••"
                value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="w-full btn-primary flex justify-center py-3">
              Sign up
            </button>
          </div>
        </form>
        <div className="text-center mt-6 text-sm text-textSecondary">
          Already have an account? <Link to="/login" className="text-yellow-600 hover:text-yellow-500 font-bold ml-1 transition-colors">Log in</Link>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Sell() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', price: '', category: 'merch', description: '', image: '📦'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // In a full app, attach Authorization Bearer token here
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({...formData, price: Number(formData.price)})
      });
      if(response.ok) {
        navigate('/marketplace');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 sm:p-12">
        <h1 className="text-4xl font-extrabold text-textPrimary mb-3 tracking-tight">Sell an Item</h1>
        <p className="text-textSecondary mb-10 text-lg">List your item on the Campus Connect marketplace.</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Item Title</label>
              <input 
                type="text" required className="input-field py-3" placeholder="e.g. Calculus Textbook"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Price ($)</label>
              <input 
                type="number" step="0.01" min="0" required className="input-field py-3 font-semibold" placeholder="0.00"
                value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Category</label>
              <select 
                className="input-field py-3 bg-white" required
                value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option value="merch">Merchandise</option>
                <option value="stationary">Stationary</option>
                <option value="canteen">Canteen Food</option>
                <option value="books">Books</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Description</label>
              <textarea 
                rows="4" className="input-field py-3 resize-none" placeholder="Describe your item's condition and details..."
                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-textSecondary mb-2 uppercase tracking-wide">Emoji Icon (Image Mockup)</label>
              <div className="flex items-center space-x-4">
                <input 
                  type="text" required className="input-field text-3xl py-3 w-24 text-center" placeholder="📚"
                  value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})}
                />
                <span className="text-sm text-gray-400">Pick an emoji to represent your item visually!</span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex justify-end">
            <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto px-12 py-4 text-lg shadow-lg shadow-yellow-200">
              {isSubmitting ? 'Listing...' : 'List Item for Sale'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

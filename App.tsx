import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ChatWidget from './components/ChatWidget';
import AdminPanel from './components/AdminPanel';
import { Lock } from 'lucide-react';
import { ProductProvider, useProducts } from './contexts/ProductContext';

const StoreContent: React.FC<{ 
  onAdminLogin: () => void 
}> = ({ onAdminLogin }) => {
  const { products } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter logic - Simplified to just Search
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      return product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
             product.description.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery, products]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Simple Title Bar */}
          <div className="mb-6">
             <h1 className="text-2xl font-bold text-slate-900">Latest Finds</h1>
             <p className="text-sm text-gray-500 mt-1">Daily hand-picked deals and products.</p>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
              <p className="text-lg text-gray-400">No products found for "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-2 text-blue-600 hover:underline text-sm font-medium"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 text-gray-600 py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="text-center md:text-left">
              <span className="font-semibold text-slate-900">Daily Buy Finds</span>
              <span className="mx-2 text-gray-300">|</span>
              <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6">
               <span className="text-xs text-gray-400">As an Amazon Associate, we earn from qualifying purchases.</span>
               <button onClick={onAdminLogin} className="text-gray-400 hover:text-slate-900 transition-colors flex items-center gap-1" title="Admin Login">
                <Lock size={12} />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
};

const App: React.FC = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);

  const handleAdminLogin = () => {
    // Simple authentication for demo purposes
    const password = prompt("Enter Admin Password:");
    if (password === "admin123") {
      setIsAdminMode(true);
    } else if (password !== null) {
      alert("Incorrect password");
    }
  };

  return (
    <ProductProvider>
      {isAdminMode ? (
        <AdminPanel onExit={() => setIsAdminMode(false)} />
      ) : (
        <StoreContent onAdminLogin={handleAdminLogin} />
      )}
    </ProductProvider>
  );
};

export default App;
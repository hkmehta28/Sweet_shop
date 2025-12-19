import React, { useEffect, useState } from 'react';
import client from '../api/client';
import { fallbackSweets } from '../fallbackData';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';

interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string;
}

const Menu: React.FC = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart, decreaseQuantity } = useCart();
  const { searchQuery } = useSearch();

  const getItemQuantity = (id: number) => {
    return cart.find(item => item.id === id)?.quantity || 0;
  };

  const fetchSweets = async () => {
    setLoading(true);
    try {
      const res = await client.get('/sweets');
      if (res.data && res.data.length >= 5) {
          setSweets(res.data);
      } else {
          setSweets(fallbackSweets);
      }
    } catch (err) {
      console.error('API Error, using fallback', err);
      setSweets(fallbackSweets);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const enrichedSweets = sweets.map(s => ({
      ...s,
      description: s.description || "Handpicked favorites that have won the hearts of thousands. Each sweet is a masterpiece.",
      image: s.image || (
          s.category === 'Chocolates' ? 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&q=80&w=800' :
          s.category === 'French' ? 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&q=80&w=800' :
          'https://images.unsplash.com/photo-1599423300746-b6fb1794d97f?auto=format&fit=crop&q=80&w=800'
      )
  }));

  const filteredSweets = enrichedSweets.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center bg-white">
              <div className="w-16 h-16 border-4 border-brand-brown/20 border-t-brand-gold rounded-full animate-spin mb-4"></div>
              <p className="text-brand-brown/60 animate-pulse font-serif text-lg">Curating sweets...</p>
          </div>
      );
  }

  return (
    <div className="animate-fade-in font-sans pt-8 pb-20">
        <section id="menu-section" className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
                 <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">Our Complete Collection</h1>
                 <p className="text-brand-brown/70 max-w-2xl mx-auto text-lg mb-4">
                    Explore our wide range of handcrafted delicacies. Use the search bar to find your favorites.
                 </p>
                 <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredSweets.map((sweet) => (
                    <div key={sweet.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-brand-brown/5 group">
                        <div className="relative h-48 overflow-hidden">
                            <img 
                                src={sweet.image} 
                                alt={sweet.name} 
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                            {sweet.quantity === 0 && (
                                <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-sm">
                                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">Sold Out</span>
                                </div>
                            )}
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-serif font-bold text-brand-dark line-clamp-1" title={sweet.name}>{sweet.name}</h3>
                                <span className="text-brand-gold font-bold">₹{sweet.price}</span>
                            </div>
                            <p className="text-xs text-brand-brown/60 mb-4 line-clamp-2">{sweet.description}</p>
                            
                            {getItemQuantity(sweet.id) > 0 ? (
                                <div className="w-full bg-brand-gold text-white font-bold py-2 rounded-lg shadow-md flex items-center justify-between px-4">
                                    <button 
                                        onClick={() => decreaseQuantity(sweet.id)}
                                        className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                                    >
                                        -
                                    </button>
                                    <span>{getItemQuantity(sweet.id)}</span>
                                    <button 
                                        onClick={() => addToCart({
                                            id: sweet.id,
                                            name: sweet.name,
                                            price: sweet.price,
                                            quantity: 1
                                        })}
                                        className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            ) : (
                                <button 
                                    onClick={() => sweet.quantity > 0 && addToCart({
                                        id: sweet.id,
                                        name: sweet.name,
                                        price: sweet.price,
                                        quantity: 1
                                    })}
                                    disabled={sweet.quantity === 0}
                                    className={`w-full py-2 rounded-lg font-bold text-sm transition-colors ${
                                        sweet.quantity > 0 
                                        ? 'bg-brand-dark text-white hover:bg-brand-gold' 
                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                                >
                                    {sweet.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            
            {filteredSweets.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-xl text-brand-brown/60">No sweets found matching your taste.</p>
                </div>
            )}
        </section>
    </div>
  );
};

export default Menu;

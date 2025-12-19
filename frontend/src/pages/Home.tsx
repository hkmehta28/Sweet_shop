import React, { useEffect, useState } from 'react';
import client from '../api/client';
import { fallbackSweets } from '../fallbackData';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string; // Added description
}

const Home: React.FC = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart, decreaseQuantity } = useCart();

  const getItemQuantity = (id: number) => {
    return cart.find(item => item.id === id)?.quantity || 0;
  };
  // navigate removed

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

  const scrollToMenu = () => {
    document.getElementById('featured-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // For the demo, let's inject some descriptions and images if missing to match the design
  const enrichedSweets = sweets.map(s => ({
      ...s,
      description: s.description || "Handpicked favorites that have won the hearts of thousands. Each sweet is a masterpiece.",
      // Map categories to approximate images if real ones missing (Conceptual)
      image: s.image || (
          s.category === 'Chocolates' ? 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&q=80&w=800' :
          s.category === 'French' ? 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&q=80&w=800' :
          'https://images.unsplash.com/photo-1599423300746-b6fb1794d97f?auto=format&fit=crop&q=80&w=800' // General sweet
      )
  }));

  if (loading) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center bg-white">
              <div className="w-16 h-16 border-4 border-brand-brown/20 border-t-brand-gold rounded-full animate-spin mb-4"></div>
              <p className="text-brand-brown/60 animate-pulse font-serif text-lg">Preparing your experience...</p>
          </div>
      );
  }

  return (
    <div className="animate-fade-in font-sans">
        
        {/* Hero Section */}
        <section className="relative pt-8 pb-20 md:pt-16 md:pb-32 px-4 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            
            {/* Left Content */}
            <div className="md:w-1/2 space-y-8 z-10">
                <div className="inline-flex items-center gap-2 bg-brand-brown/5 px-4 py-1.5 rounded-full text-brand-brown text-sm font-medium">
                    <span className="text-brand-gold text-lg">✨</span> Handcrafted with Love
                </div>
                
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark leading-tight">
                    Indulge in <br/>
                    <span className="text-brand-gold">Sweet</span> <br/>
                    <span className="text-brand-gold">Perfection</span>
                </h1>
                
                <p className="text-brand-brown/70 text-lg md:text-xl max-w-lg leading-relaxed">
                    Discover our artisan collection of handcrafted sweets, made with the finest ingredients and generations of expertise. Every bite tells a story of tradition.
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                    <button onClick={scrollToMenu} className="bg-brand-gold text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-yellow-600 hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center gap-2">
                        Explore Menu 
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                    <button className="bg-white border-2 border-brand-brown/10 text-brand-dark px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-brown/5 transition-colors">
                        Our Story
                    </button>
                </div>
                
                <div className="pt-8 flex gap-12 border-t border-brand-brown/10 mt-8">
                    <div>
                        <div className="text-3xl font-serif font-bold text-brand-dark">50+</div>
                        <div className="text-sm text-brand-brown/60 uppercase tracking-wide">Varieties</div>
                    </div>
                    <div>
                        <div className="text-3xl font-serif font-bold text-brand-dark">25</div>
                        <div className="text-sm text-brand-brown/60 uppercase tracking-wide">Years of Craft</div>
                    </div>
                    <div>
                        <div className="text-3xl font-serif font-bold text-brand-dark">10K+</div>
                        <div className="text-sm text-brand-brown/60 uppercase tracking-wide">Happy Customers</div>
                    </div>
                </div>
            </div>
            
            {/* Right Image */}
            <div className="md:w-1/2 relative px-4 md:px-0">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white ring-1 ring-brand-brown/5">
                     <img 
                        src="/hero_sweets.jpg" 
                        alt="Premium Kaju Katli" 
                        className="w-full h-[550px] object-cover hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                
                {/* Float Card */}
                <div className="absolute -bottom-8 -left-8 bg-brand-cream/90 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/40 flex items-center gap-4 max-w-xs animate-slide-up">
                    <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                         <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                        <h4 className="font-bold text-brand-dark">Premium Quality</h4>
                        <p className="text-xs text-brand-brown">100% Natural Ingredients</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Featured Section */}
        <section id="featured-section" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16 space-y-4">
                     <p className="text-brand-gold font-bold tracking-widest uppercase text-sm">Our Specialties</p>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Featured Delights</h2>
                     <p className="text-brand-brown/70 max-w-2xl mx-auto text-lg">
                        Handpicked favorites that have won the hearts of thousands. Each sweet is a masterpiece of flavor and tradition.
                     </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {enrichedSweets.slice(0, 4).map((sweet) => (
                        <div key={sweet.id} className="group cursor-pointer">
                            <div className="relative h-80 rounded-3xl overflow-hidden mb-6 shadow-md md:group-hover:translate-y-[-10px] transition-transform duration-500">
                                <img 
                                    src={sweet.image} 
                                    alt={sweet.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-brand-dark text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                                    {sweet.category}
                                </div>
                                
                                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                                    {getItemQuantity(sweet.id) > 0 ? (
                                        <div className="w-full bg-brand-gold text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-between px-4" onClick={(e) => e.stopPropagation()}>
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
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                addToCart({
                                                    id: sweet.id,
                                                    name: sweet.name,
                                                    price: sweet.price,
                                                    quantity: 1
                                                });
                                            }}
                                            className="w-full bg-white text-brand-dark font-bold py-3 rounded-xl shadow-lg hover:bg-brand-gold hover:text-white transition-colors flex items-center justify-center gap-2"
                                        >
                                            Add to Cart - ₹{sweet.price}
                                        </button>
                                    )}
                                </div>
                            </div>
                            
                            <h3 className="text-xl font-serif font-bold text-brand-dark mb-2 group-hover:text-brand-gold transition-colors">{sweet.name}</h3>
                            <p className="text-brand-brown/60 text-sm line-clamp-2 mb-3">{sweet.description}</p>
                            <p className="text-lg font-bold text-brand-gold">₹{sweet.price}</p>
                        </div>
                    ))}
                </div>
                
                 <div className="text-center mt-16">
                    <Link to="/menu" className="inline-block border-2 border-brand-dark text-brand-dark px-10 py-3 rounded-full font-bold hover:bg-brand-dark hover:text-white transition-all uppercase tracking-widest text-sm">
                        View Full Menu →
                    </Link>
                </div>
            </div>
        </section>
    </div>
  );
};

export default Home;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsUserMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-cream text-brand-brown relative isolate">
      {/* Background Watermark */}
      <div 
        className="fixed inset-0 z-[-1] pointer-events-none opacity-20 mix-blend-multiply"
        style={{
            backgroundImage: "url('/site_bg_v2.jpg')",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: '50%'   
        }}
      />
      
      {/* Navbar - Premium Sticky */}
      <nav className="sticky top-0 z-50 bg-brand-cream/90 backdrop-blur-md border-b border-brand-brown/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
                <Link to="/" className="flex items-center gap-3 group">
                    <img src="/mithawala_icon.jpg" alt="Icon" className="h-10 md:h-14 w-auto rounded-full object-cover group-hover:rotate-12 transition-transform" />
                    <img src="/mithawala_long_logo.png" alt="MithaWala" className="h-6 md:h-7 w-auto object-contain" />
                </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
                <Link to="/" className="text-brand-brown hover:text-brand-gold font-medium transition-colors border-b-2 border-transparent hover:border-brand-gold pb-1">Home</Link>
                <Link to="/menu" className="text-brand-brown hover:text-brand-gold font-medium transition-colors border-b-2 border-transparent hover:border-brand-gold pb-1">Menu</Link>
                <Link to="/" className="text-brand-brown hover:text-brand-gold font-medium transition-colors border-b-2 border-transparent hover:border-brand-gold pb-1">About</Link>
                <Link to="/" className="text-brand-brown hover:text-brand-gold font-medium transition-colors border-b-2 border-transparent hover:border-brand-gold pb-1">Contact</Link>
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center gap-6">
                <div className="flex items-center gap-4">
                     {isAuthenticated ? (
                        <div className="relative">
                            <button 
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className="flex items-center gap-3 bg-brand-cream/50 pl-2 pr-4 py-1.5 rounded-full border border-brand-brown/10 shadow-sm hover:bg-white transition-all group"
                            >
                                <div className="w-8 h-8 bg-brand-gold text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </div>
                                <span className="font-bold text-brand-brown text-sm group-hover:text-brand-dark transition-colors">
                                    {user?.name?.split(' ')[0] || 'User'}
                                </span>
                                <svg className={`w-4 h-4 text-brand-brown/60 transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Dropdown */}
                            {isUserMenuOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-brand-brown/10 py-2 animate-fade-in z-50">
                                    <div className="px-4 py-2 border-b border-brand-brown/5 mb-2">
                                        <p className="text-xs text-brand-brown/50 uppercase tracking-wider font-bold">Signed in as</p>
                                        <p className="text-sm font-bold text-brand-dark truncate">{user?.name}</p>
                                    </div>
                                    
                                    <Link 
                                        to="/my-orders" 
                                        className="block px-4 py-2 text-sm text-brand-brown hover:bg-brand-cream/50 hover:text-brand-gold font-medium transition-colors"
                                        onClick={() => setIsUserMenuOpen(false)}
                                    >
                                        📦 My Orders
                                    </Link>
                                    
                                    {isAdmin && (
                                        <Link 
                                            to="/admin" 
                                            className="block px-4 py-2 text-sm text-brand-brown hover:bg-brand-cream/50 hover:text-brand-gold font-medium transition-colors"
                                            onClick={() => setIsUserMenuOpen(false)}
                                        >
                                            🛡️ Admin Panel
                                        </Link>
                                    )}

                                    <div className="h-px bg-brand-brown/5 my-2"></div>
                                    
                                    <button 
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 font-bold transition-colors flex items-center gap-2"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                     ) : (
                         <Link to="/login" className="text-brand-brown hover:text-brand-gold font-bold text-sm">Login</Link>
                     )}
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/cart" className="relative p-2 text-brand-brown hover:text-brand-gold transition-colors">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        {cartCount > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-brand-gold text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">{cartCount}</span>}
                    </Link>
                    <Link to="/menu" className="bg-brand-gold text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:bg-yellow-600 hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95 inline-block text-center">
                        Order Now
                    </Link>
                </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
                 <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-brand-brown p-2">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                    </svg>
                 </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-brand-brown/10 px-4 pt-2 pb-4 space-y-1 shadow-lg">
                <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-brand-cream hover:text-brand-gold">Home</Link>
                <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-brand-cream hover:text-brand-gold">Menu</Link>
                <Link to="/cart" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-brand-cream hover:text-brand-gold">Cart ({cartCount})</Link>
                {isAuthenticated ? (
                    <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-50">Logout</button>
                ) : (
                    <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-brand-cream">Login</Link>
                )}
            </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Footer - Premium Dark Brown */}
      <footer className="bg-brand-dark text-brand-cream/80 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                     <img src="/mithawala_logo_v2.png" alt="MithaWala" className="h-10 object-contain brightness-0 invert" />
                </div>
                <p className="text-sm leading-relaxed max-w-xs">
                    Crafting sweet memories since 1999. Our artisan confections bring joy to every celebration.
                </p>
                <div className="flex gap-4 pt-2">
                    {/* Social Icons */}
                    <a href="#" className="bg-white/10 hover:bg-brand-gold w-10 h-10 rounded-full flex items-center justify-center transition-all text-white">📷</a>
                    <a href="#" className="bg-white/10 hover:bg-brand-gold w-10 h-10 rounded-full flex items-center justify-center transition-all text-white">📘</a>
                    <a href="#" className="bg-white/10 hover:bg-brand-gold w-10 h-10 rounded-full flex items-center justify-center transition-all text-white">🐦</a>
                </div>
            </div>

            <div>
                <h4 className="font-serif text-xl font-bold text-white mb-6">Quick Links</h4>
                <ul className="space-y-3 text-sm font-medium">
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">Menu</Link></li>
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">About Us</Link></li>
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">Contact</Link></li>
                </ul>
            </div>

             <div>
                <h4 className="font-serif text-xl font-bold text-white mb-6">Categories</h4>
                <ul className="space-y-3 text-sm font-medium">
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">Chocolates</Link></li>
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">Traditional Sweets</Link></li>
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">French Pastries</Link></li>
                    <li><Link to="/" className="hover:text-brand-gold transition-colors">Gift Boxes</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="font-serif text-xl font-bold text-white mb-6">Visit Us</h4>
                <div className="space-y-4 text-sm">
                    <p>
                        <span className="block text-brand-gold font-bold mb-1">Address</span>
                        123 Sweet Street<br/>Confection City, CC 12345
                    </p>
                    <p>
                        <span className="block text-brand-gold font-bold mb-1">Hours</span>
                        Mon - Sat: 9AM - 8PM<br/>Sunday: 10AM - 6PM
                    </p>
                    <p>
                        <span className="block text-brand-gold font-bold mb-1">Phone</span>
                        (555) 123-4567
                    </p>
                </div>
            </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 text-center text-xs opacity-60">
            <p>&copy; 2024 MithaWala. All rights reserved. Crafted with ♥ and sugar.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

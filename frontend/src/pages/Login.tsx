import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await client.post('/auth/login', { email, password });
      
      const payload = JSON.parse(atob(res.data.token.split('.')[1]));
      login(res.data.token, { id: payload.userId, role: payload.role, email: email });
      
      if (payload.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-cream p-4 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-in text-brand-dark">
        
        {/* Left Side: Visuals */}
        <div className="md:w-1/2 relative min-h-[400px] md:min-h-full">
            <img 
              src="https://images.unsplash.com/photo-1548848221-0c2e497ed557?auto=format&fit=crop&q=80&w=800"
              alt="Assorted Sweets"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-12 text-white">
                <div className="mb-4 bg-brand-gold w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg">
                    🍬
                </div>
                <h2 className="text-4xl font-serif font-bold mb-4 leading-tight">
                    Experience the <br/> <span className="text-brand-gold">Joy</span> of Tradition
                </h2>
                <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                    "Every sweet we make is a tribute to the timeless flavors that bring families together. Welcome back to the taste of home."
                </p>
            </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <div className="mb-10">
                <h3 className="text-3xl font-serif font-bold text-brand-dark mb-2">Welcome Back</h3>
                <p className="text-brand-brown/60 text-sm">Please enter your details to sign in.</p>
            </div>

            {error && (
                <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md">
                    <p className="text-red-700 text-sm font-medium flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {error}
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wide text-brand-brown/70 ml-1">Email Address</label>
                    <input
                        type="email"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all font-medium text-brand-dark placeholder-gray-400 hover:bg-white"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                
                <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                        <label className="text-xs font-bold uppercase tracking-wide text-brand-brown/70">Password</label>
                        <a href="#" className="text-xs text-brand-gold font-bold hover:underline">Forgot Password?</a>
                    </div>
                    <input
                        type="password"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all font-medium text-brand-dark placeholder-gray-400 hover:bg-white"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-brand-dark text-white py-4 rounded-xl font-bold shadow-xl shadow-brand-dark/20 hover:bg-brand-gold hover:shadow-brand-gold/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                    Sign In
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-brand-brown/60 text-sm">
                    Don't have an account? 
                    <Link to="/register" className="ml-1 text-brand-dark font-bold hover:text-brand-gold transition-colors underline decoration-2 decoration-brand-gold/30 hover:decoration-brand-gold">
                        Create free account
                    </Link>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

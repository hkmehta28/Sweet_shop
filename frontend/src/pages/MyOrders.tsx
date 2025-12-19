
import React, { useEffect, useState } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

interface OrderItem {
  id: number;
  sweetName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  createdAt: string;
  status: string;
  total: number;
  items: OrderItem[];
}

const MyOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await client.get('/orders/my-orders');
        console.log('My Orders:', res.data);
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-brand-brown">Loading your sweet history...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-sans animate-fade-in">
        <div className="flex justify-between items-center mb-12">
            <div>
                <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">My Orders</h1>
                <p className="text-brand-brown/60">Welcome back, {user?.name?.split(' ')[0] || 'Sweet Lover'}!</p>
            </div>
            <Link to="/menu" className="bg-brand-gold text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-yellow-600 transition-colors">
                Order More
            </Link>
        </div>

        {orders.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-brand-brown/5">
                <span className="text-6xl mb-4 block">🍰</span>
                <p className="text-xl text-brand-brown/60 mb-6">No orders found.</p>
                <Link to="/menu" className="text-brand-gold font-bold hover:underline">Start your sweet journey here</Link>
            </div>
        ) : (
            <div className="space-y-6">
                {orders.map(order => (
                    <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-brand-brown/5 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center mb-4 border-b border-brand-brown/5 pb-4">
                            <div>
                                <span className="text-sm text-brand-brown/50 uppercase tracking-widest font-bold">Order #{order.id}</span>
                                <div className="text-xs text-brand-brown/40 mt-1">{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</div>
                            </div>
                            <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                                order.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                order.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                                'bg-yellow-100 text-yellow-700'
                            }`}>
                                {order.status}
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            {order.items.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-brand-brown">{item.quantity}x</span>
                                        <span className="text-brand-brown/80">{item.sweetName}</span>
                                    </div>
                                    <span className="text-brand-brown/60">₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-brand-brown/5">
                            <span className="text-sm font-bold text-brand-brown/60">Total Amount</span>
                            <span className="text-xl font-bold text-brand-dark font-serif">₹{order.total}</span>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
  );
};

export default MyOrders;

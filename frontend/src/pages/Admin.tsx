import React, { useEffect, useState } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image?: string;
}

// Icons
const EditIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const TrashIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const RefreshIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const UploadIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const LogoutIcon = () => (
    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

const Admin: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [form, setForm] = useState<any>({ name: '', category: '', price: '', quantity: '', image: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    if (isAuthenticated && user && user.role !== 'ADMIN') {
        alert("Access Denied: You are not an Admin.");
        navigate('/');
    }
  }, [user, isAuthenticated, navigate]);

  const fetchSweets = async () => {
    try {
      const res = await client.get('/sweets');
      console.log('Fetched sweets:', res.data);
      setSweets(res.data);
    } catch (err: any) {
      console.error(err);
      alert('Failed to fetch sweets: ' + (err.response?.data?.error || err.message));
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        name: form.name,
        category: form.category,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity),
        image: form.image
      };

      if (editingId) {
        await client.put(`/sweets/${editingId}`, data);
      } else {
        await client.post('/sweets', data);
      }
      setForm({ name: '', category: '', price: '', quantity: '', image: '' });
      setEditingId(null);
      fetchSweets();
    } catch (err: any) {
        console.error(err);
        alert('Operation failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        await client.delete(`/sweets/${id}`);
        fetchSweets();
      } catch (err: any) {
        console.error(err);
        alert('Delete failed: ' + (err.response?.data?.error || err.message));
      }
    }
  };

  const handleEdit = (sweet: Sweet) => {
    setEditingId(sweet.id);
    setForm({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString(),
      image: sweet.image || ''
    });
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestock = async (id: number) => {
    const qty = prompt('Enter quantity to add:', '10');
    if (qty) {
        try {
            await client.post(`/sweets/${id}/restock`, { quantity: parseInt(qty) });
            fetchSweets();
        } catch (err) {
            alert('Restock failed');
        }
    }
  };

  const [activeTab, setActiveTab] = useState<'INVENTORY' | 'ORDERS'>('INVENTORY');
  const [orders, setOrders] = useState<any[]>([]);



  const fetchOrders = async () => {
      try {
          const res = await client.get('/orders');
          setOrders(res.data);
      } catch (err: any) {
          console.error(err);
          alert('Failed to fetch orders: ' + (err.response?.data?.error || err.message));
      }
  };

  useEffect(() => {
      if (activeTab === 'ORDERS') {
          fetchOrders();
      }
  }, [activeTab]);

  const handleStatusUpdate = async (id: number, status: string) => {
      try {
          await client.put(`/orders/${id}/status`, { status });
          fetchOrders();
      } catch (err) {
          alert('Update failed');
      }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 pb-20">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-xl">
                        <span className="text-2xl">🍬</span>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">
                            MithaWala
                        </h1>
                        <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Admin Dashboard</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-4">
                     <div className="flex bg-gray-100 p-1 rounded-full">
                        <button 
                            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${activeTab === 'INVENTORY' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setActiveTab('INVENTORY')}
                        >
                            Inventory
                        </button>
                        <button 
                            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${activeTab === 'ORDERS' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setActiveTab('ORDERS')}
                        >
                            Orders
                        </button>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Admin Mode
                    </div>
                    <button 
                        onClick={() => {
                            logout();
                            navigate('/login');
                        }} 
                        className="group flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                        Separation
                        <LogoutIcon />
                    </button>
                </div>
            </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8 animate-fade-in">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Items</h3>
                        <p className="text-3xl font-extrabold text-gray-800 mt-1">{sweets.length}</p>
                    </div>
                     <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                     <div>
                        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Orders</h3>
                        <p className="text-3xl font-extrabold text-purple-600 mt-1">{orders.length}</p>
                    </div>
                     <div className="bg-purple-50 p-3 rounded-xl text-purple-600">
                         <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                     <div>
                        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">Low Stock</h3>
                        <p className="text-3xl font-extrabold text-orange-600 mt-1">{sweets.filter(s => s.quantity > 0 && s.quantity <= 10).length}</p>
                    </div>
                     <div className="bg-orange-50 p-3 rounded-xl text-orange-600">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    </div>
                </div>
            </div>

            {activeTab === 'INVENTORY' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
                    {/* Form Section */}
                    <div className="lg:col-span-1 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="glass-card sticky top-24 p-6 md:p-8 border-t-4 border-t-primary">
                            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                 {editingId ? '✏️ Edit Sweet' : '✨ Add New Sweet'}
                            </h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Name</label>
                                    <input
                                        placeholder="e.g. Kaju Katli"
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary block p-3 outline-none transition-all placeholder-gray-400"
                                        value={form.name}
                                        onChange={e => setForm({...form, name: e.target.value})}
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Category</label>
                                    <div className="relative">
                                        <select
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary block p-3 outline-none transition-all appearance-none"
                                            value={form.category}
                                            onChange={e => setForm({...form, category: e.target.value})}
                                            required
                                        >
                                            <option value="">Select Category</option>
                                            <option value="Sugar Free">Sugar Free</option>
                                            <option value="Packed Sweets">Packed Sweets</option>
                                            <option value="Special">Special</option>
                                            <option value="Traditional">Traditional</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                                            <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Price (₹)</label>
                                        <input
                                            type="number" step="1"
                                            placeholder="0"
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary block p-3 outline-none transition-all"
                                            value={form.price}
                                            onChange={e => setForm({...form, price: e.target.value})}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Stock</label>
                                        <input
                                            type="number"
                                            placeholder="0"
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary block p-3 outline-none transition-all"
                                            value={form.quantity}
                                            onChange={e => setForm({...form, quantity: e.target.value})}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">Image URL</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="https://..."
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary block p-3 outline-none transition-all"
                                            value={form.image || ''}
                                            onChange={e => setForm({...form, image: e.target.value})}
                                        />
                                        <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 rounded-xl transition-all flex items-center justify-center border border-gray-200" title="Upload Image">
                                            <UploadIcon />
                                            <input 
                                                type="file" 
                                                accept="image/*" 
                                                className="hidden"
                                                onChange={e => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        const reader = new FileReader();
                                                        reader.onloadend = () => {
                                                            setForm({...form, image: reader.result as string});
                                                        };
                                                        reader.readAsDataURL(file);
                                                    }
                                                }}
                                            />
                                        </label>
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button type="submit" className="flex-1 bg-gradient-to-r from-primary to-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all active:scale-95 flex justify-center items-center gap-2">
                                        {editingId ? <span>Update Item</span> : <span>Add Item</span>}
                                    </button>
                                    {editingId && (
                                        <button 
                                            type="button" 
                                            onClick={() => { setEditingId(null); setForm({ name: '', category: '', price: '', quantity: '', image: '' }); }} 
                                            className="px-4 py-3 bg-white border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-all shadow-sm"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <h2 className="text-lg font-bold text-gray-800">Inventory Items</h2>
                                <button onClick={fetchSweets} className="p-2 text-gray-400 hover:text-primary transition-colors bg-white rounded-lg shadow-sm border border-gray-100" title="Refresh">
                                    <RefreshIcon />
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Item Details</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Price</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {sweets.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="text-center py-12 text-gray-400">
                                                    No items found. Add your first sweet!
                                                </td>
                                            </tr>
                                        ) : (
                                            sweets.map(sweet => (
                                            <tr key={sweet.id} className="group hover:bg-gray-50/80 transition-all duration-200">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center">
                                                        {sweet.image ? (
                                                          <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                                                            <img className="h-12 w-12 object-cover transition-transform duration-500 group-hover:scale-110" src={sweet.image} alt="" />
                                                          </div>
                                                        ) : (
                                                           <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-red-50 text-red-500 flex items-center justify-center text-xl font-bold border border-red-100">
                                                              {sweet.name.charAt(0)}
                                                           </div>
                                                        )}
                                                        <div className="ml-4">
                                                            <div className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">{sweet.name}</div>
                                                            <div className="text-xs text-gray-500 mt-0.5 inline-block px-1.5 py-0.5 rounded-md bg-white border border-gray-100">
                                                                {sweet.category}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-bold text-gray-900">₹{Math.floor(sweet.price)}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border ${
                                                        sweet.quantity > 10 
                                                            ? 'bg-green-50 text-green-700 border-green-200' 
                                                            : sweet.quantity > 0 
                                                                ? 'bg-yellow-50 text-yellow-700 border-yellow-200' 
                                                                : 'bg-red-50 text-red-700 border-red-200'
                                                    }`}>
                                                        {sweet.quantity === 0 ? 'Out of Stock' : `${sweet.quantity} Units`}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                                        <button 
                                                            onClick={() => handleRestock(sweet.id)} 
                                                            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors border border-blue-100" 
                                                            title="Restock"
                                                        >
                                                            <RefreshIcon />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleEdit(sweet)} 
                                                            className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors border border-indigo-100" 
                                                            title="Edit"
                                                        >
                                                            <EditIcon />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDelete(sweet.id)} 
                                                            className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors border border-red-100" 
                                                            title="Delete"
                                                        >
                                                            <TrashIcon />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* Orders Section */
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-slide-up">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">Customer Orders</h2>
                        <button onClick={fetchOrders} className="p-2 text-gray-400 hover:text-primary transition-colors bg-white rounded-lg shadow-sm border border-gray-100" title="Refresh">
                            <RefreshIcon />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Items</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Total</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {orders.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-12 text-gray-400">
                                            No orders placed yet.
                                        </td>
                                    </tr>
                                ) : (
                                    orders.map(order => (
                                        <tr key={order.id} className="hover:bg-gray-50/80 transition-all">
                                            <td className="px-6 py-4 font-mono text-xs text-gray-500">#{order.id}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-bold text-gray-900">{order.guestName || `User #${order.userId}`}</div>
                                                <div className="text-xs text-gray-400">Guest Checkout</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-600">
                                                    {order.items?.map((item: any) => (
                                                        <div key={item.id} className="mb-1">
                                                            {item.quantity}x {item.sweetName}
                                                        </div>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-gray-900">₹{order.total}</td>
                                            <td className="px-6 py-4 text-xs text-gray-500">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                                <br/>
                                                {new Date(order.createdAt).toLocaleTimeString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border ${
                                                    order.status === 'COMPLETED' ? 'bg-green-50 text-green-700 border-green-200' :
                                                    order.status === 'CANCELLED' ? 'bg-red-50 text-red-700 border-red-200' :
                                                    'bg-yellow-50 text-yellow-700 border-yellow-200'
                                                }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {order.status === 'PENDING' && (
                                                    <div className="flex justify-end gap-2">
                                                        <button 
                                                            onClick={() => handleStatusUpdate(order.id, 'COMPLETED')}
                                                            className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-lg hover:bg-green-200 font-bold transition-colors"
                                                        >
                                                            Accept
                                                        </button>
                                                        <button 
                                                            onClick={() => handleStatusUpdate(order.id, 'CANCELLED')}
                                                            className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded-lg hover:bg-red-100 font-bold transition-colors"
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};

export default Admin;

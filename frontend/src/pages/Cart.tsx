import React, { useState } from 'react';
import client from '../api/client';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SuccessModal from '../components/SuccessModal';

const Cart: React.FC = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalINR = Math.floor(total); 

  const handleCheckout = async () => {
    try {
        const orderData = {
            total: totalINR,
            items: cart.map(item => ({
                sweetId: item.id,
                sweetName: item.name,
                price: item.price, 
                quantity: item.quantity
            })),
            guestName: user?.name || 'Guest',
            userId: user?.id
        };

        await client.post('/orders', orderData);
        setShowSuccessModal(true);
        // Alert removed
    } catch (err: any) {
        console.error(err);
        const errorMessage = err.response?.data?.error || 'Failed to place order. Please try again.';
        
        if (errorMessage.includes('no longer available') || errorMessage.includes('Insufficient stock')) {
            if (confirm(`${errorMessage}\n\nYour cart seems to have outdated items. Would you like to clear the cart and start fresh?`)) {
                clearCart();
            }
        } else {
            alert(errorMessage);
        }
    }
  };

  const handleModalClose = () => {
      setShowSuccessModal(false);
      clearCart();
      navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any sweets yet.</p>
        <Link to="/" className="bg-primary text-white px-8 py-3 rounded-md font-bold uppercase hover:bg-red-700 transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={handleModalClose} 
        message="We have received your order! It will be prepared with love."
      />

      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-primary pb-2 inline-block">Shopping Cart</h1>

      <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden mb-8">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
            <thead className="bg-secondary/20 text-gray-700 uppercase text-sm">
                <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-center">Quantity</th>
                <th className="p-4">Subtotal</th>
                <th className="p-4 text-center">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {cart.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-4 font-medium text-gray-800">{item.name}</td>
                    <td className="p-4 text-gray-600">₹{Math.floor(item.price)}</td>
                    <td className="p-4 text-center font-bold">{item.quantity}</td>
                    <td className="p-4 font-bold text-primary">₹{Math.floor(item.price * item.quantity)}</td>
                    <td className="p-4 text-center">
                    <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 font-bold text-xl"
                        title="Remove Item"
                    >
                        &times;
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <button 
            onClick={clearCart} 
            className="text-gray-500 hover:text-red-500 underline text-sm"
        >
            Clear Cart
        </button>

        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200 w-full md:w-80">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Order Summary</h3>
            <div className="flex justify-between mb-2 text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalINR}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
            </div>
            <div className="border-t border-gray-300 pt-4 flex justify-between font-bold text-xl text-primary mb-6">
                <span>Total</span>
                <span>₹{totalINR}</span>
            </div>
            <button 
                onClick={handleCheckout}
                className="w-full bg-primary text-white py-3 rounded font-bold uppercase hover:bg-red-700 transition"
            >
                Proceed to Checkout
            </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

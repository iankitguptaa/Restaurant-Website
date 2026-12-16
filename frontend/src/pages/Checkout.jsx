import { useState } from 'react';
import { useNavigate, Navigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiCreditCard, FiShield, FiTruck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const discount = location.state?.discount || 0;

  if (!user) return <Navigate to="/login" />;
  if (cart.length === 0) return <Navigate to="/menu" />;

  const tax = cartTotal * 0.05;
  const deliveryFee = 50;
  const finalTotal = Math.max(0, cartTotal + deliveryFee + tax - discount);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API_URL}/orders`, {
        userId: user.id,
        total: finalTotal,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
      });

      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch {
      console.warn('API order failed, using local storage fallback');
      const orders = JSON.parse(localStorage.getItem('mockOrders') || '[]');
      const newOrder = {
        order_id: `ORD-${Date.now()}`,
        userId: user.id,
        total: finalTotal,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        status: 'Preparing',
        date: new Date().toISOString(),
      };
      orders.push(newOrder);
      localStorage.setItem('mockOrders', JSON.stringify(orders));

      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Checkout — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-8 px-4 mb-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Delivery &amp; Payment
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 md:p-8 shadow-whisper">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E6DFD3]">
                <FiTruck className="text-[#F97316]" size={18} />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                  01. Delivery Details
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                    Full Name
                  </label>
                  <input required type="text" defaultValue={user.name} className="geist-input w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                    Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    defaultValue="+91 9990285721"
                    className="geist-input w-full"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                    Delivery Address
                  </label>
                  <textarea
                    required
                    rows={2}
                    defaultValue="Connaught Place, New Delhi, 110001"
                    className="geist-input w-full"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E6DFD3]">
                <FiCreditCard className="text-[#F97316]" size={18} />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                  02. Payment Method
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="border-2 border-[#F97316] bg-[#FFF7ED] p-4 rounded-xl cursor-pointer flex items-center gap-3">
                  <input type="radio" name="payment" defaultChecked className="accent-[#F97316]" />
                  <div>
                    <span className="font-bold text-sm text-[#1C1917] block">
                      Instant Online Payment
                    </span>
                    <span className="text-xs text-[#78716C]">UPI, Cards, Netbanking</span>
                  </div>
                </label>

                <label className="border border-[#E6DFD3] bg-white p-4 rounded-xl cursor-pointer flex items-center gap-3 hover:border-[#F97316] transition-colors">
                  <input type="radio" name="payment" className="accent-[#F97316]" />
                  <div>
                    <span className="font-bold text-sm text-[#1C1917] block">
                      Cash on Delivery
                    </span>
                    <span className="text-xs text-[#78716C]">Cash or UPI at doorstep</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="p-4 bg-[#F5EFE6] rounded-xl border border-[#E6DFD3] flex justify-between items-center text-sm tabular-nums">
              <span className="text-[#57534E] font-medium">Total Payable Amount</span>
              <span className="text-xl font-extrabold text-[#F97316]">
                ₹{finalTotal.toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center !py-3.5 !text-base"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <FiShield size={17} />
                  <span>Place Order — ₹{finalTotal.toFixed(2)}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

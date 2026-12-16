import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiClock, FiTruck, FiHome, FiPackage } from 'react-icons/fi';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const TrackingTimeline = ({ status }) => {
  const steps = [
    { label: 'Order Placed', icon: <FiCheckCircle size={14} /> },
    { label: 'Preparing', icon: <FiClock size={14} /> },
    { label: 'On The Way', icon: <FiTruck size={14} /> },
    { label: 'Delivered', icon: <FiHome size={14} /> },
  ];

  const getCurrentStep = () => {
    switch (status) {
      case 'Order Placed':
        return 0;
      case 'Preparing':
      case 'Kitchen Cooking':
        return 1;
      case 'Out for Delivery':
      case 'In Transit':
        return 2;
      case 'Delivered':
        return 3;
      default:
        return 1;
    }
  };
  const currentStep = getCurrentStep();

  return (
    <div className="py-4 my-3 border-y border-[#E6DFD3] hidden sm:block">
      <div className="flex justify-between items-center relative px-4">
        <div className="absolute left-6 right-6 top-4 -translate-y-1/2 h-0.5 bg-[#E6DFD3] z-0" />
        <div
          className="absolute left-6 top-4 -translate-y-1/2 h-0.5 bg-[#F97316] z-0 transition-all duration-700"
          style={{ width: `calc(${(currentStep / (steps.length - 1)) * 100}% - 3rem)` }}
        />

        {steps.map((step, idx) => {
          const isActive = idx <= currentStep;
          return (
            <div key={idx} className="relative z-10 flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors ${
                  isActive
                    ? 'bg-[#F97316] text-white shadow-sm'
                    : 'bg-[#FAF7F2] border border-[#E6DFD3] text-[#78716C]'
                }`}
              >
                {step.icon}
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  isActive ? 'text-[#1C1917]' : 'text-[#78716C]'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (user) {
      axios
        .get(`${API_URL}/orders?userId=${user.id}`)
        .then((res) => {
          if (mounted) {
            setOrders(res.data.map((o) => ({ ...o, id: o.order_id })));
            setLoading(false);
          }
        })
        .catch((err) => {
          console.warn('Error fetching orders, using fallback:', err);
          if (mounted) {
            const allOrders = JSON.parse(localStorage.getItem('mockOrders') || '[]');
            const userOrders = allOrders
              .filter((o) => o.userId === user.id)
              .sort((a, b) => new Date(b.date) - new Date(a.date));
            setOrders(userOrders.map((o) => ({ ...o, id: o.order_id })));
            setLoading(false);
          }
        });
    }
    return () => {
      mounted = false;
    };
  }, [user]);

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Track Order — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-8 px-4 mb-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Track Your Orders
          </h1>
          <p className="text-white/80 text-xs sm:text-sm mt-1">
            Real-time order updates and delivery history.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-16 text-center text-sm text-[#78716C]">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="bg-white border border-[#E6DFD3] rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-whisper">
            <div className="w-16 h-16 rounded-full bg-[#FFF7ED] flex items-center justify-center mx-auto text-[#F97316]">
              <FiPackage size={26} />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#1C1917]">No orders placed yet</h2>
            <p className="text-sm text-[#78716C]">
              Once you place an order, you can track its progress here in real time.
            </p>
            <Link to="/menu" className="btn-primary w-full justify-center">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                key={order.id}
                className="bg-white border border-[#E6DFD3] rounded-2xl p-6 shadow-whisper"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                  <div>
                    <span className="text-xs font-semibold text-[#78716C] uppercase">Order ID</span>
                    <h3 className="font-mono font-bold text-base text-[#1C1917]">{order.id}</h3>
                    <p className="text-xs text-[#78716C]">
                      {new Date(order.date).toLocaleDateString()} at{' '}
                      {new Date(order.date).toLocaleTimeString()}
                    </p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                    {order.status}
                  </span>
                </div>

                <TrackingTimeline status={order.status} />

                <div className="space-y-3 my-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-11 h-11 rounded-lg object-cover border border-[#E6DFD3]"
                        />
                        <div>
                          <p className="font-semibold text-[#1C1917]">{item.name}</p>
                          <p className="text-xs text-[#78716C]">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-[#1C1917] tabular-nums">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-[#E6DFD3] tabular-nums">
                  <span className="text-xs font-semibold uppercase text-[#78716C]">Total Paid</span>
                  <span className="text-lg font-extrabold text-[#F97316]">
                    ₹{order.total.toFixed(2)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

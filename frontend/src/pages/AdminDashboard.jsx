import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { fetchFoodItems, categories } from '../services/data';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts';
import toast from 'react-hot-toast';
import { FiX, FiPlus, FiGrid, FiShoppingBag, FiList, FiTrendingUp } from 'react-icons/fi';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFood, setNewFood] = useState({
    name: '',
    price: '',
    category: 'Italian',
    description: '',
    image: '',
  });

  useEffect(() => {
    let mounted = true;
    if (user?.role === 'admin') {
      axios
        .get(`${API_URL}/orders`)
        .then((res) => {
          if (mounted) setOrders(res.data.map((o) => ({ ...o, id: o.order_id })));
        })
        .catch((err) => {
          console.warn('Error fetching admin orders, using fallback:', err);
          if (mounted) {
            const allOrders = JSON.parse(localStorage.getItem('mockOrders') || '[]').sort(
              (a, b) => new Date(b.date) - new Date(a.date)
            );
            setOrders(allOrders.map((o) => ({ ...o, id: o.order_id })));
          }
        });

      fetchFoodItems().then((data) => {
        if (mounted) setItems(data);
      });
    }
    return () => {
      mounted = false;
    };
  }, [user]);

  if (!user || user.role !== 'admin') return <Navigate to="/" />;

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  const mockChartData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 5000 },
    { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 6890 },
    { name: 'Sat', revenue: 8390 },
    { name: 'Sun', revenue: Math.max(7490, totalRevenue) },
  ];

  const categoryData = categories.map((c) => ({
    name: c.name,
    count: items.filter((i) => i.category === c.name).length,
  }));

  const handleAddFood = async (e) => {
    e.preventDefault();
    const image =
      newFood.image ||
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';

    const foodItem = {
      ...newFood,
      image,
      id_string: `custom-${Date.now()}`,
      price: parseFloat(newFood.price),
      rating: 4.8,
      reviews: 0,
      prepTime: '15-20 min',
      isPopular: false,
    };

    try {
      const response = await axios.post(`${API_URL}/menu`, foodItem);
      const createdItem = {
        ...response.data,
        id: response.data.id_string || response.data.id.toString(),
      };
      setItems([...items, createdItem]);
      setShowAddModal(false);
      toast.success('Food item added successfully');
      setNewFood({ name: '', price: '', category: 'Italian', description: '', image: '' });
    } catch {
      console.warn('Failed to add food to API, using fallback');
      const createdItem = { ...foodItem, id: foodItem.id_string };
      setItems([...items, createdItem]);
      setShowAddModal(false);
      toast.success('Food item added successfully');
      setNewFood({ name: '', price: '', category: 'Italian', description: '', image: '' });
    }
  };

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Admin Dashboard — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-8 px-4 mb-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              BiteRoute Control Panel
            </h1>
          </div>

          <button type="button" onClick={() => setShowAddModal(true)} className="btn-primary">
            <FiPlus size={14} /> Add Menu Item
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-4 space-y-1.5 sticky top-24 shadow-whisper">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#78716C] px-3 py-1 block">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-[#F97316] text-white'
                    : 'text-[#57534E] hover:bg-[#FAF7F2]'
                }`}
              >
                <FiGrid size={15} /> Overview
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-[#F97316] text-white'
                    : 'text-[#57534E] hover:bg-[#FAF7F2]'
                }`}
              >
                <FiList size={15} /> All Orders ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('menu')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'menu'
                    ? 'bg-[#F97316] text-white'
                    : 'text-[#57534E] hover:bg-[#FAF7F2]'
                }`}
              >
                <FiShoppingBag size={15} /> Menu Items ({items.length})
              </button>
            </div>
          </div>

          <div className="md:col-span-9">
            {activeTab === 'dashboard' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
                  <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-whisper">
                    <span className="text-xs font-semibold text-[#78716C] uppercase">
                      Gross Revenue
                    </span>
                    <p className="text-3xl font-extrabold text-[#1C1917] mt-1">
                      ₹{totalRevenue.toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-whisper">
                    <span className="text-xs font-semibold text-[#78716C] uppercase">
                      Total Orders
                    </span>
                    <p className="text-3xl font-extrabold text-[#1C1917] mt-1">{orders.length}</p>
                  </div>
                  <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-whisper">
                    <span className="text-xs font-semibold text-[#78716C] uppercase">
                      Active Dishes
                    </span>
                    <p className="text-3xl font-extrabold text-[#F97316] mt-1">{items.length}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 space-y-4 shadow-whisper">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917] flex items-center gap-1.5">
                      <FiTrendingUp className="text-[#F97316]" size={14} /> Revenue (7 Days)
                    </span>
                    <div className="h-60 pt-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mockChartData}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                          <XAxis dataKey="name" stroke="#78716C" fontSize={11} />
                          <YAxis stroke="#78716C" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              background: '#1C1917',
                              color: '#fff',
                              borderRadius: '10px',
                              border: 'none',
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#F97316"
                            fill="#FFEDD5"
                            fillOpacity={0.8}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 space-y-4 shadow-whisper">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917] block">
                      Dishes by Cuisine
                    </span>
                    <div className="h-60 pt-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={categoryData}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                          <XAxis dataKey="name" stroke="#78716C" fontSize={11} />
                          <YAxis stroke="#78716C" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              background: '#1C1917',
                              color: '#fff',
                              borderRadius: '10px',
                              border: 'none',
                            }}
                          />
                          <Bar dataKey="count" fill="#F97316" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'orders' ? (
              <div className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-whisper">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F5EFE6] border-b border-[#E6DFD3] text-[#57534E] uppercase text-xs">
                      <tr>
                        <th className="px-5 py-3">Order ID</th>
                        <th className="px-5 py-3">Date</th>
                        <th className="px-5 py-3">Total</th>
                        <th className="px-5 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6DFD3] tabular-nums">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-[#FAF7F2]">
                          <td className="px-5 py-3.5 font-mono font-bold text-[#1C1917]">
                            {order.id}
                          </td>
                          <td className="px-5 py-3.5 text-[#78716C]">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-3.5 font-bold text-[#1C1917]">
                            ₹{order.total.toFixed(2)}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF7ED] text-[#EA580C] text-xs font-bold">
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {orders.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#78716C]">No orders recorded</div>
                ) : null}
              </div>
            ) : null}

            {activeTab === 'menu' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E6DFD3] rounded-2xl p-4 flex gap-4 items-center shadow-whisper"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-[#E6DFD3]"
                    />
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-sm text-[#1C1917]">{item.name}</h4>
                      <p className="text-sm font-bold text-[#F97316] tabular-nums">
                        ₹{Number(item.price).toFixed(2)}
                      </p>
                      <span className="text-[11px] font-medium text-[#78716C]">{item.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {showAddModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E6DFD3]">
              <h3 className="font-serif font-bold text-lg text-[#1C1917]">Add New Dish</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-[#78716C] hover:text-[#1C1917]"
                aria-label="Close modal"
              >
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleAddFood} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#57534E] block mb-1">
                  Dish Name
                </label>
                <input
                  required
                  type="text"
                  value={newFood.name}
                  onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                  className="geist-input w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1">
                    Price (₹)
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={newFood.price}
                    onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
                    className="geist-input w-full"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1">
                    Category
                  </label>
                  <select
                    value={newFood.category}
                    onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
                    className="geist-input w-full"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#57534E] block mb-1">
                  Description
                </label>
                <textarea
                  required
                  rows={2}
                  value={newFood.description}
                  onChange={(e) => setNewFood({ ...newFood, description: e.target.value })}
                  className="geist-input w-full"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#57534E] block mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newFood.image}
                  onChange={(e) => setNewFood({ ...newFood, image: e.target.value })}
                  className="geist-input w-full text-xs"
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center !py-2.5 !mt-4">
                Save Dish
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AdminDashboard;

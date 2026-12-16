import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiUser, FiMapPin, FiCreditCard, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('details');

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Profile details updated');
  };

  if (!user) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4 bg-[#FAF7F2]">
        <p className="text-sm text-[#78716C]">Please sign in to view your profile.</p>
        <Link to="/login" className="btn-primary">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>My Profile — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-8 px-4 mb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Account Preferences
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 space-y-6 shadow-whisper">
              <div className="flex items-center gap-4 pb-6 border-b border-[#E6DFD3]">
                <div className="w-14 h-14 bg-[#F97316] text-white rounded-full flex items-center justify-center text-xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="font-bold text-base text-[#1C1917]">{user.name}</h2>
                  <p className="text-xs text-[#78716C]">{user.email}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[#EA580C]">
                    {user.role || 'Member'}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('details')}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === 'details'
                      ? 'bg-[#F97316] text-white'
                      : 'text-[#57534E] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <FiUser size={15} /> Personal Details
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === 'addresses'
                      ? 'bg-[#F97316] text-white'
                      : 'text-[#57534E] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <FiMapPin size={15} /> Saved Addresses
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('payments')}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === 'payments'
                      ? 'bg-[#F97316] text-white'
                      : 'text-[#57534E] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <FiCreditCard size={15} /> Payment Methods
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 md:p-8 shadow-whisper">
              {activeTab === 'details' ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <h3 className="font-serif text-lg font-bold text-[#1C1917] pb-3 border-b border-[#E6DFD3]">
                    Personal Information
                  </h3>

                  <form onSubmit={handleSave} className="space-y-4 max-w-lg">
                    <div>
                      <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                        Full Name
                      </label>
                      <input type="text" defaultValue={user.name} className="geist-input w-full" />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        disabled
                        className="geist-input w-full opacity-60 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        defaultValue="+91 9990285721"
                        className="geist-input w-full"
                      />
                    </div>

                    <button type="submit" className="btn-primary !py-2.5">
                      <FiCheck size={14} /> Save Changes
                    </button>
                  </form>
                </motion.div>
              ) : null}

              {activeTab === 'addresses' ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <div className="flex justify-between items-center pb-3 border-b border-[#E6DFD3]">
                    <h3 className="font-serif text-lg font-bold text-[#1C1917]">Saved Addresses</h3>
                    <button
                      type="button"
                      onClick={() => toast.success('Address book updated')}
                      className="btn-ghost-sm"
                    >
                      + Add Address
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#F5EFE6] border border-[#E6DFD3] space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-[#1C1917]">Home</span>
                        <span className="text-[11px] font-bold text-[#F97316]">DEFAULT</span>
                      </div>
                      <p className="text-xs text-[#57534E]">
                        Connaught Place, New Delhi, 110001
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {activeTab === 'payments' ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <div className="flex justify-between items-center pb-3 border-b border-[#E6DFD3]">
                    <h3 className="font-serif text-lg font-bold text-[#1C1917]">Payment Methods</h3>
                    <button
                      type="button"
                      onClick={() => toast.success('Card modal coming soon')}
                      className="btn-ghost-sm"
                    >
                      + Add Card
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F5EFE6] border border-[#E6DFD3] flex justify-between items-center max-w-md">
                    <div className="flex items-center gap-3">
                      <div className="px-2 py-1 bg-[#1C1917] text-white rounded text-[10px] font-mono font-bold">
                        VISA
                      </div>
                      <span className="font-mono text-sm">•••• •••• •••• 4242</span>
                    </div>
                    <span className="text-xs font-bold text-[#F97316]">ACTIVE</span>
                  </div>
                </motion.div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

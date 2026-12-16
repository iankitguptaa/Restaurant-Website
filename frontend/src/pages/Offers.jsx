import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiTag, FiCopy, FiCheck, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';

const offersList = [
  {
    id: 1,
    code: 'WELCOME20',
    badge: 'FIRST ORDER',
    discount: 'Flat 20% Off',
    desc: 'Enjoy 20% off on your first BiteRoute order across all partner restaurants.',
    valid: 'Valid on your first order',
    featured: true,
  },
  {
    id: 2,
    code: 'FREEDEL',
    badge: 'FREE DELIVERY',
    discount: 'Free Delivery',
    desc: 'Waives the ₹50 delivery fee on orders over ₹299.',
    valid: 'Unlimited uses per account',
    featured: false,
  },
  {
    id: 3,
    code: 'WELCOME50',
    badge: 'NEW USER',
    discount: '50% Off up to ₹150',
    desc: 'Get 50% off up to ₹150 on your initial order.',
    valid: 'Eligible for new users',
    featured: false,
  },
  {
    id: 4,
    code: 'CRAVE20',
    badge: 'WEEKEND SPECIAL',
    discount: 'Up to 30% Off',
    desc: 'Flat 20% discount when your order subtotal exceeds ₹500.',
    valid: 'Valid on selected restaurants',
    featured: false,
  },
];

const Offers = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    toast.success(`Promo code ${code} copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Offers &amp; Deals — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-12 px-4 border-b border-white/10">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Special <span className="text-[#FDBA74]">Offers</span> &amp; Vouchers
          </h1>
          <p className="text-sm text-white/80 mt-2">
            Copy a promo code below and apply it at checkout for instant savings.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offersList.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className={`rounded-2xl p-6 flex flex-col justify-between space-y-6 border transition-shadow hover:shadow-card-hover ${
                offer.featured
                  ? 'bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white border-[#F97316]'
                  : 'bg-white text-[#1C1917] border-[#E6DFD3]'
              }`}
            >
              <div className="space-y-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                    offer.featured ? 'text-[#FFF7ED]' : 'text-[#F97316]'
                  }`}
                >
                  <FiTag size={12} /> {offer.badge}
                </span>
                <h2 className="font-serif text-2xl font-bold tracking-tight">{offer.discount}</h2>
                <p className={`text-xs leading-relaxed ${offer.featured ? 'text-white/90' : 'text-[#57534E]'}`}>
                  {offer.desc}
                </p>
              </div>

              <div className={`space-y-3 pt-4 border-t ${offer.featured ? 'border-white/20' : 'border-[#E6DFD3]'}`}>
                <button
                  type="button"
                  onClick={() => handleCopy(offer.code)}
                  className={`w-full border border-dashed rounded-xl p-3 flex justify-between items-center transition-colors ${
                    offer.featured
                      ? 'bg-white/15 border-white/35 hover:border-white'
                      : 'bg-[#F5EFE6] border-[#D6CEC2] hover:border-[#F97316]'
                  }`}
                >
                  <span className="font-mono font-bold text-sm tracking-wider">{offer.code}</span>
                  <span className={`text-xs font-semibold flex items-center gap-1 ${offer.featured ? 'text-white' : 'text-[#F97316]'}`}>
                    {copiedCode === offer.code ? (
                      <>
                        <FiCheck size={14} /> Copied
                      </>
                    ) : (
                      <>
                        <FiCopy size={13} /> Copy
                      </>
                    )}
                  </span>
                </button>
                <span className={`text-[11px] block text-center ${offer.featured ? 'text-white/75' : 'text-[#78716C]'}`}>
                  {offer.valid}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/menu" className="btn-primary">
            Explore Menu &amp; Redeem <FiArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Offers;

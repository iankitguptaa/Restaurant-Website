import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag, FiTag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'WELCOME20') {
      setDiscount(cartTotal * 0.2);
      toast.success('WELCOME20 applied (-20% off)!');
    } else if (code === 'WELCOME50') {
      const calcDiscount = cartTotal * 0.5;
      setDiscount(Math.min(calcDiscount, 150));
      toast.success('WELCOME50 applied (-50% up to ₹150)');
    } else if (code === 'CRAVE20') {
      if (cartTotal > 500) {
        setDiscount(cartTotal * 0.2);
        toast.success('CRAVE20 applied (-20%)');
      } else {
        toast.error('Minimum order of ₹500 required');
      }
    } else if (code === 'FREEDEL') {
      if (cartTotal >= 299) {
        setDiscount(50);
        toast.success('Free Delivery applied');
      } else {
        toast.error('Minimum order of ₹299 required');
      }
    } else {
      toast.error('Invalid promo code. Try WELCOME20 or FREEDEL');
      setDiscount(0);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="pt-28 pb-20 min-h-[80vh] flex flex-col items-center justify-center bg-[#FAF7F2] px-4">
        <Helmet>
          <title>Your Cart — BiteRoute</title>
        </Helmet>
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border border-[#E6DFD3] rounded-3xl p-10 text-center max-w-md w-full space-y-4 shadow-whisper"
        >
          <div className="w-16 h-16 rounded-full bg-[#FFF7ED] flex items-center justify-center mx-auto text-[#F97316]">
            <FiShoppingBag size={28} />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#1C1917]">Your cart is empty</h1>
          <p className="text-sm text-[#78716C] leading-relaxed">
            You haven&apos;t added any dishes yet. Explore our partner restaurants to get started.
          </p>
          <Link to="/menu" className="btn-primary w-full justify-center">
            Explore Menu
          </Link>
        </motion.div>
      </div>
    );
  }

  const tax = cartTotal * 0.05;
  const deliveryFee = 50;
  const finalTotal = Math.max(0, cartTotal + deliveryFee + tax - discount);

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Your Cart — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-8 px-4 mb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Your Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-3">
            {cart.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                key={item.id}
                className="bg-white border border-[#E6DFD3] rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-whisper"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl border border-[#E6DFD3]"
                />

                <div className="flex-grow text-center sm:text-left space-y-1">
                  <h3 className="font-bold text-[15px] text-[#1C1917]">{item.name}</h3>
                  <p className="text-sm font-bold text-[#F97316] tabular-nums">
                    ₹{Number(item.price).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <div className="flex items-center border border-[#E6DFD3] bg-[#FAF7F2] rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-7 h-7 flex items-center justify-center text-[#57534E] hover:text-[#F97316]"
                      aria-label="Decrease item quantity"
                    >
                      <FiMinus size={13} />
                    </button>
                    <span className="w-8 text-center font-bold text-xs tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 flex items-center justify-center text-[#57534E] hover:text-[#F97316]"
                      aria-label="Increase item quantity"
                    >
                      <FiPlus size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-[#78716C] hover:text-[#EA580C] transition-colors"
                    aria-label="Remove item"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-[#E6DFD3] rounded-2xl p-6 space-y-5 sticky top-24 shadow-whisper"
            >
              <h2 className="font-serif text-xl font-bold text-[#1C1917] pb-3 border-b border-[#E6DFD3]">
                Order Summary
              </h2>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#78716C] block uppercase tracking-wide">
                  Promo Code (Try WELCOME20)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="WELCOME20"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="search-input flex-grow uppercase font-mono text-xs"
                  />
                  <button type="button" onClick={handleApplyPromo} className="btn-ghost-sm">
                    <FiTag size={13} className="text-[#F97316]" /> Apply
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 text-sm pt-2 tabular-nums">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1C1917]">₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-[#1C1917]">₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>Taxes (5%)</span>
                  <span className="font-semibold text-[#1C1917]">₹{tax.toFixed(2)}</span>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between text-[#EA580C] font-semibold">
                    <span>Promo Discount</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                ) : null}
              </div>

              <div className="border-t border-[#E6DFD3] pt-4">
                <div className="flex justify-between text-base font-bold text-[#1C1917] tabular-nums">
                  <span>Total Amount</span>
                  <span className="text-xl text-[#F97316]">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                state={{ discount }}
                className="btn-primary w-full justify-center !py-3"
              >
                <span>Proceed to Checkout</span>
                <FiArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

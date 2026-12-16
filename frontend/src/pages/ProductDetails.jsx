import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingBag, FiStar, FiClock, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { fetchFoodItemById } from '../services/data';
import { useCart } from '../context/CartContext';
import OptimizedImage from '../components/OptimizedImage';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let mounted = true;
    const getProduct = async () => {
      try {
        const data = await fetchFoodItemById(id);
        if (mounted) setProduct(data);
      } catch {
        toast.error('Product not found');
        navigate('/menu');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    getProduct();
    return () => {
      mounted = false;
    };
  }, [id, navigate]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} x ${product.name} added to cart`);
  };

  if (loading) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-[#FAF7F2] flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#F97316] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>{product.name} — BiteRoute</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6">
          <Link
            to="/menu"
            className="inline-flex items-center text-sm font-medium text-[#57534E] hover:text-[#F97316] transition-colors gap-1.5"
          >
            <FiArrowLeft size={15} /> Back to Menu
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-6"
          >
            <div className="border border-[#E6DFD3] rounded-3xl p-2 bg-white shadow-whisper">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F5EFE6]">
                <OptimizedImage
                  src={product.image}
                  alt={product.name}
                  width={800}
                  quality={80}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                {product.isPopular ? (
                  <span className="absolute top-4 left-4 z-10 bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Chef&apos;s Favorite
                  </span>
                ) : null}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  {product.category}
                </span>
                <span className="text-[#E6DFD3]">•</span>
                <div className="flex items-center gap-1 text-xs font-semibold text-[#1C1917] tabular-nums">
                  <FiStar className="text-[#F97316] fill-[#F97316]" size={13} />
                  {product.rating} ({product.reviews} reviews)
                </div>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] tracking-tight">
                {product.name}
              </h1>
              {product.restaurantName ? (
                <p className="text-sm text-[#78716C] mt-1">Prepared by {product.restaurantName}</p>
              ) : null}
            </div>

            <p className="text-[15px] text-[#57534E] leading-relaxed">{product.description}</p>

            <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#E6DFD3] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                Kitchen Details
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[#78716C] text-xs block">Prep &amp; Delivery</span>
                  <span className="font-semibold text-[#1C1917] flex items-center gap-1.5 mt-0.5">
                    <FiClock size={14} className="text-[#F97316]" /> {product.prepTime || '20-25 min'}
                  </span>
                </div>
                <div>
                  <span className="text-[#78716C] text-xs block">Freshness Promise</span>
                  <span className="font-semibold text-[#EA580C] flex items-center gap-1.5 mt-0.5">
                    <FiCheck size={14} /> Sealed Thermal Pack
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                Price:
              </span>
              <span className="text-3xl font-extrabold text-[#1C1917] tabular-nums">
                ₹{Number(product.price).toFixed(2)}
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 border-t border-[#E6DFD3]">
              <div className="flex items-center border border-[#E6DFD3] bg-white rounded-xl p-1 justify-between sm:justify-start">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 flex items-center justify-center text-[#1C1917] hover:text-[#F97316] rounded-lg transition-colors"
                  aria-label="Decrease quantity"
                >
                  <FiMinus size={14} />
                </button>
                <span className="w-12 text-center font-bold text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 flex items-center justify-center text-[#1C1917] hover:text-[#F97316] rounded-lg transition-colors"
                  aria-label="Increase quantity"
                >
                  <FiPlus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-primary flex-1 justify-center !py-3.5"
              >
                <FiShoppingBag size={16} />
                <span>Add to Cart — ₹{(product.price * quantity).toFixed(2)}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

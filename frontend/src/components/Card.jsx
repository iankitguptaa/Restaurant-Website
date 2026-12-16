import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { FiPlus, FiHeart, FiStar, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import OptimizedImage from './OptimizedImage';

const Card = ({ item }) => {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const isFav = isFavorite(item.id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
    toast.success(`${item.name} added to cart!`, {
      style: { borderRadius: '12px', background: '#EA580C', color: '#fff' },
    });
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-whisper hover:shadow-card-hover transition-all duration-300 flex flex-col h-full group"
    >
      <Link to={`/product/${item.id}`} className="relative block h-40 overflow-hidden bg-[#F5EFE6]">
        <OptimizedImage
          src={item.image}
          alt={item.name}
          width={400}
          quality={80}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {item.isVeg !== false ? (
            <span className="bg-[#FFF7ED]/95 border border-[#F97316] text-[#EA580C] text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" /> VEG
            </span>
          ) : (
            <span className="bg-[#FEF2F2]/95 border border-[#DC2626] text-[#DC2626] text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" /> NON-VEG
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(item);
          }}
          aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isFav
              ? 'bg-[#F97316] text-white shadow-sm'
              : 'bg-white/85 text-[#57534E] hover:text-[#F97316]'
          }`}
        >
          <FiHeart size={14} className={isFav ? 'fill-current' : ''} />
        </button>
      </Link>

      <div className="p-3.5 flex flex-col flex-grow">
        <Link to={`/product/${item.id}`}>
          <h3 className="font-bold text-[15px] text-[#1C1917] line-clamp-1 group-hover:text-[#F97316] transition-colors">
            {item.name}
          </h3>
        </Link>

        {item.restaurantName ? (
          <p className="text-[11px] text-[#78716C] mt-0.5 line-clamp-1">{item.restaurantName}</p>
        ) : null}

        <p className="text-xs text-[#57534E] line-clamp-1 mt-0.5">{item.description}</p>

        <div className="flex items-center gap-2 mt-2 text-xs tabular-nums">
          <span className="bg-[#FFF7ED] text-[#EA580C] font-bold px-1.5 py-0.5 rounded inline-flex items-center gap-1">
            <FiStar size={11} className="fill-[#F97316] text-[#F97316]" />
            {item.rating || 4.5}
          </span>
          {item.prepTime ? (
            <span className="flex items-center gap-1 text-[11px] text-[#78716C]">
              <FiClock size={11} /> {item.prepTime}
            </span>
          ) : null}
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#F0EAE0] mt-3">
          <span className="font-bold text-base text-[#1C1917] tabular-nums">
            ₹{Number(item.price).toFixed(0)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold rounded-xl px-3.5 py-1.5 inline-flex items-center gap-1 transition-all active:scale-95 shadow-sm"
            aria-label={`Add ${item.name} to cart`}
          >
            <span>Add</span>
            <FiPlus size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Card;

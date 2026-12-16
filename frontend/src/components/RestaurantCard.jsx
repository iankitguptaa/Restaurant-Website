import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiClock, FiMapPin, FiArrowRight } from 'react-icons/fi';
import OptimizedImage from './OptimizedImage';

const RestaurantCard = ({ restaurant }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col justify-between overflow-hidden h-full rounded-2xl bg-white border border-[#E6DFD3] shadow-whisper hover:shadow-card-hover transition-all duration-300"
    >
      <div>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5EFE6]">
          <OptimizedImage
            src={restaurant.image}
            alt={restaurant.name}
            width={600}
            quality={75}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

          {restaurant.discount ? (
            <div className="absolute bottom-3 left-3 bg-[#F97316] text-white font-bold text-[11px] px-2.5 py-1 rounded-lg uppercase tracking-wide shadow-sm">
              {restaurant.discount}
            </div>
          ) : null}

          {restaurant.isPureVeg ? (
            <div className="absolute top-3 right-3 bg-[#EA580C] text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              PURE VEG
            </div>
          ) : null}
        </div>

        <div className="p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-[16px] text-[#1C1917] line-clamp-1 group-hover:text-[#F97316] transition-colors">
              {restaurant.name}
            </h3>
            <div className="flex items-center gap-1 bg-[#1C1917] text-white font-bold text-xs px-2 py-0.5 rounded-md shrink-0 tabular-nums">
              <span>{restaurant.rating}</span>
              <FiStar size={11} className="fill-[#F97316] text-[#F97316]" />
            </div>
          </div>

          <p className="text-[13px] text-[#78716C] line-clamp-1">{restaurant.cuisine}</p>

          <div className="flex flex-wrap items-center justify-between text-xs text-[#57534E] pt-2 border-t border-[#F0EAE0]">
            <div className="flex items-center gap-1 font-medium">
              <FiClock size={13} className="text-[#F97316]" />
              <span>{restaurant.prepTime}</span>
            </div>
            <div className="font-semibold text-[#1C1917]">{restaurant.costForTwo}</div>
          </div>

          <div className="flex items-center gap-1 text-xs text-[#78716C] line-clamp-1">
            <FiMapPin size={12} className="shrink-0 text-[#F97316]" />
            <span className="truncate">{restaurant.location}</span>
          </div>
        </div>
      </div>

      <div className="p-4 pt-0">
        <Link
          to={`/restaurant/${restaurant.id}`}
          className="w-full btn-primary !py-2.5 !text-[13px] flex items-center justify-center gap-2 group/btn"
        >
          <span>View Menu &amp; Dishes</span>
          <FiArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;

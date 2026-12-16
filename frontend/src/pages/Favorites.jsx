import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { useFavorites } from '../context/FavoritesContext';
import Card from '../components/Card';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Saved Favorites — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-8 px-4 mb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Your Favorites ({favorites.length})
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {favorites.length === 0 ? (
          <div className="bg-white border border-[#E6DFD3] rounded-3xl p-12 text-center max-w-md mx-auto my-12 space-y-4 shadow-whisper">
            <div className="w-16 h-16 rounded-full bg-[#FFF7ED] flex items-center justify-center mx-auto text-[#F97316]">
              <FiHeart size={26} />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#1C1917]">No favorite dishes saved</h2>
            <p className="text-sm text-[#78716C] leading-relaxed">
              Tap the heart icon on any dish card to bookmark your favorites here.
            </p>
            <Link to="/menu" className="btn-primary w-full justify-center">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {favorites.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: index * 0.04 }}
              >
                <Card item={item} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;

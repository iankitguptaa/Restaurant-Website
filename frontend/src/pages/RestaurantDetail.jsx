import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiStar, FiClock, FiMapPin, FiArrowLeft, FiShare2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { fetchRestaurantById } from '../services/data';
import Card from '../components/Card';
import Skeleton from '../components/Skeleton';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchDish, setSearchDish] = useState('');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchRestaurantById(id);
        if (mounted) setRestaurant(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <div className="h-72 bg-[#F5EFE6] animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <Skeleton key={i} />
              ))}
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-[75vh] pt-28 bg-[#FAF7F2] flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🏪</p>
          <h2 className="font-serif text-xl font-bold text-[#1C1917] mb-3">Restaurant not found</h2>
          <Link to="/menu" className="btn-primary">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const dishes = restaurant.dishes || [];
  const dishCategories = ['All', ...new Set(dishes.map((d) => d.category).filter(Boolean))];

  const filteredDishes = dishes.filter((d) => {
    const matchesCat = activeCategory === 'All' || d.category === activeCategory;
    const matchesSearch = d.name.toLowerCase().includes(searchDish.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>{restaurant.name} — BiteRoute</title>
        <meta name="description" content={`Order from ${restaurant.name}. ${restaurant.cuisine}`} />
      </Helmet>

      <div className="relative h-80 sm:h-96 bg-[#1C1410] overflow-hidden">
        <img
          src={restaurant.bannerImage || restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410] via-[#1C1410]/45 to-transparent" />

        <div className="absolute top-24 left-4 right-4 max-w-7xl mx-auto flex justify-between items-center">
          <Link
            to="/menu"
            className="flex items-center gap-2 bg-white/15 backdrop-blur-md text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-white/25 transition-colors border border-white/20"
          >
            <FiArrowLeft size={16} /> Back
          </Link>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              toast.success('Restaurant link copied!');
            }}
            aria-label="Share restaurant"
            className="w-10 h-10 bg-white/15 backdrop-blur-md text-white rounded-xl flex items-center justify-center hover:bg-white/25 transition-colors border border-white/20"
          >
            <FiShare2 size={16} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="max-w-7xl mx-auto flex items-end justify-between gap-4">
            <div>
              {restaurant.isPureVeg ? (
                <span className="bg-[#F97316] text-white text-xs font-bold px-2.5 py-0.5 rounded-full mb-2 inline-block">
                  PURE VEG
                </span>
              ) : null}
              <h1 className="font-serif text-3xl font-bold text-white">{restaurant.name}</h1>
              <p className="text-white/80 text-sm mt-1">{restaurant.cuisine}</p>
              <div className="flex flex-wrap items-center gap-3 text-sm mt-2">
                <div className="flex items-center gap-1 bg-[#1C1917]/80 text-white font-bold px-2.5 py-0.5 rounded-md tabular-nums">
                  <FiStar size={12} className="fill-[#F97316] text-[#F97316]" />
                  {restaurant.rating} ({restaurant.reviewsCount?.toLocaleString()} ratings)
                </div>
                <span className="text-white/85 flex items-center gap-1">
                  <FiClock size={13} className="text-[#F97316]" /> {restaurant.prepTime}
                </span>
                <span className="text-white/85">{restaurant.costForTwo}</span>
              </div>
            </div>

            {restaurant.discount ? (
              <div className="bg-[#F97316] text-white rounded-2xl px-4 py-3 text-center shrink-0 hidden sm:block shadow-sm">
                <p className="text-xs font-semibold opacity-90">Offer</p>
                <p className="text-sm font-extrabold">{restaurant.discount}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="bg-[#F5EFE6] border-b border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-[#57534E]">
          <FiMapPin size={14} className="text-[#F97316]" />
          <span>{restaurant.location}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchDish}
              onChange={(e) => setSearchDish(e.target.value)}
              className="search-input w-full"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
            {dishCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-[#F97316] text-white'
                    : 'bg-white text-[#57534E] border border-[#E6DFD3] hover:border-[#F97316] hover:text-[#F97316]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-xl font-bold text-[#1C1917]">
            Our Menu
            <span className="font-sans text-sm font-normal text-[#78716C] ml-2">
              ({filteredDishes.length} items)
            </span>
          </h2>
        </div>

        {filteredDishes.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          >
            {filteredDishes.map((dish) => (
              <Card
                key={dish.id || dish.id_string}
                item={{ ...dish, id: dish.id || dish.id_string }}
              />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-16 border border-[#E6DFD3] rounded-2xl bg-white">
            <p className="text-4xl mb-4">🍽️</p>
            <h3 className="text-lg font-bold text-[#1C1917] mb-2">No dishes found</h3>
            <p className="text-sm text-[#78716C]">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetail;

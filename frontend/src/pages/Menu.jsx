import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { fetchFoodItems, fetchRestaurants, categories, matchesCategory } from '../services/data';
import Card from '../components/Card';
import RestaurantCard from '../components/RestaurantCard';
import Skeleton from '../components/Skeleton';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const activeTab = searchParams.get('tab') === 'restaurants' ? 'restaurants' : 'dishes';

  const [items, setItems] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('popular');

  const setActiveCategory = (category) => {
    const next = new URLSearchParams(searchParams);
    if (!category || category === 'All') next.delete('category');
    else next.set('category', category);
    setSearchParams(next, { replace: true });
  };

  const setSearchQuery = (query) => {
    const next = new URLSearchParams(searchParams);
    if (!query) next.delete('search');
    else next.set('search', query);
    setSearchParams(next, { replace: true });
  };

  const setActiveTab = (tab) => {
    const next = new URLSearchParams(searchParams);
    if (tab === 'restaurants') next.set('tab', 'restaurants');
    else next.delete('tab');
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    let mounted = true;
    const getItems = async () => {
      setLoading(true);
      try {
        const [dData, rData] = await Promise.all([fetchFoodItems(), fetchRestaurants()]);
        if (mounted) {
          setItems(dData);
          setRestaurants(rData);
        }
      } catch (error) {
        console.error('Error fetching menu', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    getItems();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return items
      .filter((item) => {
        const matchesCat = matchesCategory(item.category, activeCategory);
        const matchesSearch =
          !query ||
          item.name.toLowerCase().includes(query) ||
          (item.description || '').toLowerCase().includes(query) ||
          (item.category || '').toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (sortBy === 'price') return a.price - b.price;
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      });
  }, [items, activeCategory, searchQuery, sortBy]);

  const filteredRestaurants = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return restaurants.filter(
      (r) =>
        !query ||
        r.name.toLowerCase().includes(query) ||
        r.cuisine.toLowerCase().includes(query)
    );
  }, [restaurants, searchQuery]);

  const allCategories = [{ id: 0, name: 'All', icon: '🍽️' }, ...categories];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Explore Menu — BiteRoute</title>
        <meta name="description" content="Explore BiteRoute's restaurants and curated dishes." />
      </Helmet>

      {/* Dark Forest Green Header Banner */}
      <div className="bg-[#0B3A2A] py-10 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
            Explore Our <span className="text-[#E15B44]">Menu</span>
          </h1>
          <p className="text-white/75 text-sm mb-6">
            Order from top-rated kitchens near you, delivered fresh.
          </p>

          <div className="max-w-xl relative">
            <FiSearch size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#76807B]" />
            <input
              type="text"
              placeholder="Search dishes, cuisines, or restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search dishes or restaurants"
              className="w-full bg-white text-[#1C2420] placeholder-[#76807B] text-sm rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E15B44]"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E6DFD3] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            {[
              { key: 'dishes', label: `Dishes (${items.length})` },
              { key: 'restaurants', label: `Restaurants (${restaurants.length})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`py-4 text-sm font-semibold border-b-2 transition-colors ${activeTab === tab.key
                  ? 'border-[#0E4D36] text-[#0E4D36]'
                  : 'border-transparent text-[#76807B] hover:text-[#1C2420]'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dishes' ? (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                {allCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.name)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === cat.name
                      ? 'bg-[#0E4D36] text-white shadow-sm'
                      : 'bg-white text-[#4A5550] border border-[#E6DFD3] hover:border-[#0E4D36] hover:text-[#0E4D36]'
                      }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <FiFilter size={14} className="text-[#76807B]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort dishes"
                  className="text-sm border border-[#E6DFD3] rounded-xl px-3 py-2 focus:outline-none focus:border-[#0E4D36] bg-white text-[#1C2420]"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Top Rated</option>
                  <option value="price">Price: Low to High</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#76807B] mb-4">
              <span>{filteredItems.length} items found</span>
              <span>
                Category: <strong className="text-[#1C2420]">{activeCategory}</strong>
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {Array(10)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} />
                  ))}
              </div>
            ) : filteredItems.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
              >
                {filteredItems.map((item) => (
                  <Card key={item.id} item={item} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-16 border border-[#E6DFD3] rounded-2xl bg-white">
                <div className="text-5xl mb-4">🍽️</div>
                <h3 className="text-lg font-bold text-[#1C2420] mb-2">No dishes found</h3>
                <p className="text-sm text-[#76807B] mb-4">
                  No items match &ldquo;{searchQuery}&rdquo; in {activeCategory}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchParams({}, { replace: true })}
                  className="btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between text-xs text-[#76807B] mb-6">
              <span>{filteredRestaurants.length} restaurants found</span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {Array(8)
                  .fill(0)
                  .map((_, i) => (
                    <div key={i} className="h-64 bg-[#F5EFE6] rounded-2xl animate-pulse" />
                  ))}
              </div>
            ) : filteredRestaurants.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredRestaurants.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border border-[#E6DFD3] rounded-2xl bg-white">
                <div className="text-5xl mb-4">🏪</div>
                <h3 className="text-lg font-bold text-[#1C2420] mb-2">No restaurants found</h3>
                <p className="text-sm text-[#76807B]">Try a different search term</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;

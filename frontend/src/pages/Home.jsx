import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  FiArrowRight, FiStar, FiMapPin, FiChevronRight,
  FiCrosshair, FiPlay, FiGrid, FiCheckCircle,
  FiClock, FiTruck, FiHome, FiGift
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import { fetchFoodItems, fetchRestaurants, categories } from '../services/data';

const CHEF_SPECIALS = [
  {
    id: 'lemon-herb-salmon',
    name: 'Lemon Herb Grilled Salmon',
    desc: 'Fresh, zesty & simply unforgettable.',
    price: '₹599',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'truffle-pizza',
    name: 'Wood-Fired Truffle Pizza',
    desc: 'Roasted wild mushrooms & white truffle drizzle.',
    price: '₹399',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'butter-chicken',
    name: 'Signature Butter Chicken',
    desc: 'Velvety tomato-cashew gravy with warm naan.',
    price: '₹349',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'falafel-bowl',
    name: 'Mediterranean Falafel Bowl',
    desc: 'Crispy herb falafel, saffron rice & tahini.',
    price: '₹269',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80',
  },
];

const MEAL_BUNDLES = [
  {
    name: 'Family Feast',
    sub: 'Feeds 4 people',
    price: '₹1,499',
    img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Date Night',
    sub: 'For two',
    price: '₹899',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Solo Comfort',
    sub: 'Just for you',
    price: '₹449',
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80',
  },
];

const TESTIMONIALS = [
  {
    name: 'Sophia M.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    text: "The best Mediterranean platter I've had in a while. Super fresh and delivered on time!",
  },
  {
    name: 'James T.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    text: 'Great variety, easy ordering and the food is consistently amazing.',
  },
  {
    name: 'Ava L.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    text: 'Love the tracking feature and exclusive offers. Highly recommended!',
  },
];

const ORDER_STEPS = [
  { label: 'Order Placed', time: '12:30 PM', Icon: FiCheckCircle },
  { label: 'Preparing', time: '12:40 PM', Icon: FiClock },
  { label: 'On The Way', time: '12:55 PM', Icon: FiTruck },
  { label: 'Delivered', time: '1:10 PM', Icon: FiHome },
];

const ChefHatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
    <line x1="6" y1="17" x2="18" y2="17" />
  </svg>
);

const Home = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [trendingDishes, setTrendingDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationQuery, setLocationQuery] = useState('New Delhi, India');
  const [specialIdx, setSpecialIdx] = useState(0);
  const activeStep = 2;

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchRestaurants(), fetchFoodItems()])
      .then(([rData, dData]) => {
        if (mounted) {
          setRestaurants(rData.slice(0, 4));
          const popular = dData.filter((d) => d.isPopular);
          setTrendingDishes((popular.length >= 5 ? popular : dData).slice(0, 5));
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleRestaurantSearch = (e) => {
    e.preventDefault();
    navigate('/menu?tab=restaurants');
  };

  const handleCopyCode = (code) => {
    navigator.clipboard?.writeText(code);
    toast.success(`Code ${code} copied!`);
  };

  const activeSpecial = CHEF_SPECIALS[specialIdx];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917]">
      <Helmet>
        <title>BiteRoute — Good Food, Right When You Want It</title>
        <meta
          name="description"
          content="Your favorite meals, delivered hot and fresh to your door with BiteRoute."
        />
      </Helmet>

      {/* ══════════════════════════════════════
          1. HERO SECTION (Behind Transparent Liquid Glass Navbar)
      ══════════════════════════════════════ */}
      <section className="relative bg-[#1B1410] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=85"
            alt="Mediterranean platter with grilled skewers and fresh salad"
            className="w-full h-full object-cover object-right opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A130F] via-[#1A130F]/85 to-[#1A130F]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-36 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-xl"
          >
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-bold text-white leading-[1.06] tracking-tight mb-5">
              Good Food,<br />
              Right When<br />
              You <span className="text-[#F97316]">Want It</span>
            </h1>

            <p className="text-white/80 text-sm sm:text-base mb-8 max-w-md leading-relaxed">
              Your favorite meals, delivered hot and fresh to your door.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/menu"
                className="bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm rounded-xl px-6 py-3 inline-flex items-center gap-2 transition-colors shadow-md"
              >
                <span>Order Now</span>
                <FiArrowRight size={15} />
              </Link>

              <a
                href="#track-order"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-medium text-sm rounded-xl px-5 py-3 inline-flex items-center gap-2 transition-colors backdrop-blur-md"
              >
                <span className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center">
                  <FiPlay size={10} className="ml-0.5" />
                </span>
                <span>How It Works</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          2. FIND RESTAURANTS NEAR YOU
      ══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 pb-10">
        <div className="bg-[#F5EFE6] border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                Find Restaurants Near You
              </h2>
              <p className="text-xs sm:text-sm text-[#78716C] mt-1">
                Discover the best local restaurants that deliver to your location.
              </p>
            </div>

            <form
              onSubmit={handleRestaurantSearch}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 max-w-xl"
            >
              <div className="flex-1 relative">
                <FiMapPin
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F97316]"
                />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  aria-label="Delivery location"
                  className="w-full bg-white border border-[#E6DFD3] rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#1C1917] focus:outline-none focus:border-[#F97316]"
                />
                <button
                  type="button"
                  onClick={() => toast.success('Location detected: New Delhi, India')}
                  aria-label="Detect current location"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#F97316]"
                >
                  <FiCrosshair size={15} />
                </button>
              </div>
              <button
                type="submit"
                className="bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm rounded-xl px-6 py-2.5 transition-colors shrink-0"
              >
                Search
              </button>
            </form>

            <Link
              to="/menu?tab=restaurants"
              className="text-xs sm:text-sm font-semibold text-[#1C1917] hover:text-[#F97316] inline-flex items-center gap-1 shrink-0"
            >
              <span>View all</span>
              <FiChevronRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array(4)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="h-44 bg-white/70 rounded-2xl animate-pulse" />
                ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {restaurants.map((r) => (
                <Link
                  key={r.id}
                  to={`/restaurant/${r.id}`}
                  className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden group hover:shadow-card-hover transition-all"
                >
                  <div className="relative h-32 overflow-hidden bg-[#F5EFE6]">
                    <img
                      src={r.image}
                      alt={r.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 bg-[#1C1917]/85 text-white text-[11px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 tabular-nums">
                      {r.rating} <FiStar size={10} className="fill-[#F97316] text-[#F97316]" />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-bold text-sm text-[#1C1917] line-clamp-1 group-hover:text-[#F97316]">
                      {r.name}
                    </h3>
                    <p className="text-xs text-[#78716C] line-clamp-1 mt-0.5">
                      {r.cuisine.split(',')[0]}
                    </p>
                    <p className="text-[11px] text-[#57534E] mt-2 font-medium tabular-nums">
                      {r.prepTime} · {r.deliveryFee || '₹29'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════
          3. EXPLORE CUISINES
      ══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1C1917] mb-5">
          Explore <span className="text-[#F97316]">Cuisines</span>
        </h2>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/menu?category=${encodeURIComponent(c.name)}`}
              className="bg-white border border-[#E6DFD3] hover:border-[#F97316] rounded-2xl py-4 px-2 flex flex-col items-center justify-center gap-2.5 group transition-all shadow-whisper hover:shadow-card"
            >
              <span className="text-3xl transition-transform duration-200 group-hover:scale-110">
                {c.icon}
              </span>
              <span className="text-xs font-medium text-[#1C1917] text-center">{c.name}</span>
            </Link>
          ))}

          <Link
            to="/menu"
            className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-2xl py-4 px-2 flex flex-col items-center justify-center gap-2.5 transition-colors shadow-sm"
          >
            <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <FiGrid size={17} />
            </span>
            <span className="text-xs font-semibold">View All</span>
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════
          4. CHEF'S SPECIALS + MEAL BUNDLES
      ══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chef's Specials */}
          <div className="lg:col-span-5 bg-[#F5EFE6] border border-[#E6DFD3] rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#1C1917] mb-4">
                <span className="text-[#F97316]">
                  <ChefHatIcon />
                </span>
                <h2 className="font-serif text-xl font-bold">Chef&apos;s Specials</h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center bg-white/70 border border-[#E6DFD3] rounded-2xl p-3.5">
                <div className="w-full sm:w-36 h-32 rounded-xl overflow-hidden shrink-0 bg-[#F5EFE6]">
                  <img
                    src={activeSpecial.image}
                    alt={activeSpecial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-bold text-base text-[#1C1917] mb-1">
                    {activeSpecial.name}
                  </h3>
                  <p className="text-xs text-[#78716C] mb-3 leading-relaxed">
                    {activeSpecial.desc}
                  </p>
                  <Link
                    to={`/product/${activeSpecial.id}`}
                    className="bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold rounded-xl px-4 py-2 inline-block transition-colors"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 mt-4">
              {CHEF_SPECIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSpecialIdx(idx)}
                  aria-label={`View chef special ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    specialIdx === idx ? 'w-5 bg-[#F97316]' : 'w-2 bg-[#D6CEC2]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Meal Bundles */}
          <div className="lg:col-span-7 bg-[#F5EFE6] border border-[#E6DFD3] rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <FiGift size={18} className="text-[#F97316]" />
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">Meal Bundles</h2>
                <span className="text-xs text-[#78716C] hidden sm:inline">
                  Save more with our handpicked combos.
                </span>
              </div>
              <Link
                to="/menu"
                className="text-xs font-semibold text-[#1C1917] hover:text-[#F97316] inline-flex items-center gap-1"
              >
                View all <FiChevronRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {MEAL_BUNDLES.map((b) => (
                <Link
                  key={b.name}
                  to="/menu"
                  className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden group hover:shadow-card transition-all"
                >
                  <div className="h-28 overflow-hidden bg-[#F5EFE6]">
                    <img
                      src={b.img}
                      alt={b.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#1C1917]">{b.name}</p>
                      <p className="text-[11px] text-[#78716C]">{b.sub}</p>
                    </div>
                    <span className="text-xs font-bold text-[#1C1917] tabular-nums">
                      {b.price}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          5. TRENDING DISHES
      ══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1C1917] mb-5">
          Trending <span className="text-[#F97316]">Dishes</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {loading
            ? Array(5)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="h-44 bg-white rounded-2xl border border-[#E6DFD3] animate-pulse" />
                ))
            : trendingDishes.map((dish) => (
                <Link
                  key={dish.id}
                  to={`/product/${dish.id}`}
                  className="bg-white border border-[#E6DFD3] rounded-2xl p-3 flex flex-col items-center text-center group hover:shadow-card-hover transition-all"
                >
                  <div className="w-28 h-24 rounded-2xl overflow-hidden mb-3 bg-[#F5EFE6]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 w-full mt-auto">
                    <span className="text-xs font-bold text-[#1C1917] line-clamp-1">
                      {dish.name}
                    </span>
                    <span className="text-[11px] font-semibold text-[#57534E] inline-flex items-center gap-0.5 shrink-0 tabular-nums">
                      {dish.rating || 4.5}
                      <FiStar size={10} className="fill-[#F97316] text-[#F97316]" />
                    </span>
                  </div>
                </Link>
              ))}

          {/* Craving something special CTA tile */}
          <Link
            to="/menu"
            className="bg-gradient-to-br from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white rounded-2xl p-5 flex flex-col justify-between transition-all shadow-sm"
          >
            <p className="font-serif text-lg font-bold leading-snug">
              Craving something special?
            </p>
            <span className="mt-4 bg-white text-[#EA580C] hover:bg-[#FFF7ED] text-xs font-bold rounded-xl px-3.5 py-2 inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm">
              <span>Explore More</span>
              <FiArrowRight size={13} />
            </span>
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════
          6. TRACK YOUR ORDER BANNER (ORANGE)
      ══════════════════════════════════════ */}
      <section id="track-order" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#C2410C] rounded-3xl overflow-hidden text-white p-6 sm:p-10 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Timeline */}
            <div className="lg:col-span-7">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-1">
                Track Your Order
              </h2>
              <p className="text-white/85 text-xs sm:text-sm mb-8">
                Real-time updates, right to your door.
              </p>

              <div className="relative">
                <div className="hidden sm:block absolute left-8 right-8 top-5 h-0.5 bg-white/30" />
                <div
                  className="hidden sm:block absolute left-8 top-5 h-0.5 bg-white transition-all duration-500"
                  style={{ width: `calc(${(activeStep / (ORDER_STEPS.length - 1)) * 100}% - 4rem)` }}
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                  {ORDER_STEPS.map((step, i) => {
                    const Icon = step.Icon;
                    const done = i <= activeStep;
                    const isCurrent = i === activeStep;
                    return (
                      <div key={step.label} className="flex flex-col items-start sm:items-center sm:text-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-2.5 transition-all ${
                            isCurrent
                              ? 'bg-[#1C1917] border-white text-white shadow-md scale-110'
                              : done
                              ? 'bg-white text-[#EA580C] border-white'
                              : 'bg-white/15 text-white/70 border-white/35'
                          }`}
                        >
                          <Icon size={17} />
                        </div>
                        <p className={`text-xs font-bold ${done ? 'text-white' : 'text-white/70'}`}>
                          {step.label}
                        </p>
                        <p className="text-[11px] text-white/75 mt-0.5 tabular-nums">{step.time}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Map Preview + Delivery Rider */}
            <div className="lg:col-span-5 flex items-center justify-center gap-4">
              <div className="hidden sm:flex flex-col items-center justify-center bg-white/15 border border-white/25 backdrop-blur-md rounded-2xl p-4">
                <span className="text-5xl mb-1" role="img" aria-label="Delivery scooter">
                  🛵
                </span>
                <span className="text-[11px] font-semibold text-white/95">En Route</span>
              </div>

              <div className="bg-white text-[#1C1917] rounded-2xl p-3.5 w-48 shadow-xl border-4 border-white/30">
                <div className="h-24 rounded-xl bg-[#FFF7ED] relative overflow-hidden p-2 flex flex-col justify-between">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 180 96" fill="none">
                    <path
                      d="M20 78 C55 72, 70 30, 115 35 C135 37, 150 20, 160 16"
                      stroke="#F97316"
                      strokeWidth="3"
                      strokeDasharray="4 4"
                    />
                    <circle cx="20" cy="78" r="5" fill="#1C1917" />
                    <circle cx="160" cy="16" r="5" fill="#EA580C" />
                  </svg>
                  <span className="relative z-10 self-end bg-white/95 text-[9px] font-bold text-[#EA580C] px-2 py-0.5 rounded-full shadow-sm">
                    Live GPS
                  </span>
                </div>
                <div className="mt-2.5 text-center">
                  <p className="text-[10px] text-[#78716C] font-medium">Arriving in</p>
                  <p className="text-lg font-extrabold text-[#1C1917]">15 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          7. WHAT OUR CUSTOMERS SAY + REFER & EARN
      ══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1C1917] mb-5">
          What Our <span className="text-[#F97316]">Customers Say</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-whisper flex flex-col justify-between"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#E6DFD3]"
                  />
                  <div>
                    <p className="font-bold text-sm text-[#1C1917]">{t.name}</p>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {Array(t.rating)
                        .fill(0)
                        .map((_, i) => (
                          <FiStar key={i} size={11} className="fill-[#F97316] text-[#F97316]" />
                        ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* Refer & Earn */}
          <div className="lg:col-span-3 bg-gradient-to-br from-[#F97316] to-[#C2410C] text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-serif text-xl font-bold mb-1">Refer &amp; Earn</h3>
              <p className="text-xs text-white/90 leading-relaxed mb-4">
                Invite friends and earn ₹100 credit!
              </p>
            </div>
            <div className="flex items-end justify-between gap-2 relative z-10">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.origin);
                  toast.success('Referral invite link copied!');
                }}
                className="bg-white text-[#EA580C] hover:bg-[#FFF7ED] font-bold text-xs rounded-xl px-4 py-2 transition-colors shadow-sm"
              >
                Invite Now
              </button>
              <span className="text-4xl select-none" aria-hidden="true">
                🎁
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          8. PROMOTIONAL OFFER BANNERS
      ══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Flat 20% Off (Orange) */}
          <div className="bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white rounded-2xl p-6 flex items-center justify-between gap-4 overflow-hidden shadow-sm">
            <div>
              <h3 className="font-serif text-xl font-bold mb-1">Flat 20% Off</h3>
              <p className="text-xs text-white/85 mb-3">On your first order</p>
              <button
                type="button"
                onClick={() => handleCopyCode('WELCOME20')}
                className="bg-white/20 hover:bg-white/30 border border-white/30 text-white text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors"
              >
                Use Code: <strong className="font-mono">WELCOME20</strong>
              </button>
            </div>
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=240&q=80"
              alt="Fresh salad bowl"
              className="w-20 h-20 rounded-full object-cover border-2 border-white/30 shrink-0"
            />
          </div>

          {/* Free Delivery */}
          <div className="bg-[#F5EFE6] border border-[#E6DFD3] rounded-2xl p-6 flex items-center justify-between gap-4 overflow-hidden shadow-whisper">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#F97316] mb-1">Free Delivery</h3>
              <p className="text-xs text-[#57534E] mb-3">On orders over ₹299</p>
              <button
                type="button"
                onClick={() => handleCopyCode('FREEDEL')}
                className="bg-white hover:bg-[#FFF7ED] border border-[#E6DFD3] text-[#1C1917] text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors"
              >
                Use Code: <strong className="font-mono text-[#F97316]">FREEDEL</strong>
              </button>
            </div>
            <span className="text-5xl shrink-0 select-none" aria-hidden="true">
              🛵
            </span>
          </div>

          {/* Weekend Special */}
          <div className="bg-[#1C1917] text-white rounded-2xl p-6 flex items-center justify-between gap-4 overflow-hidden shadow-sm">
            <div>
              <h3 className="font-serif text-xl font-bold mb-1">Weekend Special</h3>
              <p className="text-sm font-bold text-[#F97316] mb-1">Up to 30% Off</p>
              <p className="text-xs text-white/70">On selected restaurants</p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=240&q=80"
              alt="Wood-fired pizza"
              className="w-20 h-20 rounded-full object-cover border-2 border-white/20 shrink-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

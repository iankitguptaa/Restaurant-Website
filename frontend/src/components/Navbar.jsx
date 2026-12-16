import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  FiShoppingBag, FiUser, FiLogOut, FiMapPin,
  FiChevronDown, FiMenu, FiX, FiPackage, FiHeart, FiSearch
} from 'react-icons/fi';
import toast from 'react-hot-toast';

const CITIES = ['New Delhi, India', 'New York, USA', 'Mumbai, India', 'Bengaluru, India'];

export const BiteRouteLogoMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="22" fill="#F97316" />
    <path
      d="M24 10C18.2 10 13.5 14.7 13.5 20.5C13.5 28.4 24 38.5 24 38.5C24 38.5 34.5 28.4 34.5 20.5C34.5 14.7 29.8 10 24 10Z"
      fill="white"
      fillOpacity="0.18"
      stroke="white"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M20.5 15.5V22M18.5 15.5V19C18.5 20.1 19.4 21 20.5 21C21.6 21 22.5 20.1 22.5 19V15.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M27.5 15.5V25M27.5 15.5C28.9 15.5 29.5 16.8 29.5 18.5C29.5 19.8 28.8 20.7 27.5 21" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [selectedCity, setSelectedCity] = useState('New Delhi, India');
  const [cityOpen, setCityOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);
  const cityRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isLightTopPage =
    location.pathname === '/login' || location.pathname.startsWith('/product/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setUserDropdown(false);
      }
      if (cityRef.current && !cityRef.current.contains(e.target)) {
        setCityOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    setUserDropdown(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/menu' },
    { name: 'Offers', path: '/offers' },
    { name: 'Track Order', path: '/orders' },
    { name: 'About Us', path: '/about' },
  ];

  const glassSurfaceClass =
    scrolled || isLightTopPage
      ? 'bg-[#1C1410]/65 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.25)]'
      : 'bg-white/10 backdrop-blur-xl backdrop-saturate-150 border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.35)]';

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300">
      <div className={`max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 transition-all duration-300 ${glassSurfaceClass}`}>
        <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <BiteRouteLogoMark size={32} />
            <div>
              <span className="font-serif text-white font-bold text-lg sm:text-xl leading-none block">
                BiteRoute
              </span>
              <span className="text-white/70 text-[10px] leading-none block mt-0.5">
                Good food delivered
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-2 text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                  {active ? (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#F97316] rounded-full" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Liquid Glass Location Pill */}
            <div className="relative hidden md:block" ref={cityRef}>
              <button
                type="button"
                onClick={() => setCityOpen((prev) => !prev)}
                className="flex items-center gap-1.5 bg-white/90 hover:bg-white text-[#1C1917] text-xs font-medium rounded-full px-3.5 py-2 shadow-sm backdrop-blur-md transition-colors"
                aria-label="Select delivery location"
              >
                <FiMapPin size={13} className="text-[#F97316] shrink-0" />
                <span className="max-w-[125px] truncate">{selectedCity}</span>
                <FiChevronDown size={13} className="text-[#78716C]" />
              </button>

              {cityOpen ? (
                <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-2xl shadow-card-hover border border-[#E6DFD3] py-1.5 z-50">
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setSelectedCity(city);
                        setCityOpen(false);
                        toast.success(`Location set to ${city}`);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center justify-between transition-colors ${
                        selectedCity === city
                          ? 'bg-[#FFF7ED] text-[#F97316] font-semibold'
                          : 'text-[#1C1917] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                      ) : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* User Avatar / Dropdown */}
            <div className="relative" ref={dropRef}>
              <button
                type="button"
                onClick={() => setUserDropdown((prev) => !prev)}
                aria-label="Account menu"
                className="flex items-center gap-1.5 p-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white transition-colors backdrop-blur-md"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F97316]/80 flex items-center justify-center text-white text-xs font-bold">
                  {user ? user.name.charAt(0).toUpperCase() : <FiUser size={15} />}
                </div>
                {user ? (
                  <span className="hidden sm:block text-xs font-medium pr-2 text-white/95">
                    {user.name.split(' ')[0]}
                  </span>
                ) : null}
              </button>

              {userDropdown ? (
                <div className="absolute right-0 mt-2 w-52 bg-white/95 backdrop-blur-xl rounded-2xl shadow-card-hover border border-[#E6DFD3] overflow-hidden z-50">
                  {user ? (
                    <>
                      <div className="px-4 py-3 border-b border-[#E6DFD3]">
                        <p className="text-sm font-bold text-[#1C1917]">{user.name}</p>
                        <p className="text-xs text-[#78716C] truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#1C1917] hover:bg-[#FFF7ED] transition-colors"
                      >
                        <FiUser size={15} className="text-[#F97316]" /> My Profile
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#1C1917] hover:bg-[#FFF7ED] transition-colors"
                      >
                        <FiPackage size={15} className="text-[#F97316]" /> Track Orders
                      </Link>
                      <Link
                        to="/favorites"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#1C1917] hover:bg-[#FFF7ED] transition-colors"
                      >
                        <FiHeart size={15} className="text-[#F97316]" /> Favorites
                      </Link>
                      {user.role === 'admin' ? (
                        <Link
                          to="/admin"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#1C1917] hover:bg-[#FFF7ED] font-semibold transition-colors"
                        >
                          🛠 Admin Panel
                        </Link>
                      ) : null}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#EA580C] hover:bg-[#FFF7ED] transition-colors border-t border-[#E6DFD3]"
                      >
                        <FiLogOut size={15} /> Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setUserDropdown(false)}
                        className="block px-4 py-3 text-sm font-semibold text-[#1C1917] hover:bg-[#FFF7ED] transition-colors"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/login?mode=signup"
                        onClick={() => setUserDropdown(false)}
                        className="block px-4 py-3 text-sm text-[#78716C] hover:bg-[#FFF7ED] transition-colors border-t border-[#E6DFD3]"
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              ) : null}
            </div>

            {/* Cart Button */}
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-md"
            >
              <FiShoppingBag size={18} />
              {cartCount > 0 ? (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#F97316] text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums shadow-sm">
                  {cartCount}
                </span>
              ) : null}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="lg:hidden p-2 rounded-full bg-white/15 border border-white/20 text-white hover:bg-white/25 transition-colors"
            >
              {mobileMenuOpen ? <FiX size={19} /> : <FiMenu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen ? (
          <div className="lg:hidden pb-4 space-y-2 border-t border-white/15 pt-4">
            <form onSubmit={handleSearch} className="relative mb-3">
              <FiSearch size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search restaurants, dishes..."
                className="w-full bg-white/95 text-[#1C1917] placeholder-[#78716C] text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none"
              />
            </form>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-white bg-[#F97316]'
                    : 'text-white/85 hover:text-white hover:bg-white/15'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
};

export default Navbar;

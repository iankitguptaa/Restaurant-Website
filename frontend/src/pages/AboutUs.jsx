import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiAward, FiTruck, FiArrowRight } from 'react-icons/fi';

const AboutUs = () => {
  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>About Us — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-12 px-4 mb-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Good Food, Right When <span className="text-[#FDBA74]">You Want It</span>
          </h1>
          <p className="text-sm text-white/80 mt-2">
            Connecting food lovers with local kitchens crafted around freshness.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-[#E6DFD3] rounded-3xl p-8 md:p-10 space-y-8 shadow-whisper"
        >
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
              Our Story
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
              Fresh ingredients, authentic kitchens, reliable doorstep delivery.
            </h2>
            <p className="text-[15px] text-[#57534E] leading-relaxed">
              BiteRoute partners with beloved local chefs and specialty restaurants so you can
              enjoy restaurant-grade Mediterranean bowls, wood-fired pizzas, comforting curries,
              and artisan desserts right at your table.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#E6DFD3]">
            <div className="p-5 rounded-2xl bg-[#F5EFE6] border border-[#E6DFD3] space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F97316] flex items-center gap-1.5">
                <FiAward size={14} /> Partner Kitchens
              </span>
              <h3 className="font-bold text-[#1C1917]">Curated Local Favorites</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Every restaurant on BiteRoute meets rigorous hygiene, sourcing, and freshness
                standards.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F5EFE6] border border-[#E6DFD3] space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] flex items-center gap-1.5">
                <FiTruck size={14} /> Live Tracking
              </span>
              <h3 className="font-bold text-[#1C1917]">Fast &amp; Transparent</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Follow every step from kitchen prep to your doorstep with live ETAs.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E6DFD3] space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#1C1917]">
              Why Choose BiteRoute
            </h3>
            <ul className="space-y-2.5 text-sm text-[#57534E]">
              <li className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#F97316] shrink-0" size={16} /> 100% Sealed
                Eco-Thermal Packaging
              </li>
              <li className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#F97316] shrink-0" size={16} /> Honest Pricing &amp;
                Exclusive Meal Bundles
              </li>
              <li className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#F97316] shrink-0" size={16} /> Dedicated Support
                Team
              </li>
            </ul>
          </div>

          <div className="pt-2">
            <Link to="/menu" className="btn-primary">
              Explore Our Menu <FiArrowRight size={15} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;

import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaTiktok, FaApple, FaGooglePlay } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { BiteRouteLogoMark } from './Navbar';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#C2410C] via-[#EA580C] to-[#9A3412] text-white pt-14 pb-8 border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/20">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <BiteRouteLogoMark size={32} />
              <span className="font-serif text-white font-bold text-xl leading-none">
                BiteRoute
              </span>
            </Link>
            <p className="text-white/85 text-xs sm:text-sm leading-relaxed max-w-xs">
              Delicious meals from your favorite restaurants, delivered fast and fresh.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'Facebook', Icon: FaFacebookF, href: '#facebook' },
                { label: 'Instagram', Icon: FaInstagram, href: '#instagram' },
                { label: 'Twitter', Icon: FaTwitter, href: '#twitter' },
                { label: 'TikTok', Icon: FaTiktok, href: '#tiktok' },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/15 text-white hover:bg-white hover:text-[#EA580C] flex items-center justify-center transition-colors"
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-white">Company</h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-white/80">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Press</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-white">Support</h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-white/80">
              <li><Link to="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          {/* For Partners */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-white">For Partners</h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-white/80">
              <li><Link to="/contact" className="hover:text-white transition-colors">Partner With Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Restaurant Signup</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Delivery Jobs</Link></li>
            </ul>
          </div>

          {/* Download Our App */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-white">Download Our App</h4>
            <div className="space-y-2.5">
              <a
                href="#app-store"
                onClick={(e) => {
                  e.preventDefault();
                  toast.success('BiteRoute iOS App coming soon!');
                }}
                className="flex items-center gap-2.5 bg-[#7C2D12]/80 hover:bg-[#7C2D12] border border-white/20 rounded-xl px-3.5 py-2 transition-colors"
              >
                <FaApple size={19} className="text-white shrink-0" />
                <div>
                  <span className="block text-[9px] text-white/75 leading-none">Download on the</span>
                  <span className="block text-xs font-bold text-white leading-tight mt-0.5">App Store</span>
                </div>
              </a>

              <a
                href="#google-play"
                onClick={(e) => {
                  e.preventDefault();
                  toast.success('BiteRoute Android App coming soon!');
                }}
                className="flex items-center gap-2.5 bg-[#7C2D12]/80 hover:bg-[#7C2D12] border border-white/20 rounded-xl px-3.5 py-2 transition-colors"
              >
                <FaGooglePlay size={16} className="text-[#FDBA74] shrink-0" />
                <div>
                  <span className="block text-[9px] text-white/75 leading-none">GET IT ON</span>
                  <span className="block text-xs font-bold text-white leading-tight mt-0.5">Google Play</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-white/75">
          <p>© 2026 BiteRoute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

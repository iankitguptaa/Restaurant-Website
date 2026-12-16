import { useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { FiLock, FiMail, FiUser, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { BiteRouteLogoMark } from '../components/Navbar';

const Login = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isLogin = searchParams.get('mode') !== 'signup';
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        toast.success('Logged in successfully');
      } else {
        await register(formData.name, formData.email, formData.password);
        toast.success('Account created successfully');
      }
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[#FAF7F2] pt-28 pb-16 px-4">
      <Helmet>
        <title>{isLogin ? 'Login' : 'Sign Up'} — BiteRoute</title>
      </Helmet>

      <div className="max-w-md w-full bg-white border border-[#E6DFD3] rounded-3xl p-8 space-y-6 shadow-card">
        <div className="text-center space-y-2 border-b border-[#E6DFD3] pb-6">
          <div className="flex items-center justify-center gap-2 mb-1">
            <BiteRouteLogoMark size={32} />
            <span className="font-serif text-2xl font-bold text-[#1C1917]">BiteRoute</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#1C1917]">
            {isLogin ? 'Welcome Back' : 'Create Your Account'}
          </h1>
          <p className="text-xs text-[#78716C]">
            {isLogin
              ? 'Sign in to order and track your favorite meals.'
              : 'Join BiteRoute and get 20% off with WELCOME20.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin ? (
            <div>
              <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" size={15} />
                <input
                  type="text"
                  required
                  placeholder="Sophia Miller"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="geist-input w-full pl-10"
                />
              </div>
            </div>
          ) : null}

          <div>
            <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" size={15} />
              <input
                type="email"
                required
                placeholder="name@example.com"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="geist-input w-full pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" size={15} />
              <input
                type="password"
                required
                placeholder="••••••••"
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="geist-input w-full pl-10"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center !py-3 !mt-6"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
            ) : (
              <>
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                <FiArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-[#E6DFD3] text-center">
          <button
            type="button"
            onClick={() => setSearchParams(isLogin ? { mode: 'signup' } : {})}
            className="text-xs font-medium text-[#78716C] hover:text-[#F97316] transition-colors"
          >
            {isLogin ? "Don't have an account? Create one" : 'Already have an account? Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

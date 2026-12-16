import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! Our support team will reply soon.');
    e.target.reset();
  };

  return (
    <div className="pb-20 min-h-screen bg-[#FAF7F2]">
      <Helmet>
        <title>Contact Support — BiteRoute</title>
      </Helmet>

      <div className="bg-gradient-to-r from-[#1C1410] via-[#7C2D12] to-[#C2410C] pt-28 pb-12 px-4 mb-10">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Help &amp; <span className="text-[#FDBA74]">Support</span>
          </h1>
          <p className="text-sm text-white/80 mt-2">
            Have a question about an order or restaurant partnership? Reach out anytime.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 space-y-5 shadow-whisper">
              <h2 className="font-serif text-lg font-bold text-[#1C1917] pb-3 border-b border-[#E6DFD3]">
                Contact Details
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FFF7ED] text-[#F97316] flex items-center justify-center shrink-0">
                    <FiMapPin size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block text-[#1C1917]">Headquarters</span>
                    <p className="text-[#78716C] text-xs mt-0.5">
                      Connaught Place, New Delhi, 110001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center shrink-0">
                    <FiPhone size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block text-[#1C1917]">Support Line</span>
                    <p className="text-[#78716C] text-xs mt-0.5">+91 9990285721</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FFF7ED] text-[#F97316] flex items-center justify-center shrink-0">
                    <FiMail size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block text-[#1C1917]">Email</span>
                    <p className="text-[#78716C] text-xs mt-0.5">support@biteroute.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-2 h-64 overflow-hidden shadow-whisper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1703448496464!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BiteRoute Location Map"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-6 md:p-8 shadow-whisper">
              <h2 className="font-serif text-lg font-bold text-[#1C1917] pb-3 border-b border-[#E6DFD3] mb-6">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                    Your Name
                  </label>
                  <input required type="text" placeholder="Sophia Miller" className="geist-input w-full" />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="sophia@example.com"
                    className="geist-input w-full"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#57534E] block mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="geist-input w-full"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center !py-3">
                  <FiSend size={15} /> Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

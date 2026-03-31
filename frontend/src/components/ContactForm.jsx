import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useState } from 'react';

function ContactForm({ on_submit }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setSubmitted(true);
    if (typeof on_submit === 'function') {
      on_submit(formData);
    }
  };

  const SendIcon = Icons?.Send || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.Check;
  const UserIcon = Icons?.User || Icons.User;
  const MailIcon = Icons?.Mail || Icons.Mail;
  const MessageSquareIcon = Icons?.MessageSquare || Icons.HelpCircle;

  const containerVariants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md mx-auto rounded-2xl bg-white/70 backdrop-blur-xl shadow-2xl border border-white/60 px-8 py-14 flex flex-col items-center justify-center gap-6 z-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 14 }}
          className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center"
        >
          <CheckCircleIcon className="w-8 h-8 text-indigo-500" strokeWidth={1.8} />
        </motion.div>
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-neutral-800 font-jakarta tracking-tight">
            Message Sent!
          </h3>
          <p className="text-sm text-neutral-500 font-jakarta">
            Thank you for reaching out. I'll reply within 24 hours.
          </p>
        </div>
        <button
          onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
          className="mt-2 text-xs text-indigo-500 hover:text-indigo-700 font-jakarta font-medium transition-colors duration-200 underline underline-offset-4"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-md mx-auto rounded-2xl bg-white/70 backdrop-blur-xl shadow-2xl border border-white/60 px-8 py-10 flex flex-col z-20"
    >
      <motion.div
        variants={fieldVariants}
        custom={0}
        initial="hidden"
        animate="visible"
        className="mb-8"
      >
        <h2 className="text-2xl font-semibold text-neutral-800 font-jakarta tracking-tight">
          Contact Me
        </h2>
        <p className="text-sm text-neutral-500 font-jakarta mt-1.5 flex items-center gap-1.5">
          <Icons.Clock3 className="w-3.5 h-3.5 text-indigo-400" strokeWidth={2} />
          Replies within 24h
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <motion.div variants={fieldVariants} custom={1} initial="hidden" animate="visible" className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-semibold text-neutral-500 font-jakarta uppercase tracking-widest">
            Full Name
          </label>
          <div className="relative">
            <UserIcon
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none"
              strokeWidth={1.8}
            />
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Alex Mercer"
              value={formData.name}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-neutral-50/80 border ${
                errors.name ? 'border-red-300 focus:ring-red-300' : 'border-neutral-200/80 focus:ring-indigo-300'
              } text-sm text-neutral-800 font-jakarta placeholder-neutral-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-offset-0 focus:border-transparent transition-all duration-200`}
            />
          </div>
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-500 font-jakarta mt-0.5"
            >
              {errors.name}
            </motion.p>
          )}
        </motion.div>

        <motion.div variants={fieldVariants} custom={2} initial="hidden" animate="visible" className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-semibold text-neutral-500 font-jakarta uppercase tracking-widest">
            Email Address
          </label>
          <div className="relative">
            <MailIcon
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none"
              strokeWidth={1.8}
            />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="alex@studio.com"
              value={formData.email}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-neutral-50/80 border ${
                errors.email ? 'border-red-300 focus:ring-red-300' : 'border-neutral-200/80 focus:ring-indigo-300'
              } text-sm text-neutral-800 font-jakarta placeholder-neutral-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-offset-0 focus:border-transparent transition-all duration-200`}
            />
          </div>
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-500 font-jakarta mt-0.5"
            >
              {errors.email}
            </motion.p>
          )}
        </motion.div>

        <motion.div variants={fieldVariants} custom={3} initial="hidden" animate="visible" className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-xs font-semibold text-neutral-500 font-jakarta uppercase tracking-widest">
            Your Message
          </label>
          <div className="relative">
            <MessageSquareIcon
              className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400 pointer-events-none"
              strokeWidth={1.8}
            />
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-neutral-50/80 border ${
                errors.message ? 'border-red-300 focus:ring-red-300' : 'border-neutral-200/80 focus:ring-indigo-300'
              } text-sm text-neutral-800 font-jakarta placeholder-neutral-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-offset-0 focus:border-transparent transition-all duration-200 resize-none`}
            />
          </div>
          {errors.message && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-500 font-jakarta mt-0.5"
            >
              {errors.message}
            </motion.p>
          )}
        </motion.div>

        <motion.div variants={fieldVariants} custom={4} initial="hidden" animate="visible" className="pt-2">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.025, boxShadow: '0 0 24px 4px rgba(99,102,241,0.28)' }}
            whileTap={{ scale: 0.975 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="w-full flex items-center justify-center gap-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white font-jakarta font-semibold text-sm py-4 px-8 rounded-full shadow-lg shadow-indigo-200 transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                  className="block w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                />
                Sending...
              </>
            ) : (
              <>
                <SendIcon className="w-4 h-4" strokeWidth={2} />
                Send Message
              </>
            )}
          </motion.button>
        </motion.div>
      </form>
    </motion.div>
  );
}

export default ContactForm;

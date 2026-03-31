import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Services', href: '/#services' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header({
  logo_src,
  nav_links = defaultNavLinks,
  contact_button_label = 'Get In Touch',
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href, label) => {
    setActiveSection(label);
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      e.preventDefault();
      const id = href.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-[20px] shadow-xl shadow-slate-200/60 border-b border-white/40'
            : 'bg-white/30 backdrop-blur-[20px] border-b border-white/20'
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-20">

            <motion.a
              href="/"
              onClick={(e) => handleNavClick(e, '/', 'Home')}
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:shadow-indigo-300 transition-shadow duration-300">
                <span className="text-white text-sm font-bold font-jakarta tracking-tight">DS</span>
              </div>
              <span className="text-xl font-bold font-jakarta tracking-tight text-neutral-800 group-hover:text-indigo-600 transition-colors duration-300">
                designer<span className="text-indigo-500">.</span>showcase
              </span>
            </motion.a>

            <nav className="hidden lg:flex items-center gap-1">
              {nav_links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
                  className={`relative px-4 py-2 text-sm font-semibold font-jakarta uppercase tracking-widest transition-all duration-300 rounded-xl group ${
                    activeSection === link.label
                      ? 'text-indigo-600'
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span
                    className={`absolute inset-0 rounded-xl bg-indigo-50 transition-all duration-300 ${
                      activeSection === link.label
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                  {activeSection === link.label && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-500"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <motion.a
                href="/#contact"
                onClick={(e) => handleNavClick(e, '/#contact', 'Contact')}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
                whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(99,102,241,0.35)' }}
                whileTap={{ scale: 0.97 }}
                className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-sm font-semibold font-jakarta uppercase tracking-widest shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300"
              >
                {contact_button_label}
              </motion.a>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden flex items-center justify-center w-11 h-11 rounded-[14px] bg-white/60 backdrop-blur-sm border border-white/50 shadow-sm hover:bg-white/80 hover:shadow-md transition-all duration-200 text-neutral-700"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-20 left-0 right-0 z-40 bg-white/80 backdrop-blur-[24px] border-b border-white/40 shadow-2xl shadow-slate-200/80 lg:hidden"
          >
            <nav className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col gap-1">
              {nav_links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3, ease: 'easeOut' }}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold font-jakarta uppercase tracking-widest transition-all duration-200 ${
                    activeSection === link.label
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-neutral-600 hover:bg-slate-50 hover:text-neutral-900'
                  }`}
                >
                  {link.label}
                  {activeSection === link.label && (
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  )}
                </motion.a>
              ))}
              <motion.a
                href="/#contact"
                onClick={(e) => handleNavClick(e, '/#contact', 'Contact')}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: nav_links.length * 0.05 + 0.05, duration: 0.3 }}
                className="mt-4 flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-sm font-semibold font-jakarta uppercase tracking-widest shadow-lg shadow-indigo-200"
              >
                {contact_button_label}
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-20" />
    </>
  );
}
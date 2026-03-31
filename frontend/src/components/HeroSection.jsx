import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const float = {
  animate: {
    y: [0, -18, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
  },
};

const floatSlow = {
  animate: {
    y: [0, 14, 0],
    transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
  },
};

function HeroSection({ designer_name, subtitle, cta_label, profile_img }) {
  const resolvedName = designer_name || 'Aria Voss';
  const resolvedSubtitle =
    subtitle ||
    'Brand Identity · UI Design · Visual Storytelling — crafting experiences that convert and captivate.';
  const resolvedCta = cta_label || 'View Work';
  const resolvedImg = profile_img || null;

  const handleCta = () => {
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[650px] w-full flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-white py-32 px-8">

      <motion.div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-400/20 blur-[90px] z-0"
        variants={float}
        animate="animate"
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full bg-violet-300/20 blur-[80px] z-0"
        variants={floatSlow}
        animate="animate"
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-200/10 blur-[120px] z-0"
        variants={float}
        animate="animate"
      />

      <div className="relative z-10 max-w-screen-xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-16">

        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-8 flex-1">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-indigo-100 shadow-sm"
          >
            <Icons.Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-semibold font-jakarta text-indigo-600 tracking-wide uppercase">
              Available for Projects
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-6xl lg:text-7xl font-bold font-jakarta leading-[1.05] tracking-tight text-neutral-900"
          >
            {resolvedName.split(' ').map((word, idx) => (
              <span key={idx} className={idx % 2 === 1 ? 'bg-gradient-to-r from-indigo-500 via-indigo-400 to-violet-500 bg-clip-text text-transparent' : ''}>
                {word}{' '}
              </span>
            ))}
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-xl font-inter font-light text-neutral-500 max-w-[480px] leading-relaxed"
          >
            {resolvedSubtitle}
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleCta}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-indigo-600 text-white font-jakarta font-semibold text-base shadow-xl shadow-indigo-200 hover:shadow-indigo-300 hover:bg-indigo-500 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-indigo-400/30 to-violet-400/30 transition-transform duration-500 rounded-full" />
              <span className="relative z-10">{resolvedCta}</span>
              <Icons.ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-neutral-200 bg-white/70 backdrop-blur-sm text-neutral-700 font-jakarta font-medium text-base hover:border-indigo-300 hover:text-indigo-600 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <Icons.Mail className="w-5 h-5" />
              Get in Touch
            </button>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-8 pt-2"
          >
            {[
              { label: 'Projects', value: '120+' },
              { label: 'Clients', value: '80+' },
              { label: 'Awards', value: '14' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center md:items-start">
                <span className="text-2xl font-bold font-jakarta text-neutral-900">{stat.value}</span>
                <span className="text-sm font-inter text-neutral-400 tracking-wide">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative flex-shrink-0 flex items-center justify-center"
        >
          <motion.div
            variants={float}
            animate="animate"
            className="relative"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-400 to-violet-400 blur-2xl opacity-30 scale-105" />
            <div className="relative w-[300px] h-[300px] md:w-[320px] md:h-[320px] rounded-3xl overflow-hidden shadow-2xl border border-white/60 bg-white/30 backdrop-blur-sm">
              {resolvedImg ? (
                <img
                  src={resolvedImg}
                  alt={resolvedName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/320x320/e0e7ff/6366f1?text=AD';
                  }}
                />
              ) : (
                <img
                  src="https://placehold.co/320x320/e0e7ff/6366f1?text=AD"
                  alt={resolvedName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/320x320/e0e7ff/6366f1?text=AD';
                  }}
                />
              )}
            </div>

            <motion.div
              className="absolute -top-5 -right-5 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-indigo-100 px-4 py-3 flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Icons.Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-jakarta font-semibold text-neutral-800">Top Rated</span>
            </motion.div>

            <motion.div
              className="absolute -bottom-5 -left-5 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-indigo-100 px-4 py-3 flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Icons.Layers className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-jakarta font-semibold text-neutral-800">Brand · UI · Motion</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;

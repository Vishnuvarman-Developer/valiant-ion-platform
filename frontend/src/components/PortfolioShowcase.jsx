import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const tagColors = [
  'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30',
  'bg-violet-500/20 text-violet-300 border border-violet-500/30',
  'bg-sky-500/20 text-sky-300 border border-sky-500/30',
  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  'bg-rose-500/20 text-rose-300 border border-rose-500/30',
];

function PortfolioCard({ item, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      variants={cardVariants}
      className="group relative rounded-[20px] overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={`https://images.pexels.com/photos/16023919/pexels-photo-16023919.jpeg}`}
          alt={item.title}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/800x500/1e1b4b/6366f1?text=Project';
          }}
        />

        <AnimatePresence>
          {hovered && (
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="absolute inset-0 bg-gradient-to-t from-[#0f0c29]/90 via-[#302b63]/70 to-[#24243e]/50 backdrop-blur-sm flex flex-col items-center justify-center gap-4 px-6"
            >
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex flex-col items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition-colors duration-200 text-white text-sm font-semibold font-jakarta px-6 py-3 rounded-full shadow-lg shadow-indigo-900/40">
                  <Icons.Eye size={16} />
                  View Full Project
                </span>
                <span className="text-white/70 text-xs font-jakarta tracking-wide">
                  {item.category}
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-3 right-3">
          <span className="bg-black/40 backdrop-blur-sm border border-white/10 text-white/80 text-xs font-jakarta px-3 py-1 rounded-full">
            {item.year}
          </span>
        </div>
      </div>

      <div className="p-6 space-y-3">
        <h3 className="text-xl font-bold font-jakarta text-white tracking-tight leading-snug">
          {item.title}
        </h3>
        <p className="text-white/60 text-sm font-jakarta leading-relaxed line-clamp-2">
          {item.caption}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {item.tags.map((tag, tagIdx) => (
            <span
              key={tag}
              className={`text-xs font-jakarta font-medium px-3 py-1 rounded-full backdrop-blur-sm ${tagColors[tagIdx % tagColors.length]}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function PortfolioShowcase({ portfolio_items = [] }) {
  const sectionRef = useRef(null);

  const items = portfolio_items.length > 0 ? portfolio_items : [];

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-24 px-4 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c29] via-[#1a1740] to-[#24243e] -z-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-sky-600/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 space-y-4"
        >
          <span className="inline-flex items-center gap-2 text-indigo-400 text-sm font-semibold font-jakarta tracking-widest uppercase border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Icons.Layout size={14} />
            Selected Work
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-jakarta text-white tracking-tight leading-tight">
            Signature
            <span className="relative ml-3 inline-block">
              Projects
              <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 rounded-full" />
            </span>
          </h2>

          <p className="text-white/50 text-base md:text-lg font-jakarta max-w-xl mx-auto leading-relaxed">
            A curated selection of high-impact design work spanning brand identity, digital experiences, and visual storytelling.
          </p>
        </motion.div>

        <div className="w-full overflow-x-auto md:overflow-x-visible -mx-4 px-4 md:mx-0 md:px-0">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-w-[320px]"
          >
            {items.map((item, index) => (
              <PortfolioCard key={item.id || index} item={item} index={index} />
            ))}
          </motion.div>
        </div>

        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-16 h-16 rounded-[20px] bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center">
              <Icons.Package size={28} className="text-white/30" />
            </div>
            <p className="text-white/40 text-sm font-jakarta">
              No portfolio items available yet.
            </p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-14"
        >
          <button className="inline-flex items-center gap-3 bg-white/5 hover:bg-indigo-600 border border-white/10 hover:border-indigo-500 text-white/80 hover:text-white text-sm font-semibold font-jakarta px-8 py-4 rounded-full backdrop-blur-md shadow-lg hover:shadow-indigo-900/40 transition-all duration-300 group">
            <Icons.Grid size={16} className="group-hover:rotate-90 transition-transform duration-300" />
            Explore All Projects
            <Icons.ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default PortfolioShowcase;

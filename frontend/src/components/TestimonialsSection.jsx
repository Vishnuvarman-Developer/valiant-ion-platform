import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const CARD_VARIANTS = {
  enter: (dir) => ({
    x: dir > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SECTION_VARIANTS = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function TestimonialCard({ testimonial }) {
  return (
    <div className="relative flex flex-col justify-between h-full bg-white/60 backdrop-blur-xl border border-white/80 rounded-[20px] shadow-xl p-8 md:p-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-white/20 to-violet-50/40 rounded-[20px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-100/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
      <div className="relative z-10 flex flex-col gap-6 h-full">
        <div className="flex items-start gap-3">
          <Icons.Quote className="text-indigo-400 shrink-0 mt-1" size={22} strokeWidth={1.5} />
          <p className="font-playfair italic text-xl leading-relaxed text-neutral-700">
            {testimonial.quote}
          </p>
        </div>
        <div className="flex items-center gap-4 mt-auto pt-6 border-t border-indigo-100/60">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/56x56/e0e7ff/6366f1?text=?'; }}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-200 shrink-0 shadow-md"
          />
          <div className="flex flex-col">
            <span className="font-jakarta font-bold text-neutral-900 text-base leading-tight">
              {testimonial.name}
            </span>
            <span className="font-jakarta text-indigo-500 text-sm mt-0.5 font-medium">
              {testimonial.company}
            </span>
          </div>
          <div className="ml-auto flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icons.Star
                key={i}
                size={14}
                className={i < (testimonial.rating ?? 5) ? 'text-indigo-400 fill-indigo-400' : 'text-neutral-200 fill-neutral-200'}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection({ testimonials = [] }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = testimonials.length;
  const visibleCount = 2;

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const visibleIndices = total > 0
    ? Array.from({ length: visibleCount }, (_, i) => (current + i) % total)
    : [];

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <motion.section
      id="testimonials"
      className="relative w-full py-14 md:py-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={SECTION_VARIANTS}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50/50 to-violet-50/60 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-100/30 rounded-full blur-3xl translate-y-1/3 pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center mb-12 gap-3">
          <motion.span
            className="inline-flex items-center gap-2 bg-indigo-50/80 border border-indigo-100 text-indigo-600 font-jakarta text-sm font-semibold px-4 py-1.5 rounded-full backdrop-blur-sm"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Icons.MessageCircle size={14} strokeWidth={2} />
            Client Stories
          </motion.span>
          <motion.h2
            className="font-jakarta font-bold text-3xl md:text-4xl lg:text-5xl text-neutral-900 tracking-tight"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            What Clients Say
          </motion.h2>
          <motion.p
            className="font-jakarta text-neutral-500 text-base md:text-lg max-w-xl mt-1"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.26 }}
          >
            Real feedback from creative professionals who trusted my work to elevate their brands.
          </motion.p>
        </div>

        <div className="relative flex items-center gap-4 md:gap-6">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="shrink-0 flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/70 backdrop-blur-md border border-white/90 shadow-lg text-indigo-600 hover:bg-indigo-50/80 hover:border-indigo-200 hover:shadow-indigo-100/60 hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <Icons.ChevronLeft size={20} strokeWidth={2} />
          </button>

          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="popLayout" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={CARD_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6"
              >
                {visibleIndices.map((idx, pos) => (
                  <div
                    key={`${idx}-${pos}`}
                    className={pos === 1 ? 'hidden lg:block' : 'block'}
                  >
                    <TestimonialCard testimonial={testimonials[idx]} />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="shrink-0 flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/70 backdrop-blur-md border border-white/90 shadow-lg text-indigo-600 hover:bg-indigo-50/80 hover:border-indigo-200 hover:shadow-indigo-100/60 hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <Icons.ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > current ? 1 : -1);
                setCurrent(idx);
              }}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                idx === current
                  ? 'w-7 h-2.5 bg-indigo-500 shadow-md shadow-indigo-200'
                  : 'w-2.5 h-2.5 bg-indigo-200 hover:bg-indigo-300'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default TestimonialsSection;

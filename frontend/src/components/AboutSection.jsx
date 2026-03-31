import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultBio = {
  headline: 'Crafting Visual Stories That Convert',
  subheadline: 'Senior Graphic Designer & Brand Strategist',
  description:
    'I translate complex brand visions into compelling visual identities. With a sharp eye for composition, color theory, and typographic rhythm, I help startups and established brands communicate with clarity, elegance, and purpose. Every pixel is intentional — every choice, deliberate.',
  accent:
    'Design is not decoration. It is the language of intention.',
};

const defaultStats = [
  { icon: 'CalendarDays', label: 'Years of Experience', value: '8+' },
  { icon: 'Users', label: 'Happy Clients', value: '120+' },
  { icon: 'Package', label: 'Projects Delivered', value: '340+' },
  { icon: 'Award', label: 'Design Awards', value: '14' },
];

const defaultSignatureImg = 'https://placehold.co/480x560/e2e8f0/64748b?text=Designer';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function StatCard({ stat, index }) {
  const IconComponent = Icons?.[stat.icon] || Icons.HelpCircle;
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeUp}
      whileHover={{ scale: 1.03, boxShadow: '0 8px 40px 0 rgba(99,102,241,0.13)' }}
      className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/70 shadow-md p-6 transition-all duration-300 cursor-default"
    >
      <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100">
        <IconComponent className="w-5 h-5 text-indigo-500" strokeWidth={1.8} />
      </div>
      <span className="text-3xl font-bold font-jakarta text-[#262626] tracking-tight leading-none">
        {stat.value}
      </span>
      <span className="text-sm font-inter text-slate-500 text-center leading-snug">
        {stat.label}
      </span>
    </motion.div>
  );
}

function AboutSection({ bio = defaultBio, stats = defaultStats, signature_img = defaultSignatureImg }) {
  const resolvedBio = { ...defaultBio, ...bio };
  const resolvedStats = stats && stats.length > 0 ? stats : defaultStats;
  const resolvedImg = signature_img || defaultSignatureImg;

  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/60"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="absolute -bottom-20 right-0 w-[360px] h-[360px] rounded-full bg-violet-100/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-white/20 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 xl:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center text-center gap-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold font-jakarta tracking-widest text-indigo-500 uppercase border border-indigo-100 bg-indigo-50/80 backdrop-blur-sm rounded-full px-4 py-1.5">
            <Icons.Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-jakarta text-[#262626] leading-tight max-w-2xl">
            {resolvedBio.headline}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-md p-8 flex flex-col gap-6 h-full"
          >
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-semibold font-jakarta tracking-widest text-indigo-400 uppercase">
                Background
              </p>
              <h3 className="text-xl font-bold font-jakarta text-[#262626] leading-snug">
                {resolvedBio.subheadline}
              </h3>
            </div>
            <p className="font-inter text-base md:text-lg text-slate-600 leading-relaxed">
              {resolvedBio.description}
            </p>
            <div className="mt-auto pt-4 border-t border-slate-100">
              <p className="font-jakarta text-base font-semibold text-indigo-500 leading-snug italic">
                &ldquo;{resolvedBio.accent}&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="flex flex-col gap-5 h-full"
          >
            <div className="grid grid-cols-2 gap-4 flex-1">
              {resolvedStats.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} index={i + 2} />
              ))}
            </div>
            <motion.div
              custom={6}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 p-px shadow-lg"
            >
              <div className="rounded-2xl bg-white/90 backdrop-blur-xl px-7 py-5 flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 shrink-0">
                  <Icons.Zap className="w-5 h-5 text-indigo-500" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-semibold font-jakarta tracking-widest text-indigo-400 uppercase mb-0.5">
                    Currently Open To
                  </p>
                  <p className="text-base font-bold font-jakarta text-[#262626]">
                    Freelance & Collaborations
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative rounded-2xl overflow-hidden shadow-xl border border-white/80 group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/60 via-transparent to-transparent z-10 pointer-events-none" />
            <img
              src={resolvedImg}
              alt="Designer signature portrait"
              className="w-full h-full object-cover min-h-[380px] lg:min-h-[460px] transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/480x560/e2e8f0/64748b?text=Designer';
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/80 backdrop-blur-md border border-white/70 shadow-md px-4 py-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-sm font-semibold font-jakarta text-[#262626]">
                  Available for new projects
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

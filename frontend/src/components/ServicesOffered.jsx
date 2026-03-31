import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const serviceData = [
  {
    id: 1,
    icon: 'Layers',
    title: 'Brand Identity',
    gradient: 'from-indigo-50 via-blue-50 to-violet-50',
    accent: 'bg-indigo-100 text-indigo-600',
    features: [
      'Logo design & mark creation',
      'Brand guidelines & style guide',
      'Typography & color systems',
      'Brand collateral design',
    ],
  },
  {
    id: 2,
    icon: 'Monitor',
    title: 'UI/UX Design',
    gradient: 'from-sky-50 via-cyan-50 to-teal-50',
    accent: 'bg-sky-100 text-sky-600',
    features: [
      'Wireframing & prototyping',
      'Responsive web design',
      'Mobile app interfaces',
      'Design system creation',
    ],
  },
  {
    id: 3,
    icon: 'PenTool',
    title: 'Print & Editorial',
    gradient: 'from-rose-50 via-pink-50 to-fuchsia-50',
    accent: 'bg-rose-100 text-rose-600',
    features: [
      'Magazine & book layouts',
      'Poster & flyer design',
      'Packaging design',
      'Annual report design',
    ],
  },
  {
    id: 4,
    icon: 'Play',
    title: 'Motion & Digital',
    gradient: 'from-amber-50 via-orange-50 to-yellow-50',
    accent: 'bg-amber-100 text-amber-600',
    features: [
      'Animated social content',
      'Motion graphics & reels',
      'Digital ad campaigns',
      'Video intro & outros',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48, rotateX: 8 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceCard({ service }) {
  const IconComponent = Icons?.[service.icon] || Icons.HelpCircle;
  const CheckIcon = Icons?.Check || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -6,
        boxShadow:
          '0 24px 64px -12px rgba(99,102,241,0.18), 0 8px 24px -4px rgba(99,102,241,0.10)',
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      className={`relative rounded-2xl bg-gradient-to-br ${service.gradient} border border-white/80 shadow-xl p-8 min-h-56 flex flex-col gap-6 overflow-hidden z-10 cursor-default`}
    >
      <div className="absolute inset-0 rounded-2xl bg-white/40 backdrop-blur-sm pointer-events-none" />

      <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/20 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-5">
        <div
          className={`w-14 h-14 rounded-full ${service.accent} flex items-center justify-center shadow-md`}
        >
          <IconComponent size={24} strokeWidth={1.75} />
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-gray-900 font-jakarta text-center">
          {service.title}
        </h3>
      </div>

      <ul className="relative z-10 flex flex-col gap-3">
        {service.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="flex-shrink-0 mt-0.5">
              <CheckIcon
                size={15}
                strokeWidth={2.5}
                className="text-indigo-500"
              />
            </span>
            <span className="text-sm text-gray-600 font-jakarta leading-snug">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function ServicesOffered({ services }) {
  const displayServices = Array.isArray(services) && services.length > 0
    ? services
    : serviceData;

  return (
    <section
      id="services"
      className="relative w-full py-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-indigo-50/60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-violet-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={headingVariants}
          className="flex flex-col items-center gap-4 mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-600 font-jakarta">
            What I Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-indigo-600 uppercase font-jakarta text-center">
            Services
          </h2>
          <p className="text-base text-gray-500 font-jakarta max-w-xl text-center leading-relaxed">
            Crafting memorable visual experiences — from concept to delivery,
            every detail refined to perfection.
          </p>
          <div className="w-12 h-1 rounded-full bg-indigo-500 mt-1" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {displayServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

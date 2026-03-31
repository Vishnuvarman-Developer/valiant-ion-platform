import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsToolsSection from '../components/SkillsToolsSection';
import Footer from '../components/Footer';

const PortfolioShowcase = lazy(() => import('../components/PortfolioShowcase'));
const ServicesOffered = lazy(() => import('../components/ServicesOffered'));
const TestimonialsSection = lazy(() => import('../components/TestimonialsSection'));
const ContactForm = lazy(() => import('../components/ContactForm'));

const PORTFOLIO_TAGS = [
  ['Brand Identity', 'Visual Design', 'Strategy'],
  ['UI/UX', 'Prototyping', 'Figma'],
  ['Motion', 'After Effects', 'Digital'],
  ['Print', 'Editorial', 'Typography'],
  ['Packaging', 'Branding', 'Illustration'],
  ['Art Direction', 'Photography', 'Styling'],
];

const PORTFOLIO_CATEGORIES = [
  'Brand Identity',
  'UI/UX Design',
  'Motion Graphics',
  'Print & Editorial',
  'Packaging',
  'Art Direction',
];

const PORTFOLIO_TITLES = [
  'Luminary Studios Rebrand',
  'Arkos App Interface',
  'Velvet Editorial Motion',
  'Noir Press Annual Report',
  'Botanica Packaging Series',
  'Crestwood Art Direction',
];

const PORTFOLIO_CAPTIONS = [
  'A full brand overhaul for a creative production house, including logo system, palette, and collateral.',
  'End-to-end UI/UX design for a productivity platform, from wireframes to high-fidelity prototypes.',
  'Cinematic motion graphics for a luxury fashion editorial campaign across digital channels.',
  'Typographic-led annual report design blending editorial clarity with bold visual hierarchy.',
  'Sustainable packaging line for an organic botanicals brand — earthy, tactile, and refined.',
  'Visual art direction for a high-end residential real estate brand launch campaign.',
];

const PORTFOLIO_YEARS = ['2024', '2024', '2023', '2023', '2024', '2023'];

const PORTFOLIO_IMAGES = [
  'https://images.pexels.com/photos/26576975/pexels-photo-26576975.jpeg',
  'https://images.pexels.com/photos/6406691/pexels-photo-6406691.jpeg',
  'https://images.pexels.com/photos/25630340/pexels-photo-25630340.jpeg',
  'https://images.pexels.com/photos/4271615/pexels-photo-4271615.jpeg',
  'https://images.pexels.com/photos/4841522/pexels-photo-4841522.jpeg',
  'https://images.pexels.com/photos/19217223/pexels-photo-19217223.jpeg',
];

const TESTIMONIAL_QUOTES = [
  'Working with this designer transformed our entire brand presence. The visual language created was elegant, strategic, and unmistakably ours.',
  'Every deliverable exceeded our expectations. The attention to typographic detail and color harmony was extraordinary.',
  'From first brief to final file, the process was seamless. The designs speak for themselves — refined, bold, and purposeful.',
  'Our product launch campaign generated a 3x increase in engagement. The visual identity was a key differentiator.',
  'The packaging designs elevated our product to premium shelf status overnight. A truly gifted visual thinker.',
];

const TESTIMONIAL_NAMES = [
  'Sophia Elliot',
  'Marcus Chen',
  'Isabelle Fontaine',
  'Raj Patel',
  'Cleo Harrington',
];

const TESTIMONIAL_COMPANIES = [
  'Luminary Studios',
  'Arkos Technologies',
  'Velvet Magazine',
  'Crestwood Ventures',
  'Botanica Collective',
];

function generatePortfolioItems() {
  return PORTFOLIO_TITLES.map((title, i) => ({
    id: `portfolio-${i + 1}`,
    title,
    caption: PORTFOLIO_CAPTIONS[i],
    category: PORTFOLIO_CATEGORIES[i],
    tags: PORTFOLIO_TAGS[i],
    year: PORTFOLIO_YEARS[i],
    image: PORTFOLIO_IMAGES[i],
  }));
}

function generateTestimonials() {
  return TESTIMONIAL_NAMES.map((name, i) => ({
    id: `testimonial-${i + 1}`,
    quote: TESTIMONIAL_QUOTES[i],
    name,
    company: TESTIMONIAL_COMPANIES[i],
    avatar: `https://placehold.co/56x56/e0e7ff/6366f1?text=${name.charAt(0)}`,
    rating: 5,
  }));
}

const sectionFadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

function ContactSectionWrapper() {
  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-indigo-100/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-violet-100/30 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={sectionFadeUp}
          className="flex flex-col items-center text-center gap-4 mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-indigo-50/80 border border-indigo-100 text-indigo-600 font-jakarta text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase">
            <Icons.Mail size={13} strokeWidth={2} />
            Let&apos;s Collaborate
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-jakarta text-neutral-900 tracking-tight leading-tight">
            Start a{' '}
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Project
            </span>
          </h2>
          <p className="text-base md:text-lg text-neutral-500 font-jakarta max-w-lg leading-relaxed">
            Have a vision that needs a visual voice? Let&apos;s bring it to life — reach out and let&apos;s talk.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={sectionFadeUp}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-lg p-8 flex flex-col gap-5">
              <h3 className="text-xl font-bold font-jakarta text-neutral-900 tracking-tight">
                Get in Touch
              </h3>
              <p className="text-sm font-jakarta text-neutral-500 leading-relaxed">
                Available for freelance projects, brand collaborations, and creative partnerships globally.
              </p>
              <div className="flex flex-col gap-4 pt-2">
                {[
                  { icon: 'Mail', label: 'Email', value: 'hello@ariadesign.co' },
                  { icon: 'MapPin', label: 'Location', value: 'Berlin, DE / Remote' },
                  { icon: 'Clock', label: 'Response Time', value: 'Within 24 hours' },
                ].map((item) => {
                  const IconComp = Icons?.[item.icon] || Icons.HelpCircle;
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 shrink-0">
                        <IconComp size={15} className="text-indigo-500" strokeWidth={1.8} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-jakarta font-semibold text-neutral-400 uppercase tracking-widest">
                          {item.label}
                        </span>
                        <span className="text-sm font-jakarta font-medium text-neutral-700">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-8 flex flex-col gap-4 shadow-xl shadow-indigo-200/50">
              <Icons.Sparkles size={22} className="text-white/80" strokeWidth={1.6} />
              <h3 className="text-lg font-bold font-jakarta text-white leading-snug">
                Ready to create something remarkable?
              </h3>
              <p className="text-sm font-jakarta text-white/70 leading-relaxed">
                Premium design work for brands that want to stand out. Let&apos;s talk about your vision.
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-jakarta font-semibold text-white/90">
                  Currently accepting projects
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={sectionFadeUp}
            className="lg:col-span-3"
          >
            <Suspense fallback={
              <div className="w-full h-96 rounded-2xl bg-white/50 backdrop-blur-md border border-white/60 animate-pulse" />
            }>
              <ContactForm />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SectionDivider() {
  return (
    <div className="max-w-screen-xl mx-auto px-6 md:px-10">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent" />
    </div>
  );
}

function Home() {
  const [portfolioItems] = useState(() => generatePortfolioItems());
  const [testimonials] = useState(() => generateTestimonials());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-white font-jakarta overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-violet-50/40 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-sky-50/30 blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header
          contact_button_label="Hire Me"
        />

        <main className="flex flex-col pb-24">
          <HeroSection
            designer_name="Aria Voss"
            subtitle="Brand Identity · UI Design · Visual Storytelling — crafting experiences that convert and captivate."
            cta_label="View Work"
          />

          <SectionDivider />

          <AboutSection
            bio={{
              headline: 'Crafting Visual Stories That Convert',
              subheadline: 'Senior Graphic Designer & Brand Strategist',
              description:
                'I translate complex brand visions into compelling visual identities. With a sharp eye for composition, color theory, and typographic rhythm, I help startups and established brands communicate with clarity, elegance, and purpose. Every pixel is intentional — every choice, deliberate.',
              accent: 'Design is not decoration. It is the language of intention.',
            }}
            stats={[
              { icon: 'CalendarDays', label: 'Years of Experience', value: '8+' },
              { icon: 'Users', label: 'Happy Clients', value: '120+' },
              { icon: 'Package', label: 'Projects Delivered', value: '340+' },
              { icon: 'Award', label: 'Design Awards', value: '14' },
            ]}
            signature_img="https://placehold.co/480x560/e2e8f0/64748b?text=Aria+Voss"
          />

          <SectionDivider />

          <SkillsToolsSection
            skills={[
              { label: 'Brand Identity', icon: 'Layers' },
              { label: 'UI / UX Design', icon: 'Layout' },
              { label: 'Motion Graphics', icon: 'Play' },
              { label: 'Typography', icon: 'Type' },
              { label: 'Illustration', icon: 'PenTool' },
              { label: 'Art Direction', icon: 'Star' },
              { label: 'Print Design', icon: 'FileText' },
              { label: 'Packaging', icon: 'Package' },
            ]}
            tools={[
              { label: 'Figma', icon: 'Figma' },
              { label: 'Illustrator', icon: 'PenTool' },
              { label: 'Photoshop', icon: 'Image' },
              { label: 'After Effects', icon: 'Film' },
              { label: 'Blender', icon: 'Box' },
              { label: 'Procreate', icon: 'Edit3' },
              { label: 'Premiere', icon: 'Video' },
              { label: 'Spline', icon: 'Globe' },
            ]}
          />

          <SectionDivider />

          <Suspense fallback={
            <div className="w-full min-h-[600px] bg-gradient-to-br from-[#0f0c29] via-[#1a1740] to-[#24243e] flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-indigo-500/40 border-t-indigo-400 animate-spin" />
                <span className="text-white/40 text-sm font-jakarta">Loading portfolio...</span>
              </div>
            </div>
          }>
            <PortfolioShowcase portfolio_items={portfolioItems} />
          </Suspense>

          <SectionDivider />

          <Suspense fallback={
            <div className="w-full min-h-[400px] bg-gradient-to-br from-slate-50 via-white to-indigo-50/60 animate-pulse" />
          }>
            <ServicesOffered />
          </Suspense>

          <SectionDivider />

          <Suspense fallback={
            <div className="w-full min-h-[320px] bg-gradient-to-br from-slate-50 via-indigo-50/50 to-violet-50/60 animate-pulse" />
          }>
            <TestimonialsSection testimonials={testimonials} />
          </Suspense>

          <SectionDivider />

          <ContactSectionWrapper />
        </main>

        <Footer
          year={new Date().getFullYear()}
          designer_name="Aria Voss"
          social_links={[
            { platform: 'linkedin', url: 'https://linkedin.com', icon: 'Linkedin' },
            { platform: 'instagram', url: 'https://instagram.com', icon: 'Instagram' },
            { platform: 'dribbble', url: 'https://dribbble.com', icon: 'Dribbble' },
            { platform: 'behance', url: 'https://behance.net', icon: 'Globe' },
          ]}
        />
      </div>
    </div>
  );
}

export default Home;

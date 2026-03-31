import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const defaultSkills = [
  { label: 'Brand Identity', icon: 'Layers' },
  { label: 'UI / UX Design', icon: 'Layout' },
  { label: 'Motion Graphics', icon: 'Play' },
  { label: 'Typography', icon: 'Type' },
  { label: 'Illustration', icon: 'PenTool' },
  { label: 'Art Direction', icon: 'Star' },
  { label: 'Print Design', icon: 'FileText' },
  { label: 'Packaging', icon: 'Package' },
];

const defaultTools = [
  { label: 'Figma', icon: 'Figma' },
  { label: 'Illustrator', icon: 'PenTool' },
  { label: 'Photoshop', icon: 'Image' },
  { label: 'After Effects', icon: 'Film' },
  { label: 'Blender', icon: 'Box' },
  { label: 'Procreate', icon: 'Edit3' },
  { label: 'Premiere', icon: 'Video' },
  { label: 'Spline', icon: 'Globe' },
];

function SkillChip({ skill, index }) {
  const IconComp = Icons?.[skill.icon] || Icons.HelpCircle;
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ scale: 1.04, y: -2 }}
      className="group flex items-center gap-2.5 rounded-full px-5 py-2.5 bg-white/60 backdrop-blur-sm border border-indigo-100 shadow-sm hover:shadow-indigo-200/60 hover:shadow-md hover:border-indigo-300 transition-all duration-300 cursor-default"
    >
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-white flex-shrink-0">
        <IconComp size={13} strokeWidth={2.2} />
      </span>
      <span className="text-sm font-semibold text-neutral-700 group-hover:text-indigo-700 transition-colors duration-200 font-jakarta whitespace-nowrap">
        {skill.label}
      </span>
    </motion.div>
  );
}

function ToolCard({ tool, index }) {
  const IconComp = Icons?.[tool.icon] || Icons.HelpCircle;
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ scale: 1.06, y: -4 }}
      className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/80 shadow-sm hover:shadow-lg hover:shadow-indigo-100/70 hover:bg-white/80 hover:border-indigo-200/60 transition-all duration-300 cursor-default"
    >
      <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-neutral-100 group-hover:bg-indigo-50 transition-colors duration-300">
        <IconComp
          size={26}
          strokeWidth={1.6}
          className="text-neutral-500 group-hover:text-indigo-600 transition-colors duration-300"
        />
      </span>
      <span className="text-xs font-semibold text-neutral-500 group-hover:text-indigo-600 transition-colors duration-300 font-jakarta tracking-wide">
        {tool.label}
      </span>
    </motion.div>
  );
}

function SkillsToolsSection({ skills = defaultSkills, tools = defaultTools }) {
  return (
    <section
      id="skills"
      className="relative w-full py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-white"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-indigo-100/50 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-violet-100/40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase font-jakarta mb-3">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 font-jakarta leading-tight">
            Tools &{' '}
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-neutral-500 font-jakarta max-w-xl leading-relaxed">
            A curated set of disciplines and industry-standard tools honed over years of client work and creative exploration.
          </p>
        </motion.div>

        <div className="rounded-[20px] bg-white/40 backdrop-blur-md border border-white/70 shadow-xl shadow-indigo-100/40 p-8 md:p-10 space-y-12 min-h-60">

          <div>
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="text-xs font-bold tracking-[0.18em] text-neutral-400 uppercase font-jakarta mb-5"
            >
              Core Skills
            </motion.p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <SkillChip key={skill.label} skill={skill} index={i} />
              ))}
            </div>
          </div>

          <div className="border-t border-indigo-100/60 pt-10">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.1 }}
              className="text-xs font-bold tracking-[0.18em] text-neutral-400 uppercase font-jakarta mb-5"
            >
              Tools & Software
            </motion.p>
            <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-4 overflow-x-auto pb-1">
              {tools.map((tool, i) => (
                <ToolCard key={tool.label} tool={tool} index={i} />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default SkillsToolsSection;

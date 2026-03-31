import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const defaultSocialLinks = [
  { platform: 'linkedin', url: 'https://linkedin.com', icon: 'Linkedin' },
  { platform: 'instagram', url: 'https://instagram.com', icon: 'Instagram' },
];

function Footer({ year = new Date().getFullYear(), designer_name = 'Alex Mercer', social_links = defaultSocialLinks }) {
  const socialItems = Array.isArray(social_links) && social_links.length > 0 ? social_links : defaultSocialLinks;

  const getSocialIcon = (platform, iconName) => {
    if (iconName && Icons?.[iconName]) {
      return Icons[iconName];
    }
    const platformMap = {
      linkedin: 'Linkedin',
      instagram: 'Instagram',
      behance: 'Globe',
      twitter: 'Twitter',
      github: 'Github',
      dribbble: 'Dribbble',
    };
    const mapped = platformMap?.[platform?.toLowerCase()] || 'Link';
    return Icons?.[mapped] || Icons.Link;
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30">
      <div className="mx-4 mb-4 rounded-[20px] border border-[#dfdfdf] bg-white/70 backdrop-blur-xl shadow-xl">
        <div className="max-w-screen-xl mx-auto px-6 py-4">
          <div className="flex flex-row items-center justify-between gap-4">

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex items-center gap-3"
            >
              <span className="font-jakarta text-base font-bold tracking-tight text-[#262626]">
                designer<span className="text-indigo-500">.</span>
              </span>
              <span className="hidden sm:block w-px h-4 bg-[#dfdfdf]" />
              <span className="hidden sm:block font-inter text-xs text-neutral-400 tracking-wide">
                &copy; {year} {designer_name}. All rights reserved.
              </span>
              <span className="sm:hidden font-inter text-xs text-neutral-400">
                &copy; {year}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
              className="flex items-center gap-2"
            >
              {socialItems.map((item, index) => {
                const IconComponent = getSocialIcon(item.platform, item.icon);
                const label = item.platform
                  ? item.platform.charAt(0).toUpperCase() + item.platform.slice(1)
                  : 'Social';

                return (
                  <motion.a
                    key={item.platform || index}
                    href={item.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="group flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 border border-[#dfdfdf] text-neutral-500 transition-all duration-200 hover:bg-indigo-500 hover:border-indigo-500 hover:text-white hover:shadow-md hover:shadow-indigo-200"
                  >
                    {IconComponent && (
                      <IconComponent
                        size={14}
                        strokeWidth={1.8}
                        className="transition-colors duration-200"
                      />
                    )}
                  </motion.a>
                );
              })}
            </motion.div>

          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

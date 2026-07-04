import { motion } from 'framer-motion';
import { features } from '../data/mockData';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function FeaturesSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#0a0a1a] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(123,31,162,0.08)_0%,_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-widest mb-4 block">
            Fonctionnalites
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Une experience de jeu{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              complete
            </span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-base sm:text-lg">
            Tout ce dont vous avez besoin pour jouer, progresser et dominer les classements.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-[#40E0D0]/30 transition-colors overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#7B1FA2]/0 to-[#007BFF]/0 group-hover:from-[#7B1FA2]/10 group-hover:to-[#007BFF]/5 transition-all duration-500" />

              <div className="relative">
                <div className="flex items-end gap-2 mb-4">
                  <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                    {feature.stat}
                  </span>
                  <span className="text-xs text-white/40 pb-1">{feature.statLabel}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#40E0D0] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

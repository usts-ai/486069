import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gameModes } from '../data/mockData';

export default function GameModesSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="modes" className="relative py-20 sm:py-28 bg-[#0d0d24] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7B1FA2]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#007BFF] text-sm font-semibold uppercase tracking-widest mb-4 block">
            Modes de jeu
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Solo ou multijoueur,{' '}
            <span className="text-[#40E0D0]">a vous de choisir</span>
          </h2>
        </motion.div>

        <div className="flex justify-center gap-2 sm:gap-4 mb-10">
          {gameModes.map((mode, i) => (
            <motion.button
              key={mode.id}
              type="button"
              onClick={() => setActive(i)}
              whileTap={{ scale: 0.95 }}
              className={`relative px-5 sm:px-8 py-3 rounded-2xl text-sm sm:text-base font-semibold transition-colors ${
                active === i ? 'text-white' : 'text-white/50 hover:text-white/80'
              }`}
            >
              {active === i && (
                <motion.div
                  layoutId="modeTab"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#7B1FA2] to-[#007BFF]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{mode.title}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <div className="relative order-2 lg:order-1">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              >
                <img
                  src={gameModes[active].image}
                  alt={gameModes[active].title}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${gameModes[active].color} opacity-40 mix-blend-overlay`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d24] via-transparent to-transparent" />
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute -top-4 -right-4 sm:-right-6 px-4 py-2 rounded-xl bg-[#0a0a1a]/90 border border-white/10 backdrop-blur-xl"
              >
                <span className="text-[#92FE9D] font-bold text-sm">En ligne</span>
              </motion.div>
            </div>

            <div className="order-1 lg:order-2">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-white mb-4 bg-gradient-to-r ${gameModes[active].color}`}
              >
                {gameModes[active].subtitle}
              </motion.span>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">
                {gameModes[active].title}
              </h3>

              <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-8">
                {gameModes[active].description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {gameModes[active].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.a
                href="#abonnements"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-block px-8 py-4 font-bold text-white rounded-2xl bg-gradient-to-r ${gameModes[active].color} shadow-lg`}
              >
                Essayer ce mode
              </motion.a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { floatingLetters } from '../data/mockData';

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Jouez.', 'Defiez.', 'Gagnez.'];

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a1a]"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#7B1FA2]/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#007BFF]/25 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#40E0D0]/10 rounded-full blur-[100px]" />
      </div>

      {floatingLetters.map((letter, i) => (
        <motion.div
          key={letter + i}
          className="absolute hidden sm:flex w-12 h-12 md:w-14 md:h-14 items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white/40 font-bold text-lg md:text-xl"
          style={{
            top: `${10 + (i * 7) % 80}%`,
            left: `${5 + (i * 11) % 90}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        >
          {letter}
        </motion.div>
      ))}

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
              <span className="text-sm text-white/70">Nouveau : Defis hebdomadaires disponibles</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6">
              Le petit bac
              <br />
              <span className="bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                reinvente
              </span>
            </h1>

            <div className="flex flex-wrap gap-3 mb-8 h-10">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.3, duration: 0.5 }}
                  className="text-xl sm:text-2xl font-bold text-white/50"
                >
                  {word}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-base sm:text-lg text-white/60 max-w-lg mb-10 leading-relaxed"
            >
              Lettrix transforme le jeu de mots le plus populaire en experience mobile
              immersive. Solo, multijoueur, classements et personnalisation : tout est la.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#abonnements"
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(64, 224, 208, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-center font-bold text-[#0a0a1a] rounded-2xl bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] shadow-xl"
              >
                Jouer gratuitement
              </motion.a>
              <motion.a
                href="#modes"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-center font-bold text-white rounded-2xl border border-white/20 backdrop-blur-sm"
              >
                Decouvrir les modes
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-6 mt-10"
            >
              <div className="flex -space-x-3">
                {['SL', 'MM', 'LB', 'TL'].map((av, i) => (
                  <div
                    key={av}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B1FA2] to-[#007BFF] border-2 border-[#0a0a1a] flex items-center justify-center text-xs font-bold text-white"
                    style={{ zIndex: 4 - i }}
                  >
                    {av}
                  </div>
                ))}
              </div>
              <p className="text-sm text-white/50">
                <span className="text-white font-semibold">12 000+</span> joueurs actifs cette semaine
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative perspective-1000"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-md">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative rounded-[2.5rem] overflow-hidden border-4 border-white/10 shadow-2xl shadow-purple-500/20 bg-[#12122a]"
              >
                <img
                  src="https://images.unsplash.com/photo-1611996577449-4752a98f3ad8?w=600&q=80"
                  alt="Lettres de jeu sur une table"
                  className="w-full aspect-[9/16] object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-[#40E0D0] font-semibold uppercase tracking-wider">
                        Partie en cours
                      </span>
                      <span className="text-xs text-white/50">Lettre : M</span>
                    </div>
                    <div className="space-y-2">
                      {['Pays', 'Ville', 'Animal', 'Plat'].map((cat, i) => (
                        <motion.div
                          key={cat}
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ delay: 1.5 + i * 0.2, duration: 0.5 }}
                          className="flex items-center gap-2"
                        >
                          <span className="text-xs text-white/40 w-14 shrink-0">{cat}</span>
                          <div className="flex-1 h-6 rounded-lg bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${60 + i * 10}%` }}
                              transition={{ delay: 2 + i * 0.2, duration: 0.8 }}
                              className="h-full rounded-lg bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]"
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-8 -right-8 w-24 h-24 rounded-full border border-dashed border-[#40E0D0]/30"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-gradient-to-r from-[#7B1FA2] to-[#007BFF] text-white text-sm font-bold shadow-lg"
              >
                +250 pts
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/20 flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-white/40"
          />
        </div>
      </motion.div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { pricingPlans } from '../data/mockData';

export default function PricingSection() {
  return (
    <section id="abonnements" className="relative py-20 sm:py-28 bg-[#0d0d24] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#7B1FA2] text-sm font-semibold uppercase tracking-widest mb-4 block">
            Abonnements
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Un plan pour{' '}
            <span className="bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0] bg-clip-text text-transparent">
              chaque joueur
            </span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Commencez gratuitement, passez Premium quand vous etes pret. Annulation a tout moment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-[#7B1FA2]/30 to-[#007BFF]/10 border-2 border-[#7B1FA2]/50 shadow-2xl shadow-purple-500/20 scale-[1.02]'
                  : 'bg-white/[0.03] border border-white/10'
              }`}
            >
              {plan.highlighted && (
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#0a0a1a] text-xs font-bold uppercase tracking-wider"
                >
                  Populaire
                </motion.div>
              )}

              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>

              <div className="mb-6">
                <span className="text-4xl sm:text-5xl font-black text-white">{plan.price}</span>
                {plan.price !== '0' && <span className="text-white/50 ml-1">EUR</span>}
                <p className="text-sm text-white/40 mt-1">{plan.period}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-white/70">
                    <svg className="w-5 h-5 text-[#92FE9D] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-2xl font-bold text-sm transition-shadow ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-[#7B1FA2] to-[#007BFF] text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

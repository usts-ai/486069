import { motion } from 'framer-motion';
import { leaderboard, weeklyChallenges } from '../data/mockData';

export default function RankingsSection() {
  return (
    <section id="classements" className="relative py-20 sm:py-28 bg-[#0a0a1a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#007BFF]/10 rounded-full blur-[100px]" />
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#7B1FA2]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[#92FE9D] text-sm font-semibold uppercase tracking-widest mb-4 block">
            Classements
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Dominez le{' '}
            <span className="bg-gradient-to-r from-[#FFD700] to-[#FF6B9D] bg-clip-text text-transparent">
              leaderboard
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-bold text-white text-lg">Top joueurs</h3>
              <span className="text-xs text-white/40 uppercase tracking-wider">Cette semaine</span>
            </div>

            <div className="divide-y divide-white/5">
              {leaderboard.map((player, i) => (
                <motion.div
                  key={player.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)', x: 4 }}
                  className="flex items-center gap-4 px-6 py-4 transition-colors cursor-default"
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black ${
                      player.rank === 1
                        ? 'bg-gradient-to-br from-[#FFD700] to-[#FF6B9D] text-[#0a0a1a]'
                        : player.rank === 2
                        ? 'bg-white/20 text-white'
                        : player.rank === 3
                        ? 'bg-[#CD7F32]/40 text-white'
                        : 'bg-white/5 text-white/50'
                    }`}
                  >
                    {player.rank}
                  </span>

                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B1FA2] to-[#007BFF] flex items-center justify-center text-xs font-bold text-white shrink-0">
                    {player.avatar}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate">{player.name}</p>
                    <div className="mt-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(player.score / 9840) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]"
                      />
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-bold text-white tabular-nums">{player.score.toLocaleString('fr-FR')}</p>
                    <p className="text-xs text-[#92FE9D]">{player.trend} pts</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <div className="rounded-3xl bg-gradient-to-br from-[#7B1FA2]/20 to-[#007BFF]/10 border border-white/10 p-6 sm:p-8">
              <h3 className="font-bold text-white text-lg mb-1">Defis hebdomadaires</h3>
              <p className="text-sm text-white/50 mb-6">Terminez les defis avant dimanche minuit</p>

              <div className="space-y-5">
                {weeklyChallenges.map((challenge, i) => (
                  <motion.div
                    key={challenge.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white group-hover:text-[#40E0D0] transition-colors">
                        {challenge.title}
                      </span>
                      <span className="text-xs text-white/40">{challenge.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${challenge.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                      />
                    </div>
                    <p className="text-xs text-white/30 mt-1">Recompense : {challenge.reward}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FF6B9D] flex items-center justify-center mb-4 shadow-lg shadow-yellow-500/20">
                <svg className="w-10 h-10 text-[#0a0a1a]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <p className="font-bold text-white text-lg mb-1">Votre rang actuel</p>
              <p className="text-4xl font-black bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                #847
              </p>
              <p className="text-sm text-white/40 mt-2">Encore 120 pts pour le top 800</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

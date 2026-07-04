import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#0a0a1a] overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#7B1FA2] via-[#007BFF] to-[#40E0D0] opacity-90" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606092190390-83feebbd6163?w=1200&q=80')] bg-cover bg-center mix-blend-overlay opacity-20" />

          <div className="absolute inset-0">
            {['A', 'B', 'C', 'D', 'E'].map((l, i) => (
              <motion.span
                key={l}
                className="absolute text-white/10 font-black text-6xl sm:text-8xl select-none"
                style={{ top: `${15 + i * 15}%`, left: `${5 + i * 18}%` }}
                animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
              >
                {l}
              </motion.span>
            ))}
          </div>

          <div className="relative px-6 sm:px-12 py-16 sm:py-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4"
            >
              Pret a relever le defi ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/80 text-base sm:text-lg max-w-xl mx-auto mb-8"
            >
              Telechargez Lettrix sur Android et rejoignez des milliers de joueurs passionnes de mots.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-8 py-4 bg-[#0a0a1a] text-white rounded-2xl font-bold shadow-xl w-full sm:w-auto justify-center"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.004 1.004 0 01-.61-.92V2.734a1.004 1.004 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                </svg>
                Google Play
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-white/70 text-sm"
              >
                <span className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </span>
                4,8/5 sur le Play Store
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

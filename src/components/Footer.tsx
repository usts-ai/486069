import { motion } from 'framer-motion';
import { footerLinks } from '../data/mockData';

export default function Footer() {
  return (
    <footer className="relative bg-[#060612] border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(123,31,162,0.1)_0%,_transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <motion.a
              href="#accueil"
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7B1FA2] to-[#40E0D0] flex items-center justify-center font-bold text-white">
                L
              </div>
              <span className="text-white font-bold text-xl">
                Lett<span className="text-[#40E0D0]">rix</span>
              </span>
            </motion.a>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Le petit bac reinvente pour mobile. Jouez, defiez, progressez.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Produit</h4>
            <ul className="space-y-2">
              {footerLinks.produit.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: '#40E0D0' }}
                    className="text-sm text-white/50 hover:text-[#40E0D0] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: '#40E0D0' }}
                    className="text-sm text-white/50 hover:text-[#40E0D0] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Reseaux</h4>
            <div className="flex flex-wrap gap-3">
              {footerLinks.social.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(64, 224, 208, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#40E0D0] hover:border-[#40E0D0]/30 transition-colors"
                  aria-label={link.label}
                >
                  <span className="text-xs font-bold">{link.label.charAt(0)}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            2026 Lettrix. Tous droits reserves.
          </p>
          <motion.div
            className="flex items-center gap-2 text-xs text-white/30"
            whileHover={{ color: '#40E0D0' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
            Serveurs operationnels
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

const Newsletter: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-black via-gray-900 to-black p-8 sm:p-16"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E60023]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF6F00]/20 rounded-full blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[#FFC0CB] text-sm font-bold uppercase tracking-[0.3em]">
                Newsletter
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                -15% sur votre
                <br />
                <span className="text-[#FF6F00]">première commande</span>
              </h2>
              <p className="mt-4 text-gray-400 text-lg">
                Inscrivez-vous pour recevoir nos nouveautés, offres exclusives et conseils mode.
              </p>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-[#E60023] transition-colors"
                  readOnly
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-[#E60023] text-white font-bold uppercase tracking-wider text-sm rounded-full hover:bg-[#FF6F00] transition-colors whitespace-nowrap"
                >
                  Je m&apos;inscris
                </motion.button>
              </div>
              <p className="mt-4 text-xs text-gray-500">
                En vous inscrivant, vous acceptez notre politique de confidentialité.
                Désinscription possible à tout moment.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  { icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', label: 'Panier sécurisé' },
                  { icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Paiement Stripe' },
                  { icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', label: 'CB & PayPal' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-gray-400 text-sm">
                    <svg className="w-5 h-5 text-[#4CAF50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;

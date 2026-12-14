import React from 'react';
import { motion } from 'framer-motion';
import { STATS, MARQUEE_ITEMS } from '../data/portfolioData';

export const AboutAndMarquee: React.FC = () => {
  return (
    <>
      {/* Section 11: About */}
      <section id="about" className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-40 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                01 / About
              </p>
              <div className="mt-6 h-[1px] w-16 bg-white/25" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-8"
            >
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-white">
                More than a developer.
              </h2>

              <p className="text-xl sm:text-2xl font-light leading-relaxed text-white/85">
                I build digital experiences that combine engineering, design and interaction.
              </p>

              <p className="text-base leading-relaxed text-white/60 max-w-2xl">
                Working across full-stack development, AI-powered products, interactive web experiences, UI/UX, and creative development—I partner with founders, teams, and brands to turn ambitious ideas into fast, memorable digital products.
              </p>

              {/* Editable Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
                {STATS.map((stat) => (
                  <div key={stat.label} className="space-y-1.5">
                    <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      {stat.value}
                    </div>
                    <div className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-white/50">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 12: Subtle Editorial Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#0a0a0c] py-6 select-none">
        <div className="flex w-max animate-[marquee_36s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1, 2].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${loopIdx}-${item}`} className="flex items-center">
                  <span className="px-8 font-display text-sm sm:text-base font-semibold tracking-[0.26em] uppercase text-white/65">
                    {item}
                  </span>
                  <span className="text-white/25">/</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

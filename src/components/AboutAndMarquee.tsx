import React from "react";
import { motion } from "framer-motion";
import { STATS, MARQUEE_ITEMS } from "../data/portfolioData";

export const AboutAndMarquee: React.FC = () => {
  return (
    <>
      <section id="about" className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-40 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                01 / About
              </p>
              <div className="h-[1px] w-16 bg-white/25" />
              <div className="pt-4 space-y-1.5 font-mono-code text-xs text-white/50">
                <p className="text-white/80 font-medium">SHIVAM SINGH CHAUHAN</p>
                <p>Hometown — Jaunpur, Uttar Pradesh</p>
                <p>B.Tech — VIT (Graduating 2030)</p>
                <p>Schooling — Jyoti Niketan School, Azamgarh</p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-8"
            >
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-white">
                Engineer, builder &amp; strategic thinker.
              </h2>

              <p className="text-xl sm:text-2xl font-light leading-relaxed text-white/85">
                I&apos;m <span className="text-white font-normal">Shivam Singh Chauhan</span>, a B.Tech student at <span className="text-white font-normal">Vellore Institute of Technology</span> (Class of 2030) originally from <span className="text-white font-normal">Jaunpur, Uttar Pradesh</span>, with my 10th and 12th completed at <span className="text-white font-normal">Jyoti Niketan School, Azamgarh</span>.
              </p>

              <p className="text-base leading-relaxed text-white/60 max-w-2xl">
                With <span className="text-white/85">Java</span> as my core programming language, I build intelligent applications like <span className="text-white/85">Momo AI</span> and collaborate closely with <span className="text-white/85">Team M2</span> across multiple full-stack projects. Beyond software, I actively analyze the <span className="text-white/85">stock market</span> and sharpen my competitive edge on the <span className="text-white/85">basketball</span> court and across the <span className="text-white/85">chess</span> board.
              </p>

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

      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#0a0a0c] py-6 select-none">
        <div className="flex w-max animate-[marquee_36s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1, 2].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center">
              {MARQUEE_ITEMS.map((item) => (
                <div key={loopIdx + "-" + item} className="flex items-center">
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

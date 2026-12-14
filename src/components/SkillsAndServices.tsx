import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS, SERVICES, WHY_WORK_WITH_ME } from '../data/portfolioData';

export const SkillsAndServices: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <>
      {/* Section 15: Interactive Typography Skills */}
      <section id="skills" className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              03 / Capabilities & Stack
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Tools of the craft.
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-7 items-baseline"
              >
                <div className="md:col-span-3 font-mono-code text-xs uppercase tracking-[0.22em] text-white/45">
                  {group.category}
                </div>
                <div className="md:col-span-9 flex flex-wrap gap-x-6 gap-y-2">
                  {group.items.map((skill) => {
                    const isDimmed = activeSkill !== null && activeSkill !== skill;
                    return (
                      <span
                        key={skill}
                        onMouseEnter={() => setActiveSkill(skill)}
                        onMouseLeave={() => setActiveSkill(null)}
                        className={`font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight transition-all duration-300 ${
                          isDimmed ? 'text-white/25' : 'text-white hover:translate-x-1'
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 16: Services */}
      <section id="services" className="relative z-10 border-t border-white/10 bg-[#09090b] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-16">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              04 / Services
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-white">
              Let&apos;s build something worth remembering.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
            {SERVICES.map((service) => (
              <div
                key={service.num}
                className="group border-r border-b border-white/10 p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 hover:bg-white/[0.025]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs text-white/40">{service.num}</span>
                    <ArrowUpRight className="h-4 w-4 text-white/30 transition-transform duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {service.description}
                  </p>
                </div>

                <div className="pt-8 mt-8 border-t border-white/10 font-mono-code text-[11px] tracking-wider text-white/45">
                  {service.tech}
                </div>
              </div>
            ))}
          </div>

          {/* Section 17: Why Work With Me */}
          <div className="mt-28 pt-20 border-t border-white/10">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45 mb-10">
              Why Work With Me
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
              {WHY_WORK_WITH_ME.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="space-y-2 border-l border-white/20 pl-5"
                >
                  <h4 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-white/55">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

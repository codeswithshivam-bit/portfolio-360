import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const ProofAndContact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: 'Premium Portfolio Website',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Section 18: Achievements & Section 19: Social / Community */}
      <section className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl space-y-28">
          {/* Achievements */}
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              05 / Milestones & Recognition
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-12">
              Selected achievements.
            </h2>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5 transition-colors hover:bg-white/[0.02] px-2"
                >
                  <span className="font-display text-lg sm:text-xl font-medium text-white/90">
                    {ach.title}
                  </span>
                  <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-white/45">
                    {ach.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 19: Social / Community */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-white/10 bg-[#0b0b0e] p-8 sm:p-12 rounded-2xl">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                Community & Creator — Sri Tech
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Building beyond code.
              </h3>
              <p className="text-base leading-relaxed text-white/65">
                Through <span className="text-white font-medium">Sri Tech</span> and a growing 40K+ developer community, I share practical insights on full-stack engineering, AI workflows, GitHub best practices, resumes, and navigating tech careers.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              {['GitHub', 'LinkedIn', 'Instagram'].map((platform) => (
                <a
                  key={platform}
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono-code text-xs uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black transition"
                >
                  {platform}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Section 20: Client Endorsements (Real-only placeholder ready for verified quotes) */}
          <div className="border-t border-white/10 pt-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                Client Endorsements
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-white/85">
                Trusted across 20+ shipped client engagements.
              </p>
            </div>
            <p className="text-sm text-white/50 max-w-md">
              Verified client testimonials and case references available upon request or added directly as new launches go live.
            </p>
          </div>
        </div>
      </section>

      {/* Section 21: Contact */}
      <section id="contact" className="relative z-10 border-t border-white/10 bg-[#09090b] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              06 / Contact
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
              Have an idea? Let&apos;s build it.
            </h2>
            <p className="text-base leading-relaxed text-white/65">
              Whether you&apos;re looking for a premium portfolio, business website or custom digital product, let&apos;s create something people remember.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact-form"
                className="rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-black hover:bg-white/90 transition"
              >
                Start a Project
              </a>
              <a
                href="mailto:hello@sritech.dev"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white hover:border-white/50 transition"
              >
                <Mail className="h-3.5 w-3.5" />
                Let&apos;s Connect
              </a>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-2 font-mono-code text-xs text-white/55">
              <p>EMAIL — hello@sritech.dev</p>
              <p>SOCIAL — LinkedIn · GitHub · Instagram</p>
            </div>
          </div>

          <div id="contact-form" className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-white/15 bg-[#070708] p-10 space-y-4">
                <CheckCircle2 className="h-8 w-8 text-white" />
                <h3 className="font-display text-2xl font-bold text-white">
                  Brief received.
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  Thank you, {form.name || 'friend'}. Your inquiry for <span className="text-white">{form.projectType}</span> is ready—connect your preferred form endpoint (Formspree, Resend, or custom API) to receive instant inbox alerts.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-mono-code text-xs uppercase tracking-[0.2em] text-white/70 underline pt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-white/10 bg-[#070708] p-8 sm:p-10"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/50">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/50">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/50">
                    Project Type
                  </label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full border-b border-white/20 bg-[#070708] py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option>Premium Portfolio Website</option>
                    <option>Business Website</option>
                    <option>Interactive Website</option>
                    <option>Landing Page</option>
                    <option>AI-Powered Web Application</option>
                    <option>Custom Full-Stack Development</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/50">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your goals, timeline, and vision..."
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black hover:bg-white/90 transition"
                >
                  Let&apos;s Build
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Section 22: Dramatic Minimal Final CTA */}
      <section className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-40 px-6 md:px-12 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.04] text-white">
            Your next website could look like this. Let&apos;s make it happen.
          </h2>
          <div>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:scale-[1.02] transition-transform"
            >
              Start a Project →
            </a>
          </div>
        </div>
      </section>

      {/* Section 23: Minimal Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#070708] py-8 px-6 md:px-12">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-code text-xs text-white/50">
          <div className="font-display text-sm font-bold tracking-[0.2em] uppercase text-white">
            Sri
          </div>
          <div>Built with curiosity + code.</div>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-white transition">LinkedIn</a>
            <a href="#contact" className="hover:text-white transition">GitHub</a>
            <a href="#contact" className="hover:text-white transition">Instagram</a>
            <span>2026</span>
          </div>
        </div>
      </footer>
    </>
  );
};

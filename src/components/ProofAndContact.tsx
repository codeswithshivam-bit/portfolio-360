import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Phone, MapPin } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolioData";

export const ProofAndContact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "AI / Momo AI Collaboration",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl space-y-28">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              05 / Journey &amp; Highlights
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-12">
              Education, builds &amp; pursuits.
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-white/10 bg-[#0b0b0e] p-8 sm:p-12 rounded-2xl">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                Collaborative Collective — Team M2
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Building with Team M2 &amp; beyond.
              </h3>
              <p className="text-base leading-relaxed text-white/65">
                Alongside <span className="text-white font-medium">Team M2</span>, I&apos;ve collaborated on multiple software builds—combining strong <span className="text-white font-medium">Java</span> engineering, AI experimentation with <span className="text-white font-medium">Momo AI</span>, and analytical discipline from <span className="text-white font-medium">stock market</span> investing, <span className="text-white font-medium">chess</span>, and <span className="text-white font-medium">basketball</span>.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <a
                href="https://github.com/codeswithshivam-bit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono-code text-xs uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black transition"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://instagram.com/codeswithshivam"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono-code text-xs uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black transition"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="mailto:codeswithshivam@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono-code text-xs uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black transition"
              >
                Email
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                Roots &amp; Ambition
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-white/85">
                From Jaunpur &amp; Azamgarh to VIT Vellore.
              </p>
            </div>
            <p className="text-sm text-white/50 max-w-md">
              Open to internships, Team M2 collaborations, Java &amp; AI software projects, and high-impact web builds.
            </p>
          </div>
        </div>
      </section>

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
              Want to collaborate on an AI tool, Java application, Team M2 project, or discuss tech, markets, or chess? Reach out directly.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="mailto:codeswithshivam@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-black hover:bg-white/90 transition"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Shivam
              </a>
              <a
                href="tel:+917905055441"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white hover:border-white/50 transition"
              >
                <Phone className="h-3.5 w-3.5" />
                +91 7905055441
              </a>
            </div>

            <div className="pt-8 border-t border-white/10 space-y-2.5 font-mono-code text-xs text-white/65">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-white/45" />
                <span>EMAIL — codeswithshivam@gmail.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-white/45" />
                <span>PHONE — +91 7905055441</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-white/45" />
                <span>HOMETOWN — Jaunpur, Uttar Pradesh, India</span>
              </p>
              <p className="pt-1 text-white/50">
                INSTAGRAM — <a href="https://instagram.com/codeswithshivam" target="_blank" rel="noreferrer" className="text-white underline hover:text-white/80">@codeswithshivam</a> · GITHUB — <a href="https://github.com/codeswithshivam-bit" target="_blank" rel="noreferrer" className="text-white underline hover:text-white/80">codeswithshivam-bit</a>
              </p>
            </div>
          </div>

          <div id="contact-form" className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-white/15 bg-[#070708] p-10 space-y-4">
                <CheckCircle2 className="h-8 w-8 text-white" />
                <h3 className="font-display text-2xl font-bold text-white">
                  Message noted, {form.name || "friend"}.
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  For the fastest reply on your <span className="text-white">{form.projectType}</span> inquiry, you can also email <a href="mailto:codeswithshivam@gmail.com" className="text-white underline">codeswithshivam@gmail.com</a> or call/WhatsApp <a href="tel:+917905055441" className="text-white underline">+91 7905055441</a>.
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
                    Topic / Project Type
                  </label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full border-b border-white/20 bg-[#070708] py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option>AI / Momo AI Collaboration</option>
                    <option>Java / Software Development</option>
                    <option>Team M2 Project Inquiry</option>
                    <option>Interactive Portfolio Website</option>
                    <option>Internship / Tech Opportunity</option>
                    <option>Stock Market / Chess / General Connect</option>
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
                    placeholder="Tell me about your project, idea, or collaboration..."
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black hover:bg-white/90 transition"
                >
                  Send Message
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-40 px-6 md:px-12 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.04] text-white">
            Great code, sharp strategy, bold ideas. Let&apos;s build together.
          </h2>
          <div>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:scale-[1.02] transition-transform"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-[#070708] py-8 px-6 md:px-12">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-code text-xs text-white/50">
          <div className="font-display text-sm font-bold tracking-[0.2em] uppercase text-white">
            Shivam Singh Chauhan
          </div>
          <div>Jaunpur, UP · VIT &apos;30 · Team M2</div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/codeswithshivam-bit" target="_blank" rel="noreferrer" className="hover:text-white transition">GitHub</a>
            <a href="https://instagram.com/codeswithshivam" target="_blank" rel="noreferrer" className="hover:text-white transition">Instagram</a>
            <a href="mailto:codeswithshivam@gmail.com" className="hover:text-white transition">Email</a>
            <span>2026</span>
          </div>
        </div>
      </footer>
    </>
  );
};

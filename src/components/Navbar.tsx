import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-[#070708]/75 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          <a href="#" className="font-display text-lg font-bold tracking-[0.2em] uppercase text-white">SHIVAM</a>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a key={item.label} href={item.href} className="text-xs uppercase tracking-[0.18em] text-white/65 hover:text-white transition-colors">{item.label}</a>
            ))}
          </nav>
          <div className="hidden md:block">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white hover:bg-white hover:text-black transition-all duration-300">
              Let&apos;s Work Together <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <button onClick={() => setMobileOpen(true)} aria-label="Open Navigation Menu" className="md:hidden p-2 text-white/80 hover:text-white">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070708] p-8 md:hidden">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold tracking-[0.2em]">SHIVAM</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close Navigation Menu" className="p-2 text-white/80"><X className="h-6 w-6" /></button>
            </div>
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((item, idx) => (
                <motion.a key={item.label} href={item.href} onClick={() => setMobileOpen(false)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * idx }} className="font-display text-4xl font-semibold tracking-tight text-white/90 hover:text-white">
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <a href="#contact" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-white py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black">
              Let&apos;s Work Together <ArrowUpRight className="h-4 w-4"/>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

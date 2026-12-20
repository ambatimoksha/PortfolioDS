import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { scrollToSection } from '../utils/scroll';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export default function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPosition = window.scrollY + 160;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-sm dark:border-white/[0.08] dark:bg-[#06070a]/85 dark:shadow-lg dark:shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-indigo-500"
        style={{ scaleX }}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand (no graduation year) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/35 bg-gradient-to-br from-violet-600/20 to-cyan-500/15 font-display text-sm font-bold text-slate-900 transition-transform duration-300 group-hover:scale-105 dark:text-white">
            {personalInfo.initials}
          </span>
          <div className="hidden sm:block">
            <span className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              {personalInfo.name}
            </span>
            <span className="block font-mono text-[10px] tracking-wider text-slate-500 dark:text-slate-400">
              DATA SCIENCE · AI &amp; ML
            </span>
          </div>
        </a>

        {/* Desktop Links (all 13 sections cleanly accessible at 2xl / wide xl) */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/75 px-1.5 py-1 backdrop-blur-md xl:flex dark:border-white/[0.08] dark:bg-white/[0.03]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative whitespace-nowrap rounded-full px-2 py-1.5 text-[10.5px] font-medium transition-colors duration-200 2xl:px-2.5 2xl:text-[11px] ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-cyan-600 shadow-sm"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-violet-400/50 hover:text-violet-700 sm:inline-flex dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:bg-violet-500/15 dark:hover:text-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" />
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:border-violet-400/50 xl:hidden dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Tablet / Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl xl:hidden dark:border-white/[0.08] dark:bg-[#090b12]/95"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-1 px-4 py-4 sm:grid-cols-2 md:grid-cols-3 sm:px-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-violet-500/30 bg-violet-500/15 text-violet-700 dark:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/15 px-4 py-2.5 text-sm font-medium text-violet-700 transition hover:bg-violet-500/25 sm:col-span-2 md:col-span-3 dark:text-violet-200 cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Preview &amp; Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

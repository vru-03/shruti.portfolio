import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { TabId, TranslationContent } from '../data/translations';

interface HeaderProps {
  activeTab: TabId;
  content: TranslationContent;
  onSelectTab: (tab: TabId) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, content, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: TabId; label: string }[] = [
    { id: 'home', label: content.nav.home },
    { id: 'services', label: content.nav.services },
    { id: 'about', label: content.nav.about },
    { id: 'contact', label: content.nav.contact },
  ];

  const handleNav = (tab: TabId) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFDF9]/92 backdrop-blur-md border-b border-[#EDE6D8]">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-8 px-5 sm:px-8 py-3.5">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg sm:text-[20px] font-bold tracking-tight text-[#1D2D2A] hover:text-[#1D7A6E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {content.brandName}
        </button>

        {/* Zone 2: Creative spring-animated segmented tab bar */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1 rounded-2xl bg-[#F5F0E6] p-1.5 border border-[#EAE2D3]"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative px-4 py-1.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#1D2D2A]' : 'text-[#52635F] hover:text-[#1D2D2A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white shadow-[0_2px_8px_rgba(29,45,42,0.08)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Tactile soft-3D Contact Me CTA (+ mobile drawer toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ y: 2 }}
            onClick={() => handleNav('contact')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E86F54] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_3px_0_#C24D33] hover:bg-[#DC6044] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{content.contactCta}</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE2D3] bg-white text-[#1D2D2A] hover:bg-[#FFF5D6] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EDE6D8] bg-[#FFFDF9] px-5 py-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E5F4EF] text-[#1D7A6E]'
                      : 'text-[#52635F] hover:bg-[#FFF5D6] hover:text-[#1D2D2A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

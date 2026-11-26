import React, { useState } from 'react';
import { Page } from '../types';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ currentPage, onNavigate, cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Menu', page: 'menu' },
    { label: 'Gifting', page: 'gifting' },
    { label: 'Our Story', page: 'story' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleLinkClick = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF5E8]/95 backdrop-blur-md border-b border-[#E8DEC7] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-20">
            {/* Zone 1: Single text wordmark */}
            <button
              onClick={() => handleLinkClick('home')}
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#191919] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 font-['Outfit'] text-left flex items-center gap-1.5"
            >
              <span>Brewbox</span>
              <span className="w-2 h-2 rounded-full bg-[#A3E635] inline-block" title="Freshly Roasted"></span>
            </button>

            {/* Zone 2: 4–5 single-line nav links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-[#191919]/80">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    onClick={() => handleLinkClick(link.page)}
                    className={`relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-[#191919] ${
                      isActive ? 'text-[#191919] font-bold' : 'text-[#191919]/70'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#191919] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary action */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={onOpenCart}
                aria-label={`View tasting bag (${cartCount} items)`}
                className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAF5E8] bg-[#191919] rounded-full hover:bg-[#8A573C] transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 text-[#A3E635]" />
                <span className="hidden sm:inline">Tasting Bag</span>
                <span className="bg-[#A3E635] text-[#191919] text-[11px] font-extrabold px-1.5 py-0.2 rounded-full min-w-[20px] text-center">
                  {cartCount}
                </span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="md:hidden p-2 text-[#191919] hover:bg-[#EFE4CA] rounded-lg transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 z-30 bg-[#FAF5E8] md:hidden border-b border-[#E8DEC7] animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-6 space-y-4">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleLinkClick(link.page)}
                  className={`w-full text-left px-4 py-3 text-lg font-bold rounded-xl transition-colors flex items-center justify-between ${
                    currentPage === link.page
                      ? 'bg-[#191919] text-[#FAF5E8]'
                      : 'text-[#191919] hover:bg-[#EFE4CA]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E8DEC7]">
              <div className="p-4 bg-[#EFE4CA]/60 rounded-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A573C]">Brewbox Roastery Hub</p>
                <p className="text-xs text-[#191919]/80 mt-1">Visit our flagship café in Indiranagar, Bengaluru or Bandra West, Mumbai.</p>
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="mt-3 text-xs font-bold text-[#191919] underline hover:text-[#8A573C]"
                >
                  Find Café Locations →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

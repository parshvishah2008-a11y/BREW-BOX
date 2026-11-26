import React, { useState } from 'react';
import { Page } from '../types';
import { ArrowRight, MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
  onOpenPolicy: (policy: 'privacy' | 'terms' | 'shipping') => void;
}

export default function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#191919] text-[#FAF5E8] border-t border-[#2A2A2A] mt-24">
      {/* Newsletter Strip */}
      <div className="border-b border-[#2A2A2A] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A3E635]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#A3E635]">The Brewbox Dispatch</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-[#FAF5E8]">
              Stay in the loop on rare micro-lots & private tastings.
            </h3>
            <p className="text-sm text-[#FAF5E8]/70 max-w-lg">
              Receive early access to seasonal harvest drops, limited-edition gift boxes, and invitation-only cupping sessions in Bengaluru & Mumbai.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="bg-[#242424] border border-[#A3E635]/40 rounded-xl p-4 flex items-center gap-3 text-[#A3E635]">
                <Check className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium text-[#FAF5E8]">
                  Welcome to the Brewbox circle! Check your inbox for a special welcome gift code.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 bg-[#242424] text-[#FAF5E8] placeholder-[#FAF5E8]/40 border border-[#3A3A3A] rounded-xl focus:outline-none focus:border-[#A3E635] text-sm"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#A3E635] hover:bg-[#84CC16] text-[#191919] font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
                <p className="text-[11px] text-[#FAF5E8]/50">
                  By subscribing, you agree to our privacy policy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-3xl font-extrabold tracking-tight font-['Outfit'] text-[#FAF5E8] flex items-center gap-1.5">
              <span>Brewbox</span>
              <span className="w-2 h-2 rounded-full bg-[#A3E635]"></span>
            </span>
            <p className="text-sm text-[#FAF5E8]/70 leading-relaxed max-w-sm">
              Modern Indian specialty coffee brand. Cultivating high-altitude single-origin beans from Chikmagalur & Araku Valley into signature cold brews, velvety lattes, and artisanal gifting.
            </p>
            <div className="space-y-2 text-xs text-[#FAF5E8]/80 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A3E635] shrink-0" />
                <span>Flagship Roastery: 12th Main, Indiranagar, Bengaluru</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#A3E635] shrink-0" />
                <span>+91 80 4123 7890 / +91 98200 12345</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#A3E635] shrink-0" />
                <span>hello@brewboxcoffee.in</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C9A992] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-[#FAF5E8]/70">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#A3E635] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#A3E635] transition-colors">
                  Full Coffee Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gifting')} className="hover:text-[#A3E635] transition-colors">
                  Gifting Collections
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('story')} className="hover:text-[#A3E635] transition-colors">
                  Our Story & Estates
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#A3E635] transition-colors">
                  Cafés & Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Menu Highlights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C9A992] mb-4">Menu Highlights</h4>
            <ul className="space-y-2.5 text-sm text-[#FAF5E8]/70">
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#A3E635] transition-colors">
                  Velvet Spanish Latte
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#A3E635] transition-colors">
                  Salted Caramel Cloud
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#A3E635] transition-colors">
                  Ceremonial Matcha Moon
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#A3E635] transition-colors">
                  High-Protein Cold Brews
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gifting')} className="hover:text-[#A3E635] transition-colors">
                  Corporate Coffee Trunks
                </button>
              </li>
            </ul>
          </div>

          {/* Roastery Hours & Cities */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C9A992] mb-4">Café Hours</h4>
            <div className="space-y-3 text-xs text-[#FAF5E8]/70">
              <div>
                <p className="font-semibold text-[#FAF5E8]">Bengaluru (Indiranagar)</p>
                <p>Mon – Sun: 7:30 AM – 11:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-[#FAF5E8]">Mumbai (Bandra West)</p>
                <p>Mon – Sun: 8:00 AM – 11:30 PM</p>
              </div>
              <div>
                <p className="font-semibold text-[#FAF5E8]">New Delhi (Hauz Khas)</p>
                <p>Mon – Sun: 8:30 AM – 10:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2A2A2A] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5E8]/60">
          <p>© {new Date().getFullYear()} Brewbox Specialty Coffee Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => onOpenPolicy('privacy')} className="hover:text-[#FAF5E8] transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => onOpenPolicy('terms')} className="hover:text-[#FAF5E8] transition-colors">
              Terms of Service
            </button>
            <button onClick={() => onOpenPolicy('shipping')} className="hover:text-[#FAF5E8] transition-colors">
              Shipping & Returns
            </button>
          </div>
          <div className="flex items-center gap-4 text-[#FAF5E8]/70">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#A3E635] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-[#A3E635] transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#A3E635] transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import { Page } from '../types';
import { HERO_IMAGE, VELVET_SPANISH_LATTE_IMG } from '../data/coffeeData';
import { MapPin, Sparkles, Shield, Heart, ArrowRight, Award } from 'lucide-react';

interface OurStoryPageProps {
  onNavigate: (page: Page) => void;
}

export default function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  const [activeEstate, setActiveEstate] = useState<'chikmagalur' | 'araku' | 'coorg'>('chikmagalur');

  const estates = {
    chikmagalur: {
      name: 'Chikmagalur Red Honey Estate',
      region: 'Bababudangiri Hills, Karnataka',
      elevation: '1,450 MASL',
      varietal: 'Chandragiri & S795 Arabica',
      process: 'Red Honey (Sun-dried on raised bamboo beds with pulp)',
      notes: 'Blackberry, wildflower honey, roasted cacao nibs',
      partnerFarmer: 'The Gowda Family (4th Generation Coffee Growers)',
      story: 'Nestled in the birthplace of Indian coffee, this high-altitude plot sits under heavy shade canopies of silver oak and wild fig trees. The morning mist delays cherry ripening by 20 days, intensifying sugar density and fruit sweetness.',
    },
    araku: {
      name: 'Araku Valley Tribal Forest Lot',
      region: 'Eastern Ghats, Andhra Pradesh',
      elevation: '1,100 MASL',
      varietal: 'Selection 9 Arabica',
      process: 'Natural Fermentation (Whole Cherry Dry)',
      notes: 'Dark chocolate, dried figs, sweet tobacco, bourbon',
      partnerFarmer: 'Araku Smallholder Collective (120 Family Farms)',
      story: 'Sourced exclusively from tribal farmer families who practice chemical-free biodynamic agroforestry. Grown alongside wild pepper and turmeric in red laterite soils with clean spring water.',
    },
    coorg: {
      name: 'Coorg River Mist Estate',
      region: 'Madikeri, Kodagu, Karnataka',
      elevation: '1,250 MASL',
      varietal: 'Cauvery & Bourbon',
      process: 'Double Washed (Mountain Spring Water)',
      notes: 'Crisp green apple, jasmine floral blossom, brown sugar',
      partnerFarmer: 'Muthappa & Sons Heritage Estate',
      story: 'Perched along a winding mountain stream, this estate washes cherries in cold gravity-fed river water before drying on paved granite courtyards for a crystalline, crisp cup.',
    },
  };

  const currentEstate = estates[activeEstate];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-20">
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8A573C]">
          <span>Our Roots & Philosophy</span>
          <span aria-hidden="true">·</span>
          <span>Since 2021</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-['Outfit'] text-[#191919] tracking-tight leading-[1.1] text-balance">
          Indian Specialty Coffee, Reimagined for the Modern World.
        </h1>
        <p className="text-base sm:text-lg text-[#191919]/75 leading-relaxed">
          Brewbox was born from a realization: India grows some of the most complex, aromatic shade-grown coffees on earth, yet commercial roasting often masked its nuance with bitter, burnt profiles.
        </p>
      </div>

      {/* Two Column Feature: The Genesis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#EFE4CA] border border-[#E8DEC7] shadow-xl">
          <img
            src={HERO_IMAGE}
            alt="Brewbox Specialty Coffee Bar in Bengaluru"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6 text-white">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#A3E635] font-bold">The Roastery Lab</p>
              <h3 className="text-lg font-bold">Indiranagar, Bengaluru</h3>
              <p className="text-xs text-white/80">Where every single-origin lot is cupped, tested, and dialled in.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">The Brewbox Manifesto</span>
          <h2 className="text-3xl font-extrabold font-['Outfit'] text-[#191919]">
            Direct Trade. Gentle Roasts. Zero Synthetic Syrups.
          </h2>
          <p className="text-sm text-[#191919]/80 leading-relaxed">
            We bypass commoditized coffee exchanges entirely. Instead, our green buyers spend harvest season (December through March) on the estate grounds of Chikmagalur and Araku, cupping micro-lots directly with multi-generation farm families.
          </p>
          <p className="text-sm text-[#191919]/80 leading-relaxed">
            By paying a <strong>35% premium above fair-trade floor prices</strong>, our partner farmers can afford living wages, bio-fertilizers, and experimental honey and natural fermentations that yield extraordinary flavor clarity.
          </p>

          <div className="pt-2 flex items-center gap-6 text-xs text-[#191919]">
            <div>
              <span className="block text-2xl font-black font-mono text-[#8A573C]">100%</span>
              <span className="text-[#191919]/60">Transparent Sourcing</span>
            </div>
            <div className="h-8 w-px bg-[#E8DEC7]" />
            <div>
              <span className="block text-2xl font-black font-mono text-[#8A573C]">35%</span>
              <span className="text-[#191919]/60">Direct Farmer Premium</span>
            </div>
            <div className="h-8 w-px bg-[#E8DEC7]" />
            <div>
              <span className="block text-2xl font-black font-mono text-[#8A573C]">12kg</span>
              <span className="text-[#191919]/60">Micro Drum Roasts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Estate Explorer */}
      <div className="bg-[#FAF5E8] rounded-3xl border border-[#E8DEC7] p-8 sm:p-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">Terroir & Micro-lots</span>
            <h2 className="text-3xl font-extrabold font-['Outfit'] text-[#191919] mt-1">
              Explore Our Partner Estates
            </h2>
            <p className="text-sm text-[#191919]/70 mt-1 max-w-xl">
              Each estate possesses its own elevation, soil mineral balance, and processing craft.
            </p>
          </div>

          {/* Estate Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {(['chikmagalur', 'araku', 'coorg'] as const).map((key) => (
              <button
                key={key}
                onClick={() => setActiveEstate(key)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap ${
                  activeEstate === key
                    ? 'bg-[#191919] text-[#FAF5E8]'
                    : 'bg-white border border-[#E8DEC7] text-[#191919]/70 hover:bg-[#EFE4CA]'
                }`}
              >
                {key === 'chikmagalur' ? 'Chikmagalur' : key === 'araku' ? 'Araku Valley' : 'Coorg'}
              </button>
            ))}
          </div>
        </div>

        {/* Active Estate Card */}
        <div className="bg-[#FDFCFA] rounded-2xl border border-[#E8DEC7] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8DEC7] pb-4">
            <div>
              <span className="text-xs text-[#8A573C] font-semibold">{currentEstate.region}</span>
              <h3 className="text-2xl font-bold font-['Outfit'] text-[#191919]">{currentEstate.name}</h3>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#191919]/50 block">Elevation</span>
              <span className="text-base font-extrabold font-mono text-[#191919]">{currentEstate.elevation}</span>
            </div>
          </div>

          <p className="text-sm text-[#191919]/80 leading-relaxed">{currentEstate.story}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E8DEC7] text-xs">
            <div>
              <span className="font-semibold text-[#191919]/50 uppercase tracking-wider block mb-1">Processing Method</span>
              <p className="font-bold text-[#191919]">{currentEstate.process}</p>
            </div>
            <div>
              <span className="font-semibold text-[#191919]/50 uppercase tracking-wider block mb-1">Tasting Profile</span>
              <p className="font-bold text-[#8A573C]">{currentEstate.notes}</p>
            </div>
            <div>
              <span className="font-semibold text-[#191919]/50 uppercase tracking-wider block mb-1">Partner Grower</span>
              <p className="font-bold text-[#191919]">{currentEstate.partnerFarmer}</p>
            </div>
          </div>
        </div>
      </div>

      {/* The 4 Brewbox Pillars */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">Standards of Excellence</span>
          <h2 className="text-3xl font-extrabold font-['Outfit'] text-[#191919]">
            The Four Brewbox Commitments
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#FAF5E8] p-6 rounded-2xl border border-[#E8DEC7] space-y-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
            <span className="text-2xl">🌱</span>
            <h4 className="text-base font-bold text-[#191919]">100% Shade-Grown</h4>
            <p className="text-xs text-[#191919]/70 leading-relaxed">
              Every bean is nurtured beneath diverse forest canopies that shelter over 150 species of migratory birds and wildlife.
            </p>
          </div>

          <div className="bg-[#FAF5E8] p-6 rounded-2xl border border-[#E8DEC7] space-y-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
            <span className="text-2xl">⚡</span>
            <h4 className="text-base font-bold text-[#191919]">No Preservatives or Chemicals</h4>
            <p className="text-xs text-[#191919]/70 leading-relaxed">
              All flavorings are whole foods: stone-ground Madagascar vanilla pods, real pistachio paste, pure organic cocoa, and raw dates.
            </p>
          </div>

          <div className="bg-[#FAF5E8] p-6 rounded-2xl border border-[#E8DEC7] space-y-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
            <span className="text-2xl">♻️</span>
            <h4 className="text-base font-bold text-[#191919]">Plastic-Neutral Cafés</h4>
            <p className="text-xs text-[#191919]/70 leading-relaxed">
              All cups and bags are crafted from FSC-certified paper and cornstarch PLA. We offer ₹20 off when you bring your personal tumbler.
            </p>
          </div>

          <div className="bg-[#FAF5E8] p-6 rounded-2xl border border-[#E8DEC7] space-y-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
            <span className="text-2xl">🎯</span>
            <h4 className="text-base font-bold text-[#191919]">Certified Barista Craft</h4>
            <p className="text-xs text-[#191919]/70 leading-relaxed">
              Every barista undergoes 120 hours of cupping, water chemistry, milk texture, and palate calibration training.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA to Menu */}
      <div className="p-8 sm:p-12 bg-[#191919] text-[#FAF5E8] rounded-3xl text-center space-y-4">
        <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-[#FAF5E8]">
          Experience the taste in person or at home.
        </h3>
        <p className="text-xs sm:text-sm text-[#FAF5E8]/70 max-w-md mx-auto">
          Explore our drinks menu or visit our flagship cafés in Bengaluru, Mumbai, and Delhi.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <button
            onClick={() => onNavigate('menu')}
            className="px-6 py-3 bg-[#A3E635] hover:bg-[#84CC16] text-[#191919] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
          >
            Explore Drinks Menu
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
          >
            Find a Café
          </button>
        </div>
      </div>
    </div>
  );
}

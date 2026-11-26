import React, { useState } from 'react';
import { GiftItem } from '../types';
import { GIFT_ITEMS, GIFT_HAMPER_IMG } from '../data/coffeeData';
import { Gift, Sparkles, Building2, Send, Check, Heart, Shield, ArrowRight } from 'lucide-react';

interface GiftingPageProps {
  onOpenGiftModal: (gift: GiftItem) => void;
  onAddGiftToBag: (gift: GiftItem, quantity: number, giftNote?: string) => void;
}

export default function GiftingPage({ onOpenGiftModal, onAddGiftToBag }: GiftingPageProps) {
  const [selectedCollection, setSelectedCollection] = useState<string>('all');

  const collections = [
    { id: 'all', label: 'All Collections' },
    { id: 'gift-boxes', label: 'Coffee Gift Boxes' },
    { id: 'gift-cards', label: 'Gift Cards' },
    { id: 'date-sets', label: 'Coffee Date Sets' },
    { id: 'samplers', label: 'Coffee Sampler Kits' },
    { id: 'tumblers', label: 'Reusable Tumblers & Mugs' },
    { id: 'corporate', label: 'Festive & Corporate Hampers' },
  ];

  const filteredGifts = selectedCollection === 'all'
    ? GIFT_ITEMS
    : GIFT_ITEMS.filter((g) => g.collection === selectedCollection);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Hero Gifting Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#191919] text-[#FAF5E8] border border-[#2A2A2A] p-8 sm:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-[#A3E635] text-[#191919] text-[10px] font-extrabold uppercase tracking-wider rounded">
                Gifting Atelier
              </span>
              <span className="text-xs text-[#FAF5E8]/60 font-medium">Pan-India Delivery</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-['Outfit'] text-[#FAF5E8] tracking-tight leading-tight text-balance">
              Give the Gift of Exceptional Coffee.
            </h1>

            <p className="text-sm sm:text-base text-[#FAF5E8]/80 leading-relaxed max-w-xl">
              From personal coffee date bundles and single-origin sampler flights to customized luxury corporate hampers for high-value clients and festivities.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#FAF5E8]/70">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#A3E635]" />
                <span>Custom letterpress note cards</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#A3E635]" />
                <span>Rigid reusable luxury keepsake boxes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#A3E635]" />
                <span>Corporate bulk GST invoice support</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#3A3A3A] aspect-[4/3] bg-[#262626] shadow-xl">
              <img
                src={GIFT_HAMPER_IMG}
                alt="Brewbox Luxury Roaster's Heritage Gift Hamper with single origin beans and tumbler"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <p className="text-xs text-white/90 font-medium">
                  The Roaster's Heritage Box · Whole Bean & Insulated Tumbler
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Navigation Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold font-['Outfit'] text-[#191919]">
              Curated Gifting Collections
            </h2>
            <p className="text-xs text-[#191919]/60 mt-0.5">
              Select a collection to browse handcrafted sets and request custom personalization.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E8DEC7] scrollbar-none">
          {collections.map((col) => {
            const isActive = selectedCollection === col.id;
            return (
              <button
                key={col.id}
                onClick={() => setSelectedCollection(col.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#191919] text-[#FAF5E8]'
                    : 'bg-white border border-[#E8DEC7] text-[#191919]/70 hover:bg-[#EFE4CA]'
                }`}
              >
                {col.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gifts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredGifts.map((gift) => (
          <article
            key={gift.id}
            onClick={() => onOpenGiftModal(gift)}
            className="group bg-[#FDFCFA] rounded-2xl border border-[#E8DEC7] overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#8A573C]"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] bg-[#EFE4CA]/50 overflow-hidden">
              <img
                src={gift.image}
                alt={gift.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {gift.badge && (
                <div className="absolute top-3 left-3 bg-[#191919] text-[#FAF5E8] text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded">
                  {gift.badge}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A573C] block mb-1">
                  {gift.collectionName}
                </span>

                <h3 className="text-lg font-bold text-[#191919] group-hover:text-[#8A573C] transition-colors">
                  {gift.name}
                </h3>

                <p className="text-xs text-[#191919]/70 mt-1.5 line-clamp-2 leading-relaxed">
                  {gift.description}
                </p>

                {/* Contents List */}
                <div className="mt-4 pt-3 border-t border-[#E8DEC7]/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#191919]/60 block mb-1.5">
                    Included in Box:
                  </span>
                  <ul className="space-y-1 text-xs text-[#191919]/80">
                    {gift.contents.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="truncate flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#8A573C] shrink-0" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                    {gift.contents.length > 3 && (
                      <li className="text-[11px] text-[#8A573C] font-semibold">
                        + {gift.contents.length - 3} more items
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Price & Enquiry CTA */}
              <div className="mt-6 pt-4 border-t border-[#E8DEC7] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-[#191919]/50 uppercase tracking-wider font-semibold block">
                    Approved Price
                  </span>
                  <span className="text-lg font-extrabold font-mono text-[#191919]">
                    ₹{gift.price}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenGiftModal(gift);
                  }}
                  className="px-4 py-2 bg-[#191919] hover:bg-[#8A573C] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-[#A3E635]" />
                  <span>Enquire / Customise</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Corporate Gifting Inquiry Strip */}
      <div className="bg-[#FAF5E8] rounded-3xl border-2 border-dashed border-[#8A573C]/30 p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#8A573C] uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>Dedicated Corporate Desk</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-[#191919]">
              Planning corporate hampers for 25 to 2,000 recipients?
            </h3>
            <p className="text-sm text-[#191919]/70 max-w-2xl leading-relaxed">
              We offer bespoke company logo sleeves, custom laser-engraved stainless steel tumblers, curated roast profiles tailored to your team, and scheduled multi-address courier tracking across India.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              onClick={() => onOpenGiftModal(GIFT_ITEMS.find((g) => g.collection === 'corporate') || GIFT_ITEMS[0])}
              className="px-6 py-3.5 bg-[#8A573C] hover:bg-[#5C3824] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm flex items-center gap-2"
            >
              <span>Download Corporate Catalog & Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

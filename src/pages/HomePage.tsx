import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Page, MenuItem, GiftItem } from '../types';
import { HERO_IMAGE, MENU_ITEMS, GIFT_ITEMS, INSTAGRAM_POSTS } from '../data/coffeeData';
import ProductCard from '../components/ProductCard';
import SilkBackground from '../components/SilkBackground';
import { ArrowRight, Sparkles, Coffee, Heart, Shield, Check, Flame, Star, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (page: Page) => void;
  onQuickViewDrink: (item: MenuItem) => void;
  onAddToBag: (item: MenuItem) => void;
  onOpenGiftModal: (gift: GiftItem) => void;
}

export default function HomePage({
  onNavigate,
  onQuickViewDrink,
  onAddToBag,
  onOpenGiftModal,
}: HomePageProps) {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const heroImageCardRef = useRef<HTMLDivElement | null>(null);
  const heroImageRef = useRef<HTMLImageElement | null>(null);
  const heroOverlayTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (heroImageRef.current) {
          gsap.fromTo(
            heroImageRef.current,
            { scale: 1.14, yPercent: -7 },
            {
              scale: 1.14,
              yPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSectionRef.current,
                start: 'top top+=80',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        }

        if (heroImageCardRef.current) {
          gsap.to(heroImageCardRef.current, {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top+=80',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        }

        if (heroTextRef.current) {
          gsap.to(heroTextRef.current, {
            y: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top+=80',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        }

        if (heroOverlayTextRef.current) {
          gsap.to(heroOverlayTextRef.current, {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top+=80',
              end: 'bottom top',
              scrub: 0.75,
            },
          });
        }
      }, heroSectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // 4 Featured Signature Drinks from PRD
  const signatureDrinks = MENU_ITEMS.filter((i) => i.badge === 'Signature').slice(0, 4);
  const featuredGift = GIFT_ITEMS[0]; // Roaster's Heritage Gift Box

  const menuCategories = [
    { id: 'signature', label: 'Signature Brews', desc: 'Crafted with spiced notes & micro-lot beans', count: 8 },
    { id: 'hot', label: 'Hot Beverages', desc: 'Single-origin pour-overs, flat whites & cortados', count: 6 },
    { id: 'cold', label: 'Cold Beverages', desc: '18hr slow cold brews, espresso tonics & affogatos', count: 5 },
    { id: 'matcha', label: 'Matcha Series', desc: 'Ceremonial Uji green tea whisked with oat milk', count: 4 },
    { id: 'protein', label: 'Protein Coffee', desc: '24g+ whey isolate & plant protein shakes', count: 3 },
    { id: 'bites', label: 'Quick Bites', desc: 'Artisanal brioche, croissants & flaky cookies', count: 4 },
  ];

  return (
    <div className="relative isolate overflow-x-clip space-y-24 sm:space-y-32 pb-16">
      {/* 1. HERO SECTION */}
      <section ref={heroSectionRef} className="relative px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline & Value Proposition */}
            <div ref={heroTextRef} className="lg:col-span-7 space-y-6 bg-[#FAF5E8]/85 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-[#E8DEC7]/80 shadow-sm will-change-transform">
              {/* Unboxed Brand Kicker */}
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8A573C]">
                <span>Artisanal Specialty Coffee</span>
                <span aria-hidden="true">·</span>
                <span>Bengaluru · Mumbai · Delhi</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-['Outfit'] text-[#191919] tracking-tight leading-[1.08] text-balance">
                Coffee, Unfiltered & <span className="underline decoration-[#A3E635] decoration-4 underline-offset-6">Intentional</span>.
              </h1>

              <p className="text-base sm:text-lg text-[#191919]/75 max-w-xl leading-relaxed">
                We roast shade-grown Arabica from the high slopes of Chikmagalur and the Araku Valley. Hand-crafted signature brews, ceremonial Uji matcha, and bespoke coffee gifts designed for the modern palate.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={() => onNavigate('menu')}
                  className="px-7 py-3.5 bg-[#191919] hover:bg-[#8A573C] text-[#FAF5E8] text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:hover:translate-y-0 shadow-md flex items-center justify-center gap-2"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4 text-[#A3E635]" />
                </button>

                <button
                  onClick={() => onNavigate('gifting')}
                  className="px-7 py-3.5 bg-[#EFE4CA] hover:bg-[#E2D4B6] text-[#191919] text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 border border-[#DECFA9] flex items-center justify-center gap-2"
                >
                  <span>Discover Gifting</span>
                </button>
              </div>

              {/* Proof Metric Strips */}
              <div className="pt-6 border-t border-[#E8DEC7] grid grid-cols-3 gap-4 text-left">
                <div>
                  <span className="block text-2xl font-black font-mono text-[#191919] tabular-nums">100%</span>
                  <span className="text-xs text-[#191919]/60 font-medium">Shade-Grown Arabica</span>
                </div>
                <div>
                  <span className="block text-2xl font-black font-mono text-[#191919] tabular-nums">48h</span>
                  <span className="text-xs text-[#191919]/60 font-medium">Roast-to-Cup Window</span>
                </div>
                <div>
                  <span className="block text-2xl font-black font-mono text-[#191919] tabular-nums">35%</span>
                  <span className="text-xs text-[#191919]/60 font-medium">Direct Farmer Premium</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Photograph */}
            <div ref={heroImageCardRef} className="lg:col-span-5 will-change-transform">
              <div className="relative rounded-3xl overflow-hidden border border-[#E8DEC7] shadow-xl aspect-[4/3] lg:aspect-[4/5] bg-[#EFE4CA] transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl motion-reduce:hover:translate-y-0">
                <img
                  ref={heroImageRef}
                  src={HERO_IMAGE}
                  alt="Brewbox Artisan Coffee Bar with iced Spanish latte and pour over dripper"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <div ref={heroOverlayTextRef} className="text-white space-y-1 will-change-transform">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#A3E635]">
                      Flagship Brew Bar
                    </span>
                    <h3 className="text-lg font-bold">Indiranagar Roastery Lab</h3>
                    <p className="text-xs text-white/80">Daily micro-batch roasting & sensory cuppings from 7:30 AM.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR FEATURED SIGNATURE DRINKS */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#FAF5E8]/85 backdrop-blur-md p-6 rounded-3xl border border-[#E8DEC7]/80">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">Curated Selection</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#191919] mt-1">
                Featured Signature Drinks
              </h2>
              <p className="text-sm text-[#191919]/70 mt-1 max-w-xl">
                Four boundary-pushing expressions developed in our sensory lab, layered with house-made syrups and farm-fresh ingredients.
              </p>
            </div>

            <button
              onClick={() => onNavigate('menu')}
              className="text-xs font-bold uppercase tracking-wider text-[#191919] hover:text-[#8A573C] transition-colors flex items-center gap-1.5 self-start md:self-end"
            >
              <span>View All 30+ Menu Items</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDrinks.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onQuickView={onQuickViewDrink}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. MENU CATEGORIES QUICK JUMP */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-[#EFE4CA]/60 border border-[#E8DEC7] rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">The Full Spectrum</span>
            <h2 className="text-3xl font-extrabold font-['Outfit'] text-[#191919]">
              Explore by Category
            </h2>
            <p className="text-sm text-[#191919]/70">
              From delicate single-origin pour-overs to 24g whey-infused cold coffees and ceremonial Kyoto matcha.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuCategories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate('menu')}
                className="bg-[#FAF5E8] p-5 rounded-2xl border border-[#E8DEC7] hover:border-[#8A573C] cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#8A573C] uppercase tracking-wider mb-2">
                    <span>{cat.count} Creations</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#191919]/40" />
                  </div>
                  <h3 className="text-lg font-bold text-[#191919]">{cat.label}</h3>
                  <p className="text-xs text-[#191919]/70 mt-1">{cat.desc}</p>
                </div>
                <span className="text-xs font-bold text-[#191919] underline mt-4 block">
                  Browse drinks →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEASONAL CAMPAIGN BANNER */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden bg-[#191919] text-[#FAF5E8] border border-[#2A2A2A] p-8 sm:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-[#A3E635] text-[#191919] text-[10px] font-extrabold uppercase tracking-wider rounded">
                  Seasonal Campaign
                </span>
                <span className="text-xs text-[#FAF5E8]/60 font-medium">Limited Harvest 2026</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Outfit'] text-[#FAF5E8] text-balance">
                Estate Reserve No. 4: Chikmagalur Red Honey Harvest
              </h2>

              <p className="text-sm sm:text-base text-[#FAF5E8]/80 leading-relaxed max-w-2xl">
                Sun-dried on raised bamboo beds with 100% of the natural fruit mucilage intact. Tasting profile: wild blackberry compote, raw wildflower honey, and roasted cacao nibs. Available on pour-over and limited-run 250g bean tins.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('menu')}
                  className="px-6 py-3 bg-[#A3E635] hover:bg-[#84CC16] text-[#191919] text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 flex items-center gap-2"
                >
                  <span>Taste in Café (₹280)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigate('gifting')}
                  className="px-6 py-3 bg-transparent hover:bg-white/10 text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 border border-white/20"
                >
                  Order Reserve Tin
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-xs aspect-square rounded-2xl bg-[#262626] border border-[#3A3A3A] p-6 flex flex-col justify-between text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#A3E635]/50 hover:shadow-xl motion-reduce:hover:translate-y-0">
                <span className="text-xs text-[#C9A992] font-mono uppercase tracking-wider">Lot #CH-2026-H</span>
                <div className="my-auto space-y-2">
                  <span className="text-4xl">🍯</span>
                  <p className="text-lg font-bold font-['Outfit'] text-[#FAF5E8]">Honey-Processed Arabica</p>
                  <p className="text-xs text-[#FAF5E8]/60">Altitude: 1,450 MASL · Varietal: Chandragiri</p>
                </div>
                <span className="text-xs font-mono font-bold text-[#A3E635]">Micro-lot of 80 Bags Only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GIFTING SPOTLIGHT */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#F5EDE0] rounded-3xl border border-[#E8DEC7] p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">The Art of Giving</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#191919]">
                  Thoughtful Coffee Gifting & Festive Hampers
                </h2>
                <p className="text-sm text-[#191919]/80 leading-relaxed">
                  Celebrate weddings, corporate milestones, and quiet morning rituals. Our curated hampers include micro-lot beans, hand-crafted ceramic drinkware, and solid brass measuring scoops in matte luxury presentation boxes.
                </p>

                <div className="space-y-2 text-xs text-[#191919]/75 pt-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#8A573C]" />
                    <span>Personalized letterpress gift cards with wax seal options</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#8A573C]" />
                    <span>Bespoke corporate co-branding and bulk GST invoicing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#8A573C]" />
                    <span>Pan-India secure dispatch with guaranteed aroma freshness</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <button
                    onClick={() => onNavigate('gifting')}
                    className="px-6 py-3 bg-[#191919] hover:bg-[#8A573C] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 flex items-center gap-2"
                  >
                    <span>Explore Gifting Collections</span>
                    <ArrowRight className="w-4 h-4 text-[#A3E635]" />
                  </button>
                  <button
                    onClick={() => onOpenGiftModal(featuredGift)}
                    className="px-4 py-3 text-xs font-bold text-[#191919] hover:underline"
                  >
                    Quick Customize Box →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  onClick={() => onOpenGiftModal(featuredGift)}
                  className="relative rounded-2xl overflow-hidden border border-[#E8DEC7] shadow-lg bg-[#FAF5E8] aspect-[4/3] cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0"
                >
                  <img
                    src={featuredGift.image}
                    alt={featuredGift.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#191919]/90 text-[#FAF5E8] px-3 py-1.5 rounded-lg text-xs font-mono">
                    Featured: {featuredGift.name} — ₹{featuredGift.price}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SHORT BRAND STORY */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4 bg-[#FAF5E8]/85 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-[#E8DEC7]/80">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">Our Philosophy</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#191919]">
              Born in Bengaluru. Rooted in Western Ghats Terroir.
            </h2>
            <p className="text-sm text-[#191919]/80 leading-relaxed">
              Brewbox started with a simple conviction: Indian coffee is among the most nuanced in the world, yet too often roasted into bitterness or masked with chemical syrups.
            </p>
            <p className="text-sm text-[#191919]/80 leading-relaxed">
              We partner directly with fourth-generation estates in Chikmagalur and Araku, paying 35% above fair-trade floor prices. In our roasteries, we roast on small-batch infrared drums to highlight vibrant stone-fruit sweetness and jasmine aromatics.
            </p>
            <button
              onClick={() => onNavigate('story')}
              className="text-xs font-bold uppercase tracking-wider text-[#191919] hover:text-[#8A573C] transition-colors inline-flex items-center gap-1.5 pt-2"
            >
              <span>Read Our Full Story & Estate Partnerships</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="p-6 bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] space-y-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
              <span className="text-3xl">🌱</span>
              <h4 className="text-base font-bold text-[#191919]">Shade Canopy Grown</h4>
              <p className="text-xs text-[#191919]/70 leading-relaxed">
                Inter-cropped alongside silver oak, black pepper vines, and wild cardamom for complex natural sugars.
              </p>
            </div>
            <div className="p-6 bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] space-y-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
              <span className="text-3xl">🔥</span>
              <h4 className="text-base font-bold text-[#191919]">Micro-Batch Roasting</h4>
              <p className="text-xs text-[#191919]/70 leading-relaxed">
                Small 12kg roasts profiled meticulously to honor the specific density and moisture of each harvest.
              </p>
            </div>
            <div className="p-6 bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] space-y-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
              <span className="text-3xl">🥛</span>
              <h4 className="text-base font-bold text-[#191919]">Clean Craft Syrups</h4>
              <p className="text-xs text-[#191919]/70 leading-relaxed">
                Zero synthetic flavorings. Our condensed milk, Madagascar vanilla, and roasted pistachio pastes are crafted in-house.
              </p>
            </div>
            <div className="p-6 bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] space-y-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#C9A992] motion-reduce:hover:translate-y-0">
              <span className="text-3xl">🤝</span>
              <h4 className="text-base font-bold text-[#191919]">Direct Trade Transparency</h4>
              <p className="text-xs text-[#191919]/70 leading-relaxed">
                Every single estate is named on our menus, with transparent farmgate pricing shared openly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SOCIAL MEDIA GALLERY */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-[#FAF5E8]/85 backdrop-blur-md p-6 rounded-3xl border border-[#E8DEC7]/80">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">Community Moments</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-[#191919] mt-1">
                @brewboxcoffee on Instagram
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-wider text-[#191919] hover:text-[#8A573C] transition-colors flex items-center gap-1"
            >
              <span>Follow Our Roastery Feed</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {INSTAGRAM_POSTS.map((post) => (
              <div
                key={post.id}
                className="group relative rounded-2xl overflow-hidden bg-[#EFE4CA] aspect-square border border-[#E8DEC7] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-between text-white text-xs">
                  <span className="font-mono text-[11px] text-[#A3E635]">{post.tag}</span>
                  <p className="line-clamp-3 leading-snug">{post.caption}</p>
                  <span className="font-mono text-[10px] text-white/70">♥ {post.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ReactBits Silk WebGL Background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none !mt-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <SilkBackground
            color="#f1d3a8"
            sheenColor="#000000"
            sheen={0.6}
            speed={5}
            scale={1}
            noiseIntensity={1.5}
            rotation={0}
          />
        </div>
      </div>
    </div>
  );
}

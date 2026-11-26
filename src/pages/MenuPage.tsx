import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategoryId } from '../types';
import { MENU_ITEMS } from '../data/coffeeData';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, Sparkles, Coffee } from 'lucide-react';

interface MenuPageProps {
  onQuickViewDrink: (item: MenuItem) => void;
  onAddToBag: (item: MenuItem) => void;
}

export default function MenuPage({ onQuickViewDrink, onAddToBag }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiet, setSelectedDiet] = useState<string>('all');

  const categories: { id: MenuCategoryId | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All Offerings', count: MENU_ITEMS.length },
    { id: 'signature', label: 'Signature Brews', count: MENU_ITEMS.filter((i) => i.category === 'signature').length },
    { id: 'hot', label: 'Hot Beverages', count: MENU_ITEMS.filter((i) => i.category === 'hot').length },
    { id: 'cold', label: 'Cold Beverages', count: MENU_ITEMS.filter((i) => i.category === 'cold').length },
    { id: 'matcha', label: 'Matcha', count: MENU_ITEMS.filter((i) => i.category === 'matcha').length },
    { id: 'protein', label: 'Protein Coffee', count: MENU_ITEMS.filter((i) => i.category === 'protein').length },
    { id: 'bites', label: 'Quick Bites', count: MENU_ITEMS.filter((i) => i.category === 'bites').length },
  ];

  const dietaryOptions = ['all', 'Vegan', 'Dairy-Free', 'High-Protein', 'Gluten-Free'];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesNotes = item.tastingNotes.some((n) => n.toLowerCase().includes(query));
        const matchesOrigin = item.origin ? item.origin.toLowerCase().includes(query) : false;
        if (!matchesName && !matchesDesc && !matchesNotes && !matchesOrigin) {
          return false;
        }
      }

      // Dietary filter
      if (selectedDiet !== 'all') {
        if (!item.dietary.includes(selectedDiet as any)) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchQuery, selectedDiet]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Page Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8A573C]">
          <span>Menu & Seasonal Specials</span>
          <span aria-hidden="true">·</span>
          <span>Roastery Fresh Daily</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black font-['Outfit'] text-[#191919] tracking-tight">
          The Brewbox Menu
        </h1>
        <p className="text-sm sm:text-base text-[#191919]/75 max-w-2xl leading-relaxed">
          Carefully crafted coffees, ceremonial Uji matcha, and nourishing bites. Every beverage is made with double shots of single-origin Arabica, pure house syrups, and customizable dairy or plant milks.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="space-y-4 pt-2">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#191919]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search drinks, notes (cinnamon, vanilla, single estate)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm text-[#191919] placeholder-[#191919]/40 focus:outline-none focus:border-[#8A573C] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#191919]/40 hover:text-[#191919]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Dietary Filter Segmented Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-xs font-bold uppercase tracking-wider text-[#191919]/50 mr-1 shrink-0">
              Diet:
            </span>
            {dietaryOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedDiet(opt)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                  selectedDiet === opt
                    ? 'bg-[#191919] text-[#FAF5E8]'
                    : 'bg-white border border-[#E8DEC7] text-[#191919]/70 hover:bg-[#EFE4CA]'
                }`}
              >
                {opt === 'all' ? 'All Diets' : opt}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E8DEC7] scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap shrink-0 transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#8A573C] text-[#FAF5E8] shadow-sm'
                    : 'bg-white/80 border border-[#E8DEC7] text-[#191919]/80 hover:bg-white'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-md font-mono ${
                    isActive ? 'bg-black/30 text-[#A3E635]' : 'bg-[#EFE4CA] text-[#191919]/70'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count & Active Category Indicator */}
      <div className="flex items-center justify-between text-xs text-[#191919]/60">
        <p>
          Showing <span className="font-bold text-[#191919]">{filteredItems.length}</span> verified items
          {searchQuery && ` matching "${searchQuery}"`}
          {selectedDiet !== 'all' && ` with ${selectedDiet} preference`}
        </p>

        {selectedCategory === 'signature' && (
          <span className="text-[#8A573C] font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#A3E635]" />
            Exclusive Brewbox Originals
          </span>
        )}
      </div>

      {/* Grid: 4 columns desktop / 2 tablet / 1 mobile */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white/60 rounded-3xl border border-[#E8DEC7] p-8 space-y-4">
          <Coffee className="w-12 h-12 text-[#8A573C]/50 mx-auto" />
          <h3 className="text-xl font-bold text-[#191919]">No menu items found</h3>
          <p className="text-xs sm:text-sm text-[#191919]/60 max-w-sm mx-auto">
            Try adjusting your search keyword or dietary filter to see our full beverage offerings.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedDiet('all');
            }}
            className="px-5 py-2.5 bg-[#191919] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#8A573C] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onQuickView={onQuickViewDrink}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      )}

      {/* Dietary & Customization Note */}
      <div className="p-6 bg-[#EFE4CA]/60 rounded-2xl border border-[#E8DEC7] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#191919]/70">
        <div className="space-y-1">
          <p className="font-bold text-[#191919]">Have a dietary requirement or milk allergy?</p>
          <p>All our drinks can be customized with Barista Oat Milk, Almond Milk, or pure Coconut Milk upon request.</p>
        </div>
        <span className="text-[11px] font-mono font-bold text-[#8A573C] bg-white px-3 py-1.5 rounded-lg border border-[#DECFA9]">
          No Added Sugars / Syrups available
        </span>
      </div>
    </div>
  );
}

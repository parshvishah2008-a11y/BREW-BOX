import React, { useState } from 'react';
import { MenuItem } from '../types';
import { Plus, Eye, Check } from 'lucide-react';

interface ProductCardProps {
  item: MenuItem;
  onQuickView: (item: MenuItem) => void;
  onAddToBag: (item: MenuItem) => void;
}

export default function ProductCard({ item, onQuickView, onAddToBag }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToBag(item);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article
      onClick={() => onQuickView(item)}
      className="group relative bg-[#FDFCFA] rounded-2xl border border-[#E8DEC7] overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#C9A992]"
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] w-full bg-[#EFE4CA]/50 overflow-hidden">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#EFE4CA] to-[#FAF5E8] text-[#8A573C]">
            <span className="text-3xl font-serif">☕</span>
            <span className="text-xs font-semibold mt-2">{item.name}</span>
          </div>
        )}

        {/* Subtle badge tag if present - subtle text label, not garish candy pill */}
        {item.badge && (
          <div className="absolute top-3 left-3 bg-[#191919]/90 text-[#FAF5E8] text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded">
            {item.badge}
          </div>
        )}

        {/* Temperature tag */}
        <div className="absolute top-3 right-3 text-[10px] font-medium text-[#191919]/80 bg-[#FAF5E8]/90 backdrop-blur-sm px-2 py-0.5 rounded">
          {item.temperature === 'Both' ? 'Hot / Iced' : item.temperature}
        </div>

        {/* Quick view button overlay */}
        <div className="absolute inset-0 bg-[#191919]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(item);
            }}
            className="px-3 py-1.5 bg-[#FAF5E8] text-[#191919] text-xs font-bold rounded-lg shadow-sm hover:bg-[#A3E635] transition-colors flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Origin - Unboxed clean metadata with · separator */}
          <div className="flex items-center gap-1.5 text-xs text-[#8A573C] font-semibold tracking-wide mb-1.5">
            <span>{item.categoryName}</span>
            {item.origin && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#191919]/60 font-normal truncate max-w-[140px]">{item.origin}</span>
              </>
            )}
          </div>

          {/* Product Name */}
          <h3 className="text-base sm:text-lg font-bold text-[#191919] group-hover:text-[#8A573C] transition-colors line-clamp-1">
            {item.name}
          </h3>

          {/* Concise Description */}
          <p className="text-xs text-[#191919]/70 mt-1 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Price & Add to Bag */}
        <div className="mt-4 pt-3 border-t border-[#E8DEC7]/70 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-[#191919]/50 block">Confirmed Price</span>
            <span className="text-base sm:text-lg font-extrabold text-[#191919] tabular-nums font-mono">
              ₹{item.price}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${item.name} to bag`}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
              justAdded
                ? 'bg-[#A3E635] text-[#191919]'
                : 'bg-[#191919] text-[#FAF5E8] hover:bg-[#A3E635] hover:text-[#191919]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

import React, { useState } from 'react';
import { MenuItem } from '../types';
import { X, Check, Coffee, Flame, Sparkles, ShieldCheck } from 'lucide-react';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToBag: (item: MenuItem, customization?: { milk?: string; temperature?: string }) => void;
}

export default function ItemDetailModal({ item, onClose, onAddToBag }: ItemDetailModalProps) {
  if (!item) return null;

  const [selectedMilk, setSelectedMilk] = useState(item.milkOptions[0] || 'Standard');
  const [selectedTemp, setSelectedTemp] = useState(item.temperature === 'Both' ? 'Iced' : item.temperature);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToBag(item, {
      milk: selectedMilk,
      temperature: selectedTemp,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191919]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 p-2 bg-[#FAF5E8]/80 hover:bg-[#191919] hover:text-[#FAF5E8] text-[#191919] rounded-full backdrop-blur-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full bg-[#EFE4CA] min-h-[260px]">
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {item.badge && (
              <span className="absolute top-4 left-4 bg-[#191919] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                {item.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Unboxed Metadata */}
              <div className="flex items-center gap-2 text-xs text-[#8A573C] font-semibold tracking-wider uppercase mb-1">
                <span>{item.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#191919]/60 normal-case font-medium">{item.caffeine} Caffeine</span>
              </div>

              <h2 className="text-2xl font-extrabold text-[#191919] font-['Outfit']">
                {item.name}
              </h2>

              <p className="text-sm text-[#191919]/80 mt-2 leading-relaxed">
                {item.description}
              </p>

              {/* Tasting Notes */}
              {item.tastingNotes && item.tastingNotes.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#E8DEC7]">
                  <p className="text-xs font-bold text-[#8A573C] uppercase tracking-wider mb-2">Tasting Profile</p>
                  <div className="flex flex-wrap gap-1.5 text-xs text-[#191919]">
                    {item.tastingNotes.map((note) => (
                      <span key={note} className="bg-[#EFE4CA]/70 px-2.5 py-1 rounded-md font-medium">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Temperature Selector if Both */}
              {item.temperature === 'Both' && (
                <div className="mt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#191919]/70 block mb-2">
                    Serving Style
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Iced', 'Hot'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTemp(t)}
                        className={`py-2 px-3 text-xs font-bold rounded-lg border transition-colors ${
                          selectedTemp === t
                            ? 'bg-[#191919] text-[#FAF5E8] border-[#191919]'
                            : 'bg-white text-[#191919] border-[#E8DEC7] hover:border-[#191919]'
                        }`}
                      >
                        {t === 'Iced' ? '🧊 Chilled on Ice' : '☕ Steamed Hot'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Milk Options */}
              {item.milkOptions.length > 0 && (
                <div className="mt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#191919]/70 block mb-2">
                    Milk / Dairy Preference
                  </label>
                  <div className="space-y-1.5">
                    {item.milkOptions.map((milk) => (
                      <button
                        key={milk}
                        type="button"
                        onClick={() => setSelectedMilk(milk)}
                        className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border flex items-center justify-between transition-colors ${
                          selectedMilk === milk
                            ? 'bg-[#EFE4CA] border-[#8A573C] text-[#191919] font-bold'
                            : 'bg-white border-[#E8DEC7] text-[#191919]/80 hover:bg-[#FAF5E8]'
                        }`}
                      >
                        <span>{milk}</span>
                        {selectedMilk === milk && <Check className="w-3.5 h-3.5 text-[#8A573C]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Origin & Calories */}
              <div className="mt-4 text-xs text-[#191919]/60 space-y-1">
                {item.origin && (
                  <p>
                    <span className="font-semibold text-[#191919]/80">Estate Origin:</span> {item.origin}
                  </p>
                )}
                {item.calories && (
                  <p>
                    <span className="font-semibold text-[#191919]/80">Nutritional:</span> {item.calories}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-[#E8DEC7] flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-[#191919]/50 block uppercase tracking-wider font-semibold">Total Price</span>
                <span className="text-2xl font-extrabold text-[#191919] font-mono tabular-nums">
                  ₹{item.price}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-3 px-4 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-[#A3E635] text-[#191919]'
                    : 'bg-[#191919] text-[#FAF5E8] hover:bg-[#8A573C]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Tasting Bag</span>
                  </>
                ) : (
                  <span>Add to Tasting Bag</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

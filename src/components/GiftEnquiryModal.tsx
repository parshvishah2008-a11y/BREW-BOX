import React, { useState } from 'react';
import { GiftItem } from '../types';
import { X, Check, Gift, Building2, Calendar, Send, Sparkles } from 'lucide-react';

interface GiftEnquiryModalProps {
  gift: GiftItem | null;
  onClose: () => void;
  onAddGiftToBag: (gift: GiftItem, quantity: number, giftNote?: string) => void;
}

export default function GiftEnquiryModal({ gift, onClose, onAddGiftToBag }: GiftEnquiryModalProps) {
  if (!gift) return null;

  const [quantity, setQuantity] = useState(1);
  const [isCorporate, setIsCorporate] = useState(gift.collection === 'corporate');
  const [companyName, setCompanyName] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [submitted, setSubmitted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) {
      alert('Please fill out your contact details so our gifting concierge can contact you.');
      return;
    }
    setSubmitted(true);
  };

  const handleAddToBag = () => {
    onAddGiftToBag(gift, quantity, giftNote);
    setAddedToBag(true);
    setTimeout(() => {
      setAddedToBag(false);
      onClose();
    }, 1000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191919]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close gift enquiry"
          className="absolute top-4 right-4 z-10 p-2 bg-[#FAF5E8]/80 hover:bg-[#191919] hover:text-[#FAF5E8] text-[#191919] rounded-full backdrop-blur-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-8 sm:p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#A3E635]/30 text-[#84CC16] flex items-center justify-center mx-auto">
              <Gift className="w-8 h-8 text-[#191919]" />
            </div>
            <h3 className="text-2xl font-extrabold font-['Outfit'] text-[#191919]">
              Gifting Inquiry Received
            </h3>
            <p className="text-sm text-[#191919]/70 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#191919]">{name}</strong>! Our master coffee concierge will contact you via WhatsApp ({phone}) or email within 3 hours with curated gift box mockups and wholesale rates.
            </p>
            <div className="p-4 bg-[#EFE4CA] rounded-xl text-xs text-[#191919] max-w-sm mx-auto font-medium">
              Inquiry for: <strong>{gift.name}</strong> ({quantity} units to {city})
            </div>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-[#191919] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#8A573C] transition-colors"
            >
              Back to Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Image & Contents */}
            <div className="p-6 md:p-8 bg-[#F5EDE0] flex flex-col justify-between">
              <div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E8DEC7] mb-4">
                  <img
                    src={gift.image}
                    alt={gift.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A573C]">
                  {gift.collectionName}
                </span>
                <h3 className="text-xl font-bold font-['Outfit'] text-[#191919] mt-1">{gift.name}</h3>
                <p className="text-xs text-[#191919]/70 mt-1 leading-relaxed">{gift.description}</p>

                <div className="mt-4 pt-4 border-t border-[#E8DEC7]/70">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#191919] mb-2">What is Inside:</h4>
                  <ul className="space-y-1.5 text-xs text-[#191919]/80">
                    {gift.contents.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#8A573C] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E8DEC7]/70 mt-6">
                <span className="text-xs text-[#191919]/60 block">Price per Unit</span>
                <span className="text-2xl font-extrabold font-mono text-[#191919]">₹{gift.price}</span>
              </div>
            </div>

            {/* Right Form & Actions */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#191919]">
                    Gift Customizer & Inquiry
                  </h4>
                  <button
                    type="button"
                    onClick={() => setIsCorporate(!isCorporate)}
                    className="text-xs text-[#8A573C] font-bold hover:underline flex items-center gap-1"
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{isCorporate ? 'Personal Order' : 'Corporate Bulk'}</span>
                  </button>
                </div>

                <form onSubmit={handleSubmitEnquiry} className="space-y-3">
                  {/* Quantity & City */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">
                        Quantity Units
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="500"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">
                        Delivery City
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl"
                      >
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Delhi-NCR">Delhi-NCR</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Other India">Other Cities (Pan-India)</option>
                      </select>
                    </div>
                  </div>

                  {isCorporate && (
                    <div>
                      <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">
                        Company / Organization Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Acme Tech India"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        placeholder="+91 98..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">Work or Personal Email</label>
                    <input
                      type="email"
                      placeholder="hello@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">
                      Personalized Message / Customization Request
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g., Please include custom letterpress note 'Happy Anniversary', custom bean grind for French Press..."
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-3 px-4 bg-[#191919] hover:bg-[#8A573C] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Enquiry / Quote</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleAddToBag}
                      className="py-3 px-4 bg-[#A3E635] hover:bg-[#84CC16] text-[#191919] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      {addedToBag ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Add to Bag (₹{gift.price * quantity})</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E8DEC7] text-[11px] text-[#191919]/60 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                <span>Pan-India secure shipping with insulated aroma barrier foil.</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

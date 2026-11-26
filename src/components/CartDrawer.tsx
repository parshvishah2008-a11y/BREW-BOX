import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigateToMenu: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigateToMenu,
}: CartDrawerProps) {
  const [fulfillmentType, setFulfillmentType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedCity, setSelectedCity] = useState('Bengaluru');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = fulfillmentType === 'delivery' ? (subtotal > 999 ? 0 : 90) : 0;
  const total = subtotal + deliveryFee;

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Please provide your name and contact phone number to confirm your order inquiry.');
      return;
    }
    const refCode = `BBX-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSubmitted(refCode);
  };

  const handleWhatsAppEnquiry = () => {
    const itemList = items
      .map(
        (i) =>
          `• ${i.name} (x${i.quantity}) - ₹${i.price * i.quantity}${
            i.customization?.milk ? ` [${i.customization.milk}]` : ''
          }`
      )
      .join('%0A');

    const msg = `Hello Brewbox! I would like to place an order inquiry:%0A%0A${itemList}%0A%0A*Total:* ₹${total}%0A*Mode:* ${
      fulfillmentType === 'delivery' ? `Delivery to ${selectedCity}` : `Café Pickup in ${selectedCity}`
    }%0A*Name:* ${customerName || 'Customer'}`;

    window.open(`https://wa.me/919820012345?text=${msg}`, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[#191919]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="fixed inset-y-0 right-0 max-w-full flex pl-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-screen max-w-md bg-[#FAF5E8] border-l border-[#E8DEC7] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#E8DEC7] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#8A573C]" />
              <h2 className="text-xl font-bold font-['Outfit'] text-[#191919]">Tasting Bag</h2>
              <span className="text-xs bg-[#191919] text-[#FAF5E8] px-2 py-0.5 rounded-full font-mono">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close tasting bag"
              className="p-2 hover:bg-[#EFE4CA] rounded-full text-[#191919] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {orderSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#A3E635] mx-auto" />
                <h3 className="text-2xl font-bold font-['Outfit'] text-[#191919]">Order Inquiry Received!</h3>
                <p className="text-sm text-[#191919]/70 leading-relaxed">
                  Thank you, <span className="font-semibold">{customerName}</span>. Your Brewbox tasting order inquiry is registered with reference code:
                </p>
                <div className="p-3 bg-[#EFE4CA] rounded-xl font-mono text-base font-extrabold text-[#191919] tracking-wider inline-block">
                  {orderSubmitted}
                </div>
                <p className="text-xs text-[#191919]/60">
                  Our barista team in {selectedCity} will contact your phone ({customerPhone}) shortly to confirm preparation time and dispatch.
                </p>
                <button
                  onClick={() => {
                    setOrderSubmitted(null);
                    onClearCart();
                    onClose();
                  }}
                  className="mt-4 px-6 py-3 bg-[#191919] text-[#FAF5E8] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#8A573C] transition-colors"
                >
                  Start New Selection
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EFE4CA] flex items-center justify-center mx-auto text-2xl">
                  ☕
                </div>
                <h3 className="text-lg font-bold text-[#191919]">Your tasting bag is empty</h3>
                <p className="text-xs text-[#191919]/70 max-w-xs mx-auto">
                  Explore our signature brews, ceremonial matcha, or handcrafted gift hampers to add your first selection.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToMenu();
                  }}
                  className="px-5 py-2.5 bg-[#191919] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#8A573C] transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <>
                {/* Free Shipping Progress */}
                <div className="bg-[#EFE4CA]/70 p-3.5 rounded-xl border border-[#E8DEC7] text-xs">
                  {subtotal >= 999 ? (
                    <span className="text-emerald-800 font-bold flex items-center gap-1.5">
                      ✓ Free Roastery delivery unlocked for this order!
                    </span>
                  ) : (
                    <span>
                      Add <strong className="font-mono">₹{999 - subtotal}</strong> more for complimentary delivery.
                    </span>
                  )}
                </div>

                {/* Items List */}
                <div className="divide-y divide-[#E8DEC7]">
                  {items.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xl bg-[#EFE4CA] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-bold text-[#191919] truncate">{item.name}</h4>
                          <span className="text-sm font-bold font-mono text-[#191919] ml-2">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                        {item.customization?.milk && (
                          <p className="text-xs text-[#8A573C] mt-0.5">{item.customization.milk}</p>
                        )}
                        {item.customization?.temperature && (
                          <p className="text-[11px] text-[#191919]/60">{item.customization.temperature}</p>
                        )}

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-[#E8DEC7] rounded-lg bg-white overflow-hidden">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1 hover:bg-[#EFE4CA] text-[#191919] transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-mono font-bold text-[#191919]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1 hover:bg-[#EFE4CA] text-[#191919] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.id)}
                            aria-label="Remove item"
                            className="text-[#191919]/40 hover:text-red-500 p-1 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Fulfillment Options */}
                <div className="pt-4 border-t border-[#E8DEC7] space-y-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#191919]">
                    Fulfillment Preference
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('delivery')}
                      className={`p-2.5 text-xs font-bold rounded-xl border text-center transition-colors ${
                        fulfillmentType === 'delivery'
                          ? 'bg-[#191919] text-[#FAF5E8] border-[#191919]'
                          : 'bg-white text-[#191919] border-[#E8DEC7] hover:bg-[#FAF5E8]'
                      }`}
                    >
                      Roastery Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillmentType('pickup')}
                      className={`p-2.5 text-xs font-bold rounded-xl border text-center transition-colors ${
                        fulfillmentType === 'pickup'
                          ? 'bg-[#191919] text-[#FAF5E8] border-[#191919]'
                          : 'bg-white text-[#191919] border-[#E8DEC7] hover:bg-[#FAF5E8]'
                      }`}
                    >
                      Café Pickup
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#191919]/70 block mb-1">
                      Target City / Hub
                    </label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl focus:outline-none focus:border-[#191919]"
                    >
                      <option value="Bengaluru">Bengaluru (Indiranagar Roastery)</option>
                      <option value="Mumbai">Mumbai (Bandra West)</option>
                      <option value="New Delhi">New Delhi (Hauz Khas)</option>
                    </select>
                  </div>

                  {/* Customer Quick Info */}
                  <form onSubmit={handleEnquirySubmit} className="space-y-2 pt-2">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl focus:outline-none focus:border-[#191919]"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp (+91 ...)"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs bg-white border border-[#E8DEC7] rounded-xl focus:outline-none focus:border-[#191919]"
                    />
                  </form>
                </div>
              </>
            )}
          </div>

          {/* Footer Subtotal & Action */}
          {items.length > 0 && !orderSubmitted && (
            <div className="p-6 border-t border-[#E8DEC7] bg-[#FDFCFA] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#191919]/70">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold text-[#191919]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#191919]/70">
                  <span>Delivery ({selectedCity})</span>
                  <span className="font-mono font-bold text-[#191919]">
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#191919] pt-2 border-t border-[#E8DEC7]">
                  <span>Total</span>
                  <span className="font-mono">₹{total}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleEnquirySubmit}
                  className="w-full py-3 px-4 bg-[#191919] hover:bg-[#8A573C] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <span>Submit Order Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppEnquiry}
                  className="w-full py-2.5 px-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 border border-[#25D366]/30"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

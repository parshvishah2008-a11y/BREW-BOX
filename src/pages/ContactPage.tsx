import React, { useState } from 'react';
import { CAFE_LOCATIONS, FAQS } from '../data/coffeeData';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, ChevronUp, CheckCircle, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Bengaluru',
    topic: 'Café Visit & Table Reservation',
    message: '',
  });
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      alert('Please fill out all required contact fields.');
      return;
    }
    const ticketId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(ticketId);
  };

  const handleWhatsAppDirect = () => {
    const text = `Hello Brewbox Concierge! My name is ${formData.name || 'Coffee Enthusiast'}. I have an enquiry regarding ${formData.topic}.`;
    window.open(`https://wa.me/919820012345?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-20">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8A573C]">
          <span>Get in Touch</span>
          <span aria-hidden="true">·</span>
          <span>We'd Love to Hear From You</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black font-['Outfit'] text-[#191919] tracking-tight">
          Cafés, Concierge & Enquiries
        </h1>
        <p className="text-sm sm:text-base text-[#191919]/75 max-w-2xl leading-relaxed">
          Whether you are stopping by for a morning Spanish Latte, planning a wedding gifting order, or exploring wholesale bean supply for your creative studio.
        </p>
      </div>

      {/* 3 Café Locations Cards */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-['Outfit'] text-[#191919]">
          Our Roastery & Café Locations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAFE_LOCATIONS.map((cafe) => (
            <div
              key={cafe.id}
              className="bg-[#FDFCFA] rounded-2xl border border-[#E8DEC7] overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#C9A992] motion-reduce:hover:translate-y-0"
            >
              <div className="aspect-[16/10] bg-[#EFE4CA] relative overflow-hidden">
                <img
                  src={cafe.image}
                  alt={cafe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#191919] text-[#FAF5E8] text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  {cafe.city}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#191919]">{cafe.name}</h3>
                  <div className="space-y-1.5 text-xs text-[#191919]/75">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#8A573C] shrink-0 mt-0.5" />
                      <span>{cafe.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#8A573C] shrink-0" />
                      <span>{cafe.hours}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#8A573C] shrink-0" />
                      <span className="font-mono">{cafe.phone}</span>
                    </p>
                  </div>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(cafe.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#191919] hover:text-[#8A573C] underline pt-2"
                >
                  <span>Open in Google Maps →</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form & Direct Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Form */}
        <div className="lg:col-span-7 bg-[#FAF5E8] rounded-3xl border border-[#E8DEC7] p-8 sm:p-10">
          <div className="space-y-2 mb-6">
            <h3 className="text-2xl font-bold font-['Outfit'] text-[#191919]">
              Send Us a Message
            </h3>
            <p className="text-xs sm:text-sm text-[#191919]/70">
              Fill out the form below and our team will get back to you within 4 business hours.
            </p>
          </div>

          {submittedRef ? (
            <div className="bg-[#FDFCFA] border border-[#E8DEC7] rounded-2xl p-8 text-center space-y-4">
              <CheckCircle className="w-12 h-12 text-[#84CC16] mx-auto" />
              <h4 className="text-xl font-bold text-[#191919]">Message Dispatched</h4>
              <p className="text-xs sm:text-sm text-[#191919]/70 max-w-sm mx-auto">
                Thank you for reaching out, <strong>{formData.name}</strong>. Your enquiry has been assigned reference ID:
              </p>
              <div className="inline-block px-4 py-2 bg-[#EFE4CA] rounded-xl font-mono text-sm font-bold text-[#191919]">
                {submittedRef}
              </div>
              <p className="text-xs text-[#191919]/60">
                We sent a confirmation copy to {formData.email}.
              </p>
              <button
                onClick={() => {
                  setSubmittedRef(null);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    city: 'Bengaluru',
                    topic: 'Café Visit & Table Reservation',
                    message: '',
                  });
                }}
                className="mt-4 px-5 py-2.5 bg-[#191919] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#8A573C] transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#191919]/70 block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aditi Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#8A573C]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191919]/70 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="aditi@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#8A573C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#191919]/70 block mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98200 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#8A573C]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191919]/70 block mb-1">
                    Nearest City
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#8A573C]"
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Other">Other Region (Pan-India)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#191919]/70 block mb-1">
                  Enquiry Subject
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#8A573C]"
                >
                  <option value="Café Visit & Table Reservation">Café Visit & Table Reservation</option>
                  <option value="Corporate Gifting & Hampers">Corporate Gifting & Hampers</option>
                  <option value="Private Events & Pop-ups">Private Events & Pop-ups</option>
                  <option value="Wholesale Bean Supply">Wholesale Bean Supply & Equipment</option>
                  <option value="General Feedback">Customer Feedback & Support</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#191919]/70 block mb-1">
                  Your Message / Request *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help? Tell us about your group size, dates, or gifting quantity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DEC7] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#8A573C] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-6 bg-[#191919] hover:bg-[#8A573C] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#A3E635]" />
                  <span>Send Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="py-3 px-5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] text-xs font-bold rounded-xl transition-colors border border-[#25D366]/30 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Direct Concierge & Hours Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#191919] text-[#FAF5E8] rounded-3xl p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A3E635]">Direct Concierge</span>
            <h3 className="text-2xl font-bold font-['Outfit']">Instant Assistance</h3>
            <p className="text-xs sm:text-sm text-[#FAF5E8]/70 leading-relaxed">
              Have an urgent event or need same-day beans in Bengaluru or Mumbai? Reach our roastery supervisor directly:
            </p>

            <div className="space-y-3 text-xs pt-2">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#A3E635]" />
                <span className="font-mono text-sm font-semibold">+91 98200 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#A3E635]" />
                <span className="text-sm">concierge@brewboxcoffee.in</span>
              </div>
            </div>
          </div>

          <div className="bg-[#EFE4CA]/60 rounded-3xl p-8 border border-[#E8DEC7] space-y-3">
            <h4 className="text-base font-bold text-[#191919]">Roastery Tour & Cupping Sessions</h4>
            <p className="text-xs text-[#191919]/75 leading-relaxed">
              We host free public coffee cuppings every Saturday at 10:30 AM at our Indiranagar Flagship Roastery. Space is limited to 12 seats per session.
            </p>
            <p className="text-xs font-bold text-[#8A573C]">
              RSVP by sending "Cupping RSVP" in your message above.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="space-y-6 pt-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8A573C]">Got Questions?</span>
          <h2 className="text-3xl font-extrabold font-['Outfit'] text-[#191919]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#E8DEC7] border-y border-[#E8DEC7]">
          {FAQS.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div key={index} className="py-4">
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full text-left flex items-center justify-between gap-4 py-2 hover:text-[#8A573C] transition-colors"
                >
                  <span className="text-base font-bold text-[#191919]">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#8A573C] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#191919]/50 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <p className="text-sm text-[#191919]/75 pt-2 pb-3 leading-relaxed max-w-3xl animate-in fade-in duration-150">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

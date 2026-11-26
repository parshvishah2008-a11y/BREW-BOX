import { X } from 'lucide-react';

interface PolicyModalProps {
  policy: 'privacy' | 'terms' | 'shipping' | null;
  onClose: () => void;
}

export default function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'November 2026',
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#191919]/80 leading-relaxed">
          <p>
            At Brewbox Specialty Coffee Private Limited, we value and respect your privacy. This policy explains how we handle your personal data when browsing our menu, placing tasting bag inquiries, or subscribing to our newsletters.
          </p>
          <h4 className="font-bold text-[#191919]">1. Information We Collect</h4>
          <p>
            We collect contact information (such as your name, phone number, delivery address, and email) solely to coordinate your coffee delivery, prepare café orders, or respond to corporate gifting inquiries.
          </p>
          <h4 className="font-bold text-[#191919]">2. Use of Information</h4>
          <p>
            Your information is used strictly to fulfill your orders, provide barista concierge updates via SMS/WhatsApp, and send our dispatch newsletters if you have opted in. We never sell or rent your personal data to third parties.
          </p>
          <h4 className="font-bold text-[#191919]">3. Data Security & Storage</h4>
          <p>
            All submitted inquiries are protected with industry-standard TLS encryption. You can request deletion of your information anytime by emailing hello@brewboxcoffee.in.
          </p>
        </div>
      ),
    },
    terms: {
      title: 'Terms of Service',
      lastUpdated: 'November 2026',
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#191919]/80 leading-relaxed">
          <p>
            Welcome to Brewbox. By accessing our marketing website and placing menu or gift inquiries, you agree to these Terms of Service.
          </p>
          <h4 className="font-bold text-[#191919]">1. Menu Availability & Pricing</h4>
          <p>
            All prices are stated in Indian Rupees (₹) and are inclusive of statutory taxes unless otherwise noted. Micro-lot estate coffees are subject to seasonal harvest availability.
          </p>
          <h4 className="font-bold text-[#191919]">2. Café & Dine-in Code</h4>
          <p>
            Our flagship spaces in Bengaluru, Mumbai, and Delhi are community-centered spaces dedicated to craft coffee appreciation. Respectful conduct towards fellow patrons and barista staff is required.
          </p>
          <h4 className="font-bold text-[#191919]">3. Intellectual Property</h4>
          <p>
            All photography, typography, brand marks, and recipes featured on this website are the proprietary property of Brewbox Specialty Coffee.
          </p>
        </div>
      ),
    },
    shipping: {
      title: 'Shipping, Delivery & Returns',
      lastUpdated: 'November 2026',
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#191919]/80 leading-relaxed">
          <p>
            We strive to get fresh roasted coffee and artisanal gift boxes to your doorstep in peak condition.
          </p>
          <h4 className="font-bold text-[#191919]">1. Delivery Timelines</h4>
          <p>
            • Same-Day Roastery Express: Available in Bengaluru, Mumbai, and Delhi-NCR for orders confirmed before 2:00 PM.<br />
            • Pan-India Air Courier: Dispatched within 24 hours of roasting; delivered within 2–4 business days with carbon-neutral shipping.
          </p>
          <h4 className="font-bold text-[#191919]">2. Complimentary Delivery</h4>
          <p>
            Orders over ₹999 qualify for free shipping. Standard shipping for orders under ₹999 is a flat ₹90.
          </p>
          <h4 className="font-bold text-[#191919]">3. Freshness Guarantee & Replacements</h4>
          <p>
            If your coffee beans or gift hamper arrives damaged or defective in transit, notify us within 48 hours with a photo at support@brewboxcoffee.in for an immediate free replacement or refund.
          </p>
        </div>
      ),
    },
  }[policy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191919]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-[#FAF5E8] rounded-2xl border border-[#E8DEC7] max-w-xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 text-[#191919] hover:bg-[#EFE4CA] rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl sm:text-2xl font-bold font-['Outfit'] text-[#191919] mb-1">
          {content.title}
        </h3>
        <p className="text-xs text-[#8A573C] font-semibold mb-6">
          Last updated: {content.lastUpdated}
        </p>

        {content.body}

        <div className="mt-8 pt-4 border-t border-[#E8DEC7] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#191919] text-[#FAF5E8] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#8A573C] transition-colors"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}

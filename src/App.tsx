import React, { useState, useEffect } from 'react';
import { Page, MenuItem, GiftItem, CartItem } from './types';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import GiftingPage from './pages/GiftingPage';
import OurStoryPage from './pages/OurStoryPage';
import ContactPage from './pages/ContactPage';
import ItemDetailModal from './components/ItemDetailModal';
import GiftEnquiryModal from './components/GiftEnquiryModal';
import CartDrawer from './components/CartDrawer';
import PolicyModal from './components/PolicyModal';
import { ShoppingBag, Check } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('brewbox_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quickViewItem, setQuickViewItem] = useState<MenuItem | null>(null);
  const [giftModalItem, setGiftModalItem] = useState<GiftItem | null>(null);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | 'shipping' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Page;
      if (['home', 'menu', 'gifting', 'story', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('brewbox_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddDrinkToBag = (
    item: MenuItem,
    customization?: { milk?: string; temperature?: string }
  ) => {
    const instanceId = `${item.id}-${customization?.milk || 'std'}-${customization?.temperature || 'std'}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === instanceId);
      if (existing) {
        return prev.map((i) =>
          i.id === instanceId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: instanceId,
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          image: item.image,
          customization,
        },
      ];
    });
    showToast(`Added "${item.name}" to Tasting Bag!`);
  };

  const handleAddGiftToBag = (gift: GiftItem, quantity: number, giftNote?: string) => {
    const instanceId = `${gift.id}-${Date.now()}`;
    setCartItems((prev) => [
      ...prev,
      {
        id: instanceId,
        productId: gift.id,
        name: gift.name,
        price: gift.price,
        quantity,
        image: gift.image,
        customization: { giftNote },
      },
    ]);
    showToast(`Added ${quantity}x "${gift.name}" to Tasting Bag!`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5E8] text-[#191919] selection:bg-[#A3E635] selection:text-[#191919]">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main Top Bar Contract Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onQuickViewDrink={setQuickViewItem}
            onAddToBag={handleAddDrinkToBag}
            onOpenGiftModal={setGiftModalItem}
          />
        )}

        {currentPage === 'menu' && (
          <MenuPage
            onQuickViewDrink={setQuickViewItem}
            onAddToBag={handleAddDrinkToBag}
          />
        )}

        {currentPage === 'gifting' && (
          <GiftingPage
            onOpenGiftModal={setGiftModalItem}
            onAddGiftToBag={handleAddGiftToBag}
          />
        )}

        {currentPage === 'story' && <OurStoryPage onNavigate={handleNavigate} />}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} onOpenPolicy={setActivePolicy} />

      {/* Modals & Drawers */}
      <ItemDetailModal
        item={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onAddToBag={handleAddDrinkToBag}
      />

      <GiftEnquiryModal
        gift={giftModalItem}
        onClose={() => setGiftModalItem(null)}
        onAddGiftToBag={handleAddGiftToBag}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNavigateToMenu={() => handleNavigate('menu')}
      />

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#191919] text-[#FAF5E8] px-4 py-3 rounded-2xl shadow-2xl border border-[#A3E635]/40 flex items-center gap-3 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="w-5 h-5 rounded-full bg-[#A3E635] text-[#191919] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="ml-2 text-[#A3E635] hover:underline uppercase text-[10px] tracking-wider font-bold"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { AboutThreeInOne } from './components/AboutThreeInOne';
import { BackToTop } from './components/BackToTop';
import { CartCheckoutDrawer, type CartItem, type DrawerMode } from './components/CartCheckoutDrawer';
import { ContactFaqSection } from './components/ContactFaqSection';
import { ContentEditorDrawer } from './components/ContentEditorDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductDetailsSection } from './components/ProductDetailsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SocialGallerySection } from './components/SocialGallerySection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { DEFAULT_SITE_CONFIG, type ProductColorVariant, type SiteConfig } from './config/siteConfig';

const STORAGE_CONFIG_KEY = 'sonalume_site_config_v16';
const STORAGE_CART_KEY = 'sonalume_cart_v4';

function loadSavedConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    return { ...DEFAULT_SITE_CONFIG, ...JSON.parse(raw) } as SiteConfig;
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function loadSavedCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(loadSavedConfig);
  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>('cart');
  const [editorOpen, setEditorOpen] = useState(false);
  const [promoDismissed, setPromoDismissed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const handleAddToCart = (
    color: ProductColorVariant,
    quantity: number,
    openCheckoutImmediately = false,
    engravingName?: string
  ) => {
    const cleanEngraving = engravingName?.trim() || undefined;
    const itemKey = `${color.id}::${(cleanEngraving ?? '').toLowerCase()}`;

    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => (item.itemKey || item.colorId) === itemKey);
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + quantity,
          unitPrice: config.product.price,
          colorName: color.name,
          image: color.image,
          engraving: cleanEngraving,
        };
        return next;
      }
      return [
        ...prev,
        {
          itemKey,
          colorId: color.id,
          colorName: color.name,
          image: color.image,
          unitPrice: config.product.price,
          quantity,
          engraving: cleanEngraving,
        },
      ];
    });

    setDrawerMode(openCheckoutImmediately ? 'checkout' : 'cart');
    setCartOpen(true);
  };

  const handleUpdateQuantity = (itemKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          (item.itemKey || item.colorId) === itemKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemKey: string) => {
    setCart((prev) => prev.filter((item) => (item.itemKey || item.colorId) !== itemKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleResetDefaults = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(STORAGE_CONFIG_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const totalItemsInBag = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#261D17]">
      <Navbar
        config={config}
        cartCount={totalItemsInBag}
        onOpenCart={() => {
          setDrawerMode('cart');
          setCartOpen(true);
        }}
        promoDismissed={promoDismissed}
        onDismissPromo={() => setPromoDismissed(true)}
      />

      <main className="flex-1">
        <HeroSection config={config} />
        <AboutThreeInOne config={config} />
        <ProductDetailsSection config={config} onAddToCart={handleAddToCart} />
        <WhyChooseSection config={config} />
        <ReviewsSection config={config} />
        <SocialGallerySection config={config} />
        <SustainabilitySection config={config} />
        <ContactFaqSection config={config} />
      </main>

      <Footer config={config} onOpenEditor={() => setEditorOpen(true)} />

      <CartCheckoutDrawer
        open={cartOpen}
        mode={drawerMode}
        onModeChange={setDrawerMode}
        onClose={() => setCartOpen(false)}
        config={config}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ContentEditorDrawer
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        config={config}
        onChangeConfig={setConfig}
        onResetDefaults={handleResetDefaults}
      />

      <BackToTop />
    </div>
  );
}

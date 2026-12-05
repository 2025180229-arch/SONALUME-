import { useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface ContentEditorDrawerProps {
  open: boolean;
  onClose: () => void;
  config: SiteConfig;
  onChangeConfig: (next: SiteConfig) => void;
  onResetDefaults: () => void;
}

type EditorTab = 'brand' | 'product' | 'social' | 'reviews';

export function ContentEditorDrawer({
  open,
  onClose,
  config,
  onChangeConfig,
  onResetDefaults,
}: ContentEditorDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('product');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Live Site Content Editor">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1E1610]/55 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl bg-[#FAF6F0] text-[#261D17] h-full flex flex-col shadow-2xl border-l border-[#E3D7C7]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E3D7C7] bg-[#FFFFFF] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-medium text-[#261D17]">
              Edit Storefront Content
            </h2>
            <p className="text-xs text-[#6F5D4F]">
              Live edits save locally · Also editable in src/config/siteConfig.ts
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close content editor"
            className="w-9 h-9 rounded-full hover:bg-[#EFE7DC] flex items-center justify-center text-[#5C4738] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 border-b border-[#E3D7C7] bg-[#F3ECE1] flex items-center gap-2 overflow-x-auto">
          {(
            [
              { id: 'product', label: 'Product & Specs' },
              { id: 'brand', label: 'Hero & Banner' },
              { id: 'social', label: 'Social & Contact' },
              { id: 'reviews', label: 'Reviews' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-[#261D17] text-[#FAF6F0]'
                  : 'bg-[#FAF6F0] text-[#5C4738] hover:bg-[#FFFFFF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Form Fields */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
          {tab === 'product' && (
            <>
              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Product Name</label>
                <input
                  type="text"
                  value={config.product.name}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      product: { ...config.product, name: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#261D17] mb-1">Currency</label>
                  <input
                    type="text"
                    value={config.product.currencySymbol}
                    onChange={(e) =>
                      onChangeConfig({
                        ...config,
                        product: { ...config.product, currencySymbol: e.target.value },
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#261D17] mb-1">Price</label>
                  <input
                    type="number"
                    min={0}
                    step="0.10"
                    value={config.product.price}
                    onChange={(e) =>
                      onChangeConfig({
                        ...config,
                        product: { ...config.product, price: Math.max(0, Number(e.target.value) || 0) },
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#261D17] mb-1">Shipping Fee</label>
                  <input
                    type="number"
                    min={0}
                    value={config.product.shippingFee}
                    onChange={(e) =>
                      onChangeConfig({
                        ...config,
                        product: { ...config.product, shippingFee: Math.max(0, Number(e.target.value) || 0) },
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Product Description</label>
                <textarea
                  rows={3}
                  value={config.product.description}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      product: { ...config.product, description: e.target.value },
                    })
                  }
                  className="w-full p-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E3D7C7]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C7562]">
                  Available Colours & Images
                </p>
                {config.product.colors.map((color, idx) => (
                  <div key={color.id} className="p-3 rounded-xl bg-white border border-[#E3D7C7] space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        aria-label={`Colour ${idx + 1} name`}
                        value={color.name}
                        onChange={(e) => {
                          const nextColors = [...config.product.colors];
                          nextColors[idx] = { ...color, name: e.target.value };
                          onChangeConfig({ ...config, product: { ...config.product, colors: nextColors } });
                        }}
                        className="col-span-2 h-9 px-2.5 rounded-lg border border-[#E3D7C7] text-xs"
                      />
                      <input
                        type="color"
                        aria-label={`Colour ${idx + 1} swatch`}
                        value={color.swatchHex}
                        onChange={(e) => {
                          const nextColors = [...config.product.colors];
                          nextColors[idx] = { ...color, swatchHex: e.target.value };
                          onChangeConfig({ ...config, product: { ...config.product, colors: nextColors } });
                        }}
                        className="w-full h-9 rounded-lg border border-[#E3D7C7] cursor-pointer"
                      />
                    </div>
                    <input
                      type="text"
                      aria-label={`Colour ${idx + 1} image path`}
                      value={color.image}
                      onChange={(e) => {
                        const nextColors = [...config.product.colors];
                        nextColors[idx] = { ...color, image: e.target.value };
                        onChangeConfig({ ...config, product: { ...config.product, colors: nextColors } });
                      }}
                      className="w-full h-9 px-2.5 rounded-lg border border-[#E3D7C7] text-xs text-[#5C4738]"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E3D7C7]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C7562]">
                  Product Specifications
                </p>
                {config.product.specifications.map((spec, idx) => (
                  <div key={spec.id} className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={spec.label}
                      onChange={(e) => {
                        const nextSpecs = [...config.product.specifications];
                        nextSpecs[idx] = { ...spec, label: e.target.value };
                        onChangeConfig({ ...config, product: { ...config.product, specifications: nextSpecs } });
                      }}
                      className="h-9 px-2.5 rounded-lg bg-white border border-[#E3D7C7] text-xs"
                    />
                    <input
                      type="text"
                      value={spec.value}
                      onChange={(e) => {
                        const nextSpecs = [...config.product.specifications];
                        nextSpecs[idx] = { ...spec, value: e.target.value };
                        onChangeConfig({ ...config, product: { ...config.product, specifications: nextSpecs } });
                      }}
                      className="h-9 px-2.5 rounded-lg bg-white border border-[#E3D7C7] text-xs"
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'brand' && (
            <>
              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Promotional Banner Text</label>
                <input
                  type="text"
                  value={config.promoBanner.text}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      promoBanner: { ...config.promoBanner, text: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={config.hero.headline}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      hero: { ...config.hero, headline: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Hero Intro Paragraph</label>
                <textarea
                  rows={3}
                  value={config.hero.intro}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      hero: { ...config.hero, intro: e.target.value },
                    })
                  }
                  className="w-full p-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Hero Background Image Path / URL</label>
                <input
                  type="text"
                  value={config.hero.heroImage}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      hero: { ...config.hero, heroImage: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7] text-xs"
                />
              </div>
            </>
          )}

          {tab === 'social' && (
            <>
              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">Contact Email</label>
                <input
                  type="email"
                  value={config.contact.email}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      contact: { ...config.contact, email: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#261D17] mb-1">WhatsApp Number (with country code)</label>
                <input
                  type="text"
                  value={config.contact.whatsappNumber}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      contact: { ...config.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#E3D7C7]"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E3D7C7]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C7562]">
                  Social Media Accounts
                </p>
                {config.social.links.map((link, idx) => (
                  <div key={link.platform} className="p-3 rounded-xl bg-white border border-[#E3D7C7] space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#261D17]">
                      <span>{link.label}</span>
                    </div>
                    <input
                      type="text"
                      aria-label={`${link.label} handle`}
                      value={link.handle}
                      onChange={(e) => {
                        const nextLinks = [...config.social.links];
                        nextLinks[idx] = { ...link, handle: e.target.value };
                        onChangeConfig({ ...config, social: { ...config.social, links: nextLinks } });
                      }}
                      placeholder="Handle"
                      className="w-full h-9 px-2.5 rounded-lg border border-[#E3D7C7] text-xs"
                    />
                    <input
                      type="url"
                      aria-label={`${link.label} URL`}
                      value={link.url}
                      onChange={(e) => {
                        const nextLinks = [...config.social.links];
                        nextLinks[idx] = { ...link, url: e.target.value };
                        onChangeConfig({ ...config, social: { ...config.social, links: nextLinks } });
                      }}
                      placeholder="https://..."
                      className="w-full h-9 px-2.5 rounded-lg border border-[#E3D7C7] text-xs text-[#5C4738]"
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'reviews' && (
            <div className="space-y-4">
              {config.reviews.items.map((review, idx) => (
                <div key={review.id} className="p-4 rounded-2xl bg-white border border-[#E3D7C7] space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={review.name}
                      onChange={(e) => {
                        const next = [...config.reviews.items];
                        next[idx] = { ...review, name: e.target.value };
                        onChangeConfig({ ...config, reviews: { ...config.reviews, items: next } });
                      }}
                      className="h-9 px-2.5 rounded-lg border border-[#E3D7C7] text-xs font-medium"
                    />
                    <input
                      type="text"
                      value={review.role}
                      onChange={(e) => {
                        const next = [...config.reviews.items];
                        next[idx] = { ...review, role: e.target.value };
                        onChangeConfig({ ...config, reviews: { ...config.reviews, items: next } });
                      }}
                      className="h-9 px-2.5 rounded-lg border border-[#E3D7C7] text-xs"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={review.quote}
                    onChange={(e) => {
                      const next = [...config.reviews.items];
                      next[idx] = { ...review, quote: e.target.value };
                      onChangeConfig({ ...config, reviews: { ...config.reviews, items: next } });
                    }}
                    className="w-full p-2.5 rounded-lg border border-[#E3D7C7] text-xs"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#E3D7C7] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E3D7C7] hover:bg-[#EFE7DC] text-xs font-medium text-[#5C4738] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E3D7C7] bg-[#FAF6F0] hover:bg-[#EFE7DC] text-xs font-medium text-[#261D17] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#C67A28]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Config Copied' : 'Copy JSON'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#261D17] text-[#FAF6F0] text-xs font-semibold hover:bg-[#3B2E25] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

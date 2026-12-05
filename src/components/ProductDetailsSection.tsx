import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Share2, ShoppingBag, Star } from 'lucide-react';
import type { ProductColorVariant, SiteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface ProductDetailsSectionProps {
  config: SiteConfig;
  onAddToCart: (
    color: ProductColorVariant,
    quantity: number,
    openCheckoutImmediately?: boolean,
    engravingName?: string
  ) => void;
}

export function ProductDetailsSection({
  config,
  onAddToCart,
}: ProductDetailsSectionProps) {
  const { product } = config;
  const [selectedColorId, setSelectedColorId] = useState(product.colors[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [activeImageSrc, setActiveImageSrc] = useState(product.colors[0]?.image ?? '');
  const [activeImageAlt, setActiveImageAlt] = useState(product.colors[0]?.alt ?? product.name);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [engravingSelected, setEngravingSelected] = useState(false);
  const [engravingText, setEngravingText] = useState('');
  const [engravingError, setEngravingError] = useState<string | null>(null);

  const selectedColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  useEffect(() => {
    if (selectedColor) {
      setActiveImageSrc(selectedColor.image);
      setActiveImageAlt(selectedColor.alt);
    }
  }, [selectedColor]);

  const galleryThumbs = [
    ...product.colors.map((c) => ({
      id: c.id,
      label: c.name,
      image: c.image,
      alt: c.alt,
      colorId: c.id,
    })),
    ...product.extraImages.map((img) => ({
      id: img.id,
      label: img.label,
      image: img.image,
      alt: img.alt,
      colorId: null as string | null,
    })),
  ];

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `${config.brand.name} — ${config.brand.slogan}`,
          url: shareUrl,
        });
        setShareFeedback('Shared');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareFeedback('Product link copied');
      }
    } catch {
      setShareFeedback('Ready to share');
    }
    window.setTimeout(() => setShareFeedback(null), 2600);
  };

  const handleAdd = (buyNow = false) => {
    if (!selectedColor) return;
    setEngravingError(null);
    const trimmedEngraving = engravingText.trim();
    if (product.engraving.enabled && engravingSelected && !trimmedEngraving) {
      setEngravingError('Please enter a name to engrave, or select "No Engraving".');
      return;
    }

    onAddToCart(
      selectedColor,
      quantity,
      buyNow,
      product.engraving.enabled && engravingSelected ? trimmedEngraving : undefined
    );
    if (!buyNow) {
      setAddedFeedback(true);
      window.setTimeout(() => setAddedFeedback(false), 1800);
    }
  };

  return (
    <section id="shop" className="py-20 sm:py-28 bg-[#FFFFFF] border-y border-[#E3D7C7]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Sticky Product Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div className="w-full rounded-3xl overflow-hidden border border-[#E3D7C7] bg-[#FFFFFF]">
              <ResilientImage
                src={activeImageSrc}
                alt={activeImageAlt}
                fallbackLabel={product.name}
                className="w-full h-auto block transition-opacity duration-200"
              />
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-2.5 w-full">
                {galleryThumbs.map((thumb) => {
                  const isActive = activeImageSrc === thumb.image;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => {
                        setActiveImageSrc(thumb.image);
                        setActiveImageAlt(thumb.alt);
                        if (thumb.colorId) {
                          setSelectedColorId(thumb.colorId);
                        }
                      }}
                      aria-label={`View ${thumb.label}`}
                      className={`aspect-square rounded-xl overflow-hidden border transition-all cursor-pointer bg-[#FAF6F0] ${
                        isActive
                          ? 'border-[#C67A28] ring-2 ring-[#C67A28]/30'
                          : 'border-[#E3D7C7] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={thumb.image}
                        alt={thumb.alt}
                        fallbackLabel={thumb.label}
                        className="w-full h-full object-cover block"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E3D7C7] bg-[#FAF6F0] hover:bg-[#EFE7DC] text-xs font-medium text-[#261D17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#5C4738]" aria-hidden="true" />
                  <span>{shareFeedback ?? 'Share Product'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase & Specification Module */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-2">
                {product.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.14] mb-3">
                {product.name}
              </h2>
              <p className="text-sm text-[#6F5D4F] mb-4">
                {product.tagline}
              </p>

              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#E3D7C7]">
                <div className="flex items-baseline gap-2.5">
                  <p className="text-2xl sm:text-3xl font-semibold text-[#261D17] tabular-nums">
                    {product.currencySymbol}
                    {product.price.toFixed(2)}
                  </p>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C67A28]">
                    Early Bird Price
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#5C4738]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#261D17]">
                    <Star className="w-3.5 h-3.5 fill-[#C67A28] text-[#C67A28]" aria-hidden="true" />
                    <span className="tabular-nums">{product.ratingAverage}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.reviewCountText}</span>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#5C4738] leading-relaxed">
              {product.description}
            </p>

            {/* Lighting Colours & Availability */}
            {selectedColor && (
              <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E3D7C7] space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-[#261D17]">
                    Colours: <span className="text-[#5C4738]">Available in 7 colours</span>
                  </span>
                  <span className="text-xs text-[#8C7562]">{product.availabilityLabel}</span>
                </div>
                <p className="text-xs text-[#6F5D4F]">{selectedColor.finishNote}</p>
              </div>
            )}

            {/* Complimentary Name Engraving (Free of Charge) */}
            {product.engraving.enabled && (
              <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E3D7C7] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#261D17]">
                    {product.engraving.title}
                  </span>
                  <span className="text-xs font-semibold text-[#C67A28]">
                    {product.engraving.freeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEngravingSelected(false);
                      setEngravingError(null);
                    }}
                    className={`h-10 px-3 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      !engravingSelected
                        ? 'border-[#261D17] bg-[#FFFFFF] text-[#261D17]'
                        : 'border-[#E3D7C7] bg-transparent text-[#5C4738] hover:bg-[#FFFFFF]/60'
                    }`}
                  >
                    No Engraving
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEngravingSelected(true);
                      setEngravingError(null);
                    }}
                    className={`h-10 px-3 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      engravingSelected
                        ? 'border-[#261D17] bg-[#FFFFFF] text-[#261D17]'
                        : 'border-[#E3D7C7] bg-transparent text-[#5C4738] hover:bg-[#FFFFFF]/60'
                    }`}
                  >
                    Engrave Name (Free)
                  </button>
                </div>

                {engravingSelected ? (
                  <div className="space-y-2">
                    <div className="relative">
                      <input
                        type="text"
                        maxLength={product.engraving.maxLength}
                        value={engravingText}
                        onChange={(e) => {
                          setEngravingText(e.target.value);
                          setEngravingError(null);
                        }}
                        placeholder={product.engraving.placeholder}
                        aria-label="Custom engraving name"
                        className="w-full h-11 pl-3.5 pr-14 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm text-[#261D17] placeholder:text-[#8C7562]/70 focus:border-[#C67A28] focus:outline-none"
                      />
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-[#8C7562] tabular-nums">
                        {engravingText.length}/{product.engraving.maxLength}
                      </span>
                    </div>

                    {engravingText.trim() && (
                      <p className="text-xs text-[#5C4738]">
                        Base preview:{' '}
                        <span className="font-display tracking-wider uppercase text-[#261D17] font-medium">
                          {engravingText.trim()}
                        </span>{' '}
                        · + {product.currencySymbol}0.00
                      </p>
                    )}

                    {engravingError && (
                      <p role="alert" className="text-xs font-medium text-[#A63A2B]">
                        {engravingError}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-[#6F5D4F]">{product.engraving.helperText}</p>
                )}
              </div>
            )}

            {/* Quantity & Purchase Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center rounded-full border border-[#E3D7C7] bg-[#FAF6F0] h-12 px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#261D17] hover:bg-[#EFE7DC] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#261D17]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#261D17] hover:bg-[#EFE7DC] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(false)}
                  className="flex-1 h-12 px-6 rounded-full bg-[#261D17] hover:bg-[#3B2E25] text-[#FAF6F0] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#E5A95E]" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="w-full h-12 px-6 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Buy Now — {product.currencySymbol}
                {(product.price * quantity).toFixed(2)}
              </button>
            </div>

            {/* Features & Benefits */}
            <div className="pt-6 border-t border-[#E3D7C7]">
              <h3 className="text-sm font-semibold text-[#261D17] mb-3">
                Key Features & Benefits
              </h3>
              <ul className="space-y-2.5">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-[#5C4738]">
                    <Check className="w-4 h-4 text-[#C67A28] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editable Product Specifications */}
            <div className="pt-6 border-t border-[#E3D7C7]">
              <h3 className="text-sm font-semibold text-[#261D17] mb-1.5">
                Product Specifications
              </h3>
              <p className="text-xs text-[#6F5D4F] mb-4 leading-relaxed">
                {product.specificationsNote}
              </p>

              <dl className="divide-y divide-[#E3D7C7] border-y border-[#E3D7C7]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.id}
                    className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs sm:text-sm"
                  >
                    <dt className="sm:col-span-5 font-medium text-[#261D17]">{spec.label}</dt>
                    <dd className="sm:col-span-7 text-[#5C4738]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

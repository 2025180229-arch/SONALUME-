import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  itemKey: string;
  colorId: string;
  colorName: string;
  image: string;
  unitPrice: number;
  quantity: number;
  engraving?: string;
}

export type DrawerMode = 'cart' | 'checkout' | 'confirmed';

interface CartCheckoutDrawerProps {
  open: boolean;
  mode: DrawerMode;
  onModeChange: (mode: DrawerMode) => void;
  onClose: () => void;
  config: SiteConfig;
  items: CartItem[];
  onUpdateQuantity: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
}

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export function CartCheckoutDrawer({
  open,
  mode,
  onModeChange,
  onClose,
  config,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartCheckoutDrawerProps) {
  const { product } = config;
  const currency = product.currencySymbol;

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!open) return null;

  const liveItems = items.map((item) => {
    const matchedColor = product.colors.find((c) => c.id === item.colorId);
    return {
      ...item,
      colorName: matchedColor?.name ?? item.colorName,
      image: matchedColor?.image ?? item.image,
      unitPrice: product.price,
    };
  });

  const subtotal = liveItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= product.freeShippingThreshold && subtotal > 0;
  const shippingFee = liveItems.length === 0 ? 0 : qualifiesFreeShipping ? 0 : product.shippingFee;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, product.freeShippingThreshold - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);

    if (!customerName.trim() || !customerEmail.trim() || !streetAddress.trim() || !city.trim()) {
      setCheckoutError('Please complete your name, email, street address, and city.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setCheckoutError('Please enter a valid email address.');
      return;
    }

    const orderNum = `SL-${Math.floor(10000 + Math.random() * 89999)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      email: customerEmail.trim(),
      address: `${streetAddress.trim()}, ${city.trim()}${postalCode.trim() ? ` ${postalCode.trim()}` : ''}`,
      items: [...liveItems],
      subtotal,
      shipping: shippingFee,
      total,
    });
    onClearCart();
    onModeChange('confirmed');
  };

  const resetAndClose = () => {
    setCustomerName('');
    setCustomerEmail('');
    setStreetAddress('');
    setCity('');
    setPostalCode('');
    setCheckoutError(null);
    onModeChange('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag and Checkout">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1E1610]/55 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#FAF6F0] text-[#261D17] h-full flex flex-col shadow-2xl border-l border-[#E3D7C7]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E3D7C7] flex items-center justify-between gap-4 bg-[#FFFFFF]">
          <div className="flex items-center gap-3">
            {mode === 'checkout' && (
              <button
                type="button"
                onClick={() => onModeChange('cart')}
                aria-label="Back to shopping bag"
                className="p-1.5 rounded-full hover:bg-[#EFE7DC] text-[#5C4738] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-medium text-[#261D17]">
              {mode === 'cart' && 'Your Bag'}
              {mode === 'checkout' && 'Checkout'}
              {mode === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full hover:bg-[#EFE7DC] flex items-center justify-center text-[#5C4738] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {mode === 'cart' && (
            <>
              {liveItems.length === 0 ? (
                <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#EFE7DC] flex items-center justify-center text-[#8C7562] mb-4">
                    <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-medium text-[#261D17] mb-1">
                    Your bag is currently empty
                  </p>
                  <p className="text-sm text-[#6F5D4F] max-w-xs mb-6">
                    Add SONALUME — ECLIPSE Edition to your bag to continue to checkout.
                  </p>
                  <a
                    href="#shop"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-[#261D17] text-[#FAF6F0] text-xs font-semibold hover:bg-[#3B2E25] transition-colors"
                  >
                    Explore SONALUME
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Free shipping notice */}
                  <div className="p-3.5 rounded-xl bg-[#F3ECE1] border border-[#E3D7C7] text-xs text-[#5C4738]">
                    {qualifiesFreeShipping ? (
                      <span className="font-medium text-[#261D17]">
                        Complimentary standard shipping unlocked.
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <span className="font-semibold tabular-nums text-[#261D17]">
                          {currency}
                          {remainingForFreeShipping.toFixed(2)}
                        </span>{' '}
                        more for complimentary standard shipping.
                      </span>
                    )}
                  </div>

                  {/* Line Items */}
                  <ul className="divide-y divide-[#E3D7C7]">
                    {liveItems.map((item) => {
                      const key = item.itemKey || item.colorId;
                      return (
                      <li key={key} className="py-4 flex gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EFE7DC] border border-[#E3D7C7] shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={`${product.name} in ${item.colorName}`}
                            fallbackLabel={item.colorName}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#261D17] truncate">
                                {product.name}
                              </p>
                              <p className="text-xs text-[#6F5D4F] mt-0.5">
                                Finish: {item.colorName}
                              </p>
                              {item.engraving && (
                                <p className="text-xs text-[#C67A28] font-medium mt-0.5">
                                  Engrave: “{item.engraving}” (Free)
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(key)}
                              aria-label={`Remove ${item.colorName} from bag`}
                              className="p-1.5 text-[#8C7562] hover:text-[#A63A2B] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-full border border-[#E3D7C7] bg-[#FFFFFF] h-8 px-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(key, -1)}
                                aria-label="Decrease quantity"
                                className="w-7 h-7 rounded-full flex items-center justify-center text-[#261D17] hover:bg-[#EFE7DC] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(key, 1)}
                                aria-label="Increase quantity"
                                className="w-7 h-7 rounded-full flex items-center justify-center text-[#261D17] hover:bg-[#EFE7DC] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <p className="text-sm font-semibold tabular-nums text-[#261D17]">
                              {currency}
                              {(item.unitPrice * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}

          {mode === 'checkout' && (
            <form id="checkout-order-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-6">

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#261D17]">Customer Information</h3>

                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-[#261D17] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Hannah Tan"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm focus:border-[#C67A28] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-medium text-[#261D17] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="hannah@example.com"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm focus:border-[#C67A28] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-[#261D17] mb-1">
                    Delivery Address *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="128 Oakridge Residence, Unit 4B"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm focus:border-[#C67A28] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-city" className="block text-xs font-medium text-[#261D17] mb-1">
                      City *
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Kuala Lumpur"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm focus:border-[#C67A28] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-postal" className="block text-xs font-medium text-[#261D17] mb-1">
                      Postal Code
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="50450"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E3D7C7] text-sm focus:border-[#C67A28] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E3D7C7] space-y-3">
                <h3 className="text-sm font-semibold text-[#261D17]">Order Summary</h3>
                <ul className="space-y-2 text-xs text-[#5C4738]">
                  {liveItems.map((item) => (
                    <li key={item.itemKey || item.colorId} className="flex justify-between gap-2">
                      <span>
                        {item.quantity} × {product.name} ({item.colorName}
                        {item.engraving ? ` · Engrave: "${item.engraving}" [Free]` : ''})
                      </span>
                      <span className="font-medium tabular-nums text-[#261D17] shrink-0">
                        {currency}
                        {(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {checkoutError && (
                <p role="alert" className="text-xs font-medium text-[#A63A2B]">
                  {checkoutError}
                </p>
              )}
            </form>
          )}

          {mode === 'confirmed' && receipt && (
            <div className="space-y-6 py-4">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#C67A28]/15 text-[#C67A28] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C67A28]">
                  Order #{receipt.orderNumber}
                </p>
                <h3 className="font-display text-2xl font-medium text-[#261D17]">
                  Thank you, {receipt.customerName}
                </h3>
                <p className="text-sm text-[#5C4738] max-w-sm mx-auto">
                  Your order has been received. Your confirmation receipt will be sent to{' '}
                  <span className="font-medium text-[#261D17]">{receipt.email}</span>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E3D7C7] space-y-4 text-xs sm:text-sm">
                <div>
                  <p className="text-xs text-[#8C7562] mb-1">Delivery Address</p>
                  <p className="font-medium text-[#261D17]">{receipt.address}</p>
                </div>

                <div className="border-t border-[#E3D7C7] pt-3 space-y-2">
                  {receipt.items.map((item) => (
                    <div key={item.itemKey || item.colorId} className="flex justify-between gap-2 text-[#5C4738]">
                      <span>
                        {item.quantity} × {item.colorName}
                        {item.engraving ? ` · Engrave: "${item.engraving}" (Free)` : ''}
                      </span>
                      <span className="tabular-nums font-medium text-[#261D17] shrink-0">
                        {currency}
                        {(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E3D7C7] pt-3 space-y-1.5">
                  <div className="flex justify-between text-[#5C4738]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{currency}{receipt.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#5C4738]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {receipt.shipping === 0 ? 'Complimentary' : `${currency}${receipt.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#261D17] pt-1 text-base">
                    <span>Total Paid</span>
                    <span className="tabular-nums">{currency}{receipt.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full h-12 rounded-full bg-[#261D17] hover:bg-[#3B2E25] text-[#FAF6F0] text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue Exploring SONALUME
              </button>
            </div>
          )}
        </div>

        {/* Sticky Footer Summary for Cart & Checkout */}
        {mode !== 'confirmed' && liveItems.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E3D7C7] bg-[#FFFFFF] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C4738]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#261D17]">
                  {currency}
                  {subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C4738]">
                <span>Shipping Fee</span>
                <span className="tabular-nums font-medium text-[#261D17]">
                  {shippingFee === 0 ? 'Free' : `${currency}${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#261D17] pt-2 border-t border-[#E3D7C7]">
                <span>Total</span>
                <span className="tabular-nums">
                  {currency}
                  {total.toFixed(2)}
                </span>
              </div>
            </div>

            {mode === 'cart' ? (
              <button
                type="button"
                onClick={() => onModeChange('checkout')}
                className="w-full h-12 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-order-form"
                className="w-full h-12 rounded-full bg-[#C67A28] hover:bg-[#B46C1F] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Place Order — {currency}
                {total.toFixed(2)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

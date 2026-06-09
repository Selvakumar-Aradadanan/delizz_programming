"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/cart";
import { RESTAURANT } from "@/lib/constants";

// ── Types ──────────────────────────────────────────────────────────────────
type OrderType = "Pickup" | "Delivery";

interface CustomerDetails {
  name: string;
  phone: string;
  orderType: OrderType;
  address: string;
  note: string;
}

const INITIAL_DETAILS: CustomerDetails = {
  name: "",
  phone: "",
  orderType: "Pickup",
  address: "",
  note: "",
};

// ── WhatsApp Message Builder ───────────────────────────────────────────────
function buildOrderMessage(
  items: ReturnType<typeof useCart>["items"],
  total: number,
  details: CustomerDetails
): string {
  const itemLines = items
    .map(
      (c, i) =>
        `${i + 1}. ${c.item.name} x ${c.quantity} — Rs. ${(c.item.price * c.quantity).toLocaleString()}`
    )
    .join("\n");

  let msg = `Hello Delizz Restaurant, I would like to place an order.\n\nCustomer Details:\nName: ${details.name}\nPhone: ${details.phone}\nOrder Type: ${details.orderType}`;

  if (details.orderType === "Delivery" && details.address.trim()) {
    msg += `\nDelivery Address: ${details.address.trim()}`;
  }

  msg += `\n\nOrder Items:\n\n${itemLines}\n\nTotal: Rs. ${total.toLocaleString()}`;

  if (details.note.trim()) {
    msg += `\n\nSpecial Note:\n${details.note.trim()}`;
  }

  msg += `\n\nPlease confirm my order. Thank you.`;

  return msg;
}

// ── Icons ──────────────────────────────────────────────────────────────────
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ── Input helper ───────────────────────────────────────────────────────────
const inputCls =
  "w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 font-body text-sm text-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon/40 transition-all";

// ── Main Component ─────────────────────────────────────────────────────────
export function CartDrawer() {
  const { items, cartTotal, cartCount, isOpen, closeCart, updateQty, removeItem, clearCart } =
    useCart();

  const [step, setStep] = useState<1 | 2>(1);
  const [details, setDetails] = useState<CustomerDetails>(INITIAL_DETAILS);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  // Reset to step 1 when drawer closes
  const handleClose = () => {
    closeCart();
    setStep(1);
    setErrors({});
    setShowConfirm(false);
  };

  // Validation before step 2 → WhatsApp
  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!details.name.trim()) newErrors.name = "Name is required";
    if (!details.phone.trim()) newErrors.phone = "Phone number is required";
    if (details.orderType === "Delivery" && !details.address.trim())
      newErrors.address = "Delivery address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOrder = () => {
    if (!validate()) return;
    const message = buildOrderMessage(items, cartTotal, details);
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${RESTAURANT.whatsapp.number}?text=${encoded}`, "_blank");
    // Show post-send confirmation popup
    setShowConfirm(true);
  };

  const handleClearAndClose = () => {
    clearCart();
    setDetails(INITIAL_DETAILS);
    setErrors({});
    setStep(1);
    setShowConfirm(false);
    closeCart();
  };

  const handleKeepCart = () => {
    setShowConfirm(false);
    setStep(1);
    setDetails(INITIAL_DETAILS);
    closeCart();
  };

  const set = (field: keyof CustomerDetails) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setDetails((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]" aria-modal="true" role="dialog" aria-label="Your order cart">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Drawer — slides up on mobile, slides in from right on desktop */}
      <div className="
        absolute bottom-0 left-0 right-0 max-h-[92dvh]
        md:bottom-auto md:top-0 md:left-auto md:right-0 md:w-full md:max-w-md md:max-h-none md:h-full
        bg-white rounded-t-3xl md:rounded-none shadow-2xl
        flex flex-col
        animate-cart-drawer-in
      ">
        {/* ── Step indicator ── */}
        <div className="flex items-center gap-2 px-6 pt-5 pb-1">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${step === 1 ? "bg-maroon text-white" : "bg-maroon/15 text-maroon"}`}>1</div>
          <div className="flex-1 h-[2px] bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full bg-maroon transition-all duration-500 ${step === 2 ? "w-full" : "w-0"}`} />
          </div>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${step === 2 ? "bg-maroon text-white" : "bg-gray-100 text-gray-400"}`}>2</div>
        </div>

        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          {step === 2 ? (
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-sm font-body font-semibold text-charcoal hover:text-maroon transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back
            </button>
          ) : (
            <div>
              <h2 className="font-heading text-xl font-bold text-charcoal">Your Order</h2>
              <p className="text-[11px] font-body text-gray-400 mt-0.5">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={() => { clearCart(); }}
                  className="text-xs font-body font-medium text-gray-400 hover:text-maroon transition-colors px-2 py-1 rounded-lg hover:bg-maroon/5"
                  aria-label="Clear cart"
                >
                  Clear all
                </button>
              )}
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-heading text-xl font-bold text-charcoal">Your Details</h2>
            </div>
          )}

          <button
            onClick={handleClose}
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-charcoal transition-colors shrink-0"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ── STEP 1: Cart Items ── */}
        {step === 1 && (
          <>
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg className="w-7 h-7 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                  </svg>
                </div>
                <p className="font-heading text-lg font-semibold text-gray-300">Your cart is empty</p>
                <button
                  onClick={handleClose}
                  className="text-sm font-body font-semibold text-maroon hover:underline"
                >
                  Browse the menu →
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {items.map((cartItem) => (
                  <div
                    key={cartItem.item.id}
                    className="flex items-center gap-3 bg-gray-50 rounded-2xl p-3"
                  >
                    {/* Image */}
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                      <Image
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>

                    {/* Name + price */}
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-sm text-charcoal leading-tight truncate">
                        {cartItem.item.name}
                      </p>
                      <p className="font-body text-xs text-gray-500 mt-0.5">
                        Rs. {cartItem.item.price.toLocaleString()} each
                      </p>
                      <p className="font-heading text-sm font-bold text-maroon mt-0.5">
                        Rs. {(cartItem.item.price * cartItem.quantity).toLocaleString()}
                      </p>
                    </div>

                    {/* Qty controls */}
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeItem(cartItem.item.id)}
                        className="text-gray-300 hover:text-maroon transition-colors"
                        aria-label={`Remove ${cartItem.item.name}`}
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(cartItem.item.id, -1)}
                          className="w-7 h-7 rounded-full bg-white border border-gray-200 text-charcoal text-sm font-bold hover:border-maroon hover:text-maroon transition-colors flex items-center justify-center shadow-sm"
                          aria-label={`Decrease quantity of ${cartItem.item.name}`}
                        >
                          −
                        </button>
                        <span className="font-body font-bold text-sm w-5 text-center text-charcoal">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(cartItem.item.id, 1)}
                          className="w-7 h-7 rounded-full bg-maroon text-white text-sm font-bold hover:bg-maroon-dark transition-colors flex items-center justify-center shadow-sm"
                          aria-label={`Increase quantity of ${cartItem.item.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 1 footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 px-6 py-5 space-y-4 bg-white rounded-b-3xl md:rounded-none">
                <div className="flex justify-between items-center">
                  <span className="font-body text-gray-500 text-sm">Order Total</span>
                  <span className="font-heading text-2xl font-bold text-maroon">
                    Rs. {cartTotal.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-maroon text-white font-body font-bold text-sm hover:bg-maroon-dark transition-colors shadow-md"
                  id="cart-proceed-btn"
                >
                  Proceed to Order Details
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}

        {/* ── STEP 2: Customer Details ── */}
        {step === 2 && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {/* Order summary pill */}
              <div className="bg-maroon/5 border border-maroon/10 rounded-xl px-4 py-3 flex justify-between items-center">
                <span className="font-body text-sm text-gray-500">
                  {cartCount} {cartCount === 1 ? "item" : "items"}
                </span>
                <span className="font-heading text-lg font-bold text-maroon">
                  Rs. {cartTotal.toLocaleString()}
                </span>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-body font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Your Name <span className="text-maroon">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aradanan"
                  value={details.name}
                  onChange={set("name")}
                  className={inputCls}
                  id="order-name"
                  autoComplete="name"
                />
                {errors.name && (
                  <p className="text-xs text-maroon mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-body font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Phone Number <span className="text-maroon">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 077 990 0280"
                  value={details.phone}
                  onChange={set("phone")}
                  className={inputCls}
                  id="order-phone"
                  autoComplete="tel"
                />
                {errors.phone && (
                  <p className="text-xs text-maroon mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Order type toggle */}
              <div>
                <label className="block text-xs font-body font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Order Type <span className="text-maroon">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["Pickup", "Delivery"] as OrderType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() =>
                        setDetails((prev) => ({ ...prev, orderType: type, address: "" }))
                      }
                      className={`py-3 rounded-xl text-sm font-body font-semibold transition-all duration-200 border ${
                        details.orderType === type
                          ? "bg-maroon text-white border-maroon shadow-sm"
                          : "bg-gray-50 text-gray-500 border-gray-200 hover:border-maroon/30"
                      }`}
                      id={`order-type-${type.toLowerCase()}`}
                    >
                      {type === "Pickup" ? "🏪 Pickup" : "🚗 Delivery"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery address (conditional) */}
              {details.orderType === "Delivery" && (
                <div>
                  <label className="block text-xs font-body font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                    Delivery Address <span className="text-maroon">*</span>
                  </label>
                  <textarea
                    placeholder="Enter your full delivery address..."
                    value={details.address}
                    onChange={set("address")}
                    rows={3}
                    className={`${inputCls} resize-none`}
                    id="order-address"
                  />
                  {errors.address && (
                    <p className="text-xs text-maroon mt-1">{errors.address}</p>
                  )}
                </div>
              )}

              {/* Special note */}
              <div>
                <label className="block text-xs font-body font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Special Note <span className="text-gray-300 text-[10px] font-normal">(optional)</span>
                </label>
                <textarea
                  placeholder="e.g. Please make the biryani medium spicy."
                  value={details.note}
                  onChange={set("note")}
                  rows={2}
                  className={`${inputCls} resize-none`}
                  id="order-note"
                />
              </div>
            </div>

            {/* Step 2 footer */}
            <div className="border-t border-gray-100 px-6 py-5 bg-white rounded-b-3xl md:rounded-none">
              <button
                onClick={handleSendOrder}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-green text-white font-body font-bold text-sm hover:bg-green-light transition-colors shadow-md"
                id="cart-whatsapp-order"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Send Order via WhatsApp
              </button>
              <p className="text-center text-[11px] font-body text-gray-400 mt-3">
                WhatsApp will open with your complete order details
              </p>
            </div>
          </>
        )}
      </div>

      {/* ── Post-Send Confirmation Modal ── */}
      {showConfirm && (
        <div className="absolute inset-0 z-10 flex items-end md:items-center justify-center p-4">
          {/* Blurred backdrop over the drawer */}
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-t-3xl md:rounded-none" />

          <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 animate-scale-up">
            {/* Checkmark icon */}
            <div className="w-14 h-14 rounded-full bg-green/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>

            <h3 className="font-heading text-xl font-bold text-charcoal text-center mb-1">
              Order Sent!
            </h3>
            <p className="font-body text-sm text-gray-400 text-center mb-6">
              Your order has been sent via WhatsApp. Would you like to clear your cart?
            </p>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleClearAndClose}
                className="w-full py-3.5 rounded-xl bg-maroon text-white font-body font-bold text-sm hover:bg-maroon-dark transition-colors shadow-sm"
                id="confirm-clear-cart"
              >
                🗑️ Clear Cart &amp; Close
              </button>
              <button
                onClick={handleKeepCart}
                className="w-full py-3.5 rounded-xl bg-gray-100 text-charcoal font-body font-semibold text-sm hover:bg-gray-200 transition-colors"
                id="confirm-keep-cart"
              >
                Keep Cart &amp; Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

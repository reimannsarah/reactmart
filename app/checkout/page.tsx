"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import OrderSummary from "@/components/OrderSummary";
import { ShippingMethod } from "@/types";

const SHIPPING_OPTIONS: Record<
  ShippingMethod,
  { label: string; cost: number; days: string }
> = {
  standard: { label: "Standard", cost: 9.99, days: "5–7 business days" },
  express: { label: "Express", cost: 19.99, days: "2–3 business days" },
  overnight: { label: "Overnight", cost: 29.99, days: "Next business day" },
};

const couponCodes = ["SAVE10", "SAVE20", "FREESHIP", "WELCOME"];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export default function CheckoutPage() {
  const { items, cartTotal, setCouponCode, freeShipping, rawCartTotal } =
    useCart();
  const [couponInput, setCouponInput] = useState("");
  const [couponStatus, setCouponStatus] = useState<string | null>(null);
  const [couponApplied, setCouponApplied] = useState<boolean>(false);
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("standard");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const shippingOption = SHIPPING_OPTIONS[shippingMethod];

  if (items.length === 0 && !submitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Nothing to check out
        </h1>
        <p className="text-gray-500 mb-6">Your cart is empty.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order placed!</h1>
        <p className="text-gray-500 mb-6">
          Thanks, {form.firstName}. Your order will arrive via{" "}
          {shippingOption.label} shipping ({shippingOption.days}).
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const validateCoupon = () => {
    if (!couponCodes.includes(couponInput)) {
      setCouponStatus("Invalid coupon");
      return;
    }
    if (couponInput === "WELCOME" && rawCartTotal < 50) {
      setCouponStatus("Cart total must be over $50 to use this coupon");
      return;
    }
    setCouponStatus("Valid coupon");
    setCouponInput("");
    setCouponCode(couponInput);
    setCouponApplied(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-8">
          {/* Contact */}
          <section className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </section>

          {/* Shipping address */}
          <section className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Shipping Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Street Address
                </label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State
                  </label>
                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                    maxLength={2}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP
                  </label>
                  <input
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Shipping method */}
          <section className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Shipping Method
            </h2>
            <div className="space-y-3">
              {(
                Object.entries(SHIPPING_OPTIONS) as [
                  ShippingMethod,
                  (typeof SHIPPING_OPTIONS)[ShippingMethod],
                ][]
              ).map(([method, option]) => (
                <label
                  key={method}
                  className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                    shippingMethod === method
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      value={method}
                      checked={shippingMethod === method}
                      onChange={() => setShippingMethod(method)}
                      className="accent-blue-600"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {option.label}
                      </p>
                      <p className="text-xs text-gray-500">{option.days}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    ${option.cost.toFixed(2)}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <input
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Enter discount code..."
            />
            {couponApplied ? (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setCouponCode(null);
                  setCouponApplied(false);
                  setCouponStatus(null);
                }}
              >
                Remove Coupon
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  validateCoupon();
                }}
              >
                Apply
              </button>
            )}

            {couponStatus && (
              <div
                className={`${couponStatus === "Valid coupon" ? "text-green-600" : "text-red-600"}`}
              >
                {couponStatus}
              </div>
            )}
          </section>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Place Order
          </button>
        </form>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <OrderSummary
              items={items}
              cartTotal={cartTotal}
              shippingCost={freeShipping ? 0 : shippingOption.cost}
              shippingLabel={shippingOption.label}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

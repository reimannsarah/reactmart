"use client";

import { formatPrice } from "@/lib/utils";
import { CartItem } from "@/types";
import { useCart } from "@/context/CartContext";

interface OrderSummaryProps {
  items: CartItem[];
  cartTotal: number;
  shippingCost: number;
  shippingLabel: string;
}

export default function OrderSummary({
  items,
  cartTotal,
  shippingCost,
  shippingLabel,
}: OrderSummaryProps) {
  const orderTotal = cartTotal + shippingCost;

  const { couponCode, discount, rawCartTotal } = useCart();

  return (
    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Order Summary
      </h2>

      {/* Line items */}
      <ul className="space-y-2 mb-4 text-sm">
        {items.map((item) => (
          <li
            key={item.product.id}
            className="flex justify-between text-gray-700"
          >
            <span className="truncate mr-4">
              {item.product.name}{" "}
              <span className="text-gray-400">×{item.quantity}</span>
            </span>
            <span className="flex-shrink-0 font-medium">
              {formatPrice(item.product.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(rawCartTotal)}</span>
        </div>
        {couponCode && (
          <div className="flex justify-between text-green-600">
            <span>Discount {couponCode} applied</span>
            {couponCode !== "FREESHIP" && <span>-{formatPrice(discount)}</span>}
          </div>
        )}
        <div className="flex justify-between text-gray-600">
          <span>Shipping ({shippingLabel})</span>
          <span>{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-bold text-gray-900">
        <span>Total</span>
        <span>{formatPrice(orderTotal)}</span>
      </div>
    </div>
  );
}

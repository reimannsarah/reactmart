"use client";

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import { CartItem, Product } from "@/types";

interface CartContextType {
  items: CartItem[];
  cartTotal: number;
  rawCartTotal: number
  cartCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  emptyCart: () => void;
  couponCode: string | null;
  setCouponCode: React.Dispatch<React.SetStateAction<string | null>>;
  freeShipping: boolean;
  discount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("items");
      let data;
      if (saved) {
        data = JSON.parse(saved);
      }
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Failed to parse cart items from local storage");
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("items", JSON.stringify(items));
    } catch (error) {
      console.error("Failed to load cart items");
    }
  }, [items]);

  const rawCartTotal = useMemo(() => {
    return items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }, [items]); // eslint-disable-line react-hooks/exhaustive-deps

  const { cartTotal, discount, freeShipping } = useMemo(() => {
    let discount = 0;
    let freeShipping = false;

    if (couponCode === "SAVE10") {
      discount = Math.floor(rawCartTotal * 0.1 * 100) / 100;
    } else if (couponCode === "SAVE20") {
      discount = Math.floor(rawCartTotal * 0.2 * 100) / 100;
    } else if (couponCode === "FREESHIP") {
      freeShipping = true;
      discount = 0;
    } else if (couponCode === "WELCOME" && rawCartTotal >= 50) {
      discount = 15;
    }
    return { cartTotal: rawCartTotal - discount, discount, freeShipping };
  }, [couponCode, rawCartTotal]);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, quantity: number = 1) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id,
      );

      if (existingIndex >= 0) {
        return prevItems.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...prevItems, { product, quantity }];
    });
  };

  const emptyCart = () => {
    setItems([]);
  };

  const removeFromCart = (productId: string) => {
    setItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId),
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  return (
    <CartContext.Provider
      value={{
        items,
        cartTotal,
        rawCartTotal,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        emptyCart,
        couponCode,
        setCouponCode,
        freeShipping,
        discount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

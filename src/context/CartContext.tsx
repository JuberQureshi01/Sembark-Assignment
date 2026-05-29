import { createContext, type ReactNode } from "react";

import { CartStore } from "../store/CartStore";

const cartStore = new CartStore();

export const CartContext = createContext<CartStore | null>(null);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  return (
    <CartContext.Provider value={cartStore}>{children}</CartContext.Provider>
  );
};

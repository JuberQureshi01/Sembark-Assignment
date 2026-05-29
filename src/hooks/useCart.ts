import { useContext } from "react";

import { CartStore } from "../store/CartStore";
import { CartContext } from "../context/CartContext";

export const useCart = (): CartStore => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};

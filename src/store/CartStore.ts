import { makeAutoObservable } from "mobx";
import type { CartItem, Product } from "../types/index";

export class CartStore {
  items: CartItem[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFromSession();
  }

  private saveToSession() {
    sessionStorage.setItem("ecommerce_cart", JSON.stringify(this.items));
  }

  private loadFromSession() {
    const saved = sessionStorage.getItem("ecommerce_cart");
    if (saved) {
      try {
        this.items = JSON.parse(saved);
      } catch (error) {
        console.error("Failed to parse cart from session storage", error);
      }
    }
  }

  // Fulfills requirement: Add items (but NO remove items functionality)
  addToCart(product: Product) {
    const existingItem = this.items.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }

    this.saveToSession();
  }
  removeFromCart(productId: number) {
  this.items = this.items.filter(
    (item) => item.id !== productId
  );

  this.saveToSession();
}

clearCart() {
  this.items = [];

  this.saveToSession();
}

  get totalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  get totalValue(): number {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }
}

import { create } from "zustand";

const CART_KEY = "sunstar_cart";

const loadCart = () => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (e) {
    console.error("Cart save error", e);
  }
};

export const useCartStore = create((set, get) => ({
  cart: loadCart(),

  addToCart: (product, quantity = 1) => {
    const current = get().cart;
    const existingIndex = current.findIndex((item) => item.id === product.id);

    let updated;
    if (existingIndex > -1) {
      updated = current.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updated = [...current, { ...product, quantity }];
    }

    saveCart(updated);
    set({ cart: updated });
  },

  removeFromCart: (productId) => {
    const updated = get().cart.filter((item) => item.id !== productId);
    saveCart(updated);
    set({ cart: updated });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    const updated = get().cart.map((item) =>
      item.id === productId ? { ...item, quantity } : item
    );
    saveCart(updated);
    set({ cart: updated });
  },

  clearCart: () => {
    saveCart([]);
    set({ cart: [] });
  },

  getTotalPrice: () => {
    return get().cart.reduce((total, item) => {
      const activePrice = item.discountPrice || item.price;
      return total + activePrice * item.quantity;
    }, 0);
  },

  getTotalItems: () => {
    return get().cart.reduce((total, item) => total + item.quantity, 0);
  },
}));

export default useCartStore;

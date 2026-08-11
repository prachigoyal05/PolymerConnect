import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as cartService from "../services/cartService";

const emptyCart = { items: [], subtotal: "0", gst_total: "0", grand_total: "0" };

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(emptyCart);
  const [loading, setLoading] = useState(false);

  const isLoggedIn = () => Boolean(localStorage.getItem("access"));

  const refreshCart = useCallback(async () => {
    if (!isLoggedIn()) {
      setCart(emptyCart);
      return;
    }
    setLoading(true);
    try {
      const data = await cartService.getCart();
      setCart(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial cart fetch from server on mount
    refreshCart();
  }, [refreshCart]);

  const addItem = async (productId, quantity = 1) => {
    const data = await cartService.addToCart(productId, quantity);
    setCart(data);
  };

  const updateItem = async (itemId, quantity) => {
    const data = await cartService.updateCartItem(itemId, quantity);
    setCart(data);
  };

  const removeItem = async (itemId) => {
    const data = await cartService.removeCartItem(itemId);
    setCart(data);
  };

  const clear = async () => {
    const data = await cartService.clearCart();
    setCart(data);
  };

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, loading, itemCount, refreshCart, addItem, updateItem, removeItem, clear }}
    >
      {children}
    </CartContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components -- context hook colocated with its provider
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
};

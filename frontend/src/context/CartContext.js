import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const s = localStorage.getItem('cart');
    return s ? JSON.parse(s) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const found = prev.find(i => i.product === product._id);
      if (found) return prev.map(i => i.product === product._id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { product: product._id, title: product.title, price: product.price, qty }];
    });
  };

  const removeFromCart = (productId) => setCart(prev => prev.filter(i => i.product !== productId));
  const clearCart = () => setCart([]);

  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
};

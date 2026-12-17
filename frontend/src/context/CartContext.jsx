'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  // localStorage is not available while server rendering, so load it after mount.
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch {
      /* a broken cart in storage must not stop the shop from working */
    }
    setCartLoaded(true);
  }, []);

  useEffect(() => {
    if (cartLoaded) localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart, cartLoaded]);

  // The stock on hand is the limit - a customer can never order more than the
  // store actually has.
  const stockOf = (product) => {
    const stock = Number(product?.stock ?? 0);
    return Number.isFinite(stock) && stock > 0 ? stock : 0;
  };

  const requireAccount = () => {
    toast.error('Please sign in to your account first', {
      description: 'Your cart is kept with your account so you can finish the order later.',
      action: {
        label: 'Sign in',
        onClick: () =>
          router.push('/login?next=' + encodeURIComponent(window.location.pathname)),
      },
    });
    return false;
  };
  const addToCart = (product) => {
    if (!currentUser) return requireAccount();

    const formattedProduct = {
      ...product,
      price: parseFloat(String(product.price).replace(/,/g, '')) || 0,
      quantity: Math.max(1, parseInt(product.quantity || 1, 10)),
    };

    const limit = stockOf(formattedProduct);
    if (limit === 0) {
      toast.error(`${formattedProduct.title} is out of stock`);
      return false;
    }

    setCart((current) => {
      const existing = current.find((item) => item.id === formattedProduct.id);
      if (!existing) {
        return [...current, { ...formattedProduct, quantity: Math.min(formattedProduct.quantity, limit) }];
      }

      const wanted = existing.quantity + formattedProduct.quantity;
      if (wanted > limit) {
        toast.error(`Only ${limit} in stock for ${formattedProduct.title}`);
      }
      return current.map((item) =>
        item.id === formattedProduct.id ? { ...item, quantity: Math.min(wanted, limit) } : item,
      );
    });

    return true;
  };

  const removeFromCart = (productId) => {
    if (!currentUser) return requireAccount();
    setCart((current) => current.filter((product) => product.id !== productId));
  };

  const increaseQuantity = (productId) => {
    setCart((current) =>
      current.map((product) => {
        if (product.id !== productId) return product;
        const limit = stockOf(product);
        if (limit && product.quantity >= limit) {
          toast.error(`Only ${limit} in stock for ${product.title}`);
          return product;
        }
        return { ...product, quantity: product.quantity + 1 };
      }),
    );
  };

  const decreaseQuantity = (productId) => {
    setCart((current) =>
      current.map((product) =>
        product.id === productId && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product,
      ),
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // The badge counts the pieces, not the lines.
  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

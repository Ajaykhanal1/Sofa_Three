'use client';

import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { StorefrontProvider } from '../context/StorefrontContext';
import StorefrontToaster from '../components/StorefrontToaster';

export default function Providers({ children, payload, reviews }) {
  return (
    <StorefrontProvider initial={payload} initialReviews={reviews}>
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
      <StorefrontToaster />
    </StorefrontProvider>
  );
}

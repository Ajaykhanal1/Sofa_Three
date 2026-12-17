"use client";

import Link from "next/link";
import { FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useStorefront } from "../context/StorefrontContext";

export default function CartDropdown() {
  const { cart } = useCart();
  const { currency } = useStorefront();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="absolute right-0 top-full z-50 w-80 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-pop">
      <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
        <h2 className="text-sm font-semibold text-ink">Shopping cart</h2>
        <span className="text-xs text-ink/50">{count} items</span>
      </div>

      {cart.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <FiShoppingBag className="mx-auto h-8 w-8 text-ink/20" />
          <p className="mt-2 text-sm text-ink/60">Your cart is empty</p>
          <Link
            href="/shop"
            className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:underline"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <>
          <ul className="max-h-72 overflow-y-auto">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 border-b border-ink/5 px-4 py-3 last:border-0"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-ink">{item.title}</p>
                  <p className="text-[11px] text-ink/50">Qty {item.quantity}</p>
                </div>
                <span className="shrink-0 text-xs font-bold text-emerald-700">
                  {(item.price * item.quantity).toLocaleString()} {currency}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-ink/10 bg-sand-50 px-4 py-3">
            <span className="text-xs uppercase tracking-wide text-ink/50">Total</span>
            <span className="text-sm font-bold text-ink">
              {total.toLocaleString()} {currency}
            </span>
          </div>

          <Link href="/shoppingCartInfo" className="btn-primary m-3 w-[calc(100%-1.5rem)] py-2.5 text-sm">
            View cart & checkout
          </Link>
        </>
      )}
    </div>
  );
}

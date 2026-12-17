export type OrderLine = { id: string; title: string; image: string; price: number; qty: number };

export type Order = {
  number: string;
  createdAt: string;
  status: string;
  lines: OrderLine[];
  subtotal?: number;
  discount?: number;
  promoCode?: string | null;
  shipping?: number;
  total: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    payment?: string;
  };
};

const KEY = "sofaone-orders";

/**
 * Orders that were placed in this browser before the account system existed.
 * The admin panel reads them as a fallback when the API cannot be reached.
 */
export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

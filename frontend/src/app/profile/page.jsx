"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAuth } from "../../context/AuthContext";
import { useStorefront } from "../../context/StorefrontContext";
import { apiFetch } from "../../lib/storefront";
import { PasswordInput } from "../../components/pages/PasswordInput";

const statusStyles = {
  Placed: "bg-sky-100 text-sky-700",
  Confirmed: "bg-brand-100 text-brand-700",
  Shipped: "bg-indigo-100 text-indigo-700",
  Delivered: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-rose-100 text-rose-700",
};

const formatPrice = (value) => Number(value || 0).toLocaleString("en-US");

const Profile = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const router = useRouter();
  const { currentUser, loading: authLoading, refresh } = useAuth();
  const { currency } = useStorefront();

  useEffect(() => {
    if (authLoading) return;
    if (!currentUser) {
      router.replace("/login?next=%2Fprofile");
      return;
    }
    setUser(currentUser);
    setDisplayName(currentUser.name || "");
    setEmail(currentUser.email || "");
    setPhone(currentUser.phone || "");
  }, [authLoading, currentUser, router]);

  const loadOrders = useCallback(async () => {
    try {
      const data = await apiFetch("/account", { auth: true });
      setOrders(Array.isArray(data.orders) ? data.orders : []);
    } catch (error) {
      toast.error(error.message || "Could not load your orders");
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (currentUser) loadOrders();
  }, [currentUser, loadOrders]);

  const handleUpdateProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const data = await apiFetch("/account", {
        method: "PATCH",
        auth: true,
        body: { name: displayName, email, phone },
      });
      setUser(data.user);
      await refresh();

      if (newPassword) {
        await apiFetch("/account/password", {
          method: "POST",
          auth: true,
          body: { currentPassword: password, newPassword },
        });
        setPassword("");
        setNewPassword("");
      }

      setMessage({ type: "success", text: "Profile updated successfully." });
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Could not update the profile. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  const cancelOrder = async (number) => {
    if (!window.confirm(`Cancel order ${number}? The items go back on sale.`)) return;

    try {
      await apiFetch(`/orders/${encodeURIComponent(number)}`, {
        method: "PATCH",
        auth: true,
      });
      toast.success(`Order ${number} cancelled`);
      loadOrders();
    } catch (error) {
      toast.error(error.message || "Could not cancel the order");
    }
  };

  return (
    <div>
      <Navbar />

      <main className="container-page section">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          My profile
        </h1>
        <p className="mt-2 text-sm text-ink/55">
          Update your details, email address or password, and follow your orders.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-6">
            <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
              {user ? (
                <form onSubmit={handleUpdateProfile} className="space-y-5">
                  <h2 className="font-display text-lg font-semibold text-ink">Account details</h2>

                  <div>
                    <label className="label" htmlFor="displayName">
                      Full name
                    </label>
                    <input
                      id="displayName"
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="field"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="field"
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="phone">
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="field"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="password">
                        Current password
                      </label>
                      <PasswordInput
                        id="password"
                        required={false}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="field"
                      />
                      <p className="mt-1 text-xs text-ink/45">
                        Only needed when you set a new password.
                      </p>
                    </div>
                    <div>
                      <label className="label" htmlFor="newPassword">
                        New password
                      </label>
                      <PasswordInput
                        id="newPassword"
                        required={false}
                        minLength={8}
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="field"
                      />
                    </div>
                  </div>

                  {message && (
                    <p
                      role="status"
                      className={`rounded-xl px-4 py-3 text-sm ${
                        message.type === "success"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      {message.text}
                    </p>
                  )}

                  <button type="submit" disabled={saving} className="btn-primary h-12 px-6">
                    {saving ? "Saving…" : "Save changes"}
                  </button>
                </form>
              ) : (
                <p className="text-sm text-ink/55">Loading…</p>
              )}
            </div>

            {/* Order history */}
            <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-ink">My orders</h2>
                <Link href="/orders" className="text-xs font-semibold text-brand-600 hover:underline">
                  Track with an order number
                </Link>
              </div>

              {loadingOrders ? (
                <div className="mt-4 space-y-3" aria-hidden="true">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="h-20 animate-pulse rounded-xl bg-sand-100" />
                  ))}
                </div>
              ) : orders.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-ink/15 px-4 py-12 text-center">
                  <p className="text-sm font-semibold text-ink">No orders yet</p>
                  <p className="mt-1 text-xs text-ink/55">
                    Once you order something it will show up here with its status.
                  </p>
                  <Link href="/shop" className="btn-primary mt-4 h-10 px-5 text-xs">
                    Browse the shop
                  </Link>
                </div>
              ) : (
                <ul className="mt-4 space-y-3">
                  {orders.map((order) => (
                    <li
                      key={order.number}
                      className="rounded-xl border border-ink/10 p-4 transition hover:border-brand-400"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-base font-semibold text-ink">
                            {order.number}
                          </p>
                          <p className="text-xs text-ink/50">
                            {new Date(order.createdAt).toLocaleDateString(undefined, {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                            {" · "}
                            {(order.lines || []).length} item
                            {(order.lines || []).length === 1 ? "" : "s"}
                          </p>
                        </div>
                        <span
                          className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                            statusStyles[order.status] || "bg-sand-100 text-ink/70"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-emerald-700">
                          {formatPrice(order.total)} {currency}
                        </p>
                        {order.status === "Placed" ? (
                          <button
                            type="button"
                            onClick={() => cancelOrder(order.number)}
                            className="text-xs font-semibold text-rose-600 hover:underline"
                          >
                            Cancel order
                          </button>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-ink/10 bg-white p-6 lg:sticky lg:top-32">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink/50">Account</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wide text-ink/40">Signed in as</dt>
                <dd className="font-medium text-ink">{user?.email || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-ink/40">Member since</dt>
                <dd className="font-medium text-ink">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;

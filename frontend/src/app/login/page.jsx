"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import AuthShell from "../../components/AuthShell";
import { useAuth } from "../../context/AuthContext";
import { apiFetch } from "../../lib/storefront";
import { PasswordInput } from "../../components/pages/PasswordInput";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const [resetStep, setResetStep] = useState("request");
  const [resetBusy, setResetBusy] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleLogin = async () => {
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back");
      const next =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("next")
          : null;
      router.push(next && next.startsWith("/") ? next : "/");
    } catch (error) {
      toast.error(error.message || "Please enter the correct credentials");
      setLoading(false);
    }
  };

  const requestReset = async (event) => {
    event.preventDefault();
    setResetBusy(true);
    try {
      const data = await apiFetch("/account/password-reset", {
        method: "POST",
        body: { email: resetEmail },
      });
      toast.success(data.message || "If an account exists, a reset code is on its way.");
      setResetStep("confirm");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setResetBusy(false);
    }
  };

  const confirmReset = async (event) => {
    event.preventDefault();
    setResetBusy(true);
    try {
      await apiFetch("/account/password-reset/confirm", {
        method: "POST",
        body: { code: resetCode, password: resetPassword },
      });
      toast.success("Your password has been reset. You can sign in now.");
      setResetOpen(false);
      setResetStep("request");
      setResetCode("");
      setResetPassword("");
      setEmail(resetEmail);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setResetBusy(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to track orders, save favourites and check out faster."
      footer={
        <>
          New to SofaShop?{" "}
          <Link href="/register" className="font-semibold text-brand-600 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {resetOpen ? (
        <form onSubmit={resetStep === "request" ? requestReset : confirmReset} className="space-y-4">
          {resetStep === "request" ? (
            <>
              <p className="text-sm text-ink/60">
                Enter the email address of your account and we will send you a reset code.
              </p>
              <div>
                <label className="label" htmlFor="resetEmail">
                  Email
                </label>
                <input
                  id="resetEmail"
                  type="email"
                  required
                  autoComplete="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="field"
                />
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-ink/60">
                Enter the 6-digit code we emailed you and choose a new password.
              </p>
              <div>
                <label className="label" htmlFor="resetCode">
                  Reset code
                </label>
                <input
                  id="resetCode"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="field"
                />
              </div>
              <div>
                <label className="label" htmlFor="resetPassword">
                  New password
                </label>
                <PasswordInput
                  id="resetPassword"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={resetPassword}
                  onChange={(e) => setResetPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="field"
                />
              </div>
            </>
          )}

          <button type="submit" disabled={resetBusy} className="btn-primary h-12 w-full">
            {resetBusy
              ? "Working…"
              : resetStep === "request"
                ? "Send reset code"
                : "Set new password"}
          </button>

          <button
            type="button"
            onClick={() => {
              setResetOpen(false);
              setResetStep("request");
            }}
            className="w-full text-center text-sm font-semibold text-ink/60 transition hover:text-brand-600"
          >
            Back to sign in
          </button>
        </form>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleLogin();
          }}
          className="space-y-4"
        >
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="field"
            />
          </div>

          <div>
            <label className="label" htmlFor="password">
              Password
            </label>
            <PasswordInput
              id="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="field"
            />
          </div>

          <div className="flex justify-end text-sm">
            <button
              type="button"
              onClick={() => {
                setResetOpen(true);
                setResetEmail(email);
              }}
              className="font-semibold text-brand-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" disabled={loading} className="btn-primary h-12 w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      )}
    </AuthShell>
  );
};

export default Login;

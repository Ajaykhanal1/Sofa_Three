"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import AuthShell from "../../components/AuthShell";
import { useAuth } from "../../context/AuthContext";
import { PasswordInput } from "../../components/pages/PasswordInput";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { register } = useAuth();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      toast.error("Password and its confirmation do not match");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    if (username.trim().length < 2) {
      toast.error("Please enter your full name");
      return;
    }

    setLoading(true);
    try {
      await register({ name: username.trim(), email, password });
      toast.success("Your account is ready");
      router.push("/");
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again");
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="One account for orders, instalment plans and members-only prices."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand-600 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleRegister();
        }}
        className="space-y-4"
      >
        <div>
          <label className="label" htmlFor="username">
            Full name
          </label>
          <input
            id="username"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Your name"
            className="field"
          />
        </div>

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
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            className="field"
          />
        </div>

        <div>
          <label className="label" htmlFor="confirm">
            Confirm password
          </label>
          <PasswordInput
            id="confirm"
            required
            minLength={8}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat your password"
            className="field"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary h-12 w-full">
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Register;

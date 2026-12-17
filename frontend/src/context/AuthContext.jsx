"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { apiFetch, getToken, setToken } from "../lib/storefront";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the session from the token kept in local storage.
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    let active = true;
    apiFetch("/account", { auth: true })
      .then((data) => {
        if (active) setCurrentUser(data.user);
      })
      .catch(() => {
        setToken(null);
        if (active) setCurrentUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await apiFetch("/login", {
      method: "POST",
      body: { email, password },
    });
    setToken(data.token);
    setCurrentUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await apiFetch("/register", { method: "POST", body: payload });
    setToken(data.token);
    setCurrentUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiFetch("/logout", { method: "POST", auth: true });
    } catch {
      // The token may already be gone - clearing it locally is enough.
    }
    setToken(null);
    setCurrentUser(null);
  }, []);

  const refresh = useCallback(async () => {
    if (!getToken()) return null;
    const data = await apiFetch("/account", { auth: true });
    setCurrentUser(data.user);
    return data.user;
  }, []);

  return (
    <AuthContext.Provider
      value={{ currentUser, user: currentUser, loading, login, register, logout, refresh }}
    >
      {children}
    </AuthContext.Provider>
  );
};

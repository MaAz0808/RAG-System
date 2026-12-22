

import { useState, useEffect } from "react";

import { authService } from "../services/authService";
import { AuthContext } from "./authContextObject";


function clearSession() {
  localStorage.removeItem("intellistudy_token");
  sessionStorage.removeItem("intellistudy_token");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const token =
          localStorage.getItem("intellistudy_token") ||
          sessionStorage.getItem("intellistudy_token");

        if (token) {
          const currentUser =
            await authService.getCurrentUser();

          setUser(currentUser);
        }
      } catch {
        clearSession();
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  async function login(credentials, remember = false) {
    const data = await authService.login(credentials);

    clearSession();

    const storage = remember
      ? localStorage
      : sessionStorage;

    storage.setItem(
      "intellistudy_token",
      data.token
    );

    setUser(data.user);

    return data.user;
  }

  async function register(userData) {
    return await authService.register(userData);
  }

  async function logout() {
    try {
      await authService.logout();
    } finally {
      clearSession();
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

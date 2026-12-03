import { setAuthToken } from "@/utils/api";
import * as SecureStore from "expo-secure-store";
import { createContext, ReactNode, useEffect, useState } from "react";
import { User } from "../types/user";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: (user: User) => {},
  logout: () => {},
});

const STORAGE_KEY = "user";

export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const stored = await SecureStore.getItemAsync(STORAGE_KEY);
        if (stored) {
          const restored: User = JSON.parse(stored);
          setAuthToken(restored.token);
          setUser(restored);
        }
      } catch {
        SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => {});
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  function login(user: User) {
    setAuthToken(user.token);
    setUser(user);
    SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(user));
  }
  function logout() {
    setAuthToken("");
    setUser(null);
    SecureStore.deleteItemAsync(STORAGE_KEY);
  }

  const value = {
    user: user,
    isAuthenticated: user !== null,
    isLoading: loading,
    login: login,
    logout: logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

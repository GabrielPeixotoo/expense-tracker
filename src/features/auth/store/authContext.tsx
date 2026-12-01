import { setAuthToken } from "@/utils/api";
import { createContext, ReactNode, useState } from "react";
import { User } from "../types/user";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: (user: User) => {},
  logout: () => {},
});

export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);

  function login(user: User) {
    setAuthToken(user.token);
    setUser(user);
  }
  function logout() {
    setAuthToken("");
    setUser(null);
  }

  const value = {
    user: user,
    isAuthenticated: user !== null,
    login: login,
    logout: logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

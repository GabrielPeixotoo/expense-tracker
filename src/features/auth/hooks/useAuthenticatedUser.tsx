import { useContext } from "react";
import { User } from "../types/user";
import { AuthContext } from "../store/authContext";

export function useAuthenticatedUser(): User {
  const { user } = useContext(AuthContext);
  if (!user) throw new Error("No authenticated user");
  return user;
}

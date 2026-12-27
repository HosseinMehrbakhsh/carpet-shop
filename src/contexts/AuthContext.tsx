
import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";

import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

// Context type
type AuthContextType = {
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
};

// Provider props
type AuthProviderProps = {
  children: ReactNode;
};

// Create Context
export const AuthContext = createContext<AuthContextType | null>(null);

// Auth Provider
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check current session
  useEffect(() => {
    async function getCurrentSession() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        const currentUser = data.session?.user ?? null;

        setUser(currentUser);

        if (currentUser) {
          const { data: adminStatus, error: adminError } =
            await supabase.rpc("is_admin");

          if (adminError) {
            throw adminError;
          }

          setIsAdmin(adminStatus);
        } else {
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("خطا در بررسی وضعیت ورود:", error);
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    }

    getCurrentSession();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAdmin, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}

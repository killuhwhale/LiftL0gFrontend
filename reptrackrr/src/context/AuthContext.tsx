import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import axios from "axios";
import { STRIPE_CONFIG } from "../config/stripe";

interface UserInfo {
  id: string;
  email: string;
  username: string;
  sub_end_date: string;
  customer_id: string | null;
}

interface AuthContextValue {
  user: UserInfo | null;
  isPremium: boolean;
  isLoggedIn: boolean;
  logout: () => void;
  refetch: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isPremium: false,
  isLoggedIn: false,
  logout: () => {},
  refetch: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);

  const fetchUser = useCallback(async () => {
    const token = localStorage.getItem("liftl0g_access");
    if (!token) return;
    try {
      const res = await axios.get(
        `${STRIPE_CONFIG.backendUrl}/api/v1/users/user_info/`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data);
    } catch {
      // Token invalid or expired — clear storage
      localStorage.removeItem("liftl0g_access");
      localStorage.removeItem("liftl0g_refresh");
    }
  }, []);

  useEffect(() => { fetchUser(); }, [fetchUser]);

  const logout = useCallback(() => {
    localStorage.removeItem("liftl0g_access");
    localStorage.removeItem("liftl0g_refresh");
    setUser(null);
  }, []);

  const isPremium = user !== null && new Date(user.sub_end_date) > new Date();

  return (
    <AuthContext.Provider value={{ user, isPremium, isLoggedIn: user !== null, logout, refetch: fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

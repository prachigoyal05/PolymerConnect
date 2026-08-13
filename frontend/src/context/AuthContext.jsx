import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../api/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    if (!localStorage.getItem("access")) {
      setProfile(null);
      setLoading(false);
      return null;
    }
    setLoading(true);
    try {
      const response = await api.get("accounts/profile/");
      setProfile(response.data);
      return response.data;
    } catch {
      setProfile(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial profile fetch from server on mount
    refreshProfile();
  }, [refreshProfile]);

  const role = profile?.role ?? null;

  return (
    <AuthContext.Provider value={{ profile, role, loading, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components -- context hook colocated with its provider
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};

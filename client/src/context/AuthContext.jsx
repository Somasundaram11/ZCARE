import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../utils/api";

const AuthContext = createContext(null);
const DEMO_TOKEN = "demo-token";

function loadSession() {
  try {
    const token = localStorage.getItem("zcare_token");
    const user = JSON.parse(localStorage.getItem("zcare_user") || "null");
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

function saveSession(token, user) {
  localStorage.setItem("zcare_token", token);
  localStorage.setItem("zcare_user", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("zcare_token");
  localStorage.removeItem("zcare_user");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { token: t, user: u } = loadSession();

    if (!t) {
      setLoading(false);
      return;
    }

    if (t === DEMO_TOKEN) {
      setToken(t);
      setUser(u);
      setLoading(false);
      return;
    }

    setToken(t);
    api.get("/auth/me")
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        clearSession();
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, _password) => {
    const demoUser = {
      id: "demo123",
      name: "Somasundaram",
      email,
      phone: "9876543210",
      age: 26,
      gender: "Male",
      goals: { water: 2.5, sleep: 8, exercise: 30 },
    };
    saveSession(DEMO_TOKEN, demoUser);
    setToken(DEMO_TOKEN);
    setUser(demoUser);
    return demoUser;

    /*
    const res = await api.post("/auth/login", { email, password: _password });
    const { token: t, user: u } = res.data;
    saveSession(t, u);
    setToken(t);
    setUser(u);
    return u;
    */
  }, []);

  const signup = useCallback(async (data) => {
    const res = await api.post("/auth/register", data);
    const { token: t, user: u } = res.data;
    saveSession(t, u);
    setToken(t);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

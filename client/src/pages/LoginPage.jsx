import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/tokens";
import AuthWrapper from "../components/AuthWrapper";
import InputField from "../components/InputField";
import Btn from "../components/Btn";

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper title="Welcome Back" subtitle="Sign in to continue your wellness journey">
      <form onSubmit={handleSubmit}>
        <InputField
          id="login-email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          icon="📧"
        />
        <InputField
          id="login-password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          icon="🔒"
        />

        {error && (
          <div style={{ background: C.dangerL, color: C.danger, padding: "10px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, marginBottom: "16px" }}>
            {error}
          </div>
        )}

        <Btn
          type="submit"
          disabled={loading}
          style={{ width: "100%", borderRadius: "14px", padding: "14px", fontSize: "16px", marginBottom: "16px" }}
        >
          {loading ? "Signing In..." : "Sign In"}
        </Btn>

        <div style={{ textAlign: "center" }}>
          <button
            type="button"
            onClick={() => onNavigate("forgot")}
            style={{
              background: "none",
              border: "none",
              color: C.sage,
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Forgot password?
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: "24px", paddingTop: "24px", borderTop: `1px solid ${C.parchment}` }}>
          <span style={{ color: C.muted, fontSize: "14px" }}>Don't have an account? </span>
          <button
            type="button"
            onClick={() => onNavigate("signup")}
            style={{
              background: "none",
              border: "none",
              color: C.sage,
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Sign Up
          </button>
        </div>
      </form>
    </AuthWrapper>
  );
}

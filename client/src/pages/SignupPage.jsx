import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { C } from "../utils/tokens";
import AuthWrapper from "../components/AuthWrapper";
import InputField from "../components/InputField";
import Btn from "../components/Btn";

export default function SignupPage({ onNavigate }) {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", age: "", gender: "Female", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords don't match");
      return;
    }

    setLoading(true);
    try {
      await signup({
        name: form.name,
        email: form.email,
        phone: form.phone,
        age: parseInt(form.age),
        gender: form.gender,
        password: form.password,
      });
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper title="Create Account" subtitle="Start your wellness journey today">
      <form onSubmit={handleSubmit}>
        <InputField id="signup-name" label="Full Name" value={form.name} onChange={set("name")} placeholder="Aria Sharma" icon="👤" />
        <InputField id="signup-email" label="Email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" icon="📧" />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <InputField id="signup-phone" label="Phone" value={form.phone} onChange={set("phone")} placeholder="9876543210" icon="📱" />
          <InputField id="signup-age" label="Age" type="number" value={form.age} onChange={set("age")} placeholder="28" icon="🎂" />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.charcoal, marginBottom: "6px" }}>🧬 Gender</label>
          <select
            id="signup-gender"
            value={form.gender}
            onChange={set("gender")}
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: "15px",
              fontFamily: "Inter, sans-serif",
              border: `1.5px solid ${C.parchment}`,
              borderRadius: "12px",
              background: C.cream,
              color: C.charcoal,
              outline: "none",
              boxSizing: "border-box",
            }}
          >
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <InputField id="signup-password" label="Password" type="password" value={form.password} onChange={set("password")} placeholder="Min 8 chars, mixed case + special" icon="🔒" />
        <InputField id="signup-confirm" label="Confirm Password" type="password" value={form.confirm} onChange={set("confirm")} placeholder="Re-enter password" icon="🔐" />

        {error && (
          <div style={{ background: C.dangerL, color: C.danger, padding: "10px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, marginBottom: "16px" }}>
            {error}
          </div>
        )}

        <Btn type="submit" disabled={loading} style={{ width: "100%", borderRadius: "14px", padding: "14px", fontSize: "16px", marginBottom: "16px" }}>
          {loading ? "Creating Account..." : "Create Account"}
        </Btn>

        <div style={{ textAlign: "center", paddingTop: "16px", borderTop: `1px solid ${C.parchment}` }}>
          <span style={{ color: C.muted, fontSize: "14px" }}>Already have an account? </span>
          <button
            type="button"
            onClick={() => onNavigate("login")}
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
            Sign In
          </button>
        </div>
      </form>
    </AuthWrapper>
  );
}

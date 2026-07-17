import { useState } from "react";
import { C } from "../utils/tokens";
import AuthWrapper from "../components/AuthWrapper";
import InputField from "../components/InputField";
import Btn from "../components/Btn";
import api from "../utils/api";

export default function ForgotPasswordPage({ onNavigate }) {
  const [step, setStep] = useState(1); // 1=email, 2=otp, 3=newPassword
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { email });
      setSuccess(`OTP sent! Demo OTP: ${res.data.demo_otp}`);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/verify-otp", { email, otp });
      setSuccess("OTP verified! Set your new password.");
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.error || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("Passwords don't match");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/reset-password", { email, password });
      setSuccess("Password reset successful!");
      setTimeout(() => onNavigate("login"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  const titles = ["", "Forgot Password", "Enter OTP", "New Password"];
  const subtitles = ["", "We'll send you a verification code", "Check your email for the code", "Choose a strong new password"];

  return (
    <AuthWrapper title={titles[step]} subtitle={subtitles[step]}>
      {/* Progress dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "24px" }}>
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            style={{
              width: step >= s ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: step >= s ? C.sage : C.parchment,
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>

      {success && (
        <div style={{ background: C.tealL, color: C.teal, padding: "10px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, marginBottom: "16px" }}>
          {success}
        </div>
      )}
      {error && (
        <div style={{ background: C.dangerL, color: C.danger, padding: "10px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, marginBottom: "16px" }}>
          {error}
        </div>
      )}

      {step === 1 && (
        <form onSubmit={handleSendOtp}>
          <InputField id="forgot-email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" icon="📧" />
          <Btn type="submit" disabled={loading} style={{ width: "100%", borderRadius: "14px", padding: "14px", fontSize: "16px" }}>
            {loading ? "Sending..." : "Send OTP"}
          </Btn>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp}>
          <InputField id="forgot-otp" label="Verification Code" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter 6-digit OTP" icon="🔑" />
          <Btn type="submit" disabled={loading} style={{ width: "100%", borderRadius: "14px", padding: "14px", fontSize: "16px" }}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Btn>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleResetPassword}>
          <InputField id="forgot-newpass" label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 chars" icon="🔒" />
          <InputField id="forgot-confirm" label="Confirm Password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter password" icon="🔐" />
          <Btn type="submit" disabled={loading} style={{ width: "100%", borderRadius: "14px", padding: "14px", fontSize: "16px" }}>
            {loading ? "Resetting..." : "Reset Password"}
          </Btn>
        </form>
      )}

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button
          type="button"
          onClick={() => onNavigate("login")}
          style={{ background: "none", border: "none", color: C.sage, fontSize: "13px", fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif" }}
        >
          ← Back to Sign In
        </button>
      </div>
    </AuthWrapper>
  );
}

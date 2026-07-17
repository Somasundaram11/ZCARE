import { useAuth } from "../context/AuthContext";
import { C } from "../utils/tokens";
import Card from "../components/Card";
import Btn from "../components/Btn";

export default function ProfilePage() {
  const { user: authUser, logout } = useAuth();
  const user = authUser || JSON.parse(localStorage.getItem("zcare_user") || "null") || {
    name: "Demo User",
    email: "demo@zcare.com",
    age: 28,
    gender: "Female",
    createdAt: new Date().toISOString()
  };

  return (
    <div>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>Profile 👤</h1>
        <p style={{ color: C.muted, fontSize: "15px", margin: 0 }}>Manage your account settings</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px" }}>
        {/* Left Column - Avatar & Core Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <Card style={{ textAlign: "center", padding: "32px 20px" }}>
            <div
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "24px",
                background: `linear-gradient(135deg, ${C.lav}, ${C.clay})`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.white,
                fontWeight: 800,
                fontSize: "36px",
                marginBottom: "20px",
                boxShadow: `0 8px 24px ${C.lav}40`,
              }}
            >
              {user.name?.[0] || "U"}
            </div>
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>{user.name}</h2>
            <p style={{ color: C.muted, fontSize: "14px", margin: "0 0 24px" }}>{user.email}</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
              <span style={{ padding: "6px 12px", background: C.sageL, color: C.sage, borderRadius: "100px", fontSize: "12px", fontWeight: 600 }}>
                {user.age} yrs
              </span>
              <span style={{ padding: "6px 12px", background: C.tealL, color: C.teal, borderRadius: "100px", fontSize: "12px", fontWeight: 600 }}>
                {user.gender}
              </span>
            </div>
          </Card>
        </div>

        {/* Right Column - Details & Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <Card>
            <h3 style={{ fontSize: "16px", fontWeight: 600, color: C.ink, margin: "0 0 24px", paddingBottom: "16px", borderBottom: `1px solid ${C.parchment}` }}>
              Personal Information
            </h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: C.muted, fontWeight: 500, marginBottom: "4px" }}>Full Name</label>
                <div style={{ fontSize: "15px", color: C.charcoal, fontWeight: 500 }}>{user.name}</div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: C.muted, fontWeight: 500, marginBottom: "4px" }}>Email Address</label>
                <div style={{ fontSize: "15px", color: C.charcoal, fontWeight: 500 }}>{user.email}</div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: C.muted, fontWeight: 500, marginBottom: "4px" }}>Phone Number</label>
                <div style={{ fontSize: "15px", color: C.charcoal, fontWeight: 500 }}>{user.phone || "Not provided"}</div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: C.muted, fontWeight: 500, marginBottom: "4px" }}>Member Since</label>
                <div style={{ fontSize: "15px", color: C.charcoal, fontWeight: 500 }}>
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "Recently"}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: "16px", fontWeight: 600, color: C.ink, margin: "0 0 16px" }}>Account Settings</h3>
            <p style={{ color: C.muted, fontSize: "14px", marginBottom: "24px" }}>
              Update your password or sign out of this device.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              <Btn variant="secondary">Change Password</Btn>
              <Btn variant="danger" onClick={logout}>Sign Out</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

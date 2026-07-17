import { C } from "../utils/tokens";

export default function InputField({ label, type = "text", value, onChange, placeholder, error, icon, style, ...rest }) {
  return (
    <div style={{ marginBottom: "16px", ...style }}>
      {label && (
        <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.charcoal, marginBottom: "6px", letterSpacing: "0.3px" }}>
          {icon && <span style={{ marginRight: "6px" }}>{icon}</span>}
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px 16px",
          fontSize: "15px",
          fontFamily: "Inter, sans-serif",
          border: `1.5px solid ${error ? C.danger : C.parchment}`,
          borderRadius: "12px",
          background: C.cream,
          color: C.charcoal,
          outline: "none",
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          boxSizing: "border-box",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = C.sage;
          e.target.style.boxShadow = `0 0 0 3px ${C.sageL}`;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? C.danger : C.parchment;
          e.target.style.boxShadow = "none";
        }}
        {...rest}
      />
      {error && <p style={{ color: C.danger, fontSize: "12px", marginTop: "4px", fontWeight: 500 }}>{error}</p>}
    </div>
  );
}

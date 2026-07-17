import { C } from "../utils/tokens";

export default function Btn({ children, onClick, variant = "primary", size = "md", disabled, style, ...rest }) {
  const variants = {
    primary: { bg: C.sage, color: C.white, hover: C.sageMid },
    secondary: { bg: C.parchment, color: C.charcoal, hover: C.sand },
    danger: { bg: C.danger, color: C.white, hover: "#c93a39" },
    ghost: { bg: "transparent", color: C.sage, hover: C.sageL },
    clay: { bg: C.clay, color: C.white, hover: C.clayMid },
  };

  const sizes = {
    sm: { padding: "8px 16px", fontSize: "13px" },
    md: { padding: "12px 24px", fontSize: "15px" },
    lg: { padding: "16px 32px", fontSize: "17px" },
  };

  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...s,
        background: disabled ? C.mutedL : v.bg,
        color: disabled ? C.muted : v.color,
        border: "none",
        borderRadius: "12px",
        fontWeight: 600,
        fontFamily: "Inter, sans-serif",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.2s ease",
        opacity: disabled ? 0.6 : 1,
        letterSpacing: "0.3px",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled) e.target.style.background = v.hover;
      }}
      onMouseLeave={(e) => {
        if (!disabled) e.target.style.background = v.bg;
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

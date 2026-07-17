import { C } from "../utils/tokens";

export default function Card({ children, style, onClick, hover = false, ...rest }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: C.white,
        borderRadius: "16px",
        padding: "24px",
        border: `1px solid ${C.parchment}`,
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        transition: "all 0.25s ease",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (hover || onClick) {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
        }
      }}
      onMouseLeave={(e) => {
        if (hover || onClick) {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
        }
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

import React from "react";

interface Props {
  onSignIn: () => void;
  onGuest: () => void;
}

export const WelcomeScreen: React.FC<Props> = ({ onSignIn, onGuest }) => {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0f172a",
      color: "#e5e7eb",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "system-ui, sans-serif"
    }}>
      <div style={{ textAlign: "center", maxWidth: "480px" }}>
        <div style={{ fontSize: "48px", marginBottom: "8px" }}>🛴</div>
        <div style={{ fontSize: "36px", fontWeight: 800, color: "#38bdf8", marginBottom: "8px" }}>
          RideRight
        </div>
        <div style={{ fontSize: "16px", color: "#9ca3af", marginBottom: "8px" }}>
          Electric Scooter Diagnostics
        </div>
        <div style={{ fontSize: "13px", color: "#4b5563", marginBottom: "40px", fontStyle: "italic" }}>
          Built in memory of Robert Magnus — ride safe.
        </div>

        <div style={{ display: "grid", gap: "12px" }}>
          <button onClick={onSignIn}
            style={{
              padding: "16px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "#2563eb",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 600
            }}>
            Sign In / Create Account
          </button>

          <button onClick={onGuest}
            style={{
              padding: "16px",
              borderRadius: "10px",
              border: "1px solid #1f2937",
              cursor: "pointer",
              backgroundColor: "transparent",
              color: "#9ca3af",
              fontSize: "15px"
            }}>
            Continue as Guest
          </button>
        </div>

        <div style={{ marginTop: "24px", fontSize: "12px", color: "#4b5563" }}>
          Guest mode gives you full access. Create an account to save your history and get personalized help.
        </div>
      </div>
    </div>
  );
};

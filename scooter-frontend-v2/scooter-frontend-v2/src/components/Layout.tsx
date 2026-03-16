import React from "react";
import { useUser, UserButton, SignOutButton } from "@clerk/clerk-react";

interface LayoutProps {
  currentView: "diagnostics" | "knowledge";
  onChangeView: (view: "diagnostics" | "knowledge") => void;
  children: React.ReactNode;
  isGuest?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children, isGuest }) => {
  const { user } = useUser();

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", minHeight: "100vh", backgroundColor: "#0f172a", color: "#e5e7eb" }}>
      <header style={{ padding: "16px 24px", borderBottom: "1px solid #1f2937", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: "22px", fontWeight: 700, color: "#38bdf8" }}>🛴 RideRight</div>
          <div style={{ fontSize: "12px", color: "#9ca3af" }}>Electric Scooter Diagnostics</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <nav style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => onChangeView("diagnostics")}
              style={{ padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer", backgroundColor: currentView === "diagnostics" ? "#2563eb" : "#1f2937", color: "#e5e7eb", fontWeight: 500 }}>
              Diagnostics
            </button>
            <button onClick={() => onChangeView("knowledge")}
              style={{ padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer", backgroundColor: currentView === "knowledge" ? "#2563eb" : "#1f2937", color: "#e5e7eb", fontWeight: 500 }}>
              Knowledge Base
            </button>
          </nav>

          {isGuest ? (
            <div style={{ fontSize: "13px", color: "#9ca3af" }}>Guest</div>
          ) : (
            <UserButton afterSignOutUrl="/" />
          )}
        </div>
      </header>

      {user && (
        <div style={{ padding: "12px 24px", backgroundColor: "#0f2744", borderBottom: "1px solid #1e3a5f", fontSize: "14px" }}>
          Welcome back, <strong style={{ color: "#38bdf8" }}>{user.firstName || user.emailAddresses[0]?.emailAddress}</strong>. How can we help you today?
        </div>
      )}

      <main style={{ padding: "24px", maxWidth: "960px", margin: "0 auto" }}>
        {children}
      </main>
    </div>
  );
};

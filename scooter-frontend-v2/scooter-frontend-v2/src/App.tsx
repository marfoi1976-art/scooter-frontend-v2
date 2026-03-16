import React, { useState } from "react";
import { useUser, SignIn } from "@clerk/clerk-react";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { KnowledgePage } from "./pages/KnowledgePage";
import { WelcomeScreen } from "./pages/WelcomeScreen";

export const App: React.FC = () => {
  const { isSignedIn, isLoaded } = useUser();
  const [view, setView] = useState<"diagnostics" | "knowledge">("diagnostics");
  const [guestMode, setGuestMode] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", backgroundColor: "#0f172a", color: "#e5e7eb" }}>
        Loading...
      </div>
    );
  }

  // Show welcome screen if not signed in and not in guest mode
  if (!isSignedIn && !guestMode) {
    if (showSignIn) {
      return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", backgroundColor: "#0f172a" }}>
          <div>
            <SignIn />
            <button onClick={() => setShowSignIn(false)}
              style={{ display: "block", margin: "12px auto 0", background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontSize: "14px" }}>
              ← Back
            </button>
          </div>
        </div>
      );
    }

    return (
      <WelcomeScreen
        onSignIn={() => setShowSignIn(true)}
        onGuest={() => setGuestMode(true)}
      />
    );
  }

  return (
    <Layout currentView={view} onChangeView={setView} isGuest={!isSignedIn}>
      {view === "diagnostics" ? <HomePage /> : <KnowledgePage />}
    </Layout>
  );
};

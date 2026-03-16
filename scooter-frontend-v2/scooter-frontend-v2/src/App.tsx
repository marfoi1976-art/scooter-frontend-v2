import React, { useState } from "react";
import { SignedIn, SignedOut, useAuth, useClerk } from "@clerk/clerk-react";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { KnowledgePage } from "./pages/KnowledgePage";
import { WelcomeScreen } from "./components/WelcomeScreen";

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<"diagnostics" | "knowledge">("diagnostics");
  const [guestMode, setGuestMode] = useState(false);
  const { openSignIn } = useClerk();

  const handleSignIn = () => {
    openSignIn();
  };

  const handleGuest = () => {
    setGuestMode(true);
  };

  if (!guestMode) {
    return (
      <>
        <SignedOut>
          <WelcomeScreen onSignIn={handleSignIn} onGuest={handleGuest} />
        </SignedOut>

        <SignedIn>
          <Layout currentView={currentView} onChangeView={setCurrentView}>
            {currentView === "diagnostics" ? <HomePage /> : <KnowledgePage />}
          </Layout>
        </SignedIn>
      </>
    );
  }

  // Guest mode
  return (
    <Layout currentView={currentView} onChangeView={setCurrentView} isGuest>
      {currentView === "diagnostics" ? <HomePage /> : <KnowledgePage />}
    </Layout>
  );
};

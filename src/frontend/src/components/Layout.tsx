import { Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import FloatingCTA from "./FloatingCTA";
import Footer from "./Footer";
import Navbar from "./Navbar";
import QueryModal from "./QueryModal";

export default function Layout() {
  const [isQueryModalOpen, setIsQueryModalOpen] = useState(false);

  // Allow Navbar "Plan My Trek" button to open modal via custom event
  useEffect(() => {
    const handler = () => setIsQueryModalOpen(true);
    window.addEventListener("open-query-modal", handler);
    return () => window.removeEventListener("open-query-modal", handler);
  }, []);

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ background: "var(--ew-white)" }}
    >
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingCTA onOpenModal={() => setIsQueryModalOpen(true)} />
      <QueryModal
        isOpen={isQueryModalOpen}
        onClose={() => setIsQueryModalOpen(false)}
      />
    </div>
  );
}

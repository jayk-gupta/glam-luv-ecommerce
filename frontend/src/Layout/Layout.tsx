import React, { Suspense } from "react";
import Navbar from "../components/Navbar/Navbar";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Chatbot from "@/components/Chatbot/Chatbot";
import PageLoader from "@/components/ui/custom/PageLoader";

// Off unless VITE_ENABLE_CHATBOT is set to "true".
const chatbotEnabled = import.meta.env.VITE_ENABLE_CHATBOT === "true";

const Layout: React.FC = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Navbar and footer stay on screen while a page's code loads */}
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      {/* New pages start at the top; Back returns to where you were */}
      <ScrollRestoration />
      {chatbotEnabled && (
        <div className="fixed bottom-6 right-6 z-50">
          <Chatbot />
        </div>
      )}

      <Footer />
    </>
  );
};

export default Layout;

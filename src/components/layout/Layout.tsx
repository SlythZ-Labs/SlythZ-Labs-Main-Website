import { useOutlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import PageBackground from "@/components/ui/PageBackground";
import ChatBot from "@/components/ui/ChatBot";
import PageTransition from "@/components/ui/PageTransition";

/**
 * Persistent site shell. It is mounted once for every public route, so the
 * header, footer, background and chatbot keep their state while only the page
 * content (the route outlet) animates between navigations.
 */
const Layout = () => {
  // `useOutlet` returns an element that already carries its own route context,
  // which is what lets the exiting page keep rendering the OLD route during
  // the exit animation.
  const outlet = useOutlet();

  return (
    <div className="min-h-screen flex flex-col bg-background overflow-x-hidden">
      <PageBackground />
      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <main className="flex-1">
          <PageTransition>{outlet}</PageTransition>
        </main>
        <Footer />
      </div>
      <ChatBot />
    </div>
  );
};

export default Layout;

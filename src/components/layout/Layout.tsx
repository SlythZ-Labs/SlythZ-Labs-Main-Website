import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import PageBackground from "@/components/ui/PageBackground";
import ChatBot from "@/components/ui/ChatBot";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background overflow-x-hidden">
      <PageBackground />
      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <ChatBot />
    </div>
  );
};

export default Layout;

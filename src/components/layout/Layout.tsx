import { ReactNode, useEffect, useRef, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "@/components/ui/ThemeProvider";
import Header from "./Header";
import Footer from "./Footer";
import PageBackground from "@/components/ui/PageBackground";
import ChatBot from "@/components/ui/ChatBot";

interface LayoutProps {
  children: ReactNode;
}

const CURSOR_HIDE_CSS = "*, *::before, *::after { cursor: none !important; } html { cursor: none !important; }";

const CustomCursor = () => {
  const { theme } = useTheme();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hovering = useRef(false);
  const visible = useRef(false);
  const raf = useRef(0);

  const tick = useCallback(() => {
    ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.15;
    ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.15;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const sc = hovering.current ? 2 : 1;
    const rsc = hovering.current ? 1.5 : 1;
    const op = visible.current ? "1" : "0";
    const rop = visible.current ? "0.6" : "0";

    if (dot) {
      dot.style.transform = "translate3d(" + (mouse.current.x - 6) + "px," + (mouse.current.y - 6) + "px,0) scale(" + sc + ")";
      dot.style.opacity = op;
    }
    if (ring) {
      ring.style.transform = "translate3d(" + (ringPos.current.x - 22) + "px," + (ringPos.current.y - 22) + "px,0) scale(" + rsc + ")";
      ring.style.opacity = rop;
    }

    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.id = "slythz-cursor-hide";
    style.textContent = CURSOR_HIDE_CSS;
    document.head.appendChild(style);

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      visible.current = true;
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      hovering.current = !!t.closest('a, button, input, textarea, select, label[for], [role="button"], .link, .clickable');
    };

    const onLeave = () => { visible.current = false; };
    const onEnter = () => { visible.current = true; };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    raf.current = requestAnimationFrame(tick);

    return () => {
      style.remove();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf.current);
    };
  }, [tick]);

  const dotColor = theme === "dark" ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.9)";
  const ringColor = theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)";

  return createPortal(
    <>
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: dotColor,
          pointerEvents: "none",
          zIndex: 2147483647,
          willChange: "transform, opacity",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "2px solid " + ringColor,
          pointerEvents: "none",
          zIndex: 2147483646,
          willChange: "transform, opacity",
        }}
      />
    </>,
    document.body
  );
};

const Layout = ({ children }: LayoutProps) => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touch);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background overflow-x-hidden">
      {!isTouchDevice && <CustomCursor />}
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

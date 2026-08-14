"use client";

import { SmoothScrollProvider } from "../../lib/lenis-provider";
import { NavThemeProvider } from "../../lib/nav-theme";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { ScrollToTop } from "./ScrollToTop";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <NavThemeProvider>
      <SmoothScrollProvider>
        <LoadingScreen />
        <Navbar />
        <main className="relative z-[1] flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
        <WhatsAppFab />
      </SmoothScrollProvider>
    </NavThemeProvider>
  );
}

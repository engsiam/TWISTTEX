import { Outlet, useLocation } from "@tanstack/react-router";
import { Header } from "../../features/navigation/Header";
import { MobileMenu } from "../../features/navigation/MobileMenu";
import { useSmoothScroll } from "../../lib/smoothScroll";
import { ScrollProgress } from "../ui/ScrollProgress";
import { Footer } from "./Footer";
import { WhatsAppWidget } from "./WhatsAppWidget";
import { ContentEditor } from "../../features/content/ContentEditor";
import { SiteContentProvider } from "../../features/content/SiteContentProvider";
import { EmailCaptureModal } from "./EmailCaptureModal";

export function RootLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useSmoothScroll();

  return (
    <SiteContentProvider>
      <>
        <ScrollProgress />
        {isHome && (
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[95] focus:cursor-pointer focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-paper"
          >
            Skip to content
          </a>
        )}
        {isHome && <Header />}
        <MobileMenu />
        <main id="main">
          <Outlet />
        </main>
        {isHome && <Footer />}
        <WhatsAppWidget />
        <EmailCaptureModal />
        <ContentEditor />
      </>
    </SiteContentProvider>
  );
}

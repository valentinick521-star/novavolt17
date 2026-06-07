import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import Index from "./pages/Index";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import AffiliateDisclosure from "./pages/AffiliateDisclosure";
import NotFound from "./pages/NotFound";



function ScrollToHashTarget() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const scrollToTarget = () => {
      const id = decodeURIComponent(location.hash.replace(/^#/, ""));
      const target = document.getElementById(id);

      if (target) {
        target.scrollIntoView({ block: "start", behavior: "auto" });
      }
    };

    window.requestAnimationFrame(scrollToTarget);
    const timeout = window.setTimeout(scrollToTarget, 125);

    return () => window.clearTimeout(timeout);
  }, [location.pathname, location.search, location.hash]);

  return null;
}

function ScrollToTopOnRouteChange() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) return;

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [location.pathname, location.search, location.hash]);

  return null;
}

export default function AppShell() {
  return (
    <>
      <ScrollToHashTarget />
      <ScrollToTopOnRouteChange />
      <SiteLayout>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="/affiliate-disclosure" element={<AffiliateDisclosure />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </SiteLayout>
    </>
  );
}

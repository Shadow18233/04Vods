import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "./BackToTop";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-md bg-gold px-3 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="min-h-[70vh] pt-20">
        <div key={pathname} className="animate-fade">
          <Outlet />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

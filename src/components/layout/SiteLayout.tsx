import { lazy, Suspense } from "react";
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { SafeAnalytics } from "@/components/SafeAnalytics";
import { shouldShowHeaderInlineAuth } from "@/lib/headerAuthVisibility";

const Auth = lazy(async () => ({ default: (await import("@/components/Auth")).Auth }));

const homeSections = [
  { target: "projects", label: "Our Ventures" },
  { target: "creative-media", label: "Creative Media" },
  { target: "services", label: "Services" },
  { target: "about", label: "About" },
];

const navLink = "rounded-sm py-1 text-sm text-[#e4dbcf] hover:text-[#f3c784]";

export default function SiteLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const showHeaderInlineAuth = !isHome && shouldShowHeaderInlineAuth(pathname);

  return (
    <div className="min-h-screen w-full bg-background">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-background focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-[#2c3943] bg-[#080f17] text-[#f4eadc]">
        <div className="company-chrome mx-auto flex w-[calc(100%-2rem)] max-w-[75rem] flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3 sm:w-[calc(100%-3rem)] lg:flex-nowrap lg:py-4">
          <Link to="/" className="flex shrink-0 items-center gap-3 rounded-sm" aria-label="Stabile USA home">
            <img src="/images/stabile-s-logo.png" width={132} height={148} alt="" className="h-10 w-10 object-contain" />
            <span className="grid">
              <span className="font-serif text-lg leading-tight tracking-wide">Stabile USA</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#e0ba7a]">Digital Media Brand</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="flex w-full flex-wrap items-center gap-x-3 gap-y-0 border-t border-[#2c3943] pt-1.5 sm:gap-x-5 lg:w-auto lg:border-0 lg:pt-0">
            <Link to="/" className={navLink} aria-current={isHome ? "page" : undefined}>Home</Link>
            {homeSections.map(({ target, label }) => (
              <Link key={target} to={`/#${target}`} className={navLink}>{label}</Link>
            ))}
            <Link to="/members" className={`${navLink} text-[#f0ca90] underline decoration-[#977748] underline-offset-4 lg:ml-3`}>
              Member access
            </Link>
          </nav>
        </div>

        {showHeaderInlineAuth && (
          <div className="border-t bg-background text-foreground">
            <div className="mx-auto w-[calc(100%-2rem)] max-w-[75rem] py-2 sm:w-[calc(100%-3rem)]">
              <Suspense fallback={<div className="h-[5.5rem] sm:h-10" aria-hidden="true" />}>
                <Auth />
              </Suspense>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="w-full scroll-mt-52">
        <Suspense fallback={<p role="status" className="mx-auto min-h-[50vh] max-w-[75rem] px-5 py-12">Loading page…</p>}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="company-chrome border-t border-[#2c3943] bg-[#080f17] text-[#f4eadc]">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[75rem] py-10 sm:w-[calc(100%-3rem)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <Link to="/" className="rounded-sm font-serif text-2xl">Stabile USA</Link>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#e0ba7a]">Digital Media Brand</p>
              <p className="mt-4 text-sm text-[#c6c8cc]">Created and developed by Pamela J. Terrell</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-5 gap-y-2 sm:grid-cols-3">
              <Link to="/listen" className={navLink}>Listen free</Link>
              <Link to="/join" className={navLink}>Membership</Link>
              <Link to="/members" className={navLink}>Member library</Link>
              <Link to="/#submit-story" className={navLink}>Submit a Story</Link>
              <Link to="/voice" className={navLink}>Voice &amp; Production</Link>
              <Link to="/contact" className={navLink}>Contact</Link>
              <a href="mailto:listen@stabileusa.com" className={navLink}>Email</a>
              <a href="https://bsky.app/profile/stabileusa.bsky.social" className={navLink} aria-label="Stabile USA on Bluesky">Bluesky</a>
              <a href="https://instagram.com/stabileusa" className={navLink} aria-label="Stabile USA on Instagram">Instagram</a>
              <a href="https://pamelajterrell.com" className={navLink}>Portfolio</a>
            </nav>
          </div>
        </div>
      </footer>

      <ScrollRestoration />
      <SafeAnalytics />
    </div>
  );
}

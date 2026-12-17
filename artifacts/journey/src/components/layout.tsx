import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useClerk } from "@clerk/react";
import { LogOut, Home, Calendar, ShieldCheck } from "lucide-react";
import { useGetMe } from "@workspace/api-client-react";

const logoSrc = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/logo.svg`;

export function AppChrome({
  children,
  location,
  showAdmin = false,
  onSignOut,
}: {
  children: ReactNode;
  location: string;
  showAdmin?: boolean;
  onSignOut: () => void;
}) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-transparent">
      <a href="#content" className="skip-link">Skip to content</a>
      <header className="material-bar">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="pressable flex items-center gap-2 text-primary rounded-xl min-h-11">
            <img src={logoSrc} alt="Elkhart Life" className="h-8 w-8" />
            <span className="font-serif font-semibold text-lg tracking-[-0.02em] hidden sm:inline">60-Day Journey</span>
          </Link>

          <nav aria-label="Journey" className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/dashboard"
              aria-current={location === "/dashboard" ? "page" : undefined}
              className="pressable nav-link"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Today</span>
              <span className="sr-only sm:hidden">Today</span>
            </Link>
            <Link
              href="/progress"
              aria-current={location === "/progress" ? "page" : undefined}
              className="pressable nav-link"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Progress</span>
              <span className="sr-only sm:hidden">Progress</span>
            </Link>
            {showAdmin && (
              <Link
                href="/admin"
                aria-current={location === "/admin" ? "page" : undefined}
                className="pressable nav-link"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Admin</span>
                <span className="sr-only sm:hidden">Admin</span>
              </Link>
            )}

            <div className="w-px h-6 bg-border mx-1 sm:mx-2" aria-hidden="true" />

            <button type="button" onClick={onSignOut} className="pressable nav-link">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign Out</span>
              <span className="sr-only sm:hidden">Sign Out</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="content" className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { signOut } = useClerk();
  const { data: user } = useGetMe();

  return (
    <AppChrome
      location={location}
      showAdmin={!!user?.isAdmin}
      onSignOut={() => signOut()}
    >
      {children}
    </AppChrome>
  );
}

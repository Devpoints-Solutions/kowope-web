import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "wallet" | "sun" | "moon" | "menu" | "close";
  className?: string;
}) {
  const paths = {
    wallet: (
      <>
        <path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6" />
        <path d="M22 11h-5a2 2 0 0 0 0 4h5" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
      </>
    ),
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("kowope-theme") === "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", lightMode);
    localStorage.setItem("kowope-theme", lightMode ? "light" : "dark");
  }, [lightMode]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium ${isActive ? "text-[hsl(var(--primary))]" : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"}`;

  return (
    <nav className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1120px] items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[hsl(var(--primary))]/15 text-[hsl(var(--primary))]">
            <Icon name="wallet" className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold text-[hsl(var(--foreground))]">
            Kowope
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/contacts" className={navLinkClass}>
            Contact
          </NavLink>
          <button
            type="button"
            aria-label={
              lightMode ? "Switch to dark mode" : "Switch to light mode"
            }
            onClick={() => setLightMode((value) => !value)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))]"
          >
            <Icon name={lightMode ? "moon" : "sun"} className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[hsl(var(--border))] md:hidden"
        >
          <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {menuOpen && (
        <div className="space-y-4 border-t border-[hsl(var(--border))] px-6 py-5 md:hidden">
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-medium"
          >
            Home
          </NavLink>
          <NavLink
            to="/contacts"
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-medium"
          >
            Contact
          </NavLink>
          <button
            type="button"
            onClick={() => setLightMode((value) => !value)}
            className="block text-sm font-medium"
          >
            {lightMode ? "Dark mode" : "Light mode"}
          </button>
        </div>
      )}
    </nav>
  );
}

export default NavBar;

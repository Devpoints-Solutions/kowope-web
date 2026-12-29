import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="text-lg font-bold text-[hsl(var(--foreground))]">Kowope</Link>
          <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
            Clear records for growing businesses.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm text-[hsl(var(--muted-foreground))]">
          <Link to="/privacy-policy" className="hover:text-[hsl(var(--foreground))]">Privacy</Link>
          <Link to="/terms-and-conditions" className="hover:text-[hsl(var(--foreground))]">Terms</Link>
          <Link to="/contacts" className="hover:text-[hsl(var(--foreground))]">Contact</Link>
        </nav>
        <p className="text-xs text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} Kowope. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import { AppRoutes } from "./app-routes";
import NavBar from "./navbar";
import { Footer } from "./footer";

export function Layout() {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <NavBar />
      <main className="min-h-[calc(100vh-74px)]">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

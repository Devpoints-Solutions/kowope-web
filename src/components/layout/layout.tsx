import { useLocation } from "react-router-dom";
import { AppRoutes } from "./app-routes";
import NavBar from "./navbar";
import { Footer } from "./footer";
import { PageMetadata } from "./page-meta-data";

export function Layout() {
  const location = useLocation();

  let metaData: { title: string; description: string } = {
    title: "Kowope",
    description:
      "Kowope helps small businesses record sales, manage expenses, track assets and keep the numbers that matter close at hand.",
  };

  if (location.pathname === "/privacy-policy") {
    metaData = {
      title: "Privacy Policy | Kowope",
      description:
        "Learn how Kowope collects, uses and protects your personal and business information.",
    };
  } else if (location.pathname === "/terms-and-conditions") {
    metaData = {
      title: "Terms and Conditions | Kowope",
      description:
        "Review the terms and conditions for using the Kowope business management app.",
    };
  } else if (location.pathname === "/contacts") {
    metaData = {
      title: "Contact Kowope",
      description:
        "Contact Kowope for help with the app, your account, backups, payments or general product questions.",
    };
  }

  return (
    <>
      <PageMetadata title={metaData.title} description={metaData.description} />

      <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
        <NavBar />
        <main className="min-h-[calc(100vh-74px)]">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </>
  );
}

import { QuoteProvider } from "./components/QuoteContext";
import { RouterProvider, useRoute } from "./lib/router";
import WhatsAppButton from "./components/WhatsAppButton";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import MobileActionBar from "./components/MobileActionBar";
import TopBar from "./sections/TopBar";
import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";

import { lazy, Suspense } from "react";
import Home from "./pages/Home";

// inner pages load only when visited (smaller first download)
const CompanyProfile = lazy(() => import("./pages/CompanyProfile"));
const Certificates = lazy(() => import("./pages/Certificates"));
const ServicesIndex = lazy(() => import("./pages/ServicesIndex"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Clientele = lazy(() => import("./pages/Clientele"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Address → page. Add new pages here. */
function Page() {
  const { path } = useRoute();
  if (path === "/") return <Home />;
  if (path === "/about" || path === "/about/company-profile")
    return <CompanyProfile />;
  if (path === "/about/certificates") return <Certificates />;
  if (path === "/services") return <ServicesIndex />;
  if (path.startsWith("/services/"))
    return <ServiceDetail key={path} slug={path.split("/")[2]} />;
  if (path === "/projects") return <ProjectsPage key="all" filter="all" />;
  if (path === "/projects/completed")
    return <ProjectsPage key="completed" filter="completed" />;
  if (path === "/projects/ongoing")
    return <ProjectsPage key="ongoing" filter="ongoing" />;
  if (path === "/gallery") return <Gallery />;
  if (path === "/clientele") return <Clientele />;
  if (path === "/contact") return <ContactPage />;
  return <NotFound />;
}

function Shell() {
  const { path } = useRoute();
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main key={path}>
        <Suspense fallback={<div className="min-h-[70svh] bg-navy-900" />}>
          <Page />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
      <Cursor />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <QuoteProvider>
        <Shell />
      </QuoteProvider>
    </RouterProvider>
  );
}

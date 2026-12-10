import React from "react";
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

import Home from "./pages/Home";
import CompanyProfile from "./pages/CompanyProfile";
import Certificates from "./pages/Certificates";
import ServicesIndex from "./pages/ServicesIndex";
import ServiceDetail from "./pages/ServiceDetail";
import ProjectsPage from "./pages/ProjectsPage";
import Gallery from "./pages/Gallery";
import Clientele from "./pages/Clientele";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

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
        <Page />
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

import React, { lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import { AuthProvider } from "./context/AuthContext";
import { ReducedMotionProvider } from "./context/ReducedMotionContext";
import { SettingsProvider } from "./context/SettingsContext";
import usePageScroll from "./hooks/usePageScroll";
import HomePage from "./pages/HomePage";

const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AdminRoutes = lazy(() => import("./admin/AdminRoutes"));

export function AppRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  usePageScroll(!isAdmin);
  return <div className={isAdmin ? "admin-site" : "public-site"}>
    {!isAdmin && <>
      <a className="skip-nav" href="#site-content">Skip to content</a>
      <Navbar />
    </>}
    <div id="site-content" tabIndex={isAdmin ? undefined : -1}>
    <Suspense fallback={<main className="route-loading" role="status">Loading page…</main>}>
    <AnimatePresence initial={false} mode="wait"><Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes></AnimatePresence>
    </Suspense>
    </div>
    {!isAdmin && <Footer/>}<Toaster theme={isAdmin ? "dark" : "light"} richColors />
  </div>;
}

export default function App() {
  return <HelmetProvider><BrowserRouter><ReducedMotionProvider><AuthProvider><SettingsProvider><AppRoutes /></SettingsProvider></AuthProvider></ReducedMotionProvider></BrowserRouter></HelmetProvider>;
}

import React, { lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/motion/ScrollProgress";
import { AuthProvider } from "./context/AuthContext";
import { ReducedMotionProvider } from "./context/ReducedMotionContext";
import { SettingsProvider } from "./context/SettingsContext";
import useLenis from "./hooks/useLenis";
import useReducedMotion from "./hooks/useReducedMotionPreference";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import CaseStudyPage from "./pages/CaseStudyPage";
import NotFoundPage from "./pages/NotFoundPage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";

const AdminRoutes = lazy(() => import("./admin/AdminRoutes"));

export function AppRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const reduced = useReducedMotion();
  useLenis(!isAdmin);
  return <div className={isAdmin ? "admin-site" : "public-site"}>
    {!isAdmin && <>
      <a className="skip-nav" href="#site-content">Skip to content</a>
      {!reduced && <ScrollProgress />}
      <Navbar />
    </>}
    <div id="site-content" tabIndex={isAdmin ? undefined : -1}>
    <AnimatePresence mode="wait"><Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/admin/*" element={<Suspense fallback={<main className="admin-loading">Loading admin</main>}><AdminRoutes/></Suspense>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes></AnimatePresence>
    </div>
    {!isAdmin && <Footer/>}<Toaster theme={isAdmin ? "dark" : "light"} richColors />
  </div>;
}

export default function App() {
  return <HelmetProvider><BrowserRouter><ReducedMotionProvider><AuthProvider><SettingsProvider><AppRoutes /></SettingsProvider></AuthProvider></ReducedMotionProvider></BrowserRouter></HelmetProvider>;
}

import React, { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  Header,
  Footer,
  EnquiryDialog,
  CTA,
  PageHero,
} from "./components/Shared.jsx";
import Reviews from "./components/Reviews.jsx";
import Home from "./pages/Home.jsx";
import { About, Classes, Results, Contact } from "./pages/ContentPages.jsx";
import Faq from "./pages/Faq.jsx";
import Materials from "./pages/Materials.jsx";
import Gallery from "./pages/Gallery.jsx";
import { useContent } from "./useContent.js";
import { useTheme } from "./useTheme.js";

const Admin = lazy(() => import("./components/Admin.jsx"));

const metadata = {
  "/": [
    "Home Tuition in East Marredpally",
    "Personal guidance, strong fundamentals, and regular practice for Classes 3–10 and Intermediate at Inspire Educational Institutions.",
  ],
  "/about": [
    "About Us & Teaching Approach",
    "Discover our teaching approach, personal attention, concept-based learning, regular practice, and parent communication.",
  ],
  "/classes": [
    "Tuition Classes & Subjects",
    "Explore tuition by class and subject, education boards, example batch timings, and fee enquiries at Inspire.",
  ],
  "/study-materials": [
    "Study Materials & Practice Worksheets",
    "Search sample notes, formula sheets, and worksheets by class, subject, and type. Preview and download PDFs.",
  ],
  "/results": [
    "Student Results & Academic Progress",
    "Explore published achievements and clearly labeled fictional examples of progress by subject.",
  ],
  "/reviews": [
    "Google Reviews",
    "Read original Google review excerpts from the Inspire community, with ratings and links to the original reviews.",
  ],
  "/gallery": [
    "Classroom & Learning Photo Gallery",
    "Explore Inspire classroom photos, guided study sessions, practice activities, posters, and promotional videos.",
  ],
  "/contact": [
    "Contact Inspire",
    "Find Inspire opposite HMWS Water Tank in East Marredpally, Secunderabad. Call, send a WhatsApp enquiry, or get directions.",
  ],
  "/faq": [
    "Frequently Asked Questions",
    "Answers to common questions about Inspire tuition classes, teaching, fees, batches, and enrolment.",
  ],
  "/admin": ["Admin panel", "Sign in to manage Inspire website content."],
};

function RouteEffects() {
  const location = useLocation();
  useEffect(() => {
    const [title, description] = metadata[location.pathname] || [
      "Page not found",
      "Find classes and tuition information for Inspire Educational Institutions.",
    ];
    document.title = `${title} | Inspire Educational Institutions`;
    document.querySelector('meta[name="description"]').content = description;
    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.getElementById(
          decodeURIComponent(location.hash.slice(1)),
        );
        if (target) {
          target.scrollIntoView({ behavior: "instant" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);
  return null;
}

function LegacyRedirect() {
  const { pathname, search, hash } = useLocation();
  const path = pathname
    .replace(/\.html$/, "")
    .replace(/\/$/, "")
    .toLowerCase();
  return (
    <Navigate
      replace
      to={`${path === "/index" ? "/" : path}${search}${hash}`}
    />
  );
}

export default function App() {
  const [enquiry, setEnquiry] = useState(null);
  const location = useLocation();
  const content = useContent();
  const theme = useTheme();
  const onEnquire = (initial = {}) =>
    setEnquiry(initial?.subject ? { subject: initial.subject } : {});
  const results = content.rows.filter((row) => row.kind === "result");
  const reviews = content.rows.filter((row) => row.kind === "review");
  const heroImage = content.rows.find((row) => row.kind === "hero")?.image_url;
  const faqs = content.rows.filter((row) => row.kind === "faq");
  useEffect(() => {
    if (location.pathname === "/admin") return;
    let saved = false;
    try {
      saved = localStorage.getItem("inspire_lead_saved") === "yes";
    } catch {
      /* Storage may be disabled. */
    }
    if (saved) return;
    const timer = setTimeout(() => {
      // Never interrupt another dialog or someone already completing the contact form.
      if (
        !document.querySelector("dialog[open]") &&
        !document.activeElement?.closest("form")
      )
        setEnquiry({});
    }, 4800);
    return () => clearTimeout(timer);
  }, [location.pathname]);
  return (
    <>
      <Header onEnquire={onEnquire} theme={theme} />
      <RouteEffects />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                onEnquire={onEnquire}
                results={results}
                reviews={reviews}
                heroImage={heroImage}
              />
            }
          />
          <Route path="/about" element={<About onEnquire={onEnquire} faqs={faqs} />} />
          <Route path="/classes" element={<Classes onEnquire={onEnquire} />} />
          <Route
            path="/study-materials"
            element={<Materials onEnquire={onEnquire} />}
          />
          <Route
            path="/results"
            element={<Results onEnquire={onEnquire} published={results} />}
          />
          <Route
            path="/reviews"
            element={
              <>
                <PageHero
                  title="Parent & Student Reviews"
                  label="Reviews"
                  intro="Read feedback from families and students, and find Inspire on Google."
                />
                <Reviews extraReviews={reviews} />
                <CTA onEnquire={onEnquire} />
              </>
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact onEnquire={onEnquire} />} />
          <Route
            path="/faq"
            element={<Faq onEnquire={onEnquire} faqs={faqs} />}
          />
          <Route path="/admin" element={<Suspense fallback={<p className="wrap" role="status">Loading admin panel…</p>}><Admin content={content} theme={theme} /></Suspense>} />
          {[
            "index",
            "about",
            "classes",
            "study-materials",
            "results",
            "reviews",
            "gallery",
            "contact",
            "faq",
          ].map((page) => (
            <Route
              key={page}
              path={`/${page}.html`}
              element={<LegacyRedirect />}
            />
          ))}
          <Route
            path="*"
            element={
              <>
                <PageHero
                  title="Page not found"
                  intro="Use the navigation to explore Inspire’s classes, study materials, reviews, and contact details."
                />
                <CTA onEnquire={onEnquire} />
              </>
            }
          />
        </Routes>
        {content.error && location.pathname !== "/admin" && (
          <p className="wrap content-error" role="status">
            {content.error}
          </p>
        )}
      </main>
      <Footer onEnquire={onEnquire} showContactControls={location.pathname !== "/admin"} />
      {enquiry && (
        <EnquiryDialog initial={enquiry} onClose={() => setEnquiry(null)} />
      )}
    </>
  );
}

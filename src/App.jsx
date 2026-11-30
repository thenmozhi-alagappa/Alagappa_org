import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Preloader from "./components/Preloader";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Founder = lazy(() => import("./pages/Founder"));
const Institutions = lazy(() => import("./pages/Institutions"));
const Accomplishments = lazy(() => import("./pages/Accomplishments"));
const Gallery = lazy(() => import("./pages/Gallery"));
const InspireZone = lazy(() => import("./pages/InspireZone"));
const Contact = lazy(() => import("./pages/Contact"));
const Donate = lazy(() => import("./pages/Donate"));
const NotFound = lazy(() => import("./pages/NotFound"));

/* Shown while a lazily-loaded page chunk downloads */
function PageLoader() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="loader-ring" style={{ width: 80, height: 80 }}>
        <img src="/brand/mark.svg" alt="" style={{ width: 40 }} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
      <Preloader />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="founder" element={<Founder />} />
            <Route path="institutions" element={<Institutions />} />
            <Route path="accomplishments" element={<Accomplishments />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="inspire-zone" element={<InspireZone />} />
            <Route path="contact" element={<Contact />} />
            <Route path="donate" element={<Donate />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

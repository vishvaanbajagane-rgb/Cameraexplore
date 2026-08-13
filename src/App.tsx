import { Suspense, lazy } from "react";
import { Navigation } from "@/components/Navigation";
import { CursorGlow } from "@/components/CursorGlow";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/sections/Hero";
import { Explore } from "@/sections/Explore";
import { Anatomy } from "@/sections/Anatomy";

// Below-the-fold sections are code-split so the first paint (hero + 3D scene)
// stays as light as possible.
const LensTransition = lazy(() => import("@/sections/LensTransition").then((m) => ({ default: m.LensTransition })));
const Gallery = lazy(() => import("@/sections/Gallery").then((m) => ({ default: m.Gallery })));
const BeforeAfter = lazy(() => import("@/sections/BeforeAfter").then((m) => ({ default: m.BeforeAfter })));
const Photographer = lazy(() => import("@/sections/Photographer").then((m) => ({ default: m.Photographer })));
const Services = lazy(() => import("@/sections/Services").then((m) => ({ default: m.Services })));
const FinalCTA = lazy(() => import("@/sections/FinalCTA").then((m) => ({ default: m.FinalCTA })));
const Contact = lazy(() => import("@/sections/Contact").then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import("@/sections/Footer").then((m) => ({ default: m.Footer })));

function SectionFallback() {
  return <div className="flex h-[40vh] w-full items-center justify-center text-haze font-mono text-xs uppercase tracking-wide2">Loading…</div>;
}

export default function App() {
  return (
    <div className="relative w-full bg-void">
      <CursorGlow />
      <ScrollProgress />
      <Navigation />

      <main>
        <Hero />
        <Explore />
        <Anatomy />

        <Suspense fallback={<SectionFallback />}>
          <LensTransition />
          <Gallery />
          <BeforeAfter />
          <Photographer />
          <Services />
          <FinalCTA />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}

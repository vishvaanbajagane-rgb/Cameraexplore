import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CameraScene } from "@/components/CameraScene";
import { CameraModel } from "@/components/CameraModel";
import { MagneticButton } from "@/components/MagneticButton";

function HeroCamera() {
  const progressRef = useRef(0);
  return <CameraModel progressRef={progressRef} autoRotate showLabels={false} />;
}

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(canvasWrapRef.current, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 2.2 }, 0)
      .fromTo(eyebrowRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8 }, 0.6)
      .fromTo(line1Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, 0.85)
      .fromTo(line2Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, 1.0)
      .fromTo(subRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9 }, 1.3)
      .fromTo(ctaRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9 }, 1.5);
  }, []);

  const scrollToExplore = () => {
    document.querySelector("#explore")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" ref={rootRef} className="relative h-[100svh] w-full overflow-hidden bg-void-deep">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,107,255,0.08)_0%,_transparent_60%)]" />

      <div ref={canvasWrapRef} className="absolute inset-0">
        <CameraScene cameraPosition={[0, 0.2, 5]} fov={30}>
          <HeroCamera />
        </CameraScene>
      </div>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center pointer-events-none">
        <p ref={eyebrowRef} className="eyebrow mb-6 opacity-0">
          A Professional Photography Camera
        </p>
        <h1 className="font-display font-light leading-[0.92] tracking-tightest text-balance">
          <span ref={line1Ref} className="block text-[13vw] sm:text-[9vw] md:text-[7vw] opacity-0">
            CAPTURE
          </span>
          <span ref={line2Ref} className="block text-[13vw] sm:text-[9vw] md:text-[7vw] opacity-0 text-transparent bg-clip-text bg-gradient-to-r from-violet-glow via-paper to-mist-blue">
            THE MOMENT.
          </span>
        </h1>
        <p ref={subRef} className="mt-6 max-w-md font-body text-sm md:text-base text-haze opacity-0">
          Where precision meets imagination.
        </p>

        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row items-center gap-4 opacity-0 pointer-events-auto">
          <MagneticButton onClick={scrollToExplore} className="btn-primary">
            Explore the Camera
          </MagneticButton>
          <MagneticButton onClick={scrollToContact} className="btn-ghost">
            Book a Shoot
          </MagneticButton>
        </div>
      </div>

      <div className="absolute bottom-8 inset-x-0 flex justify-center">
        <div className="flex flex-col items-center gap-2 text-haze animate-float">
          <span className="font-mono text-[10px] tracking-wide3 uppercase">Scroll</span>
          <span className="h-8 w-[1px] bg-gradient-to-b from-haze to-transparent" />
        </div>
      </div>
    </section>
  );
}

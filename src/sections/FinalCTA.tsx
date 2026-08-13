import { useRef } from "react";
import { CameraScene } from "@/components/CameraScene";
import { CameraModel } from "@/components/CameraModel";
import { GALLERY_IMAGES } from "@/data/gallery";
import { MagneticButton } from "@/components/MagneticButton";

function FinalCamera() {
  const progressRef = useRef(0);
  return <CameraModel progressRef={progressRef} autoRotate showLabels={false} />;
}

export function FinalCTA() {
  const backdrop = GALLERY_IMAGES[3];

  const scrollToContact = () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  const scrollToGallery = () => document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-void-deep">
      <div className="absolute inset-0 opacity-25">
        <img src={backdrop.src} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-void-deep/80" />
      </div>

      <div className="absolute inset-0">
        <CameraScene cameraPosition={[0, 0.2, 5]} fov={30} showGround={false}>
          <FinalCamera />
        </CameraScene>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="section-label">Section 11</p>
        <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl md:text-6xl font-light leading-[1.05]">
          YOUR MOMENT
          <br />
          DESERVES MORE
          <br />
          <span className="text-violet-glow">THAN A PHOTO.</span>
        </h2>
        <p className="mt-6 max-w-md font-body text-sm md:text-base text-haze">
          Let's create something worth remembering.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <MagneticButton onClick={scrollToContact} className="btn-primary">
            Book a Photoshoot &rarr;
          </MagneticButton>
          <MagneticButton onClick={scrollToGallery} className="btn-ghost">
            View Portfolio
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

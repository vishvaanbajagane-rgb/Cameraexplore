import { useMemo, useRef, useState } from "react";
import { GALLERY_CATEGORIES, GALLERY_IMAGES, type GalleryImage } from "@/data/gallery";

function GalleryCard({ image }: { image: GalleryImage }) {
  return (
    <div className="group relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-2xl bg-graphite md:w-[340px]">
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-cinematic group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-3 opacity-0 transition-all duration-500 ease-cinematic group-hover:translate-y-0 group-hover:opacity-100">
        <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] tracking-wide2 uppercase text-white/90">
          <span>{image.iso}</span>
          <span>{image.aperture}</span>
          <span>{image.shutter}</span>
          <span>{image.focalLength}</span>
        </div>
      </div>

      <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-wide2 text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {image.category}
      </span>
    </div>
  );
}

export function Gallery() {
  const [active, setActive] = useState("All");
  const scrollerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => (active === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((i) => i.category === active)),
    [active]
  );

  const featured = GALLERY_IMAGES[1];

  return (
    <section id="gallery" className="relative w-full bg-void py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          <p className="section-label">Section 07</p>
          <h2 className="mt-3 max-w-3xl text-balance font-display text-4xl md:text-6xl font-light">
            A gallery built to be <span className="text-violet-glow">felt.</span>
          </h2>
        </div>

        <div className="no-scrollbar mt-10 flex justify-start md:justify-center gap-2 overflow-x-auto pb-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`shrink-0 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wide2 transition-colors duration-300 ${
                active === cat ? "bg-violet text-white" : "glass text-haze hover:text-paper"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar mt-12 flex gap-4 overflow-x-auto px-6 md:px-[calc((100vw-80rem)/2+1.5rem)] mask-fade-x"
      >
        {filtered.map((img) => (
          <GalleryCard key={img.id} image={img} />
        ))}
      </div>

      {/* Immersive full-screen frame */}
      <div className="relative mt-24 h-[80vh] w-full overflow-hidden">
        <img
          src={featured.src}
          alt={featured.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <div className="absolute inset-x-0 bottom-10 flex flex-col items-center px-6 text-center">
          <p className="eyebrow">{featured.category}</p>
          <p className="mt-2 font-mono text-xs tracking-wide2 uppercase text-white/80">
            {featured.iso} &middot; {featured.aperture} &middot; {featured.shutter} &middot; {featured.focalLength}
          </p>
        </div>
      </div>
    </section>
  );
}

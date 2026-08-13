import { useState } from "react";
import { SERVICES, type ServiceCard } from "@/data/services";

function Card({ service, onOpen }: { service: ServiceCard; onOpen: (s: ServiceCard) => void }) {
  return (
    <button
      onClick={() => onOpen(service)}
      className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 text-left transition-transform duration-500 ease-cinematic hover:-translate-y-1"
      style={{ perspective: "800px" }}
    >
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-cinematic group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-lg text-paper">{service.title}</h3>
        <p className="mt-1 max-h-0 overflow-hidden font-body text-xs text-haze opacity-0 transition-all duration-500 ease-cinematic group-hover:mt-2 group-hover:max-h-20 group-hover:opacity-100">
          {service.description}
        </p>
      </div>
    </button>
  );
}

export function Services() {
  const [selected, setSelected] = useState<ServiceCard | null>(null);

  return (
    <section className="relative w-full bg-void-soft py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          <p className="section-label">Section 10</p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-light">What can we capture?</h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {SERVICES.map((s) => (
            <Card key={s.id} service={s} onOpen={setSelected} />
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.image} alt={selected.title} className="h-[60vh] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <h3 className="font-display text-3xl text-paper">{selected.title}</h3>
              <p className="mt-2 max-w-lg font-body text-sm text-haze">{selected.description}</p>
              <a href="#contact" onClick={() => setSelected(null)} className="btn-primary mt-6 inline-flex">
                Book This Shoot
              </a>
            </div>
            <button
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full glass-strong text-white"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

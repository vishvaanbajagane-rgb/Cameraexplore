import { FormEvent, useState } from "react";

const SHOOT_TYPES = ["Portrait", "Wedding", "Event", "Automotive", "Product", "Fashion", "Travel", "Corporate"];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Frontend-only demo: no backend is wired up. Replace with a real submit handler / API call.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative w-full bg-void py-28 md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,107,255,0.1)_0%,_transparent_55%)]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="section-label">Get in Touch</p>
          <h2 className="mt-3 text-balance font-display text-4xl md:text-6xl font-light">READY TO CREATE?</h2>
          <p className="mt-6 max-w-md font-body text-sm md:text-base text-haze">
            Tell me a little about what you have in mind and I'll follow up within 24 hours with
            availability and a plan for the shoot.
          </p>

          {submitted ? (
            <div className="mt-10 glass rounded-2xl p-6">
              <p className="font-display text-lg text-paper">Message received.</p>
              <p className="mt-2 font-body text-sm text-haze">
                Thank you — I'll be in touch shortly to talk through the details.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-5 max-w-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-wide2 text-haze">
                  Name
                </label>
                <input
                  id="name"
                  required
                  type="text"
                  className="glass rounded-xl bg-transparent px-4 py-3 text-sm text-paper outline-none focus:border-violet/60"
                  placeholder="Your name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-wide2 text-haze">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    className="glass rounded-xl bg-transparent px-4 py-3 text-sm text-paper outline-none focus:border-violet/60"
                    placeholder="you@email.com"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="font-mono text-[10px] uppercase tracking-wide2 text-haze">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="glass rounded-xl bg-transparent px-4 py-3 text-sm text-paper outline-none focus:border-violet/60"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="type" className="font-mono text-[10px] uppercase tracking-wide2 text-haze">
                    Type of Shoot
                  </label>
                  <select
                    id="type"
                    className="glass rounded-xl bg-transparent px-4 py-3 text-sm text-paper outline-none focus:border-violet/60"
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-graphite">
                      Select
                    </option>
                    {SHOOT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-graphite">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="date" className="font-mono text-[10px] uppercase tracking-wide2 text-haze">
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    className="glass rounded-xl bg-transparent px-4 py-3 text-sm text-paper outline-none focus:border-violet/60"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-wide2 text-haze">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="glass rounded-xl bg-transparent px-4 py-3 text-sm text-paper outline-none focus:border-violet/60 resize-none"
                  placeholder="Tell me about the moment you want captured..."
                />
              </div>

              <button type="submit" className="btn-primary mt-2 w-fit">
                Let's Create &rarr;
              </button>
            </form>
          )}
        </div>

        <div className="flex flex-col justify-between gap-10">
          <div className="glass rounded-3xl p-8">
            <p className="section-label">Studio Details</p>
            <ul className="mt-6 flex flex-col gap-5 font-body text-sm text-paper">
              <li className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-haze">Instagram</span>
                <span>@camera.explore.studio</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-haze">Email</span>
                <span>hello@cameraexplore.studio</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-haze">Phone</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-haze">Location</span>
                <span>Chennai, India</span>
              </li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-8">
            <p className="font-display text-lg text-paper">Available for travel worldwide.</p>
            <p className="mt-2 font-body text-sm text-haze">
              Most sessions book 2–6 weeks out. Reach out early to lock in your date.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

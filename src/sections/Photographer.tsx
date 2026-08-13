const PORTRAIT =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1400&auto=format&fit=crop";

export function Photographer() {
  return (
    <section className="relative w-full bg-void py-28 md:py-36 overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2">
        <div className="relative order-2 md:order-1">
          <p className="section-label">Section 09</p>
          <h2 className="mt-3 text-balance font-display text-4xl md:text-6xl font-light leading-[1.05]">
            BEHIND EVERY
            <br />
            GREAT IMAGE IS
            <br />
            <span className="text-violet-glow">A GREAT EYE.</span>
          </h2>

          <p className="mt-8 max-w-md font-body text-sm md:text-base leading-relaxed text-haze">
            I'm a photographer who believes a great photo is less about the gear and more about
            timing, light, and trust. Every session starts with a conversation, not a checklist —
            the camera just makes sure nothing is lost along the way.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
            <div>
              <div className="font-display text-2xl text-paper">12+ yrs</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-haze">Experience</div>
            </div>
            <div>
              <div className="font-display text-2xl text-paper">40+</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-haze">Countries Shot In</div>
            </div>
            <div>
              <div className="font-display text-2xl text-paper">Portrait,</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-haze">Editorial &amp; Automotive</div>
            </div>
            <div>
              <div className="font-display text-2xl text-paper">Based in</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-haze">Chennai, India</div>
            </div>
          </div>

          <p className="mt-8 font-display italic text-lg text-paper/90 max-w-md">
            "I don't chase perfect light. I wait for honest moments, and let the camera do the
            rest."
          </p>
        </div>

        <div className="order-1 md:order-2 relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet/20 via-transparent to-mist-blue/10 blur-2xl" />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/10">
            <img src={PORTRAIT} alt="Portrait of the photographer" className="h-full w-full object-cover grayscale-[15%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

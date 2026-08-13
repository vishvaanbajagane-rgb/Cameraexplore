import { useEffect, useState } from "react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#explore", label: "Explore" },
  { href: "#anatomy", label: "Anatomy" },
  { href: "#technology", label: "Technology" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-[60] flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ease-cinematic ${
          scrolled ? "glass-strong shadow-glow-sm" : "bg-transparent border border-transparent"
        }`}
      >
        <button
          onClick={() => scrollTo("#home")}
          className="font-display text-sm font-semibold tracking-wide2 uppercase"
        >
          Camera<span className="text-violet-glow">//</span>Explore
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="font-mono text-[11px] tracking-wide2 uppercase text-haze hover:text-paper transition-colors duration-300"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scrollTo("#contact")}
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-violet/90 hover:bg-violet px-5 py-2.5 text-xs font-display font-medium tracking-wide uppercase text-white shadow-glow-sm transition-all duration-300 hover:shadow-glow"
        >
          Book a Shoot
          <span aria-hidden>&rarr;</span>
        </button>

        <button
          className="md:hidden text-paper"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="absolute top-20 left-4 right-4 glass-strong rounded-3xl p-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="font-mono text-sm tracking-wide2 uppercase text-haze hover:text-paper"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => scrollTo("#contact")}
                className="mt-2 w-full rounded-full bg-violet px-5 py-3 text-xs font-display font-medium tracking-wide uppercase text-white"
              >
                Book a Shoot &rarr;
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

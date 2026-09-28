import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { ThreeArtifact } from "./ThreeArtifact";
import heroImage from "../assets/nataraja-hero.jpg";
import artisanImage from "../assets/artisan-craft.jpg";
import collectionImage from "../assets/material-collection.jpg";
import sketchImage from "../assets/sketch-process.jpg";

gsap.registerPlugin(ScrollTrigger);

const specialties = [
  ["01", "Custom idols", "Sculptures formed around your reference, scale, and sacred intent."],
  ["02", "Digital sculpting", "Traditional iconography resolved through precise 3D modelling."],
  ["03", "Metal casting", "Brass, copper, silver, and Panchaloga poured by experienced hands."],
  ["04", "Final character", "Patina, polish, ornament, and finish made distinctly yours."],
];

const process = ["Reference", "3D model", "Master print", "Metal casting", "Hand finish"];
const materials = ["3D printed", "Brass", "Copper", "Silver", "Panchaloga"];

function Mark() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="Aroo Artifacts home">
      <span className="grid size-9 place-items-center border border-primary text-sm text-primary transition-transform group-hover:rotate-45">✦</span>
      <span className="font-display text-lg uppercase tracking-[0.16em]">Aroo Artifacts</span>
    </a>
  );
}

export function ArooHome() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    const context = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".hero-reveal", {
        y: 44,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 56,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -6 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });

      const processTrack = document.querySelector<HTMLElement>(".process-track");
      if (processTrack && window.innerWidth >= 900) {
        gsap.to(processTrack, {
          xPercent: -36,
          ease: "none",
          scrollTrigger: { trigger: ".process-stage", start: "top top", end: "+=1200", pin: true, scrub: 1 },
        });
      }
    }, rootElement);

    return () => context.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root} id="top" className="overflow-clip bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1480px] items-center justify-between px-5 md:px-10">
          <Mark />
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] lg:flex" aria-label="Primary navigation">
            <a className="nav-link" href="#collection">Collection</a>
            <a className="nav-link" href="#craft">Craft</a>
            <a className="nav-link" href="#story">Our story</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#collection" className="icon-button" aria-label="View collection"><ShoppingBag size={18} strokeWidth={1.5} /></a>
            <button className="icon-button lg:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background px-5 py-7 lg:hidden" aria-label="Mobile navigation">
            <div className="flex flex-col gap-5 font-display text-3xl">
              <a href="#collection" onClick={closeMenu}>Collection</a>
              <a href="#craft" onClick={closeMenu}>Craft</a>
              <a href="#story" onClick={closeMenu}>Our story</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>
          </nav>
        )}
      </header>

      <section className="relative min-h-[940px] pt-20 md:min-h-screen" aria-labelledby="hero-title">
        <div className="absolute inset-0 top-20 opacity-55"><ThreeArtifact /></div>
        <div className="relative mx-auto grid min-h-[860px] max-w-[1480px] grid-cols-1 items-center px-5 py-16 md:px-10 lg:grid-cols-[1fr_0.86fr_0.44fr] lg:py-8">
          <div className="relative z-10 self-center lg:pr-6">
            <p className="hero-reveal mb-7 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              <span className="h-px w-12 bg-primary" /> Madurai · India
            </p>
            <h1 id="hero-title" className="hero-reveal max-w-4xl font-display text-[clamp(4.2rem,10vw,9.6rem)] leading-[0.78] uppercase">
              Divine<br /><span className="ml-[0.32em] italic text-primary">Artistry</span>
            </h1>
            <p className="hero-reveal mt-9 max-w-md font-body text-lg leading-relaxed text-muted-foreground">
              Ancient iconography, shaped through contemporary precision. We bring sacred forms to life in metal and matter.
            </p>
            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-6">
              <a href="#collection" className="primary-action">Explore the collection <ArrowUpRight size={17} /></a>
              <a href="#custom" className="text-link">Commission a piece</a>
            </div>
          </div>
          <figure className="hero-reveal relative mx-auto mt-12 h-[580px] w-full max-w-[510px] overflow-hidden border-x border-primary/30 lg:mt-0 lg:h-[78vh] lg:max-h-[840px]">
            <img src={heroImage} alt="Bronze Nataraja sculpture with an ornate ring of fire" width={1200} height={1600} className="h-full w-full object-cover object-center mix-blend-multiply" />
            <figcaption className="absolute bottom-0 left-0 border-t border-r border-primary/30 bg-background/90 px-5 py-4 text-[10px] uppercase tracking-[0.2em]">The cosmic dancer · Bronze study</figcaption>
          </figure>
          <div className="hidden h-[78vh] max-h-[840px] flex-col items-center justify-between py-3 lg:flex">
            <span className="writing-vertical text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Sculpture · Casting · Finish</span>
            <a href="#craft" className="grid size-14 place-items-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground" aria-label="Scroll to craft"><ArrowDown size={19} /></a>
          </div>
        </div>
      </section>

      <section id="craft" className="border-y border-border bg-ink text-ink-foreground">
        <div className="mx-auto max-w-[1480px] px-5 py-28 md:px-10 md:py-40">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
            <div data-reveal>
              <p className="section-index text-bronze">I · Disciplines</p>
              <h2 className="mt-8 font-display text-5xl leading-[0.95] md:text-7xl">Four crafts.<br /><em>One devotion.</em></h2>
            </div>
            <div className="divide-y divide-ink-border border-y border-ink-border">
              {specialties.map(([number, title, copy]) => (
                <article key={number} data-reveal className="group grid gap-4 py-8 md:grid-cols-[70px_1fr_1.1fr] md:items-baseline md:py-10">
                  <span className="text-xs tracking-[0.2em] text-bronze">{number}</span>
                  <h3 className="font-display text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">{title}</h3>
                  <p className="max-w-md text-sm leading-7 text-ink-muted">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="process-stage min-h-screen bg-parchment">
        <div className="process-track flex min-h-screen w-[142%] items-center gap-16 px-[6vw] md:gap-24">
          <div className="w-[72vw] shrink-0 md:w-[36vw]" data-reveal>
            <p className="section-index">II · The making</p>
            <h2 className="mt-7 font-display text-6xl leading-[0.88] md:text-8xl">Your vision.<br /><em>Our hands.</em></h2>
            <p className="mt-8 max-w-md leading-7 text-muted-foreground">Each commission begins as a conversation and travels through five exacting stages.</p>
          </div>
          <figure className="relative h-[62vh] w-[62vw] shrink-0 overflow-hidden md:w-[38vw]">
            <img data-parallax src={sketchImage} loading="lazy" alt="Sculptor's desk with a deity drawing, maquette, and tools" width={1408} height={1008} className="h-[115%] w-full object-cover" />
          </figure>
          <ol className="flex w-[72vw] shrink-0 flex-col border-l border-primary md:w-[38vw]">
            {process.map((step, index) => (
              <li key={step} className="flex items-center gap-7 border-b border-border py-6 pl-6 first:border-t">
                <span className="font-display text-3xl text-primary">0{index + 1}</span>
                <span className="font-display text-3xl md:text-5xl">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="collection" className="bg-background py-28 md:py-44">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end" data-reveal>
            <div><p className="section-index">III · Material archive</p><h2 className="mt-7 font-display text-6xl md:text-8xl">Forms of <em>matter</em></h2></div>
            <p className="max-w-sm leading-7 text-muted-foreground">Five materials, each holding light, age, and devotion in a different way.</p>
          </div>
          <figure className="relative h-[58vh] min-h-[520px] overflow-hidden border border-border" data-reveal>
            <img data-parallax src={collectionImage} loading="lazy" alt="Five sacred sculptures in resin, brass, copper, silver, and Panchaloga" width={1600} height={1008} className="h-[116%] w-full object-cover" />
          </figure>
          <div className="grid grid-cols-2 border-x border-b border-border md:grid-cols-5">
            {materials.map((material, index) => (
              <a key={material} href="#custom" className="group flex min-h-28 items-end justify-between border-r border-border p-4 last:border-r-0 md:p-6">
                <span className="font-display text-xl md:text-2xl">{material}</span><span className="text-xs text-primary">0{index + 1}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="story" className="grid min-h-screen bg-ink text-ink-foreground lg:grid-cols-2">
        <figure className="relative min-h-[65vh] overflow-hidden"><img data-parallax src={artisanImage} loading="lazy" alt="Artisan hand-finishing a bronze deity sculpture" width={1600} height={1072} className="absolute inset-0 h-[116%] w-full object-cover" /></figure>
        <div className="flex items-center px-6 py-24 md:px-16 lg:px-20">
          <div data-reveal>
            <p className="section-index text-bronze">IV · The atelier</p>
            <blockquote className="mt-10 font-display text-5xl leading-[1.02] md:text-7xl">Precision meets <em>tradition.</em></blockquote>
            <p className="mt-10 max-w-lg leading-8 text-ink-muted">Technology gives us accuracy. The hand gives the object its spirit. At Aroo, neither is complete without the other.</p>
            <div className="mt-14 grid grid-cols-2 gap-px bg-ink-border border border-ink-border">
              {[["01", "Made to measure"], ["02", "End-to-end craft"], ["03", "Material integrity"], ["04", "Finished by hand"]].map(([num, label]) => (
                <div key={num} className="bg-ink p-5 md:p-7"><span className="text-xs text-bronze">{num}</span><p className="mt-8 font-display text-xl">{label}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="custom" className="bg-parchment py-28 md:py-44">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div data-reveal>
              <p className="section-index">V · Private commissions</p>
              <h2 className="mt-8 font-display text-6xl leading-[0.9] md:text-8xl">Bring your idol <em>to life.</em></h2>
            </div>
            <div data-reveal>
              <div className="grid grid-cols-2 border-l border-t border-border">
                {["Share a reference", "Choose dimensions", "Select material", "Shape every detail"].map((item, index) => (
                  <div key={item} className="min-h-36 border-r border-b border-border p-5 md:p-7"><span className="text-xs text-primary">0{index + 1}</span><p className="mt-8 font-display text-xl md:text-2xl">{item}</p></div>
                ))}
              </div>
              <a href="#contact" className="primary-action mt-8">Begin on WhatsApp <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-background">
        <div className="mx-auto grid max-w-[1480px] gap-10 px-5 py-24 md:grid-cols-[0.7fr_1.3fr] md:px-10 md:py-32">
          <p className="section-index" data-reveal>VI · From here to anywhere</p>
          <div data-reveal><h2 className="font-display text-5xl md:text-7xl">Made in India.<br /><em>Sent worldwide.</em></h2><p className="mt-7 max-w-xl leading-7 text-muted-foreground">Carefully packed, documented, and shipped across India and around the world.</p></div>
        </div>
      </section>

      <footer id="contact" className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-[1480px] px-5 pb-8 pt-28 md:px-10 md:pt-40">
          <p className="section-index text-bronze">VII · Begin a conversation</p>
          <div className="mt-8 flex flex-col gap-10 border-b border-ink-border pb-20 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-4xl font-display text-6xl leading-[0.86] md:text-9xl">Let’s create<br /><em>something sacred.</em></h2>
            <a href="mailto:hello@arooartifacts.com" className="grid size-24 shrink-0 place-items-center rounded-full border border-bronze text-bronze transition-colors hover:bg-bronze hover:text-ink" aria-label="Email Aroo Artifacts"><ArrowUpRight size={30} strokeWidth={1.2} /></a>
          </div>
          <div className="grid gap-10 py-10 text-sm text-ink-muted md:grid-cols-3">
            <Mark /><p>Madurai, Tamil Nadu<br />India</p><div className="md:text-right"><a className="block text-ink-foreground" href="mailto:hello@arooartifacts.com">hello@arooartifacts.com</a><p className="mt-2">© 2026 Aroo Artifacts</p></div>
          </div>
        </div>
      </footer>
    </main>
  );
}
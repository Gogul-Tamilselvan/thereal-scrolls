import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { ThreeArtifact } from "./ThreeArtifact";
import heroImage from "../assets/nataraja-hero.jpg";
import artisanImage from "../assets/artisan-craft.jpg";
import collectionImage from "../assets/material-collection.jpg";
import sketchImage from "../assets/sketch-process.jpg";

gsap.registerPlugin(ScrollTrigger);

const process = [
  ["01", "Reference", "A photograph, drawing, or inherited memory begins the work."],
  ["02", "Digital model", "Proportion and iconography are resolved with exacting precision."],
  ["03", "Master form", "The digital study becomes an object the foundry can read."],
  ["04", "Metal casting", "Brass, copper, silver, or Panchaloga enters the mould."],
  ["05", "Hand finish", "Patina, polish, and ornament give the figure its final character."],
];

const materials = ["3D printed", "Brass", "Copper", "Silver", "Panchaloga"];

const chapters = [
  { id: "overture", numeral: "·", label: "Overture" },
  { id: "archive", numeral: "I", label: "Archive" },
  { id: "making", numeral: "II", label: "Making" },
  { id: "atelier", numeral: "III", label: "Atelier" },
  { id: "contact", numeral: "IV", label: "Contact" },
];

function Monogram() {
  return <span className="grid size-9 place-items-center border border-bronze font-display text-xl italic text-bronze">A</span>;
}

export function ArooHome() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const context = gsap.context(() => {
      chapters.forEach((chapter, index) => {
        const section = element.querySelector<HTMLElement>(`#${chapter.id}`);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: index === 0 ? "top top" : index === chapters.length - 1 ? "top 80%" : "top 55%",
          end: index === chapters.length - 1 ? "bottom bottom" : "bottom 55%",
          onToggle: (self) => { if (self.isActive) setActive(index); },
        });
      });

      gsap.fromTo("[data-chapter-progress]", { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: element, start: "top top", end: "bottom bottom", scrub: 0.4 },
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from("[data-intro]", {
        y: 54,
        autoAlpha: 0,
        duration: 1.25,
        stagger: 0.1,
        ease: "power4.out",
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
        gsap.from(item, {
          y: 58,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((item) => {
        gsap.fromTo(item, { yPercent: -7 }, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: item.parentElement, start: "top bottom", end: "bottom top", scrub: 1.2 },
        });
      });

      gsap.to("[data-seal]", {
        rotation: 90,
        ease: "none",
        scrollTrigger: { trigger: "[data-seal]", start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, element);

    return () => context.revert();
  }, []);

  return (
    <main ref={root} id="top" className="overflow-clip bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-50 text-ink-foreground">
        <div className="mx-auto grid h-24 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          <button className="justify-self-start text-xs uppercase tracking-[0.22em] lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className="hidden gap-8 text-[11px] uppercase tracking-[0.18em] lg:flex" aria-label="Primary navigation">
            <a href="#archive" className="nav-link">Archive</a><a href="#making" className="nav-link">Making</a><a href="#atelier" className="nav-link">Atelier</a>
          </nav>
          <a href="#top" className="flex items-center gap-3 justify-self-center" aria-label="Aroo Artifacts home"><Monogram /><span className="hidden font-display text-lg md:inline">Aroo Artifacts</span></a>
          <a href="#contact" className="justify-self-end text-[11px] uppercase tracking-[0.18em]">Commission <span aria-hidden="true">↗</span></a>
        </div>
        {menuOpen && <nav className="mx-5 border-y border-ink-border bg-ink px-6 py-8 font-display text-3xl" aria-label="Mobile navigation"><div className="flex flex-col gap-5"><a href="#archive" onClick={() => setMenuOpen(false)}>Archive</a><a href="#making" onClick={() => setMenuOpen(false)}>Making</a><a href="#atelier" onClick={() => setMenuOpen(false)}>Atelier</a><a href="#contact" onClick={() => setMenuOpen(false)}>Commission</a></div></nav>}
      </header>

      <nav data-chapter-nav aria-label="Chapter index" className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 pr-6 md:flex xl:right-10">
        <span data-chapter-progress aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 top-0 w-px origin-top scale-y-0 bg-bronze/70" />
        {chapters.map((chapter, index) => (
          <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === index ? "location" : undefined} className={`group flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] transition-colors duration-300 ${active === index ? "text-bronze" : "text-bronze/60 hover:text-bronze"}`}>
            <span className={`font-display text-[11px] normal-case italic tracking-normal transition-opacity duration-300 ${active === index ? "opacity-100" : "opacity-0 group-hover:opacity-70"}`}>{chapter.label}</span>
            <span aria-hidden="true" className={`h-px transition-all duration-300 ${active === index ? "w-7" : "w-3 group-hover:w-5"}`} />
            <span className="w-5 text-right">{chapter.numeral}</span>
          </a>
        ))}
      </nav>

      <section id="overture" data-chapter className="relative min-h-[860px] bg-ink text-ink-foreground lg:min-h-screen" aria-labelledby="hero-title">
        <div className="absolute inset-0 opacity-30"><ThreeArtifact /></div>
        <div className="relative mx-auto grid min-h-[860px] max-w-[1600px] grid-cols-1 items-center px-5 pb-16 pt-32 md:px-10 lg:min-h-screen lg:grid-cols-12 lg:gap-0 lg:py-24">
          <div className="relative z-20 lg:col-span-5 lg:pr-8">
            <p data-intro className="mb-10 text-[10px] uppercase tracking-[0.3em] text-bronze">Archive of sacred form · Madurai</p>
            <h1 id="hero-title" data-intro className="font-display text-[clamp(5rem,10vw,10rem)] leading-[0.72]">
              Aroo<br /><span className="ml-[0.16em] font-light italic text-bronze">Artifacts</span>
            </h1>
            <p data-intro className="mt-12 max-w-sm text-base leading-7 text-ink-muted">Sacred sculpture shaped between inherited knowledge and contemporary precision. Authored by history. Finished by hand.</p>
            <a data-intro href="#archive" className="folio-link mt-10">Enter the archive <span className="h-px w-12 bg-current transition-all duration-500 group-hover:w-24" /></a>
          </div>

          <div data-intro className="relative mt-16 min-h-[520px] lg:col-span-7 lg:mt-0 lg:h-[76vh] lg:min-h-[650px]">
            <figure className="absolute inset-y-0 left-[8%] right-0 overflow-hidden bg-muted lg:left-[12%]">
              <img src={heroImage} width={1200} height={1600} alt="Bronze Nataraja sculpture encircled by flame" className="h-full w-full object-cover object-center opacity-90" />
              <div className="absolute inset-0 bg-ink/15" />
              <figcaption className="absolute right-0 top-0 border-b border-l border-ink-border bg-ink/90 px-5 py-4 text-[9px] uppercase tracking-[0.2em]">Plate 001 · Nataraja study</figcaption>
            </figure>
            <figure className="absolute -bottom-8 left-0 z-20 h-56 w-44 border-[10px] border-ink bg-ink shadow-archive md:h-72 md:w-56 lg:-left-8">
              <img src={artisanImage} width={1600} height={1072} alt="Artisan working a bronze sculpture by hand" className="h-full w-full object-cover" />
            </figure>
            <div data-seal className="absolute right-[-2.5rem] top-10 z-30 grid size-32 place-items-center rounded-full border border-bronze text-center text-[9px] uppercase tracking-[0.2em] text-bronze md:right-[-1rem] md:size-40">Model · Mould<br />Metal · Hand</div>
          </div>
          <a href="#archive" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-bronze lg:block" aria-label="Scroll to archive"><ArrowDown size={20} /></a>
        </div>
      </section>

      <section id="archive" data-chapter className="bg-background py-28 md:py-44">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 md:pr-44">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal><p className="folio-index">Folio I · The archive</p><h2 className="mt-7 font-display text-6xl leading-[0.86] md:text-8xl">Matter<br /><em>remembers.</em></h2></div>
            <div className="lg:col-span-8 lg:pt-28" data-reveal><p className="max-w-2xl font-display text-3xl leading-snug md:text-5xl">Five materials. Each holds light, time, and touch differently.</p></div>
          </div>
          <figure className="relative mt-20 h-[62vh] min-h-[520px] overflow-hidden" data-reveal><img data-parallax src={collectionImage} width={1600} height={1000} alt="Sacred figures formed in resin and several metals" className="h-[115%] w-full object-cover" /><figcaption className="absolute bottom-0 left-0 bg-background px-5 py-4 text-[9px] uppercase tracking-[0.2em]">Comparative material study · Five states</figcaption></figure>
          <ol className="grid border-b border-foreground/20 md:grid-cols-5">
            {materials.map((material, index) => <li key={material} className="flex items-baseline justify-between border-t border-foreground/20 py-5 md:border-r md:px-5 md:last:border-r-0"><span className="font-display text-2xl">{material}</span><span className="text-[10px] text-primary">0{index + 1}</span></li>)}
          </ol>
        </div>
      </section>

      <section id="making" data-chapter className="bg-ink py-28 text-ink-foreground md:py-44">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 md:pr-44">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <p className="folio-index text-bronze">Folio II · The making</p>
              <h2 className="mt-7 font-display text-6xl leading-[0.84] md:text-9xl">From memory<br />to <em className="text-bronze">metal.</em></h2>
              <figure className="mt-16 h-[62vh] min-h-[500px] overflow-hidden"><img data-parallax src={sketchImage} width={1400} height={1000} alt="Sculptor's table with deity drawing and tools" className="h-[115%] w-full object-cover" /></figure>
            </div>
            <ol className="self-end border-t border-ink-border lg:col-span-5" data-reveal>
              {process.map(([number, title, copy]) => <li key={number} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink-border py-7"><span className="text-[10px] text-bronze">{number}</span><div><h3 className="font-display text-3xl">{title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-ink-muted">{copy}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section id="atelier" data-chapter className="bg-background py-28 md:py-44">
        <div className="mx-auto grid max-w-[1500px] gap-16 px-5 md:px-10 md:pr-44 lg:grid-cols-12">
          <figure className="relative h-[72vh] min-h-[560px] overflow-hidden lg:col-span-7" data-reveal><img data-parallax src={artisanImage} width={1600} height={1072} alt="Hands finishing the surface of a bronze deity" className="h-[115%] w-full object-cover" /><figcaption className="absolute right-0 top-0 bg-background px-5 py-4 text-[9px] uppercase tracking-[0.2em]">Hand finishing · Madurai atelier</figcaption></figure>
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-12" data-reveal>
            <div><p className="folio-index">Folio III · The atelier</p><blockquote className="mt-10 font-display text-5xl leading-[0.98] md:text-7xl">The machine finds the measure. The hand finds the <em>spirit.</em></blockquote></div>
            <p className="mt-12 max-w-md leading-7 text-muted-foreground">Digital sculpting gives every proportion clarity. Casting and hand finishing give every surface its singular life. Neither is complete without the other.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/15 bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 md:px-10 md:pr-44 lg:grid-cols-12" data-reveal><p className="folio-index lg:col-span-3">Folio IV · Passage</p><h2 className="font-display text-5xl leading-none md:text-7xl lg:col-span-6">Made in India.<br /><em>Sent worldwide.</em></h2><p className="max-w-xs self-end leading-7 text-muted-foreground lg:col-span-3">Carefully packed, documented, and shipped across India and around the world.</p></div>
      </section>

      <footer id="contact" data-chapter className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-28 md:px-10 md:pr-44 md:pt-44">
          <p className="folio-index text-bronze">Private commissions · Open</p>
          <div className="mt-10 grid gap-16 border-b border-ink-border pb-24 lg:grid-cols-12 lg:items-end" data-reveal>
            <h2 className="font-display text-6xl leading-[0.8] md:text-9xl lg:col-span-9">Bring a sacred<br />form <em className="text-bronze">to life.</em></h2>
            <a href="mailto:hello@arooartifacts.com" className="group flex items-center justify-between border-y border-bronze py-5 font-display text-2xl text-bronze lg:col-span-3">Begin a conversation <ArrowUpRight size={23} strokeWidth={1.2} /></a>
          </div>
          <div className="grid gap-8 py-10 text-sm text-ink-muted md:grid-cols-3 md:items-end"><a href="#top" className="flex items-center gap-3 text-ink-foreground"><Monogram /><span className="font-display text-xl">Aroo Artifacts</span></a><p>Madurai, Tamil Nadu<br />India</p><div className="md:text-right"><a className="text-ink-foreground" href="mailto:hello@arooartifacts.com">hello@arooartifacts.com</a><p className="mt-2">© 2026 Aroo Artifacts</p></div></div>
        </div>
      </footer>
    </main>
  );
}
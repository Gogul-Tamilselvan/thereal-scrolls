import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Menu, Search, ShoppingBag, Star, Truck, User, X, ShieldCheck, Hammer, Globe } from "lucide-react";
import { ThreeArtifact } from "./ThreeArtifact";
import heroImage from "../assets/nataraja-hero.jpg";
import artisanImage from "../assets/artisan-craft.jpg";
import collectionImage from "../assets/material-collection.jpg";
import sketchImage from "../assets/sketch-process.jpg";
import ganesha from "../assets/p-ganesha.jpg";
import buddha from "../assets/p-buddha.jpg";
import lakshmi from "../assets/p-lakshmi.jpg";
import krishna from "../assets/p-krishna.jpg";

gsap.registerPlugin(ScrollTrigger);

const nav = ["Shop all", "Deities", "Materials", "Custom order", "Our workshop"];

const products = [
  { name: "Seated Ganesha", material: "Antique brass", size: '6"', price: 4850, was: 5600, rating: 4.9, reviews: 212, image: ganesha, tag: "Bestseller" },
  { name: "Dhyana Buddha", material: "Copper, verdigris patina", size: '11"', price: 9200, rating: 4.8, reviews: 87, image: buddha, tag: "New" },
  { name: "Standing Lakshmi", material: "Silver plated", size: '9"', price: 12400, rating: 5.0, reviews: 64, image: lakshmi },
  { name: "Venugopal Krishna", material: "Panchaloga", size: '14"', price: 18900, rating: 4.9, reviews: 131, image: krishna, tag: "Handfinished" },
];

const deities = [
  { name: "Ganesha", count: 42, image: ganesha },
  { name: "Nataraja", count: 18, image: heroImage },
  { name: "Buddha", count: 26, image: buddha },
  { name: "Lakshmi", count: 21, image: lakshmi },
  { name: "Krishna", count: 33, image: krishna },
];

const materials = ["Brass", "Copper", "Silver", "Panchaloga", "3D printed resin"];

const reviews = [
  { name: "Priya R.", city: "Chennai", text: "The Ganesha is heavier and more detailed than I expected. Packed very carefully, arrived in 4 days." },
  { name: "Daniel M.", city: "London", text: "Commissioned a family deity from an old photograph. They sent renders before casting — the final piece is exact." },
  { name: "Anand K.", city: "Singapore", text: "Beautiful patina on the Buddha. Customs paperwork was handled completely. Will order again." },
];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function ArooHome() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-hero-in]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" });
      gsap.to("[data-hero-img]", {
        yPercent: 8, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 32, opacity: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, scrub: true } });
      });
    }, element);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="min-h-screen bg-background font-body text-foreground">
      {/* Announcement */}
      <div className="bg-ink px-4 py-2 text-center font-label text-[11px] uppercase tracking-[0.18em] text-ink-muted">
        Free insured shipping across India on orders above ₹5,000 · Worldwide delivery in 7–12 days
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu className="h-5 w-5" /></button>
          <a href="#" className="font-display text-2xl tracking-tight">Aroo <span className="italic text-bronze">Artifacts</span></a>
          <nav className="hidden items-center gap-7 text-sm lg:flex">
            {nav.map((n) => <a key={n} href="#shop" className="text-foreground/80 transition-colors hover:text-bronze">{n}</a>)}
          </nav>
          <div className="flex items-center gap-4">
            <button aria-label="Search" className="hidden sm:block"><Search className="h-5 w-5" /></button>
            <button aria-label="Account" className="hidden sm:block"><User className="h-5 w-5" /></button>
            <button aria-label="Cart" className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-bronze px-1 text-[10px] text-ink-foreground">{cart}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-background p-6 lg:hidden">
          <div className="flex justify-between"><span className="font-display text-2xl">Menu</span><button aria-label="Close menu" onClick={() => setMenuOpen(false)}><X className="h-5 w-5" /></button></div>
          <nav className="mt-10 flex flex-col gap-6 font-display text-3xl">
            {nav.map((n) => <a key={n} href="#shop" onClick={() => setMenuOpen(false)}>{n}</a>)}
          </nav>
        </div>
      )}

      {/* Hero */}
      <section data-hero className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-30"><ThreeArtifact /></div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p data-hero-in className="font-label text-[11px] uppercase tracking-[0.28em] text-bronze">Handcrafted in Kumbakonam since 1998</p>
            <h1 data-hero-in className="mt-5 font-display text-5xl leading-[1.02] md:text-7xl">Temple-grade idols, cast by hand.</h1>
            <p data-hero-in className="mt-6 max-w-md text-ink-muted">Brass, copper, silver and Panchaloga deities made by third-generation sthapathis — or commissioned from your own reference.</p>
            <div data-hero-in className="mt-8 flex flex-wrap gap-3">
              <a href="#shop" className="rounded-sm bg-bronze px-8 py-3.5 text-sm font-medium text-ink transition-opacity hover:opacity-90">Shop the collection</a>
              <a href="#custom" className="rounded-sm border border-ink-border px-8 py-3.5 text-sm transition-colors hover:border-bronze hover:text-bronze">Commission an idol</a>
            </div>
            <div data-hero-in className="mt-10 flex items-center gap-3 text-sm text-ink-muted">
              <div className="flex text-bronze">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              4.9 from 2,300+ verified orders
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img data-hero-img src={heroImage} alt="Bronze Nataraja idol" className="h-[110%] w-full object-cover" width={1200} height={1600} />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-sm bg-background px-5 py-4 text-foreground shadow-archive">
              <p className="font-label text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Featured</p>
              <p className="font-display text-lg">Ananda Nataraja · Panchaloga</p>
              <p className="text-sm text-bronze">{inr(34500)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-6 text-sm md:grid-cols-4">
          {[[Truck, "Free insured shipping", "On orders over ₹5,000"], [Globe, "Ships to 40+ countries", "Duties handled"], [Hammer, "Hand-finished", "Every piece signed"], [ShieldCheck, "Secure checkout", "UPI, cards, PayPal"]].map(([Icon, t, s]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={t as string} className="flex items-center gap-3">
                <I className="h-5 w-5 shrink-0 text-bronze" />
                <div><p className="font-medium">{t as string}</p><p className="text-xs text-muted-foreground">{s as string}</p></div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shop by deity */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div data-reveal className="flex items-end justify-between">
          <h2 className="font-display text-4xl">Shop by deity</h2>
          <a href="#shop" className="text-sm underline underline-offset-4 hover:text-bronze">View all</a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {deities.map((d) => (
            <a key={d.name} href="#shop" data-reveal className="group">
              <div className="aspect-square overflow-hidden rounded-sm bg-card">
                <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 font-display text-xl">{d.name}</p>
              <p className="text-xs text-muted-foreground">{d.count} pieces</p>
            </a>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section id="shop" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-16">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl">Bestsellers</h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {["All", ...materials].map((m, i) => (
              <button key={m} className={`rounded-sm border px-4 py-2 text-xs transition-colors ${i === 0 ? "border-foreground bg-foreground text-background" : "border-border hover:border-bronze"}`}>{m}</button>
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {products.map((p) => (
            <article key={p.name} data-reveal className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
                <img src={p.image} alt={p.name} loading="lazy" width={800} height={1008} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {p.tag && <span className="absolute left-3 top-3 bg-background px-2 py-1 font-label text-[9px] uppercase tracking-[0.18em] text-ink">{p.tag}</span>}
                <button aria-label="Save to wishlist" onClick={() => setLiked((l) => l.includes(p.name) ? l.filter((x) => x !== p.name) : [...l, p.name])} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-background/90">
                  <Heart className={`h-4 w-4 ${liked.includes(p.name) ? "fill-primary text-primary" : ""}`} />
                </button>
                <button onClick={() => setCart((c) => c + 1)} className="absolute inset-x-3 bottom-3 translate-y-2 rounded-sm bg-ink py-2.5 text-sm text-ink-foreground opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
                  Add to cart
                </button>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground"><Star className="h-3 w-3 fill-bronze text-bronze" />{p.rating} ({p.reviews})</div>
              <h3 className="mt-1 font-display text-xl">{p.name}</h3>
              <p className="text-xs text-muted-foreground">{p.material} · {p.size}</p>
              <p className="mt-1 text-sm">{inr(p.price)} {p.was && <span className="ml-1 text-muted-foreground line-through">{inr(p.was)}</span>}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Materials banner */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-16 md:grid-cols-2">
        <a href="#shop" data-reveal className="group relative block aspect-[16/10] overflow-hidden rounded-sm">
          <img data-parallax src={collectionImage} alt="Brass and copper idols" loading="lazy" className="h-[115%] w-full object-cover" />
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute bottom-6 left-6 text-ink-foreground">
            <p className="font-label text-[10px] uppercase tracking-[0.22em]">Collection</p>
            <p className="font-display text-3xl">Brass &amp; copper</p>
            <span className="text-sm underline underline-offset-4">Shop now</span>
          </div>
        </a>
        <a href="#custom" data-reveal className="group relative block aspect-[16/10] overflow-hidden rounded-sm">
          <img data-parallax src={sketchImage} alt="Idol design sketch" loading="lazy" className="h-[115%] w-full object-cover" />
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute bottom-6 left-6 text-ink-foreground">
            <p className="font-label text-[10px] uppercase tracking-[0.22em]">Made to order</p>
            <p className="font-display text-3xl">From your photograph</p>
            <span className="text-sm underline underline-offset-4">Start a commission</span>
          </div>
        </a>
      </section>

      {/* Custom order */}
      <section id="custom" className="scroll-mt-24 bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
          <div data-reveal>
            <p className="font-label text-[11px] uppercase tracking-[0.28em] text-bronze">Custom idols</p>
            <h2 className="mt-4 font-display text-5xl leading-tight">Your deity, made exactly as you remember it.</h2>
            <p className="mt-5 text-ink-muted">Send a photo or sketch. We share a 3D preview for approval before any metal is poured. Typical lead time 3–5 weeks.</p>
            <a href="mailto:hello@arooartifacts.com?subject=Custom%20idol" className="mt-8 inline-block rounded-sm bg-bronze px-8 py-3.5 text-sm font-medium text-ink">Request a quote</a>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-sm bg-ink-border sm:grid-cols-2">
            {[["Share reference", "Photo, drawing, dimensions and preferred metal."], ["Approve 3D model", "Revisions until proportions are right."], ["Casting", "Lost-wax or 3D printed master, cast in our foundry."], ["Finish & ship", "Hand chasing, patina, insured delivery."]].map(([t, d], i) => (
              <li key={t} data-reveal className="bg-ink p-6">
                <span className="font-display text-3xl text-bronze">0{i + 1}</span>
                <p className="mt-3 font-medium">{t}</p>
                <p className="mt-1 text-sm text-ink-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Workshop */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div data-reveal className="aspect-[4/3] overflow-hidden rounded-sm">
          <img data-parallax src={artisanImage} alt="Artisan finishing a bronze idol" loading="lazy" className="h-[115%] w-full object-cover" />
        </div>
        <div data-reveal>
          <p className="font-label text-[11px] uppercase tracking-[0.28em] text-bronze">Our workshop</p>
          <h2 className="mt-4 font-display text-4xl">Eleven artisans. One foundry. No shortcuts.</h2>
          <p className="mt-5 text-muted-foreground">Every idol is modelled, cast and finished under one roof following Shilpa Shastra proportions. We combine traditional lost-wax casting with modern 3D modelling so fine detail survives into metal.</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {[["25+", "Years"], ["8,000+", "Idols cast"], ["40+", "Countries"]].map(([n, l]) => (
              <div key={l}><dt className="font-display text-3xl">{n}</dt><dd className="text-xs text-muted-foreground">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <h2 data-reveal className="font-display text-4xl">What customers say</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} data-reveal className="border-l-2 border-bronze pl-5">
                <div className="flex text-bronze">{[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>
                <blockquote className="mt-3 text-sm leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-3 text-xs text-muted-foreground">{r.name} · {r.city} · Verified buyer</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h2 data-reveal className="font-display text-4xl">New castings, first.</h2>
        <p className="mt-3 text-sm text-muted-foreground">Monthly letter with new pieces and festival releases. No spam.</p>
        <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-6 flex max-w-md gap-2">
          <input type="email" required placeholder="Email address" className="flex-1 rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none focus:border-bronze" />
          <button className="rounded-sm bg-foreground px-6 py-3 text-sm text-background">Subscribe</button>
        </form>
      </section>

      {/* Footer */}
      <footer id="contact" className="scroll-mt-24 bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl">Aroo <span className="italic text-bronze">Artifacts</span></p>
            <p className="mt-3 max-w-xs text-sm text-ink-muted">Handcrafted metal idols from Kumbakonam, Tamil Nadu. Shipped worldwide.</p>
            <p className="mt-4 text-sm">hello@arooartifacts.com<br />+91 98765 43210</p>
          </div>
          {[["Shop", ["All idols", "Ganesha", "Nataraja", "Buddha", "Gift cards"]], ["Help", ["Shipping", "Returns", "Care guide", "Track order"]], ["Company", ["Our workshop", "Custom orders", "Contact", "Wholesale"]]].map(([h, items]) => (
            <div key={h as string}>
              <p className="font-label text-[10px] uppercase tracking-[0.22em] text-bronze">{h as string}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                {(items as string[]).map((i) => <li key={i}><a href="#" className="hover:text-ink-foreground">{i}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-ink-border px-5 py-5 text-center text-xs text-ink-muted">© 2026 Aroo Artifacts. All rights reserved.</div>
      </footer>
    </div>
  );
}

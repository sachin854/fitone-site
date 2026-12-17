"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Menu, MessageCircle, X } from "lucide-react";
import { navigation, site } from "@/config/site";
import { goals, plans, programs, zones } from "@/data/content";
import { calculateLab, type LabMode } from "@/lib/calculations";
import { withBasePath } from "@/lib/paths";
import { whatsappUrl } from "@/lib/whatsapp";

function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`logo${light ? " logo-light" : ""}`} aria-label="FITZONE FITNESS home"><span className="logo-mark">FZ</span><span>FITZONE FITNESS</span></Link>;
}

function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  return <span className={`hero-word ${className}`} aria-hidden="true">{Array.from(text).map((character, index) => <span key={`${character}-${index}`} style={{ "--letter": index } as React.CSSProperties}>{character === " " ? "\u00a0" : character}</span>)}</span>;
}

export function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const selector = ".hero-copy, .hero-particles, .marquee, .story-layout, .section-heading, .index-content, .goal-option, .goal-feature, .program-tile, .tour-media, .coach-placeholder, .plan-pass, .membership-summary, .comparison, .lab, .community-wall, .enquiry-shell, .location-grid, .final-copy, .site-footer, .content-page, .detail-hero, .detail-body, .editorial-placeholder, .program-list, .gallery-item, .zone-pin";
    const physicsSelector = ".story-media, .goal-feature, .tour-media, .comparison, .lab, .community-wall, .location-grid, .final-call, .detail-hero";
    const supportsIntersectionObserver = "IntersectionObserver" in window;
    const ambientObserver = supportsIntersectionObserver ? new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting)), { rootMargin: "120px" }) : null;
    const ambientTargets = new WeakSet<Element>();
    const observer = supportsIntersectionObserver ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer?.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" }) : null;
    const reveal = (root: ParentNode = document) => {
      root.querySelectorAll<HTMLElement>(physicsSelector).forEach((element) => element.classList.add("scroll-physics"));
      root.querySelectorAll<HTMLElement>(".hero-particles").forEach((element) => {
        if (!ambientTargets.has(element)) { ambientTargets.add(element); ambientObserver?.observe(element); }
      });
      root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        if (element.classList.contains("reveal-ready")) return;
        element.classList.add("reveal-ready");
        observer?.observe(element);
      });
    };
    const revealFallback = () => {
      if (!observer) {
        document.querySelectorAll<HTMLElement>(".reveal-ready:not(.is-visible)").forEach((element) => {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight + 90 && rect.bottom > -90) element.classList.add("is-visible");
        });
      }
      if (!ambientObserver) {
        document.querySelectorAll<HTMLElement>(".hero-particles").forEach((element) => {
          const rect = element.getBoundingClientRect();
          element.classList.toggle("is-offscreen", rect.bottom < -120 || rect.top > window.innerHeight + 120);
        });
      }
    };
    document.documentElement.classList.add("motion-ready");
    reveal();
    revealFallback();
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) { if (node.matches(selector)) reveal(node.parentNode ?? document); else reveal(node); }
      }));
      revealFallback();
    });
    mutationObserver.observe(document.getElementById("main-content") ?? document.body, { childList: true, subtree: true });

    const updateChrome = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${scrollable > 0 ? window.scrollY / scrollable : 0}`);
    };
    updateChrome();
    const physicsStates = new Map<HTMLElement, { y: number; rotateX: number; rotateY: number; vy: number; vx: number; vz: number }>();
    let physicsFrame = 0;
    const updatePhysics = () => {
      physicsFrame = 0;
      let moving = false;
      const height = window.innerHeight || 1;
      const width = window.innerWidth || 1;
      document.querySelectorAll<HTMLElement>(".scroll-physics").forEach((element) => {
        const rect = element.getBoundingClientRect();
        const state = physicsStates.get(element) ?? { y: 0, rotateX: 0, rotateY: 0, vy: 0, vx: 0, vz: 0 };
        physicsStates.set(element, state);
        const centerY = rect.top + rect.height / 2;
        const vertical = Math.max(-1, Math.min(1, (centerY - height / 2) / (height / 2 + rect.height / 2)));
        const centerX = rect.left + rect.width / 2;
        const horizontal = Math.max(-1, Math.min(1, (centerX - width / 2) / (width / 2)));
        const offscreen = rect.bottom < -80 || rect.top > height + 80;
        const targetY = offscreen ? 0 : -vertical * 36;
        const targetRotateX = offscreen ? 0 : vertical * 7.5;
        const targetRotateY = offscreen ? 0 : -horizontal * 3.2;
        state.vy = (state.vy + (targetY - state.y) * .15) * .74;
        state.vx = (state.vx + (targetRotateX - state.rotateX) * .15) * .74;
        state.vz = (state.vz + (targetRotateY - state.rotateY) * .15) * .74;
        state.y += state.vy;
        state.rotateX += state.vx;
        state.rotateY += state.vz;
        element.style.setProperty("--physics-y", `${state.y.toFixed(2)}px`);
        element.style.setProperty("--physics-rotate-x", `${state.rotateX.toFixed(2)}deg`);
        element.style.setProperty("--physics-rotate-y", `${state.rotateY.toFixed(2)}deg`);
        if (Math.abs(state.vy) + Math.abs(state.vx) + Math.abs(state.vz) > .025) moving = true;
      });
      if (moving) physicsFrame = window.requestAnimationFrame(updatePhysics);
    };
    const schedulePhysics = () => { if (!document.hidden && !physicsFrame) physicsFrame = window.requestAnimationFrame(updatePhysics); };
    const handleScroll = () => { updateChrome(); revealFallback(); schedulePhysics(); };
    const handleVisibility = () => {
      document.documentElement.classList.toggle("tab-hidden", document.hidden);
      if (document.hidden && physicsFrame) { window.cancelAnimationFrame(physicsFrame); physicsFrame = 0; }
      else schedulePhysics();
    };
    handleVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    schedulePhysics();
    let pointerFrame = 0;
    let lastPointer: PointerEvent | null = null;
    const applyPointerLight = () => {
      pointerFrame = 0;
      const event = lastPointer;
      if (!event || event.pointerType !== "mouse") return;
      const glass = (event.target as HTMLElement | null)?.closest<HTMLElement>(".glass");
      if (glass) {
        const rect = glass.getBoundingClientRect();
        glass.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        glass.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      }
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(".program-tile, .coach-placeholder, .plan-pass, .gallery-item");
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.setProperty("--tilt-x", `${x * 5}deg`);
        card.style.setProperty("--tilt-y", `${y * -5}deg`);
      }
      const control = (event.target as HTMLElement | null)?.closest<HTMLElement>(".button, .header-cta");
      if (control) {
        const rect = control.getBoundingClientRect();
        control.style.setProperty("--mag-x", `${(event.clientX - rect.left - rect.width / 2) * 0.08}px`);
        control.style.setProperty("--mag-y", `${(event.clientY - rect.top - rect.height / 2) * 0.08}px`);
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastPointer = event;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(applyPointerLight);
    };
    const resetMagnetic = (event: PointerEvent) => {
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(".program-tile, .coach-placeholder, .plan-pass, .gallery-item");
      if (card && !card.matches(":hover")) {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      }
      const control = (event.target as HTMLElement | null)?.closest<HTMLElement>(".button, .header-cta");
      if (control && !control.matches(":hover")) {
        control.style.setProperty("--mag-x", "0px");
        control.style.setProperty("--mag-y", "0px");
      }
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", resetMagnetic, { passive: true });
    return () => {
      observer?.disconnect(); ambientObserver?.disconnect(); mutationObserver.disconnect(); window.removeEventListener("scroll", handleScroll); window.removeEventListener("resize", handleScroll); document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("pointermove", onPointerMove); document.removeEventListener("pointerout", resetMagnetic);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      if (physicsFrame) window.cancelAnimationFrame(physicsFrame);
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);
  return null;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 32);
    handle(); window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("menu-open"); };
  }, [open]);
  return <>
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <Logo />
      <nav className="desktop-nav" aria-label="Primary navigation">{navigation.map((item) => {
        const isCurrent = pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "");
        return <Link href={item.href} key={item.href} aria-current={isCurrent ? "page" : undefined}>{item.label}</Link>;
      })}</nav>
      <Link href="/#enquiry" className="header-cta">Join now <ArrowUpRight size={14} /></Link>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
    {open && <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className="mobile-menu-top"><Logo /><button type="button" className="icon-button" aria-label="Close navigation" onClick={() => setOpen(false)}><X /></button></div>
      <nav>{navigation.map((item, index) => {
        const isCurrent = pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "");
        return <Link href={item.href} key={item.href} aria-current={isCurrent ? "page" : undefined} onClick={() => setOpen(false)}><small>0{index + 1}</small>{item.label}<ArrowUpRight /></Link>;
      })}</nav>
      <p className="mono">ONE BODY · ONE MIND · ONE MISSION</p>
    </div>}
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><div><span className="eyebrow">FITZONE FITNESS PERFORMANCE CENTRE</span><p>{site.address || "Gym address awaiting confirmation"}</p></div><div className="footer-links">{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div><a href="#top" className="back-top">Back to top <ArrowRight size={15} /></a></div>
    <Logo light />
    <div className="footer-bottom"><span>© {new Date().getFullYear()} FITZONE FITNESS</span><span>ONE BODY · ONE MIND · ONE MISSION</span><div><Link href="/privacy-policy/">Privacy</Link><Link href="/terms-and-conditions/">Terms</Link></div></div>
  </footer>;
}

function MediaPlaceholder({ className = "", label = "FITZONE FITNESS PHOTOGRAPH REQUIRED BEFORE LAUNCH", src, alt, badge }: { className?: string; label?: string; src?: string; alt?: string; badge?: string }) {
  return <div className={`media-placeholder${src ? " has-image" : ""} ${className}`} role="img" aria-label={src ? `${alt ?? label}. Temporary visual concept; replace with approved FitZone Fitness photography before launch.` : label}>
    {src && <Image className="media-image" src={withBasePath(src)} alt="" fill sizes="(max-width: 760px) 100vw, 60vw" />}
    <div className="media-grid" /><span className="media-watermark">F<span>1</span></span>
    <span className="media-caption">{src ? badge ?? "VISUAL CONCEPT · REPLACE BEFORE LAUNCH" : label}</span>
  </div>;
}

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
const galleryImages = ["/images/stitch/stitch-coaching.jpg", "/images/stitch/stitch-gym-interior.jpg"];

export function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const pointerFrame = useRef<number | null>(null);
  const pointerPosition = useRef({ x: 0, y: 0 });
  const galleryTrigger = useRef<HTMLButtonElement | null>(null);
  const lightboxClose = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeGalleryImage, setActiveGalleryImage] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState(0);
  const [zone, setZone] = useState(0);
  const [duration, setDuration] = useState(1);
  const [plan, setPlan] = useState("pro");
  const [labMode, setLabMode] = useState<LabMode>("bmi");
  const [weight, setWeight] = useState(76);
  const [height, setHeight] = useState(178);
  const [age, setAge] = useState(30);
  const [sex, setSex] = useState<"female" | "male">("female");
  const [liftKg, setLiftKg] = useState(60);
  const [monthlyPrice, setMonthlyPrice] = useState(3000);
  const [discountPercent, setDiscountPercent] = useState(10);
  const [compare, setCompare] = useState(50);
  const [form, setForm] = useState({ name: "", time: "Morning · 06:00–09:00", date: "", trainer: "", note: "" });
  const activePlan = plans.find((item) => item.id === plan) ?? plans[1];
  const messageUrl = useMemo(() => whatsappUrl({ type: "gym membership or trial details", name: form.name, goal: goals[selectedGoal], plan: activePlan.name, duration: `${duration} month${duration > 1 ? "s" : ""}`, trainer: form.trainer, time: form.time, date: form.date, message: form.note }), [activePlan.name, duration, form, selectedGoal]);
  const result = calculateLab({ mode: labMode, weightKg: weight, heightCm: height, age, activity: 1.55, reps: 5, sex, liftKg, monthlyPrice, months: duration, discountPercent });
  const setField = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const navigateGallery = (direction: -1 | 1) => setActiveGalleryImage((current) => {
    if (!current) return current;
    const currentIndex = galleryImages.indexOf(current);
    return galleryImages[(currentIndex + direction + galleryImages.length) % galleryImages.length];
  });

  useEffect(() => {
    if (!activeGalleryImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveGalleryImage(null);
      if (event.key === "ArrowLeft") navigateGallery(-1);
      if (event.key === "ArrowRight") navigateGallery(1);
    };
    document.body.classList.add("lightbox-open");
    document.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => lightboxClose.current?.focus());
    return () => {
      document.body.classList.remove("lightbox-open"); document.removeEventListener("keydown", onKeyDown);
      requestAnimationFrame(() => galleryTrigger.current?.focus());
    };
  }, [activeGalleryImage]);

  return <>
    <section id="top" ref={heroRef} className="hero" onPointerMove={(event) => {
      if (event.pointerType !== "mouse" || !heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      pointerPosition.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (pointerFrame.current !== null) return;
      pointerFrame.current = window.requestAnimationFrame(() => {
        heroRef.current?.style.setProperty("--pointer-x", `${pointerPosition.current.x}px`);
        heroRef.current?.style.setProperty("--pointer-y", `${pointerPosition.current.y}px`);
        pointerFrame.current = null;
      });
    }}>
      <MediaPlaceholder className="hero-media" label="FITZONE FITNESS ATHLETE PHOTOGRAPH REQUIRED" src="/images/stitch/fitone-hero-campaign.webp" alt="Campaign image concept for FITZONE FITNESS" badge="CAMPAIGN CONCEPT · REPLACE BEFORE LAUNCH" />
      <div className="hero-particles" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <i key={index} />)}</div>
      <div className="hero-vignette" />
      <div className="hero-index">01</div>
      <div className="hero-copy">
        <Eyebrow>FITZONE FITNESS PERFORMANCE SERIES <span>·</span> HUMAN PERFORMANCE ARCHITECTURE</Eyebrow>
        <h1 aria-label="Built beyond limits"><span className="visually-hidden">BUILT BEYOND LIMITS.</span><WordReveal text="BUILT" /><WordReveal text="BEYOND" className="outline-text" /><WordReveal text="LIMITS." className="hero-accent" /></h1>
        <p>Strength is earned. Confidence is built.<br />Your next version starts here.</p>
        <div className="hero-actions"><a className="button button-mint" href="#enquiry">Start my journey <ArrowUpRight size={17} /></a><a className="text-link" href="#experience">Explore the gym <ArrowRight size={16} /></a></div>
      </div>
      <div className="hero-telemetry glass"><span className="live-dot" /> <span>TRAINING MODE</span><strong>01</strong><small>VISUAL CONCEPT</small></div>
      <div className="hero-meta"><span>12° DIAGONAL · FITZONE FITNESS / 01</span><span>OPENING HOURS TO BE CONFIRMED</span></div>
      <a className="scroll-cue" href="#story"><span>SCROLL TO ENTER</span><ArrowDown size={16} /></a>
    </section>
    <div className="marquee" aria-label="Strength, discipline, power, endurance, consistency, performance"><div>STRENGTH ✦ DISCIPLINE ✦ POWER ✦ ENDURANCE ✦ CONSISTENCY ✦ PERFORMANCE ✦ FITZONE FITNESS ✦</div></div>

    <section id="story" className="story section-shell">
      <div className="section-kicker"><Eyebrow>01 / THE PHILOSOPHY</Eyebrow><span className="rule" /></div>
      <div className="story-layout"><div className="story-head"><h2>WE DON&apos;T JUST<br />BUILD BODIES.<br /><em>WE BUILD BELIEF.</em></h2><p>Every transformation begins with a decision. FitZone Fitness brings together expert coaching, purposeful training and a community that helps you become stronger every day.</p><a className="text-link" href="#programs">Find your discipline <ArrowRight size={16} /></a></div><div className="story-media"><MediaPlaceholder label="COACHING PHOTOGRAPH REQUIRED" src="/images/stitch/stitch-coaching.jpg" alt="One-on-one coaching, from the Stitch design reference" /><div className="media-note mono">05:30 AM · FIRST LIGHT · NO DISTRACTIONS</div><div className="unit-mark">1<span>THE UNIT OF ONE</span></div></div></div>
    </section>

    <section className="index-band"><MediaPlaceholder className="index-image" label="GYM INTERIOR PHOTOGRAPH REQUIRED" src="/images/stitch/stitch-gym-interior.jpg" alt="Gym interior, from the Stitch design reference" /><div className="index-content section-shell"><Eyebrow>02 / THE FITZONE FITNESS PERFORMANCE INDEX <span className="replaceable">BUSINESS METRICS AWAITING VERIFICATION</span></Eyebrow><h2>BUILT FOR<br /><em>YOUR NEXT.</em></h2><div className="stat-row"><div><strong>—</strong><span>FACILITY AREA · PENDING</span></div><div><strong>—</strong><span>EQUIPMENT · PENDING</span></div><div><strong>—</strong><span>COACHES · PENDING</span></div><div><strong>—</strong><span>MEMBERS · PENDING</span></div></div></div></section>

    <section className="goals section-shell"><div className="section-heading"><div><Eyebrow>03 / GOAL CONFIGURATOR</Eyebrow><h2>WHAT ARE YOU<br /><em>TRAINING FOR?</em></h2></div><p>Choose a direction. We’ll help you find a place to start.</p></div><div className="goal-grid"><div className="goal-list" role="group" aria-label="Choose a fitness goal">{goals.map((goal, index) => <button key={goal} className={selectedGoal === index ? "goal-option active" : "goal-option"} onClick={() => setSelectedGoal(index)} aria-pressed={selectedGoal === index}><span>0{index + 1}</span>{goal}<ArrowUpRight size={16} /></button>)}</div><div className="goal-feature"><MediaPlaceholder label="FITZONE FITNESS TRAINING PHOTOGRAPH REQUIRED" src="/images/stitch/stitch-coaching.jpg" alt="Training session, from the Stitch design reference" /><div className="goal-feature-copy glass"><Eyebrow>RECOMMENDED STARTING POINT</Eyebrow><h3>{programs[selectedGoal % programs.length].title}</h3><p>{programs[selectedGoal % programs.length].description} A coach can help shape the right fit for you.</p><a href="#enquiry" className="text-link">Ask about this goal <ArrowUpRight size={15} /></a></div></div></div></section>

    <section id="programs" className="programs-section"><div className="section-shell"><div className="section-heading"><div><Eyebrow>04 / 10 SIGNATURE DISCIPLINES</Eyebrow><h2>FIND YOUR<br /><em>DISCIPLINE.</em></h2></div><span className="mono muted">SWIPE OR SCROLL →</span></div></div><div className="program-track">{programs.map((program, index) => <Link className="program-tile" href={`/programs/${program.slug}/`} key={program.slug}><MediaPlaceholder label="PROGRAM PHOTOGRAPH REQUIRED" src={["/images/stitch/fitone-hero-campaign.webp", "/images/stitch/stitch-coaching.jpg", "/images/stitch/stitch-gym-interior.jpg"][index % 3]} alt="Training image from the FITZONE FITNESS design reference" /><span className="program-number">0{index + 1}</span><div className="program-caption"><span className="mono">{program.duration} · {program.level}</span><h3>{program.title}</h3><p>{program.description}</p><span className="text-link">Explore program <ArrowUpRight size={15} /></span></div></Link>)}</div></section>

    <section id="experience" className="tour section-shell"><div className="section-heading"><div><Eyebrow>05 / ARCHITECTURAL FACILITY</Eyebrow><h2>STEP INSIDE<br /><em>FITZONE FITNESS.</em></h2></div><a href="#enquiry" className="text-link">Book a gym visit <ArrowUpRight size={16} /></a></div><div className="tour-media"><MediaPlaceholder label="REAL FITZONE FITNESS GYM PHOTOGRAPH REQUIRED" src="/images/stitch/stitch-gym-interior.jpg" alt="Gym interior concept, from the Stitch design reference" /><div className="zone-pins">{zones.map((name, index) => <button key={name} onClick={() => setZone(index)} className={zone === index ? "zone-pin selected" : "zone-pin"} aria-pressed={zone === index}><span>0{index + 1}</span>{name}</button>)}</div><div className="zone-description glass"><Eyebrow>ZONE 0{zone + 1} / 07</Eyebrow><h3>{zones[zone]}</h3><p>Facility photography and amenities awaiting owner confirmation.</p></div></div></section>

    <section id="coaches" className="coaches section-shell"><div className="section-heading"><div><Eyebrow>06 / COACHING ROSTER</Eyebrow><h2>THE PEOPLE BEHIND<br /><em>YOUR PROGRESS.</em></h2></div><p>Trainer identities, biographies and credentials must be verified before publication.</p></div><div className="coach-grid">{["01", "02", "03", "04"].map((item, index) => <article className="coach-placeholder" key={item}><MediaPlaceholder label="TRAINER PORTRAIT REQUIRED" {...(index === 0 ? { src: "/images/stitch/stitch-01-coach-vikram.jpg", alt: "Trainer portrait concept from the Stitch design reference" } : {})} /><span className="mono">COACH PROFILE {item}</span><h3>PROFILE TO BE PROVIDED</h3><p>Verified specialisation · experience · qualifications</p></article>)}</div></section>

    <section id="membership" className="membership section-shell"><div className="section-heading"><div><Eyebrow>07 / MEMBERSHIP CONFIGURATOR</Eyebrow><h2>CHOOSE YOUR<br /><em>COMMITMENT.</em></h2></div><p>Plan prices and benefits are intentionally unlisted until FitZone Fitness confirms them.</p></div><div className="duration-tabs" role="group" aria-label="Membership duration">{[1, 3, 6, 12].map((months) => <button key={months} className={duration === months ? "active" : ""} onClick={() => setDuration(months)} aria-pressed={duration === months}>0{months} {months === 1 ? "MONTH" : "MONTHS"}</button>)}</div><div className="plan-grid">{plans.map((item) => <button className={`plan-pass ${item.tone}${plan === item.id ? " chosen" : ""}`} key={item.id} onClick={() => setPlan(item.id)} aria-pressed={plan === item.id}><span className="mono">{item.name}</span><strong className="pass-price">Price to be confirmed</strong><span>{item.description}</span><span className="pass-bottom">{duration} MONTH{duration > 1 ? "S" : ""} <ArrowUpRight size={15} /></span></button>)}</div><div className="membership-summary glass"><div><Eyebrow>SELECTED PASS</Eyebrow><h3>{activePlan.name} · {duration} MONTH{duration > 1 ? "S" : ""}</h3><p>Price, tax, registration, freeze policy and benefits will appear after verification.</p></div><a href="#enquiry" className="button button-mint">Ask about membership <ArrowUpRight size={16} /></a></div></section>

    <section id="results" className="results section-shell"><div className="section-heading"><div><Eyebrow>08 / MEMBER JOURNEYS</Eyebrow><h2>THE PROOF IS IN<br /><em>THE PROGRESS.</em></h2></div><span className="mono muted">AUTHENTIC, CONSENTED STORIES ONLY</span></div><div className="comparison"><div className="comparison-panel" style={{ "--compare": `${compare}%` } as React.CSSProperties}><MediaPlaceholder label="CONSENTED MEMBER PHOTO REQUIRED" /><MediaPlaceholder className="after-placeholder" label="CONSENTED MEMBER PHOTO REQUIRED" /><input aria-label="Adjust comparison image preview" type="range" min="8" max="92" value={compare} onChange={(event) => setCompare(Number(event.target.value))} /><span className="compare-label before-label">BEFORE · PLACEHOLDER</span><span className="compare-label after-label">AFTER · PLACEHOLDER</span></div><div className="result-copy"><Eyebrow>MEMBER STORY AWAITING VERIFIED SUBMISSION</Eyebrow><h3>REAL PEOPLE.<br />THEIR OWN PACE.</h3><p>Member images, quotations and progress measures require permission and approval before publication.</p><small>Individual outcomes vary. No results are guaranteed.</small></div></div></section>

    <section className="lab-section"><div className="section-shell"><div className="section-heading"><div><Eyebrow>09 / FITZONE FITNESS LAB · EDUCATIONAL ESTIMATES</Eyebrow><h2>KNOW YOUR<br /><em>NUMBERS.</em></h2></div><p>All calculations stay in this browser. Estimates are not medical advice.</p></div><div className="lab glass"><div className="lab-modes" role="group" aria-label="Fitness calculator">{(["bmi", "calories", "protein", "hydration", "oneRepMax", "membershipSavings"] as LabMode[]).map((mode) => <button key={mode} className={labMode === mode ? "active" : ""} onClick={() => setLabMode(mode)} aria-pressed={labMode === mode}>{mode === "oneRepMax" ? "1-REP MAX" : mode === "membershipSavings" ? "SAVINGS" : mode.toUpperCase()}</button>)}</div><div className="lab-inputs"><label>Weight <span>{weight} kg</span><input type="range" min="30" max="180" value={weight} onChange={(event) => setWeight(Number(event.target.value))} /></label><label>Height <span>{height} cm</span><input type="range" min="130" max="220" value={height} onChange={(event) => setHeight(Number(event.target.value))} /></label><label>Age <span>{age} years</span><input type="range" min="18" max="90" value={age} onChange={(event) => setAge(Number(event.target.value))} /></label>{labMode === "calories" && <label>Equation constant<select value={sex} onChange={(event) => setSex(event.target.value as "female" | "male")}><option value="female">Female</option><option value="male">Male</option></select></label>}{labMode === "oneRepMax" && <label>Lifted weight <span>{liftKg} kg</span><input type="range" min="5" max="300" value={liftKg} onChange={(event) => setLiftKg(Number(event.target.value))} /></label>}{labMode === "membershipSavings" && <><label>Monthly price <span>₹{monthlyPrice}</span><input type="range" min="0" max="20000" step="100" value={monthlyPrice} onChange={(event) => setMonthlyPrice(Number(event.target.value))} /></label><label>Discount <span>{discountPercent}%</span><input type="range" min="0" max="100" value={discountPercent} onChange={(event) => setDiscountPercent(Number(event.target.value))} /></label></>}</div><div className="lab-result"><span className="mono">ESTIMATED RESULT</span><strong>{result ? result.value.toFixed(1) : "—"}</strong><span>{result?.unit}</span><p>{result?.note}</p></div></div></div></section>

    <section className="community section-shell"><div className="section-heading"><div><Eyebrow>10 / FITZONE FITNESS CULTURE</Eyebrow><h2>THIS IS<br /><em>OUR CULTURE.</em></h2></div><p>Explore the visual direction. Real gym moments and social links will be added when provided.</p></div><div className="community-wall"><button ref={galleryTrigger} type="button" className="gallery-item gallery-item-tall" aria-label="Open training photo concept" onClick={(event) => { galleryTrigger.current = event.currentTarget; setActiveGalleryImage("/images/stitch/stitch-coaching.jpg"); }}><MediaPlaceholder label="COMMUNITY PHOTOGRAPH REQUIRED" src="/images/stitch/stitch-coaching.jpg" alt="Training community concept, from the Stitch design reference" /><span className="gallery-open"><ArrowUpRight size={18} /></span></button><button type="button" className="gallery-item" aria-label="Open gym photo concept" onClick={(event) => { galleryTrigger.current = event.currentTarget; setActiveGalleryImage("/images/stitch/stitch-gym-interior.jpg"); }}><MediaPlaceholder label="GROUP TRAINING PHOTOGRAPH REQUIRED" src="/images/stitch/stitch-gym-interior.jpg" alt="Fitness space, from the Stitch design reference" /><span className="gallery-open"><ArrowUpRight size={18} /></span></button><div className="community-note glass"><Eyebrow>FITZONE FITNESS COMMUNITY</Eyebrow><strong>BUILT TOGETHER.<br />ONE SESSION AT A TIME.</strong><span className="mono">SOCIAL HANDLE TO BE CONFIRMED</span></div></div></section>

    <section id="enquiry" className="enquiry-section"><div className="enquiry-shell"><div className="enquiry-heading"><Eyebrow>11 / DIRECT CONCIERGE</Eyebrow><h2>YOUR NEXT<br /><span>VERSION</span><br />STARTS HERE.</h2><p>Build an enquiry, review the message, then continue in WhatsApp. Nothing is sent automatically.</p></div><form className="enquiry-form" onSubmit={(event) => event.preventDefault()}>
      <label>01 — YOUR GOAL<select value={goals[selectedGoal]} onChange={(event) => setSelectedGoal(goals.indexOf(event.target.value))}>{goals.map((goal) => <option key={goal}>{goal}</option>)}</select></label>
      <label>02 — MEMBERSHIP PLAN<select value={plan} onChange={(event) => setPlan(event.target.value)}>{plans.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <label>YOUR NAME<input value={form.name} onChange={(event) => setField("name", event.target.value)} maxLength={80} placeholder="Name (optional)" /></label>
      <label>PREFERRED TRAINING TIME<select value={form.time} onChange={(event) => setField("time", event.target.value)}><option>Morning · 06:00–09:00</option><option>Evening · 17:00–21:00</option><option>Weekend visit</option></select></label>
      <label>PREFERRED VISIT DATE<input type="date" min={new Date().toLocaleDateString("en-CA")} value={form.date} onChange={(event) => setField("date", event.target.value)} /></label>
      <label>MESSAGE<input value={form.note} onChange={(event) => setField("note", event.target.value)} maxLength={240} placeholder="Anything else?" /></label>
      <div className="message-preview"><Eyebrow>LIVE MESSAGE PREVIEW</Eyebrow><p>Hello FITZONE FITNESS Team!<br />I am interested in gym membership or trial details.<br />Name: {form.name.trim() || "Visitor"}<br />Fitness goal: {goals[selectedGoal]}<br />Membership: {activePlan.name} · {duration} month{duration > 1 ? "s" : ""}<br />Preferred time: {form.time}<br />{form.date ? `Preferred date: ${form.date}\n` : ""}Please share further details. Thank you.</p></div>
      {messageUrl ? <a className="button button-dark" href={messageUrl} target="_blank" rel="noopener noreferrer">Continue to WhatsApp <ArrowUpRight size={17} /></a> : <p className="config-notice">WhatsApp enquiry will activate after the verified number is added in <code>src/config/site.ts</code>.</p>}
    </form></div></section>

    <section id="contact" className="location-section section-shell"><div className="section-heading"><div><Eyebrow>12 / VISIT THE GYM</Eyebrow><h2>YOUR TRAINING<br /><em>GROUND AWAITS.</em></h2></div><p>Contact, hours, address and directions remain hidden until verified FitZone Fitness details are added.</p></div><div className="location-grid"><div className="map-placeholder"><span className="map-cross">+</span><span className="mono">GOOGLE MAPS LINK REQUIRED</span></div><div className="contact-details"><Eyebrow>FITZONE FITNESS PERFORMANCE CENTRE</Eyebrow><dl><div><dt>ADDRESS</dt><dd>{site.address || "Awaiting verified business address"}</dd></div><div><dt>OPENING HOURS</dt><dd>{site.hours.length ? site.hours.map((hour) => `${hour.days} · ${hour.opens}–${hour.closes}`).join(" / ") : "Awaiting verified weekly schedule"}</dd></div><div><dt>DIRECT LINE</dt><dd>{site.phone || "Phone to be confirmed"}</dd></div><div><dt>EMAIL</dt><dd>{site.email || "Email to be confirmed"}</dd></div></dl>{site.mapsUrl ? <a className="text-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16} /></a> : <span className="mono muted">MAPS LINK TO BE PROVIDED</span>}</div></div></section>

    <section className="final-call"><MediaPlaceholder label="FITZONE FITNESS CLOSING CAMPAIGN PHOTOGRAPH REQUIRED" src="/images/stitch/fitone-hero-campaign.webp" alt="FITZONE FITNESS campaign image concept" badge="CAMPAIGN CONCEPT · REPLACE BEFORE LAUNCH" /><div className="final-copy"><Eyebrow>THE FINAL DECISION</Eyebrow><h2>ONE DAY.<br /><em>OR DAY ONE.</em></h2><p>THE CHOICE IS YOURS.</p><a className="button button-mint" href="#enquiry">Make today day one <ArrowUpRight size={17} /></a></div></section>
    <a className="floating-whatsapp" href={messageUrl ?? "#enquiry"} target={messageUrl ? "_blank" : undefined} rel={messageUrl ? "noopener noreferrer" : undefined} aria-label={messageUrl ? "Ask FitZone Fitness on WhatsApp" : "Open the FitZone Fitness enquiry form"}><span className="whatsapp-icon"><MessageCircle size={19} /></span><span><small>READY WHEN YOU ARE</small> ASK FITZONE FITNESS</span><ArrowUpRight size={15} /></a>
    {activeGalleryImage && <div className="lightbox" role="dialog" aria-modal="true" aria-label="FITZONE FITNESS visual concept preview" onClick={() => setActiveGalleryImage(null)} onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const endX = event.changedTouches[0]?.clientX; if (touchStartX.current !== null && endX !== undefined && Math.abs(endX - touchStartX.current) > 45) navigateGallery(endX < touchStartX.current ? 1 : -1); touchStartX.current = null; }}><button ref={lightboxClose} type="button" className="lightbox-close" aria-label="Close gallery preview" onClick={() => setActiveGalleryImage(null)}><X size={18} /> CLOSE</button><button type="button" className="lightbox-nav lightbox-prev" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); navigateGallery(-1); }}><ChevronLeft /></button><Image onClick={(event) => event.stopPropagation()} src={withBasePath(activeGalleryImage)} alt="Temporary visual concept from the FITZONE FITNESS design reference" width={1600} height={1000} /><button type="button" className="lightbox-nav lightbox-next" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); navigateGallery(1); }}><ChevronRight /></button><p>VISUAL CONCEPT · REPLACE WITH APPROVED FITZONE FITNESS PHOTOGRAPHY BEFORE LAUNCH</p></div>}
  </>;
}

export function ProgramPage({ slug }: { slug: string }) {
  const program = programs.find((item) => item.slug === slug);
  const [active, setActive] = useState(program?.slug ?? programs[0].slug);
  const selected = programs.find((item) => item.slug === active) ?? programs[0];
  const url = whatsappUrl({ type: `a ${selected.title} trial`, plan: selected.title });
  return <main className="detail-page section-shell"><div className="detail-nav"><Link href="/training/"><ArrowLeft size={16} /> BACK TO TRAINING</Link><span className="mono">DISCIPLINE SPECIFICATION</span></div><div className="detail-hero"><MediaPlaceholder className="detail-image" label="PROGRAM PHOTOGRAPH REQUIRED" src="/images/stitch/fitone-hero-campaign.webp" alt="FITZONE FITNESS training campaign concept" badge="CAMPAIGN CONCEPT · REPLACE BEFORE LAUNCH" /><div className="detail-title"><Eyebrow>01 / 10 SIGNATURE DISCIPLINES</Eyebrow><h1>{selected.title.toUpperCase()}</h1><div className="detail-meta"><span>DURATION <b>{selected.duration}</b></span><span>LEVEL <b>{selected.level}</b></span></div></div></div><div className="detail-switcher">{programs.map((item, index) => <button key={item.slug} className={item.slug === active ? "active" : ""} onClick={() => setActive(item.slug)}>0{index + 1} {item.title}</button>)}</div><div className="detail-body"><div><Eyebrow>PROGRAM OVERVIEW</Eyebrow><p>{selected.overview}</p><Eyebrow>KEY OUTCOMES</Eyebrow><ul>{selected.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div><div className="glass detail-cta"><Eyebrow>START WITH A CONVERSATION</Eyebrow><h2>YOUR FIRST STEP<br />STARTS HERE.</h2>{url ? <a className="button button-mint" href={url} target="_blank" rel="noopener noreferrer">Enquire and book a trial <ArrowUpRight size={16} /></a> : <p className="config-notice">Add a verified WhatsApp number to enable enquiries.</p>}</div></div></main>;
}

export function ContentPage({ title, eyebrow, intro, children }: { title: string; eyebrow: string; intro: string; children?: React.ReactNode }) {
  return <main className="content-page section-shell"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p className="content-intro">{intro}</p>{children ?? <div className="editorial-placeholder"><MediaPlaceholder label="FITZONE FITNESS PHOTOGRAPH REQUIRED" /><p>Business information for this screen is awaiting confirmation. The design layout is ready for verified content.</p></div>}<Link href="/#enquiry" className="button button-mint">Start a conversation <ArrowUpRight size={16} /></Link></main>;
}

export function TrainersPage() { return <ContentPage eyebrow="COACHING ROSTER" title="THE PEOPLE BEHIND YOUR PROGRESS." intro="Trainer names, experience, portraits and credentials will appear once FitZone Fitness verifies and supplies the details."><div className="coach-grid">{[1, 2, 3, 4].map((item) => <article className="coach-placeholder" key={item}><MediaPlaceholder label="VERIFIED COACH PORTRAIT REQUIRED" /><span className="mono">COACH 0{item}</span><h3>PROFILE TO BE PROVIDED</h3><p>Specialisation and credentials pending verification</p></article>)}</div></ContentPage>; }

export function TrainerPage({ slug }: { slug: string }) { return <ContentPage eyebrow="COACH PROFILE & CREDENTIALS" title="COACH PROFILE AWAITING VERIFICATION." intro={`The profile “${slug}” is not published because no verified trainer record or certificate was supplied.`}><MediaPlaceholder label="TRAINER PORTRAIT AND VERIFIED CERTIFICATES REQUIRED" /></ContentPage>; }


"use client";

import Link from "next/link";
import NativeImage from "@/components/NativeImage";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/site";

const DURATION = 7000;

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [available, setAvailable] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const region = useRef(null);
  const slide = heroSlides[active];
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    let inView = true;
    const updateVisibility = () => setAvailable(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    }, { threshold: 0.25 });
    observer.observe(region.current);
    document.addEventListener("visibilitychange", updateVisibility);
    updateVisibility();
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);
  const playing = available && !paused && !reduced && !hovered && !focused;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % heroSlides.length), DURATION);
    return () => window.clearTimeout(timer);
  }, [active, playing]);
  function choose(index) {
    setPaused(true);
    setActive((index + heroSlides.length) % heroSlides.length);
  }
  return (
    <section ref={region} aria-label="Featured Crystal Stairs projects" aria-roledescription="carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} className="relative bg-accl-ink text-white">
      <div className="mx-auto grid min-h-[94svh] max-w-[1480px] grid-rows-[auto_1fr] lg:grid-rows-none lg:grid-cols-[minmax(22rem,0.92fr)_minmax(0,1.08fr)]">
        <div className="relative order-2 flex flex-col justify-start bg-accl-ink px-5 pb-5 pt-8 md:px-8 md:pb-9 lg:order-1 lg:justify-between lg:pb-9 lg:pt-32">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-accl-warm">Crystal Stairs Ltd / Abuja</p>
            <h1 className="max-w-xl font-display text-[32px] leading-[1.08] sm:text-5xl xl:max-w-none xl:text-6xl 2xl:text-7xl">Architecture and project management for buildings that matter.</h1>
            <p className="mt-5 max-w-xl text-base leading-6 text-white/90 md:text-lg md:leading-7">We are chartered architects, contract managers and procurement specialists — taking worship, public, healthcare, commercial and residential projects from brief to handover.</p>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-7">
              <Link href="/contact" className="inline-flex min-h-11 items-center bg-accl-warm px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-accl-ink transition hover:bg-white">Discuss your project</Link>
              <Link href="/projects" className="inline-flex min-h-11 items-center border border-white/60 px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-white hover:text-accl-ink">View our projects</Link>
            </div>
          </div>
          <div className="mt-8 grid gap-2 border-t border-white/30 pt-4 md:mt-14 md:grid-cols-[1fr_auto] md:items-end md:gap-5 lg:mt-16">
            <div>
              <p aria-live={paused ? "polite" : "off"} aria-atomic="true" className="text-sm">{slide.title} <span className="text-white/75">/ {slide.view}</span></p>
              <Link href={slide.href} className="mt-2 inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.12em] hover:text-accl-warm">View project <ArrowRight size={15} aria-hidden="true" /></Link>
              <div className="mt-1 flex max-w-xs gap-2" role="group" aria-label="Choose featured project">
                {heroSlides.map((image, index) => <button key={image.src} type="button" title={image.title} aria-label={`Show ${image.title}`} aria-pressed={index === active} onClick={() => choose(index)} className="flex h-11 flex-1 items-center">
                  <span className="relative h-0.5 w-full overflow-hidden bg-white/35"><span key={`${active}-${index}`} className={`absolute inset-y-0 left-0 bg-white ${index === active ? "w-full" : "w-0"}`} style={index === active && playing ? { animation: `slideProgress ${DURATION}ms linear both` } : undefined} /></span>
                </button>)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" title="Previous view" aria-label="Previous view" onClick={() => choose(active - 1)} className="hero-control"><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" title={paused || reduced ? "Play slideshow" : "Pause slideshow"} aria-label={paused || reduced ? "Play slideshow" : "Pause slideshow"} disabled={reduced} onClick={() => setPaused(!paused)} className="hero-control disabled:opacity-40">{paused || reduced ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}</button>
              <button type="button" title="Next view" aria-label="Next view" onClick={() => choose(active + 1)} className="hero-control"><ArrowRight size={20} aria-hidden="true" /></button>
              <a href="#about" title="About Crystal Stairs" aria-label="About Crystal Stairs" className="hero-control ml-auto md:ml-5"><ArrowDown size={20} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="relative order-1 grid place-items-center overflow-hidden bg-accl-slate px-5 pb-6 pt-20 md:px-8 lg:order-2 lg:h-full lg:border-l lg:border-white/10 lg:px-10 lg:py-24">
          {heroSlides.map((image, index) => (
            <div key={image.src} className={`col-start-1 row-start-1 flex w-full items-center justify-center transition-opacity duration-1000 motion-reduce:transition-none ${index === active ? "relative z-10 opacity-100" : "pointer-events-none absolute inset-0 opacity-0"}`} aria-hidden={index !== active}>
              <NativeImage src={image.src} alt={index === active ? image.alt : ""} width={image.width} height={image.height} sizes={`(max-width: ${image.width}px) 100vw, ${image.width}px`} quality={80} priority={index === 0} fetchPriority={index === 0 ? "high" : "low"} className="mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

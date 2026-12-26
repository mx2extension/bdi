
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

interface HeroSlide {
  id: string;
  image_url: string;
  title: string;
  subtitle?: string | null;
  button_text?: string | null;
  button_link?: string | null;
}

interface HeroSliderProps {
  slides: HeroSlide[];
}

export default function HeroSlider({
  slides,
}: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [interacting, setInteracting] = useState(false);

  const total = slides.length;

  const nextSlide = useCallback(() => {
    if (total > 1) {
      setCurrent((previous) => (previous + 1) % total);
    }
  }, [total]);

  const previousSlide = useCallback(() => {
    if (total > 1) {
      setCurrent(
        (previous) => (previous - 1 + total) % total
      );
    }
  }, [total]);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (
      total <= 1 ||
      paused ||
      reducedMotion ||
      interacting
    ) {
      return;
    }

    const timer = window.setInterval(
      nextSlide,
      8000
    );

    return () => window.clearInterval(timer);
  }, [
    total,
    paused,
    reducedMotion,
    interacting,
    nextSlide,
  ]);

  const activeIndex = total
    ? current % total
    : 0;

  const activeSlide = slides[activeIndex];

  return (
    <section
      aria-label="BDI featured initiatives"
      aria-roledescription="carousel"
      className="relative isolate flex min-h-screen min-h-[100svh] w-full flex-col overflow-hidden bg-[#092E22] text-white"
    >

      {/* FULL-SCREEN BACKGROUND PHOTOGRAPHS */}

      <div className="absolute inset-0 -z-20">

        {slides.map((slide, index) => (

          <div
            key={slide.id}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-1000 ${
              index === activeIndex
                ? "opacity-100"
                : "opacity-0"
            }`}
          >

            {slide.image_url && (

              <Image
                src={slide.image_url}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                unoptimized
                className="object-cover object-center"
              />

            )}

          </div>

        ))}

      </div>

      {/* TRANSPARENT CONTRAST LAYERS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,26,19,0.84) 0%, rgba(5,26,19,0.58) 38%, rgba(5,26,19,0.12) 78%, rgba(5,26,19,0.05) 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.65), transparent)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
        }}
      />

      {/* HERO CONTENT */}

      <div
        className="site-container relative flex w-full flex-1 items-center pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-56"
        aria-live={
          paused || reducedMotion
            ? "polite"
            : "off"
        }
      >

        <div
          key={activeSlide?.id || "fallback"}
          className="max-w-[850px] py-12 lg:py-16"
        >

          <p className="mb-6 max-w-full text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F3E5AB] sm:text-xs lg:mb-8">

            Bauchi State Development Initiative

          </p>

          <h1 className="font-serif text-[clamp(2.5rem,5.2vw,5.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">

            {activeSlide?.title ||
              "Building a Prosperous Bauchi"}

          </h1>

          <p className="mt-6 max-w-[620px] text-base leading-relaxed text-white/90 sm:text-lg lg:mt-8 lg:text-xl">

            {activeSlide?.subtitle ||
              "Advancing economic development, investment, enterprise and strategic partnerships across Bauchi State."}

          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4 lg:mt-10">

            <Link
              href={
                activeSlide?.button_link ||
                "/investments"
              }
              className="inline-flex min-h-13 items-center justify-center gap-4 bg-[#D4AF37] px-6 py-4 text-sm font-semibold text-[#092E22] transition-colors hover:bg-[#F3E5AB] sm:px-8"
            >

              {activeSlide?.button_text ||
                "Explore Opportunities"}

              <ArrowRight className="h-5 w-5" />

            </Link>

            <Link
              href="/about/bdi"
              className="inline-flex min-h-13 items-center justify-center gap-3 border border-white/60 bg-transparent px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#092E22] sm:px-8"
            >

              Discover BDI

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

        </div>

      </div>

      {/* SLIDESHOW CONTROLS */}

      {total > 1 && (

        <div
          className="site-container relative w-full pb-7 sm:pb-10"
          onMouseEnter={() => setInteracting(true)}
          onMouseLeave={() => setInteracting(false)}
          onFocusCapture={() => setInteracting(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setInteracting(false);
            }
          }}
        >

          <div className="flex flex-wrap items-center justify-between gap-5">

            {/* SLIDE INDICATORS */}

            <div className="flex items-center gap-4">

              <span className="text-sm font-semibold tabular-nums text-white">

                {String(activeIndex + 1).padStart(2, "0")}

              </span>

              <div className="flex flex-wrap items-center gap-1.5">

                {slides.map((slide, index) => (

                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={
                      index === activeIndex
                        ? "true"
                        : undefined
                    }
                    className="flex h-9 items-center"
                  >

                    <span
                      className={`h-[3px] transition-all ${
                        index === activeIndex
                          ? "w-9 bg-[#D4AF37]"
                          : "w-5 bg-white/40 hover:bg-white"
                      }`}
                    />

                  </button>

                ))}

              </div>

              <span className="text-sm tabular-nums text-white/60">

                {String(total).padStart(2, "0")}

              </span>

            </div>

            {/* ARROW CONTROLS */}

            <div className="flex items-center gap-2">

              {!reducedMotion && (

                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  aria-label={
                    paused
                      ? "Resume slideshow"
                      : "Pause slideshow"
                  }
                  className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:bg-white hover:text-[#092E22]"
                >

                  {paused ? (
                    <Play className="h-4 w-4" />
                  ) : (
                    <Pause className="h-4 w-4" />
                  )}

                </button>

              )}

              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:bg-white hover:text-[#092E22]"
              >

                <ChevronLeft className="h-5 w-5" />

              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:bg-white hover:text-[#092E22]"
              >

                <ChevronRight className="h-5 w-5" />

              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";

const AD_KEY = "bdi-findoncampus-ad-seen";

export default function FindOneCampusAd() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Display once per browser tab.

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AD_KEY) === "true") {
        return;
      }
    } catch {
      // Continue if browser storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      setVisible(true);

      try {
        sessionStorage.setItem(AD_KEY, "true");
      } catch {
        // Advertisement still works without browser storage.
      }
    }, 6000);

    return () => window.clearTimeout(timer);
  }, []);

  // Remove the advertisement automatically after 30 seconds.
  // Keep it visible while someone is interacting with it.

  useEffect(() => {
    if (!visible || hovered || focused) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 30000);

    return () => window.clearTimeout(timer);
  }, [visible, hovered, focused]);

  if (!visible) return null;

  return (
    <aside
      aria-label="FindOneCampus advertisement"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (
          !e.currentTarget.contains(
            e.relatedTarget as Node
          )
        ) {
          setFocused(false);
        }
      }}
      className="fixed bottom-5 left-4 right-20 z-40 max-w-sm rounded-lg border border-gray-200 bg-[#fdfbf6] shadow-2xl sm:left-6 sm:right-auto sm:w-[360px]"
    >
      <div className="relative p-5">
        {/* Advertisement label */}

        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
            Advertisement
          </span>

          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss advertisement"
            className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Existing FindOneCampus logo */}

        <div className="mb-4 flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-gray-100 bg-white">
            <Image
              src="https://res.cloudinary.com/drnrbfltr/image/upload/v1786366443/84e84f1e-a42c-4792-8548-4d53fffb6708.png"
              alt="FindOneCampus logo"
              fill
              sizes="48px"
              unoptimized
              className="object-contain p-1"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-primary-dark">
              FindOneCampus
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Professional services marketplace
            </p>
          </div>
        </div>

        <h3 className="font-serif text-xl leading-snug text-primary-dark">
          Turn your skills into opportunities.
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          Create your professional profile and connect
          with clients looking for your services.
        </p>

        <a
          href="https://www.findoncampus.com/become-a-provider"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-between gap-3 rounded-md bg-primary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Become a Service Provider

          <ArrowUpRight className="h-4 w-4 shrink-0" />
        </a>
      </div>
    </aside>
  );
}
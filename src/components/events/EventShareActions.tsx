"use client";

import { useState } from "react";

import {
  Share2,
  Link2,
  Check,
  MessageCircle,
} from "lucide-react";

interface EventShareActionsProps {
  title: string;
  url: string;
  date: string;
  venue: string;
}

// ==========================================
// LINKEDIN ICON
// No dependency on lucide-react brand icons
// ==========================================

function LinkedInIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.353V9h3.413v1.561h.047c.476-.9 1.637-1.85 3.369-1.85 3.602 0 4.267 2.371 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

// ==========================================
// EVENT SHARING
// ==========================================

export default function EventShareActions({
  title,
  url,
  date,
  venue,
}: EventShareActionsProps) {

  const [copied, setCopied] = useState(false);

  const [message, setMessage] = useState("");

  const shareText = [
    title,
    `Date: ${date}`,
    `Venue: ${venue}`,
    "",
    "Discover more on Bauchi State Development Initiative.",
  ].join("\n");

  const whatsappUrl =
    `https://wa.me/?text=${encodeURIComponent(
      `${shareText}\n\n${url}`
    )}`;

  const linkedinUrl =
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      url
    )}`;

// ==========================================
// COPY EVENT LINK
// ==========================================

  const copyLink = async () => {

    try {

      await navigator.clipboard.writeText(url);

      setCopied(true);

      setMessage("Event link copied.");

    } catch {

      window.prompt(
        "Copy this event link:",
        url
      );

    }

  };

// ==========================================
// NATIVE DEVICE SHARING
// ==========================================

  const nativeShare = async () => {

    if (!navigator.share) {

      await copyLink();

      return;

    }

    try {

      await navigator.share({
        title,
        text: shareText,
        url,
      });

    } catch (error) {

      if (
        error instanceof DOMException &&
        error.name === "AbortError"
      ) {
        return;
      }

      await copyLink();

    }

  };

  const buttonClass = `
    inline-flex items-center justify-center
    gap-2 border border-[#D7CBB7]
    bg-[#FDFBF6] px-3.5 py-2.5
    text-xs font-semibold text-primary
    transition-colors hover:border-primary
    hover:bg-[#E5ECE4]
  `;

  return (

    <div className="space-y-3">

      <div className="flex flex-wrap items-center gap-2">

        {/* SHARE EVENT */}

        <button
          type="button"
          onClick={nativeShare}
          className={buttonClass}
        >

          <Share2 className="h-4 w-4" />

          Share event

        </button>

        {/* WHATSAPP */}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >

          <MessageCircle className="h-4 w-4" />

          WhatsApp

        </a>

        {/* LINKEDIN */}

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >

          <LinkedInIcon className="h-4 w-4" />

          LinkedIn

        </a>

        {/* COPY LINK */}

        <button
          type="button"
          onClick={copyLink}
          className={buttonClass}
        >

          {copied ? (

            <Check className="h-4 w-4" />

          ) : (

            <Link2 className="h-4 w-4" />

          )}

          {copied ? "Copied" : "Copy link"}

        </button>

      </div>

      <p
        role="status"
        className="text-xs text-primary"
      >
        {message}
      </p>

    </div>

  );
}
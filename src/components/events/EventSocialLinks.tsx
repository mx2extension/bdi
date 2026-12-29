import {
  MessageCircle,
  Phone,
  Radio,
} from "lucide-react";

const whatsappContact =
  "https://wa.me/2348149193063?text=Hello%20BDI%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20an%20event.";

const whatsappChannel =
  "https://whatsapp.com/channel/0029Vb8adqE3AzNK07hD0X3q";

export default function EventSocialLinks() {
  return (

    <aside
      aria-label="BDI WhatsApp contact and channel"
      className="pointer-events-none fixed bottom-5 left-4 z-40 flex flex-col items-start gap-3 sm:bottom-7 sm:left-6"
    >

      {/* WHATSAPP CHANNEL */}

      <a
        href={whatsappChannel}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow the BDI WhatsApp channel"
        title="Follow BDI on WhatsApp"
        className="group pointer-events-auto flex items-center gap-2"
      >

        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#164C43] text-white shadow-lg transition-transform group-hover:-translate-y-1 sm:h-12 sm:w-12">

          <Radio
            className="h-5 w-5"
            strokeWidth={1.8}
          />

        </span>

        <span className="hidden border border-gray-200 bg-[#FDFBF6] px-3 py-2 text-xs font-semibold text-primary shadow-sm group-hover:block group-focus-visible:block">

          WhatsApp Channel

        </span>

      </a>

      {/* DIRECT WHATSAPP CONTACT */}

      <a
        href={whatsappContact}
        target="_blank"
        rel="noopener noreferrer"
        title="Contact BDI Events Desk"
        aria-label="Contact BDI Events Desk on WhatsApp"
        className="group pointer-events-auto flex items-center gap-2"
      >

        <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#25A866] text-white shadow-lg transition-transform group-hover:-translate-y-1 sm:h-12 sm:w-12">

          <MessageCircle
            className="h-7 w-7"
            strokeWidth={1.8}
          />

          <Phone
            className="absolute h-3.5 w-3.5"
            strokeWidth={2}
          />

        </span>

        <span className="hidden border border-gray-200 bg-[#FDFBF6] px-3 py-2 text-xs font-semibold text-primary shadow-sm group-hover:block group-focus-visible:block">

          Contact BDI Events Desk

        </span>

      </a>

    </aside>

  );
}
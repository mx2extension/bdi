import type { ReactNode } from "react";

import EventSocialLinks from "@/components/events/EventSocialLinks";

export default function EventsRouteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (

    <>

      {children}

      <EventSocialLinks />

    </>

  );
}
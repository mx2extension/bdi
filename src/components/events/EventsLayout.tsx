import type { ReactNode } from "react";

import AdSlot from "@/components/AdSlot";

import {
  resolveAdvertisement,
} from "@/lib/advertising";

export default async function EventsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [banner, sidebar] = await Promise.all([
    resolveAdvertisement("events_leaderboard"),
    resolveAdvertisement("events_sidebar"),
  ]);

  return (
    <main className="min-h-screen bg-[#f7f5ef] pb-16 pt-6 sm:pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div
          className={`grid gap-7 ${
            sidebar.enabled
              ? "xl:grid-cols-[minmax(0,1fr)_300px]"
              : "grid-cols-1"
          }`}
        >
          <div className="min-w-0">
            {children}
          </div>

          {sidebar.enabled && (
            <aside className="hidden min-w-0 xl:block">
              <div className="sticky top-28 empty:hidden">
                <AdSlot {...sidebar} />
              </div>
            </aside>
          )}
        </div>

        {banner.enabled && (
          <div className="mx-auto mt-8 max-w-[970px] empty:hidden">
            <AdSlot {...banner} />
          </div>
        )}
      </div>
    </main>
  );
}
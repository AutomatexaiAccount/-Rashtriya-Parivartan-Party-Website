import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { EventsClient } from "@/components/EventsClient";
import { getPublishedEvents, getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events & Activities",
  description:
    "Upcoming and past events, conferences, and public programmes of Rashtriya Parivartan Party (Akhand Bharat).",
};

export default function EventsPage() {
  const socialLinks = getSocialLinks();
  const events = getPublishedEvents();

  return (
    <SiteShell socialLinks={socialLinks}>
      <EventsClient events={events} />
    </SiteShell>
  );
}


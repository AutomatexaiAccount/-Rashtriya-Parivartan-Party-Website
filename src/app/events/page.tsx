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

export default async function EventsPage() {
  const socialLinks = await getSocialLinks();
  const events = await getPublishedEvents();

  return (
    <SiteShell socialLinks={socialLinks}>
      <EventsClient events={events} />
    </SiteShell>
  );
}


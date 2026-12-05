import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Terms & Conditions",
};

export default async function TermsPage() {
  const socialLinks = await getSocialLinks();
  return (
    <SiteShell socialLinks={socialLinks}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-5">
        <h1 className="text-3xl font-extrabold text-[#0B2241]">Terms & Conditions</h1>
        <p className="text-sm text-slate-700 leading-relaxed">
          This portal is the official digital platform of Rashtriya Parivartan Party (Akhand Bharat). All official emblems, banners, press releases, and constitutional texts published on this website are the property of the party.
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          Submission of a membership application does not automatically confer active office-bearer status; all applications are subject to verification and approval by authorized party administrators in accordance with the Party Constitution.
        </p>
      </div>
    </SiteShell>
  );
}


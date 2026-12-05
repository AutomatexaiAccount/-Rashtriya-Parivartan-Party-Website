import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { getSocialLinks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Privacy Policy",
};

export default async function PrivacyPolicyPage() {
  const socialLinks = await getSocialLinks();
  return (
    <SiteShell socialLinks={socialLinks}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-5">
        <h1 className="text-3xl font-extrabold text-[#0B2241]">Privacy Policy</h1>
        <p className="text-sm text-slate-700 leading-relaxed">
          Rashtriya Parivartan Party (Akhand Bharat) respects the privacy of visitors, party members, and citizens interacting with this official portal. Information submitted through membership registration or contact enquiry forms is used solely for organizational verification, official party communication, and statutory record-keeping.
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          We do not sell or rent personal information to third parties. For corrections or removal requests, please contact the National Headquarters (Lucknow, UP) or Central Office (Noida, Gautam Buddha Nagar, UP).
        </p>
      </div>
    </SiteShell>
  );
}


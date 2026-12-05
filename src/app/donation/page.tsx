import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { getSiteSettingsMap, getSocialLinks } from "@/lib/queries";
import { HeartHandshake, ShieldAlert, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Donation Information",
  description:
    "Official contribution and donation information for Rashtriya Parivartan Party (Akhand Bharat).",
};

export default function DonationPage() {
  const socialLinks = getSocialLinks();
  const settings = getSiteSettingsMap();
  const enabled = settings.donation_enabled === "true";

  return (
    <SiteShell socialLinks={socialLinks}>
      <section className="bg-[#0B2241] text-white py-12 border-b-4 border-[#138808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
            Party Support | सहयोग एवं योगदान
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
            Official Donation Information
          </h1>
        </div>
      </section>

      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-6 sm:p-8 flex items-start gap-4">
          <ShieldAlert className="w-7 h-7 text-[#FF6B00] shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-[#0B2241]">
              {enabled
                ? "Verified Party Contribution Portal"
                : "Online Donations Currently Disabled — Pending Verified Party Details"}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              In strict compliance with Election Commission of India guidelines, Income Tax Act provisions, and party transparency standards, Rashtriya Parivartan Party (Akhand Bharat) does not display unverified bank accounts, UPI IDs, PAN details, or third-party payment links.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              भारत निर्वाचन आयोग एवं वैधानिक नियमों के अनुपालन में, दल द्वारा सत्यापित बैंक खाता, यूपीआई, पैन विवरण एवं भुगतान गेटवे अनुमोदन प्राप्त होने तक ऑनलाइन दान सुविधा अस्थायी रूप से बंद रखी गई है।
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#138808]">
            <HeartHandshake className="w-5 h-5" />
            <h3 className="font-extrabold text-lg text-[#0B2241]">
              How to Support the Party Today
            </h3>
          </div>
          <p className="text-sm text-slate-600">
            You can strengthen the movement by becoming a registered member or contacting the National Headquarters / Central Office directly for official contribution guidance.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/join"
              className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-sm font-bold px-5 py-2.5 rounded-md"
            >
              <span>Join the Party</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 border border-[#0B2241] text-[#0B2241] text-sm font-bold px-5 py-2.5 rounded-md"
            >
              <span>Contact Central Office</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}


"use client";

import React from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SocialSidebar } from "./SocialSidebar";

export function SiteShell({
  children,
  socialLinks,
}: {
  children: React.ReactNode;
  socialLinks?: {
    facebook_url?: string;
    instagram_url?: string;
    youtube_url?: string;
    twitter_url?: string;
  };
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <SiteHeader />
      <SocialSidebar links={socialLinks} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}


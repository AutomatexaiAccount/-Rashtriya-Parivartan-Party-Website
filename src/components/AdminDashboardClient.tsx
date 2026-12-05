"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  ImageIcon,
  Users,
  Newspaper,
  Calendar,
  Camera,
  UserCheck,
  Mail,
  MapPin,
  FileText,
  Settings,
  Database,
  LogOut,
  Trash2,
  Check,
  X,
  Upload,
  ExternalLink,
} from "lucide-react";

type Tab =
  | "overview"
  | "banners"
  | "leaders"
  | "news"
  | "events"
  | "gallery"
  | "memberships"
  | "enquiries"
  | "states"
  | "pages"
  | "settings"
  | "logs";

interface AdminPayload {
  user: { id: number; email: string; name: string; role: string };
  stats: {
    banners: number;
    leaders: number;
    news: number;
    events: number;
    gallery: number;
    memberships: number;
    pendingMemberships: number;
    enquiries: number;
  };
  banners: Array<Record<string, unknown>>;
  leaders: Array<Record<string, unknown>>;
  states: Array<Record<string, unknown>>;
  news: Array<Record<string, unknown>>;
  events: Array<Record<string, unknown>>;
  gallery: Array<Record<string, unknown>>;
  memberships: Array<Record<string, unknown>>;
  enquiries: Array<Record<string, unknown>>;
  pages: Array<Record<string, unknown>>;
  settings: Record<string, string>;
  logs: Array<Record<string, unknown>>;
}

export function AdminDashboardClient() {
  const router = useRouter();
  const [data, setData] = useState<AdminPayload | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  const [memberFilter, setMemberFilter] = useState("all");

  // Form states
  const [bannerForm, setBannerForm] = useState({
    title_en: "",
    title_hi: "",
    subtitle_en: "",
    subtitle_hi: "",
    image_url: "/images/president-banner.jpeg",
    cta_href: "/about",
    is_published: true,
  });

  const [leaderForm, setLeaderForm] = useState({
    name_en: "",
    name_hi: "",
    designation_en: "",
    designation_hi: "",
    category: "national_office_bearer",
    level: "national",
    state_name: "",
    district_name: "",
    bio_en: "",
    photo_url: "/images/party-logo.png",
    is_published: true,
  });

  const [newsForm, setNewsForm] = useState({
    type: "press_release",
    title_en: "",
    title_hi: "",
    summary_en: "",
    content_en: "",
    image_url: "/images/president-banner.jpeg",
    published_date: new Date().toISOString().slice(0, 10),
    is_published: true,
  });

  const [eventForm, setEventForm] = useState({
    category: "national_conference",
    title_en: "",
    title_hi: "",
    description_en: "",
    event_date: new Date().toISOString().slice(0, 10),
    event_time: "11:00 AM",
    venue_en: "",
    cover_image: "/images/president-banner.jpeg",
    is_upcoming: true,
    is_published: true,
  });

  const [galleryForm, setGalleryForm] = useState({
    media_type: "photo",
    title_en: "",
    title_hi: "",
    media_url: "",
    event_date: new Date().toISOString().slice(0, 10),
  });

  const [settingsForm, setSettingsForm] = useState<Record<string, string>>({});

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const loadData = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/data");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = (await res.json()) as AdminPayload;
      setData(json);
      setSettingsForm(json.settings || {});
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const mutate = async (
    entity: string,
    action: "create" | "update" | "delete",
    payload: Record<string, unknown>,
    successMsg = "Saved!"
  ) => {
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, action, payload }),
    });
    if (res.ok) {
      showToast(successMsg);
      await loadData();
    } else {
      const err = await res.json();
      showToast(err.error || "Action failed.");
    }
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onUrl: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = await res.json();
    if (res.ok && json.url) {
      onUrl(json.url);
      showToast("File uploaded!");
    } else {
      showToast(json.error || "Upload failed");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm font-semibold text-slate-600">
        Loading RPP CMS Dashboard...
      </div>
    );
  }

  const navItems: Array<{ key: Tab; label: string; icon: React.ElementType }> = [
    { key: "overview", label: "Dashboard", icon: LayoutDashboard },
    { key: "banners", label: "Hero Banners", icon: ImageIcon },
    { key: "leaders", label: "Leadership", icon: Users },
    { key: "news", label: "News & Press", icon: Newspaper },
    { key: "events", label: "Events", icon: Calendar },
    { key: "gallery", label: "Photo & Video", icon: Camera },
    { key: "memberships", label: "Memberships", icon: UserCheck },
    { key: "enquiries", label: "Enquiries", icon: Mail },
    { key: "states", label: "States & Units", icon: MapPin },
    { key: "pages", label: "Wing Pages", icon: FileText },
    { key: "settings", label: "Social & Settings", icon: Settings },
    { key: "logs", label: "Logs & Backup", icon: Database },
  ];

  const filteredMembers = data.memberships.filter((m) =>
    memberFilter === "all" ? true : m.status === memberFilter
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#0B2241] text-white shrink-0 flex flex-col">
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full bg-white overflow-hidden shrink-0">
            <Image src="/images/party-logo.png" alt="Logo" fill className="object-contain p-0.5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold truncate">RPP Admin CMS</div>
            <div className="text-[11px] text-amber-300 truncate">{data.user.role}</div>
          </div>
        </div>

        <nav className="p-2 flex lg:flex-col gap-1 overflow-x-auto flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  tab === item.key
                    ? "bg-[#FF6B00] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6">
        {toast && (
          <div className="fixed bottom-4 right-4 z-50 bg-[#0B2241] text-white text-xs font-bold px-4 py-3 rounded-lg shadow-xl border-l-4 border-[#FF6B00]">
            {toast}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-extrabold text-[#0B2241]">
              Welcome, {data.user.name}
            </h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Published Banners", val: data.stats.banners },
                { label: "Verified Leaders", val: data.stats.leaders },
                { label: "News & Press", val: data.stats.news },
                { label: "Events", val: data.stats.events },
                { label: "Gallery Items", val: data.stats.gallery },
                { label: "Membership Apps", val: data.stats.memberships },
                { label: "Pending Approvals", val: data.stats.pendingMemberships },
                { label: "Contact Enquiries", val: data.stats.enquiries },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs"
                >
                  <div className="text-xs font-semibold text-slate-500">{s.label}</div>
                  <div className="text-2xl font-extrabold text-[#0B2241] mt-1">
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BANNERS */}
        {tab === "banners" && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Homepage Hero Banners</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("banner", "create", bannerForm, "Banner added!");
                setBannerForm({ ...bannerForm, title_en: "", title_hi: "", subtitle_en: "", subtitle_hi: "" });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Title (English)"
                  value={bannerForm.title_en}
                  onChange={(e) => setBannerForm({ ...bannerForm, title_en: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
                <input
                  required
                  placeholder="Title (Hindi)"
                  value={bannerForm.title_hi}
                  onChange={(e) => setBannerForm({ ...bannerForm, title_hi: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
                <input
                  placeholder="Subtitle (English)"
                  value={bannerForm.subtitle_en}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle_en: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
                <input
                  placeholder="Subtitle (Hindi)"
                  value={bannerForm.subtitle_hi}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle_hi: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
                <input
                  placeholder="Image URL"
                  value={bannerForm.image_url}
                  onChange={(e) => setBannerForm({ ...bannerForm, image_url: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
                <label className="flex items-center gap-2 text-xs font-bold text-[#0B2241] cursor-pointer">
                  <Upload className="w-4 h-4 text-[#FF6B00]" />
                  <span>Upload Banner Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e, (url) => setBannerForm((b) => ({ ...b, image_url: url })))
                    }
                  />
                </label>
              </div>
              <button type="submit" className="bg-[#0B2241] text-white text-xs font-bold px-5 py-2.5 rounded-md">
                Add Banner
              </button>
            </form>

            <div className="space-y-3">
              {data.banners.map((b) => (
                <div
                  key={String(b.id)}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(b.title_en)}</div>
                    <div className="text-xs text-slate-500">{String(b.image_url)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => mutate("banner", "delete", { id: b.id }, "Banner deleted")}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LEADERS */}
        {tab === "leaders" && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Leadership & Organizational Appointments</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("leader", "create", leaderForm, "Leader added!");
                setLeaderForm({ ...leaderForm, name_en: "", name_hi: "", designation_en: "", designation_hi: "" });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Full Name (English)" value={leaderForm.name_en} onChange={(e) => setLeaderForm({ ...leaderForm, name_en: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Full Name (Hindi)" value={leaderForm.name_hi} onChange={(e) => setLeaderForm({ ...leaderForm, name_hi: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Designation (English)" value={leaderForm.designation_en} onChange={(e) => setLeaderForm({ ...leaderForm, designation_en: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Designation (Hindi)" value={leaderForm.designation_hi} onChange={(e) => setLeaderForm({ ...leaderForm, designation_hi: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <select value={leaderForm.category} onChange={(e) => setLeaderForm({ ...leaderForm, category: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white">
                  <option value="national_president">National President</option>
                  <option value="national_office_bearer">National Office Bearer</option>
                  <option value="state_president">State President</option>
                  <option value="organizational_leader">Organizational Leader</option>
                </select>
                <select value={leaderForm.level} onChange={(e) => setLeaderForm({ ...leaderForm, level: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white">
                  <option value="national">National Level</option>
                  <option value="state">State Level</option>
                  <option value="district">District Level</option>
                  <option value="assembly">Assembly Level</option>
                  <option value="booth">Booth Level</option>
                </select>
                <input placeholder="State Name" value={leaderForm.state_name} onChange={(e) => setLeaderForm({ ...leaderForm, state_name: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="District Name" value={leaderForm.district_name} onChange={(e) => setLeaderForm({ ...leaderForm, district_name: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="Photo URL" value={leaderForm.photo_url} onChange={(e) => setLeaderForm({ ...leaderForm, photo_url: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <label className="flex items-center gap-2 text-xs font-bold text-[#0B2241] cursor-pointer">
                  <Upload className="w-4 h-4 text-[#FF6B00]" />
                  <span>Upload Portrait Photo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setLeaderForm((l) => ({ ...l, photo_url: url })))} />
                </label>
              </div>
              <textarea placeholder="Biography (English)" rows={2} value={leaderForm.bio_en} onChange={(e) => setLeaderForm({ ...leaderForm, bio_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
              <button type="submit" className="bg-[#0B2241] text-white text-xs font-bold px-5 py-2.5 rounded-md">
                Publish Verified Leader
              </button>
            </form>

            <div className="space-y-2">
              {data.leaders.map((l) => (
                <div key={String(l.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(l.name_en)} ({String(l.name_hi)})</div>
                    <div className="text-xs text-[#C8102E]">{String(l.designation_en)} • {String(l.level)}</div>
                  </div>
                  <button type="button" onClick={() => mutate("leader", "delete", { id: l.id }, "Deleted")} className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEWS & PRESS */}
        {tab === "news" && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B2241]">News, Press Releases & Publications</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("news", "create", newsForm, "Article published!");
                setNewsForm({ ...newsForm, title_en: "", title_hi: "", summary_en: "", content_en: "" });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select value={newsForm.type} onChange={(e) => setNewsForm({ ...newsForm, type: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white">
                  <option value="press_release">Press Release</option>
                  <option value="latest_news">Latest News</option>
                  <option value="announcement">Party Announcement</option>
                  <option value="speech">Speech</option>
                  <option value="interview">Interview</option>
                  <option value="media_coverage">Press & Media Coverage</option>
                  <option value="publication">Party Publication</option>
                  <option value="statement">Official Statement</option>
                </select>
                <input type="date" value={newsForm.published_date} onChange={(e) => setNewsForm({ ...newsForm, published_date: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Title (English)" value={newsForm.title_en} onChange={(e) => setNewsForm({ ...newsForm, title_en: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="Title (Hindi)" value={newsForm.title_hi} onChange={(e) => setNewsForm({ ...newsForm, title_hi: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="Image URL" value={newsForm.image_url} onChange={(e) => setNewsForm({ ...newsForm, image_url: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <label className="flex items-center gap-2 text-xs font-bold text-[#0B2241] cursor-pointer">
                  <Upload className="w-4 h-4 text-[#FF6B00]" />
                  <span>Upload Cover Image</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setNewsForm((n) => ({ ...n, image_url: url })))} />
                </label>
              </div>
              <input placeholder="Short Summary (English)" value={newsForm.summary_en} onChange={(e) => setNewsForm({ ...newsForm, summary_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
              <textarea placeholder="Full Content (English)" rows={4} value={newsForm.content_en} onChange={(e) => setNewsForm({ ...newsForm, content_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
              <button type="submit" className="bg-[#C8102E] text-white text-xs font-bold px-5 py-2.5 rounded-md">
                Publish Article
              </button>
            </form>

            <div className="space-y-2">
              {data.news.map((n) => (
                <div key={String(n.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(n.title_en)}</div>
                    <div className="text-xs text-slate-500">{String(n.type)} • {String(n.published_date)}</div>
                  </div>
                  <button type="button" onClick={() => mutate("news", "delete", { id: n.id }, "Deleted")} className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EVENTS */}
        {tab === "events" && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Events & Programmes</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("event", "create", eventForm, "Event created!");
                setEventForm({ ...eventForm, title_en: "", title_hi: "", venue_en: "", description_en: "" });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white">
                  <option value="national_conference">National Conference</option>
                  <option value="state_meeting">State-Level Meeting</option>
                  <option value="district_meeting">District-Level Meeting</option>
                  <option value="public_programme">Public Programme</option>
                  <option value="organizational_activity">Organizational Activity</option>
                </select>
                <input type="date" value={eventForm.event_date} onChange={(e) => setEventForm({ ...eventForm, event_date: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Event Title (English)" value={eventForm.title_en} onChange={(e) => setEventForm({ ...eventForm, title_en: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="Event Title (Hindi)" value={eventForm.title_hi} onChange={(e) => setEventForm({ ...eventForm, title_hi: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Venue (English)" value={eventForm.venue_en} onChange={(e) => setEventForm({ ...eventForm, venue_en: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="Time (e.g. 11:00 AM)" value={eventForm.event_time} onChange={(e) => setEventForm({ ...eventForm, event_time: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
              </div>
              <textarea placeholder="Description" rows={3} value={eventForm.description_en} onChange={(e) => setEventForm({ ...eventForm, description_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
              <button type="submit" className="bg-[#138808] text-white text-xs font-bold px-5 py-2.5 rounded-md">
                Create Event
              </button>
            </form>

            <div className="space-y-2">
              {data.events.map((ev) => (
                <div key={String(ev.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(ev.title_en)}</div>
                    <div className="text-xs text-slate-500">{String(ev.event_date)} • {String(ev.venue_en)}</div>
                  </div>
                  <button type="button" onClick={() => mutate("event", "delete", { id: ev.id }, "Deleted")} className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {tab === "gallery" && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Photo & Video Gallery</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("gallery", "create", galleryForm, "Gallery item added!");
                setGalleryForm({ ...galleryForm, title_en: "", title_hi: "", media_url: "" });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select value={galleryForm.media_type} onChange={(e) => setGalleryForm({ ...galleryForm, media_type: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white">
                  <option value="photo">Photo</option>
                  <option value="video">Video</option>
                </select>
                <input type="date" value={galleryForm.event_date} onChange={(e) => setGalleryForm({ ...galleryForm, event_date: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Title (English)" value={galleryForm.title_en} onChange={(e) => setGalleryForm({ ...galleryForm, title_en: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input placeholder="Title (Hindi)" value={galleryForm.title_hi} onChange={(e) => setGalleryForm({ ...galleryForm, title_hi: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <input required placeholder="Image/Video URL" value={galleryForm.media_url} onChange={(e) => setGalleryForm({ ...galleryForm, media_url: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-md text-sm" />
                <label className="flex items-center gap-2 text-xs font-bold text-[#0B2241] cursor-pointer">
                  <Upload className="w-4 h-4 text-[#FF6B00]" />
                  <span>Upload Photo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setGalleryForm((g) => ({ ...g, media_url: url })))} />
                </label>
              </div>
              <button type="submit" className="bg-[#0B2241] text-white text-xs font-bold px-5 py-2.5 rounded-md">
                Add to Gallery
              </button>
            </form>
            <div className="space-y-2">
              {data.gallery.map((g) => (
                <div key={String(g.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(g.title_en)}</div>
                    <div className="text-xs text-slate-500">{String(g.media_type)} • {String(g.media_url)}</div>
                  </div>
                  <button type="button" onClick={() => mutate("gallery", "delete", { id: g.id }, "Deleted")} className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEMBERSHIPS */}
        {tab === "memberships" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#0B2241]">Membership Applications</h2>
              <select value={memberFilter} onChange={(e) => setMemberFilter(e.target.value)} className="px-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs font-semibold">
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="p-3">App No</th>
                    <th className="p-3">Applicant</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Tier</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredMembers.map((m) => (
                    <tr key={String(m.id)}>
                      <td className="p-3 font-mono font-bold">{String(m.application_no)}</td>
                      <td className="p-3">
                        <div className="font-bold text-[#0B2241]">{String(m.full_name)}</div>
                        <div className="text-slate-500">{String(m.mobile)}</div>
                      </td>
                      <td className="p-3">{String(m.district)}, {String(m.state)}</td>
                      <td className="p-3 capitalize">{String(m.category)} (₹{String(m.fee_amount)})</td>
                      <td className="p-3 font-bold uppercase">{String(m.status)}</td>
                      <td className="p-3 flex items-center gap-1.5">
                        <button type="button" onClick={() => mutate("membership", "update", { id: m.id, status: "approved", admin_notes: "Verified by Admin" }, "Approved!")} className="p-1.5 bg-green-100 text-[#138808] rounded hover:bg-green-200" title="Approve">
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => mutate("membership", "update", { id: m.id, status: "rejected", admin_notes: "Rejected by Admin" }, "Rejected")} className="p-1.5 bg-red-100 text-red-700 rounded hover:bg-red-200" title="Reject">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredMembers.length === 0 && (
                    <tr><td colSpan={6} className="p-6 text-center text-slate-500">No applications found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Contact Enquiries</h2>
            <div className="space-y-3">
              {data.enquiries.map((q) => (
                <div key={String(q.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-[#0B2241]">{String(q.subject)}</div>
                    <div className="text-xs text-slate-600">{String(q.name)} • {String(q.phone)} • {String(q.email)}</div>
                    <p className="text-xs text-slate-700">{String(q.message)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => mutate("enquiry", "update", { id: q.id, status: "resolved" }, "Marked resolved")}
                    className="px-3 py-1.5 rounded bg-slate-100 hover:bg-green-100 text-xs font-bold text-[#0B2241] shrink-0"
                  >
                    Status: {String(q.status)} (Mark Resolved)
                  </button>
                </div>
              ))}
              {data.enquiries.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">No enquiries yet.</div>
              )}
            </div>
          </div>
        )}

        {/* STATES */}
        {tab === "states" && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B2241]">States & Union Territories ({data.states.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.states.map((s) => (
                <div key={String(s.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(s.name_en)} ({String(s.name_hi)})</div>
                    <div className="text-xs text-slate-500">Status: {String(s.status)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      mutate(
                        "state",
                        "update",
                        {
                          id: s.id,
                          office_address: s.office_address,
                          contact_phone: s.contact_phone,
                          contact_email: s.contact_email,
                          status: s.status === "active" ? "pending_setup" : "active",
                        },
                        "State status updated!"
                      )
                    }
                    className="px-3 py-1.5 rounded bg-slate-100 hover:bg-orange-100 text-xs font-bold text-[#0B2241]"
                  >
                    Toggle Active
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGES */}
        {tab === "pages" && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Wing & Council Pages</h2>
            {data.pages.map((p) => (
              <div key={String(p.slug)} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <div className="font-bold text-sm text-[#0B2241]">{String(p.title_en)} / {String(p.title_hi)}</div>
                <p className="text-xs text-slate-600">{String(p.content_en)}</p>
              </div>
            ))}
          </div>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Social Media Links, Contact & Constitution PDF</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                mutate("settings", "update", settingsForm, "Settings saved!");
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "official_email", label: "Official Email" },
                  { key: "official_phone", label: "Official Phone" },
                  { key: "facebook_url", label: "Facebook URL" },
                  { key: "twitter_url", label: "X (Twitter) URL" },
                  { key: "instagram_url", label: "Instagram URL" },
                  { key: "youtube_url", label: "YouTube URL" },
                  { key: "maps_embed_url", label: "Google Maps Embed URL" },
                  { key: "constitution_pdf_url", label: "Approved Constitution PDF URL" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{f.label}</label>
                    <input
                      value={settingsForm[f.key] || ""}
                      onChange={(e) => setSettingsForm({ ...settingsForm, [f.key]: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                    />
                  </div>
                ))}
              </div>
              <button type="submit" className="bg-[#0B2241] text-white text-xs font-bold px-5 py-2.5 rounded-md">
                Save Settings
              </button>
            </form>
          </div>
        )}

        {/* LOGS & BACKUP */}
        {tab === "logs" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#0B2241]">Activity Logs & Database Backup</h2>
              {data.user.role === "super_admin" && (
                <a
                  href="/api/admin/backup"
                  className="bg-[#138808] text-white text-xs font-bold px-4 py-2.5 rounded-md"
                >
                  Download SQLite Backup (.db)
                </a>
              )}
            </div>
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="p-3">Time</th>
                    <th className="p-3">User</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Entity</th>
                    <th className="p-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.logs.map((log) => (
                    <tr key={String(log.id)}>
                      <td className="p-3 text-slate-500">{String(log.created_at)}</td>
                      <td className="p-3 font-semibold">{String(log.user_email)}</td>
                      <td className="p-3 font-bold text-[#0B2241]">{String(log.action)}</td>
                      <td className="p-3">{String(log.entity_type)}</td>
                      <td className="p-3 text-slate-600">{String(log.details)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


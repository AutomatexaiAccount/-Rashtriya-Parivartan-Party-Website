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
  Search,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ShieldCheck,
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
  | "logs"
  | "admins";

interface AdminPayload {
  user: { id: number; email: string; name: string; role: string };
  backend?: string;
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

interface ConfirmDialogState {
  title: string;
  message: string;
  confirmLabel: string;
  variant: "primary" | "danger" | "success";
  onConfirm: () => Promise<void>;
}

interface ResultDialogState {
  type: "success" | "error";
  title: string;
  message: string;
}

export function AdminDashboardClient() {
  const router = useRouter();
  const [data, setData] = useState<AdminPayload | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [memberFilter, setMemberFilter] = useState("all");

  // Professional Confirmation & Result Modals
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const [confirmBusy, setConfirmBusy] = useState(false);
  const [resultDialog, setResultDialog] = useState<ResultDialogState | null>(null);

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

  const [adminUsers, setAdminUsers] = useState<Array<{ id: number; email: string; name: string; role: string; created_at?: string }>>([]);
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", password: "", role: "editor" });

  const loadAdminUsers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const json = await res.json();
        setAdminUsers(json.users || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (tab === "admins") {
      loadAdminUsers();
    }
  }, [tab, loadAdminUsers]);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAdmin),
      });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || "Failed to create admin.");
        return;
      }
      setNewAdmin({ name: "", email: "", password: "", role: "editor" });
      await loadAdminUsers();
      alert(`Admin account created for ${json.user?.email}!`);
    } catch {
      alert("Network error creating admin.");
    }
  };

  const handleDeleteAdmin = async (id: number, email: string) => {
    if (!confirm(`Remove admin account "${email}"?`)) return;
    try {
      const res = await fetch(`/api/admin/users?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || "Failed to delete admin.");
        return;
      }
      await loadAdminUsers();
    } catch {
      alert("Network error deleting admin.");
    }
  };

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

  const loadData = useCallback(
    async (isManual = false) => {
      if (isManual) setRefreshing(true);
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
        setRefreshing(false);
      }
    },
    [router]
  );

  useEffect(() => {
    loadData();
  }, [loadData]);

  const askConfirm = (opts: ConfirmDialogState) => {
    setConfirmDialog(opts);
  };

  const executeConfirm = async () => {
    if (!confirmDialog) return;
    setConfirmBusy(true);
    try {
      await confirmDialog.onConfirm();
      setConfirmDialog(null);
    } finally {
      setConfirmBusy(false);
    }
  };

  const mutate = async (
    entity: string,
    action: "create" | "update" | "delete",
    payload: Record<string, unknown>,
    successTitle: string,
    successMessage: string
  ) => {
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, action, payload }),
    });
    if (res.ok) {
      await loadData();
      setResultDialog({
        type: "success",
        title: successTitle,
        message: successMessage,
      });
    } else {
      const err = await res.json();
      setResultDialog({
        type: "error",
        title: "Action Failed",
        message: err.error || "Something went wrong. Please try again.",
      });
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
      setResultDialog({
        type: "success",
        title: "Uploaded!",
        message: "Media file uploaded and ready to publish.",
      });
    } else {
      setResultDialog({
        type: "error",
        title: "Upload Failed",
        message: json.error || "Could not upload file.",
      });
    }
  };

  const handleLogout = () => {
    askConfirm({
      title: "Sign Out?",
      message: "Are you sure you want to sign out of the RPP Admin Portal?",
      confirmLabel: "Yes, Sign Out",
      variant: "danger",
      onConfirm: async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.push("/admin/login");
      },
    });
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#061224] via-[#0B2241] to-[#081A33] text-white px-4">
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-24 h-24 rounded-full border-4 border-t-[#FF6B00] border-r-white/80 border-b-[#138808] border-l-white/20 animate-spin" />
          <div className="absolute w-16 h-16 rounded-full bg-white p-1.5 shadow-xl">
            <img
              src="/images/party-logo.png"
              alt="RPP Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-center">
          राष्ट्रीय परिवर्तन पार्टी{" "}
          <span className="text-[#FF6B00]">(अखंड भारत)</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 font-medium">
          Loading RPP CMS Dashboard...
        </p>
        <div className="mt-5 w-48 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-[#FF6B00] via-white to-[#138808] rounded-full animate-pulse" />
        </div>
      </div>
    );
  }

  const navItems: Array<{ key: Tab; label: string; subtitle: string; icon: React.ElementType }> = [
    { key: "overview", label: "Dashboard", subtitle: "Overview of party portal metrics & quick actions", icon: LayoutDashboard },
    { key: "banners", label: "Hero Banners", subtitle: "Manage homepage slider banners and call-to-action links", icon: ImageIcon },
    { key: "leaders", label: "Leadership", subtitle: "Add and manage verified national, state & district leaders", icon: Users },
    { key: "news", label: "News & Press", subtitle: "Publish press releases, speeches, news, and publications", icon: Newspaper },
    { key: "events", label: "Events", subtitle: "Create and manage upcoming and past party events", icon: Calendar },
    { key: "gallery", label: "Photo & Video", subtitle: "Upload official event photos and video links", icon: Camera },
    { key: "memberships", label: "Memberships", subtitle: "Review and approve or reject membership applications", icon: UserCheck },
    { key: "enquiries", label: "Enquiries", subtitle: "Track and resolve contact enquiries from citizens", icon: Mail },
    { key: "states", label: "States & Units", subtitle: "Activate or update state and union territory units", icon: MapPin },
    { key: "pages", label: "Wing Pages", subtitle: "View council and wing pages", icon: FileText },
    { key: "settings", label: "Social & Settings", subtitle: "Configure official email, phone, social links & PDF", icon: Settings },
    { key: "logs", label: "Logs & Backup", subtitle: "Audit trail of all admin actions", icon: Database },
    ...(data?.user?.role === "super_admin"
      ? [{ key: "admins" as Tab, label: "Manage Admins", subtitle: "Create or remove CMS admin & editor accounts", icon: ShieldCheck }]
      : []),
  ].filter((t) => {
    const role = data?.user?.role || "super_admin";
    if (role === "super_admin") return true;
    if (role === "moderator") {
      return ["overview", "memberships", "enquiries"].includes(t.key);
    }
    if (role === "editor") {
      return ["overview", "banners", "leaders", "news", "events", "gallery", "pages"].includes(t.key);
    }
    return true;
  }) as Array<{ key: Tab; label: string; subtitle: string; icon: React.ElementType }>;

  const activeNav = navItems.find((n) => n.key === tab) || navItems[0];
  const q = searchQuery.trim().toLowerCase();
  const matchesSearch = (obj: Record<string, unknown>) =>
    !q || JSON.stringify(obj).toLowerCase().includes(q);

  const filteredMembers = data.memberships.filter(
    (m) => (memberFilter === "all" ? true : m.status === memberFilter) && matchesSearch(m)
  );

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#0B2241] text-white shrink-0 flex flex-col shadow-xl">
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full bg-white overflow-hidden shrink-0 ring-2 ring-[#FF6B00]">
            <Image src="/images/party-logo.png" alt="Logo" fill className="object-contain p-0.5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold tracking-tight truncate">RPP Admin CMS</div>
            <div className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider truncate">
              {data.user.role.replace("_", " ")}
            </div>
          </div>
        </div>

        <nav className="p-2.5 flex lg:flex-col gap-1 overflow-x-auto flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setTab(item.key);
                  setSearchQuery("");
                }}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  tab === item.key
                    ? "bg-[#FF6B00] text-white shadow-md"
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
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-[#C8102E] hover:bg-red-700 text-xs font-semibold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sticky top-0 z-20">
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#0B2241]">
              {activeNav.label}
            </h1>
            <p className="text-xs text-slate-500">{activeNav.subtitle}</p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search in tab..."
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#FF6B00] w-44 sm:w-56"
              />
            </div>

            <button
              type="button"
              onClick={() => loadData(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>

            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              {data.backend === "supabase" ? "Supabase Live" : "SQLite Local"}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6">
          {/* OVERVIEW */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Published Banners", val: data.stats.banners, target: "banners" as Tab, color: "border-t-[#FF6B00]" },
                  { label: "Verified Leaders", val: data.stats.leaders, target: "leaders" as Tab, color: "border-t-[#0B2241]" },
                  { label: "News & Press", val: data.stats.news, target: "news" as Tab, color: "border-t-[#C8102E]" },
                  { label: "Events", val: data.stats.events, target: "events" as Tab, color: "border-t-[#138808]" },
                  { label: "Gallery Items", val: data.stats.gallery, target: "gallery" as Tab, color: "border-t-[#FF6B00]" },
                  { label: "Membership Apps", val: data.stats.memberships, target: "memberships" as Tab, color: "border-t-[#0B2241]" },
                  { label: "Pending Approvals", val: data.stats.pendingMemberships, target: "memberships" as Tab, color: "border-t-[#C8102E]" },
                  { label: "Contact Enquiries", val: data.stats.enquiries, target: "enquiries" as Tab, color: "border-t-[#138808]" },
                ].map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setTab(s.target)}
                    className={`text-left bg-white border border-slate-200 border-t-4 ${s.color} rounded-xl p-5 shadow-xs hover:shadow-md transition-shadow`}
                  >
                    <div className="text-xs font-semibold text-slate-500">{s.label}</div>
                    <div className="text-2xl font-extrabold text-[#0B2241] mt-1">{s.val}</div>
                  </button>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <h2 className="text-sm font-extrabold text-[#0B2241]">Quick Actions</h2>
                <div className="flex flex-wrap gap-2.5">
                  <button type="button" onClick={() => setTab("news")} className="px-4 py-2 rounded-lg bg-[#C8102E] text-white text-xs font-bold hover:bg-red-700">
                    + Publish News / Speech
                  </button>
                  <button type="button" onClick={() => setTab("leaders")} className="px-4 py-2 rounded-lg bg-[#0B2241] text-white text-xs font-bold hover:bg-[#13315C]">
                    + Add Leader / Office Bearer
                  </button>
                  <button type="button" onClick={() => setTab("events")} className="px-4 py-2 rounded-lg bg-[#138808] text-white text-xs font-bold hover:bg-green-800">
                    + Create Event
                  </button>
                  <button type="button" onClick={() => setTab("memberships")} className="px-4 py-2 rounded-lg bg-[#FF6B00] text-white text-xs font-bold hover:bg-[#e05e00]">
                    Review Membership Applications ({data.stats.pendingMemberships})
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* BANNERS */}
          {tab === "banners" && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askConfirm({
                    title: "Publish Hero Banner?",
                    message: `Add "${bannerForm.title_en}" to the homepage banner slider?`,
                    confirmLabel: "Yes, Publish Banner",
                    variant: "primary",
                    onConfirm: async () => {
                      await mutate("banner", "create", bannerForm, "Published!", "Hero banner has been saved and published.");
                      setBannerForm({ ...bannerForm, title_en: "", title_hi: "", subtitle_en: "", subtitle_hi: "" });
                    },
                  });
                }}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <h2 className="text-sm font-extrabold text-[#0B2241]">Add New Hero Banner</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Banner Title (English) *</label>
                    <input required value={bannerForm.title_en} onChange={(e) => setBannerForm({ ...bannerForm, title_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Banner Title (Hindi) *</label>
                    <input required value={bannerForm.title_hi} onChange={(e) => setBannerForm({ ...bannerForm, title_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Subtitle (English)</label>
                    <input value={bannerForm.subtitle_en} onChange={(e) => setBannerForm({ ...bannerForm, subtitle_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Subtitle (Hindi)</label>
                    <input value={bannerForm.subtitle_hi} onChange={(e) => setBannerForm({ ...bannerForm, subtitle_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Banner Image URL</label>
                    <input value={bannerForm.image_url} onChange={(e) => setBannerForm({ ...bannerForm, image_url: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg text-xs font-bold text-[#0B2241] cursor-pointer hover:bg-orange-100">
                      <Upload className="w-4 h-4 text-[#FF6B00]" />
                      <span>Upload Banner Image</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setBannerForm((b) => ({ ...b, image_url: url })))} />
                    </label>
                  </div>
                </div>
                <button type="submit" className="bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                  Add Banner
                </button>
              </form>

              <div className="space-y-3">
                {data.banners.filter(matchesSearch).map((b) => (
                  <div key={String(b.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 shadow-xs">
                    <div>
                      <div className="font-bold text-sm text-[#0B2241]">{String(b.title_en)}</div>
                      <div className="text-xs text-slate-500 truncate max-w-lg">{String(b.image_url)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        askConfirm({
                          title: "Delete Banner?",
                          message: `Are you sure you want to delete "${String(b.title_en)}"?`,
                          confirmLabel: "Yes, Delete",
                          variant: "danger",
                          onConfirm: () => mutate("banner", "delete", { id: b.id }, "Deleted!", "Banner has been removed."),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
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
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askConfirm({
                    title: "Publish Verified Leader?",
                    message: `Publish "${leaderForm.name_en}" (${leaderForm.designation_en}) to the Leadership Directory?`,
                    confirmLabel: "Yes, Publish Leader",
                    variant: "primary",
                    onConfirm: async () => {
                      await mutate("leader", "create", leaderForm, "Published!", "Leader profile has been saved.");
                      setLeaderForm({ ...leaderForm, name_en: "", name_hi: "", designation_en: "", designation_hi: "", bio_en: "" });
                    },
                  });
                }}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <h2 className="text-sm font-extrabold text-[#0B2241]">Add Verified Leader / Office Bearer</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Full Name (English) *</label>
                    <input required value={leaderForm.name_en} onChange={(e) => setLeaderForm({ ...leaderForm, name_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Full Name (Hindi) *</label>
                    <input required value={leaderForm.name_hi} onChange={(e) => setLeaderForm({ ...leaderForm, name_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Designation (English) *</label>
                    <input required value={leaderForm.designation_en} onChange={(e) => setLeaderForm({ ...leaderForm, designation_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Designation (Hindi) *</label>
                    <input required value={leaderForm.designation_hi} onChange={(e) => setLeaderForm({ ...leaderForm, designation_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Category</label>
                    <select value={leaderForm.category} onChange={(e) => setLeaderForm({ ...leaderForm, category: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value="national_president">National President</option>
                      <option value="national_office_bearer">National Office Bearer</option>
                      <option value="state_president">State President</option>
                      <option value="organizational_leader">Organizational Leader</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Organization Tier</label>
                    <select value={leaderForm.level} onChange={(e) => setLeaderForm({ ...leaderForm, level: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value="national">National Level</option>
                      <option value="state">State Level</option>
                      <option value="district">District Level</option>
                      <option value="assembly">Assembly Level</option>
                      <option value="booth">Booth Level</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">State Name</label>
                    <input value={leaderForm.state_name} onChange={(e) => setLeaderForm({ ...leaderForm, state_name: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">District Name</label>
                    <input value={leaderForm.district_name} onChange={(e) => setLeaderForm({ ...leaderForm, district_name: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Portrait Photo URL</label>
                    <input value={leaderForm.photo_url} onChange={(e) => setLeaderForm({ ...leaderForm, photo_url: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg text-xs font-bold text-[#0B2241] cursor-pointer hover:bg-orange-100">
                      <Upload className="w-4 h-4 text-[#FF6B00]" />
                      <span>Upload Portrait Photo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setLeaderForm((l) => ({ ...l, photo_url: url })))} />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Biography (English)</label>
                  <textarea rows={2} value={leaderForm.bio_en} onChange={(e) => setLeaderForm({ ...leaderForm, bio_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                </div>
                <button type="submit" className="bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                  Publish Verified Leader
                </button>
              </form>

              <div className="space-y-2">
                {data.leaders.filter(matchesSearch).map((l) => (
                  <div key={String(l.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
                    <div>
                      <div className="font-bold text-sm text-[#0B2241]">{String(l.name_en)} ({String(l.name_hi)})</div>
                      <div className="text-xs text-[#C8102E]">{String(l.designation_en)} • {String(l.level)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        askConfirm({
                          title: "Delete Leader?",
                          message: `Remove "${String(l.name_en)}" from the Leadership Directory?`,
                          confirmLabel: "Yes, Delete",
                          variant: "danger",
                          onConfirm: () => mutate("leader", "delete", { id: l.id }, "Deleted!", "Leader profile has been removed."),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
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
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askConfirm({
                    title: "Publish Article?",
                    message: `Publish "${newsForm.title_en}" under ${newsForm.type.replace("_", " ")}?`,
                    confirmLabel: "Yes, Publish",
                    variant: "primary",
                    onConfirm: async () => {
                      await mutate("news", "create", newsForm, "Published!", "Article has been saved to the database.");
                      setNewsForm({ ...newsForm, title_en: "", title_hi: "", summary_en: "", content_en: "" });
                    },
                  });
                }}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <h2 className="text-sm font-extrabold text-[#0B2241]">Publish News / Press Release / Speech</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Category</label>
                    <select value={newsForm.type} onChange={(e) => setNewsForm({ ...newsForm, type: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value="press_release">Press Release</option>
                      <option value="latest_news">Latest News</option>
                      <option value="announcement">Party Announcement</option>
                      <option value="speech">Speech</option>
                      <option value="interview">Interview</option>
                      <option value="media_coverage">Press & Media Coverage</option>
                      <option value="publication">Party Publication</option>
                      <option value="statement">Official Statement</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Published Date</label>
                    <input type="date" value={newsForm.published_date} onChange={(e) => setNewsForm({ ...newsForm, published_date: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Title (English) *</label>
                    <input required value={newsForm.title_en} onChange={(e) => setNewsForm({ ...newsForm, title_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Title (Hindi)</label>
                    <input value={newsForm.title_hi} onChange={(e) => setNewsForm({ ...newsForm, title_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Cover Image URL</label>
                    <input value={newsForm.image_url} onChange={(e) => setNewsForm({ ...newsForm, image_url: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg text-xs font-bold text-[#0B2241] cursor-pointer hover:bg-orange-100">
                      <Upload className="w-4 h-4 text-[#FF6B00]" />
                      <span>Upload Cover Image</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setNewsForm((n) => ({ ...n, image_url: url })))} />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Short Summary (English)</label>
                  <input value={newsForm.summary_en} onChange={(e) => setNewsForm({ ...newsForm, summary_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Full Content (English)</label>
                  <textarea rows={4} value={newsForm.content_en} onChange={(e) => setNewsForm({ ...newsForm, content_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                </div>
                <button type="submit" className="bg-[#C8102E] hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                  Publish Article
                </button>
              </form>

              <div className="space-y-2">
                {data.news.filter(matchesSearch).map((n) => (
                  <div key={String(n.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
                    <div>
                      <div className="font-bold text-sm text-[#0B2241]">{String(n.title_en)}</div>
                      <div className="text-xs text-slate-500">{String(n.type)} • {String(n.published_date)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        askConfirm({
                          title: "Delete Article?",
                          message: `Delete "${String(n.title_en)}" permanently?`,
                          confirmLabel: "Yes, Delete",
                          variant: "danger",
                          onConfirm: () => mutate("news", "delete", { id: n.id }, "Deleted!", "Article has been removed."),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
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
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askConfirm({
                    title: "Create Event?",
                    message: `Publish event "${eventForm.title_en}" on ${eventForm.event_date}?`,
                    confirmLabel: "Yes, Create Event",
                    variant: "success",
                    onConfirm: async () => {
                      await mutate("event", "create", eventForm, "Created!", "Event has been saved and published.");
                      setEventForm({ ...eventForm, title_en: "", title_hi: "", venue_en: "", description_en: "" });
                    },
                  });
                }}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <h2 className="text-sm font-extrabold text-[#0B2241]">Schedule New Event</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event Category</label>
                    <select value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value="national_conference">National Conference</option>
                      <option value="state_meeting">State-Level Meeting</option>
                      <option value="district_meeting">District-Level Meeting</option>
                      <option value="public_programme">Public Programme</option>
                      <option value="organizational_activity">Organizational Activity</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event Date</label>
                    <input type="date" value={eventForm.event_date} onChange={(e) => setEventForm({ ...eventForm, event_date: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event Title (English) *</label>
                    <input required value={eventForm.title_en} onChange={(e) => setEventForm({ ...eventForm, title_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event Title (Hindi)</label>
                    <input value={eventForm.title_hi} onChange={(e) => setEventForm({ ...eventForm, title_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Venue *</label>
                    <input required value={eventForm.venue_en} onChange={(e) => setEventForm({ ...eventForm, venue_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Time</label>
                    <input value={eventForm.event_time} onChange={(e) => setEventForm({ ...eventForm, event_time: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Description</label>
                  <textarea rows={3} value={eventForm.description_en} onChange={(e) => setEventForm({ ...eventForm, description_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                </div>
                <button type="submit" className="bg-[#138808] hover:bg-green-800 text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                  Create Event
                </button>
              </form>

              <div className="space-y-2">
                {data.events.filter(matchesSearch).map((ev) => (
                  <div key={String(ev.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
                    <div>
                      <div className="font-bold text-sm text-[#0B2241]">{String(ev.title_en)}</div>
                      <div className="text-xs text-slate-500">{String(ev.event_date)} • {String(ev.venue_en)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        askConfirm({
                          title: "Delete Event?",
                          message: `Remove "${String(ev.title_en)}" from events?`,
                          confirmLabel: "Yes, Delete",
                          variant: "danger",
                          onConfirm: () => mutate("event", "delete", { id: ev.id }, "Deleted!", "Event has been removed."),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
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
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askConfirm({
                    title: "Add to Gallery?",
                    message: `Publish "${galleryForm.title_en}" to the ${galleryForm.media_type} gallery?`,
                    confirmLabel: "Yes, Add Item",
                    variant: "primary",
                    onConfirm: async () => {
                      await mutate("gallery", "create", galleryForm, "Added!", "Media item added to gallery.");
                      setGalleryForm({ ...galleryForm, title_en: "", title_hi: "", media_url: "" });
                    },
                  });
                }}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <h2 className="text-sm font-extrabold text-[#0B2241]">Add Photo or Video</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Media Type</label>
                    <select value={galleryForm.media_type} onChange={(e) => setGalleryForm({ ...galleryForm, media_type: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value="photo">Photo</option>
                      <option value="video">Video</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event Date</label>
                    <input type="date" value={galleryForm.event_date} onChange={(e) => setGalleryForm({ ...galleryForm, event_date: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Title (English) *</label>
                    <input required value={galleryForm.title_en} onChange={(e) => setGalleryForm({ ...galleryForm, title_en: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Title (Hindi)</label>
                    <input value={galleryForm.title_hi} onChange={(e) => setGalleryForm({ ...galleryForm, title_hi: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Image / Video URL *</label>
                    <input required value={galleryForm.media_url} onChange={(e) => setGalleryForm({ ...galleryForm, media_url: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg text-xs font-bold text-[#0B2241] cursor-pointer hover:bg-orange-100">
                      <Upload className="w-4 h-4 text-[#FF6B00]" />
                      <span>Upload Photo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => setGalleryForm((g) => ({ ...g, media_url: url })))} />
                    </label>
                  </div>
                </div>
                <button type="submit" className="bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                  Add to Gallery
                </button>
              </form>
              <div className="space-y-2">
                {data.gallery.filter(matchesSearch).map((g) => (
                  <div key={String(g.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
                    <div>
                      <div className="font-bold text-sm text-[#0B2241]">{String(g.title_en)}</div>
                      <div className="text-xs text-slate-500">{String(g.media_type)} • {String(g.media_url)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        askConfirm({
                          title: "Delete Gallery Item?",
                          message: `Remove "${String(g.title_en)}" from gallery?`,
                          confirmLabel: "Yes, Delete",
                          variant: "danger",
                          onConfirm: () => mutate("gallery", "delete", { id: g.id }, "Deleted!", "Gallery item removed."),
                        })
                      }
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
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
                <span className="text-xs font-bold text-slate-600">
                  Showing {filteredMembers.length} applications
                </span>
                <select value={memberFilter} onChange={(e) => setMemberFilter(e.target.value)} className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold">
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-xs">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="p-3.5">App No</th>
                      <th className="p-3.5">Applicant</th>
                      <th className="p-3.5">Location</th>
                      <th className="p-3.5">Tier</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMembers.map((m) => (
                      <tr key={String(m.id)} className="hover:bg-slate-50/70">
                        <td className="p-3.5 font-mono font-bold text-[#0B2241]">{String(m.application_no)}</td>
                        <td className="p-3.5">
                          <div className="font-bold text-[#0B2241]">{String(m.full_name)}</div>
                          <div className="text-slate-500">{String(m.mobile)}</div>
                        </td>
                        <td className="p-3.5">{String(m.district)}, {String(m.state)}</td>
                        <td className="p-3.5 capitalize">{String(m.category)} (₹{String(m.fee_amount)})</td>
                        <td className="p-3.5">
                          <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                            m.status === "approved"
                              ? "bg-green-100 text-[#138808]"
                              : m.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-800"
                          }`}>
                            {String(m.status)}
                          </span>
                        </td>
                        <td className="p-3.5 flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={m.status === "approved"}
                            onClick={() =>
                              askConfirm({
                                title: "Approve Membership?",
                                message: `Approve ${String(m.full_name)} (${String(m.application_no)})?`,
                                confirmLabel: "Yes, Approve",
                                variant: "success",
                                onConfirm: () =>
                                  mutate("membership", "update", { id: m.id, status: "approved", admin_notes: "Verified by Admin" }, "Approved!", "Membership application has been approved."),
                              })
                            }
                            className={`p-1.5 rounded-lg ${
                              m.status === "approved"
                                ? "bg-slate-100 text-slate-400 cursor-not-allowed opacity-50"
                                : "bg-green-100 text-[#138808] hover:bg-green-200 cursor-pointer"
                            }`}
                            title={m.status === "approved" ? "Already Approved" : "Approve"}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              askConfirm({
                                title: "Reject Membership?",
                                message: `Reject ${String(m.full_name)} (${String(m.application_no)})?`,
                                confirmLabel: "Yes, Reject",
                                variant: "danger",
                                onConfirm: () =>
                                  mutate("membership", "update", { id: m.id, status: "rejected", admin_notes: "Rejected by Admin" }, "Updated!", "Membership application marked as rejected."),
                              })
                            }
                            className="p-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                            title="Reject"
                          >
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
            <div className="space-y-3">
              {data.enquiries.filter(matchesSearch).map((q) => (
                <div key={String(q.id)} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-[#0B2241]">{String(q.subject)}</div>
                    <div className="text-xs text-slate-600">{String(q.name)} • {String(q.phone)} • {String(q.email)}</div>
                    <p className="text-xs text-slate-700">{String(q.message)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      askConfirm({
                        title: "Mark Enquiry Resolved?",
                        message: `Mark enquiry from "${String(q.name)}" as resolved?`,
                        confirmLabel: "Yes, Resolve",
                        variant: "success",
                        onConfirm: () => mutate("enquiry", "update", { id: q.id, status: "resolved" }, "Resolved!", "Enquiry status updated to resolved."),
                      })
                    }
                    className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-green-100 text-xs font-bold text-[#0B2241] shrink-0"
                  >
                    Status: {String(q.status)} (Mark Resolved)
                  </button>
                </div>
              ))}
              {data.enquiries.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">No enquiries yet.</div>
              )}
            </div>
          )}

          {/* STATES */}
          {tab === "states" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.states.filter(matchesSearch).map((s) => (
                <div key={String(s.id)} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
                  <div>
                    <div className="font-bold text-sm text-[#0B2241]">{String(s.name_en)} ({String(s.name_hi)})</div>
                    <div className="text-xs text-slate-500">Status: <span className="font-semibold">{String(s.status)}</span></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextStatus = s.status === "active" ? "pending_setup" : "active";
                      askConfirm({
                        title: "Update State Status?",
                        message: `Change ${String(s.name_en)} status to "${nextStatus}"?`,
                        confirmLabel: "Yes, Update",
                        variant: "primary",
                        onConfirm: () =>
                          mutate(
                            "state",
                            "update",
                            {
                              id: s.id,
                              office_address: s.office_address,
                              contact_phone: s.contact_phone,
                              contact_email: s.contact_email,
                              status: nextStatus,
                            },
                            "Updated!",
                            `${String(s.name_en)} status updated to ${nextStatus}.`
                          ),
                      });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-100 text-xs font-bold text-[#0B2241]"
                  >
                    Toggle Active
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* PAGES */}
          {tab === "pages" && (
            <div className="space-y-4">
              {data.pages.filter(matchesSearch).map((p) => (
                <div key={String(p.slug)} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 shadow-xs">
                  <div className="font-bold text-sm text-[#0B2241]">{String(p.title_en)} / {String(p.title_hi)}</div>
                  <p className="text-xs text-slate-600">{String(p.content_en)}</p>
                </div>
              ))}
            </div>
          )}

          {/* SETTINGS */}
          {tab === "settings" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askConfirm({
                  title: "Save Site Settings?",
                  message: "Update official contact details, social media links, and Constitution PDF URL?",
                  confirmLabel: "Yes, Save Settings",
                  variant: "success",
                  onConfirm: () => mutate("settings", "update", settingsForm, "Saved!", "Site settings have been updated."),
                });
              }}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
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
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                  </div>
                ))}
              </div>
              <button type="submit" className="bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                Save Settings
              </button>
            </form>
          )}

          {/* LOGS & BACKUP */}
          {tab === "logs" && (
            <div className="space-y-4">
              {data.backend !== "supabase" && data.user.role === "super_admin" && (
                <div className="flex justify-end">
                  <a href="/api/admin/backup" className="bg-[#138808] text-white text-xs font-bold px-4 py-2.5 rounded-lg">
                    Download SQLite Backup (.db)
                  </a>
                </div>
              )}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="p-3.5">Time</th>
                      <th className="p-3.5">User</th>
                      <th className="p-3.5">Action</th>
                      <th className="p-3.5">Entity</th>
                      <th className="p-3.5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.logs.filter(matchesSearch).map((log) => (
                      <tr key={String(log.id)}>
                        <td className="p-3.5 text-slate-500">{String(log.created_at)}</td>
                        <td className="p-3.5 font-semibold">{String(log.user_email)}</td>
                        <td className="p-3.5 font-bold text-[#0B2241]">{String(log.action)}</td>
                        <td className="p-3.5">{String(log.entity_type)}</td>
                        <td className="p-3.5 text-slate-600">{String(log.details)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MANAGE ADMINS (SUPER ADMIN ONLY) */}
          {tab === "admins" && data.user.role === "super_admin" && (
            <div className="space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 border-t-4 border-t-[#0B2241] rounded-2xl p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase">Total Team Accounts</div>
                    <div className="text-2xl font-black text-[#0B2241] mt-0.5">{adminUsers.length}</div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0B2241] flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <div className="bg-white border border-slate-200 border-t-4 border-t-[#FF6B00] rounded-2xl p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase">Super Admins</div>
                    <div className="text-2xl font-black text-[#0B2241] mt-0.5">
                      {adminUsers.filter((u) => u.role === "super_admin").length}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6B00] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div className="bg-white border border-slate-200 border-t-4 border-t-[#138808] rounded-2xl p-4 shadow-xs flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase">Editors &amp; Moderators</div>
                    <div className="text-2xl font-black text-[#0B2241] mt-0.5">
                      {adminUsers.filter((u) => u.role !== "super_admin").length}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#138808] flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Create New Admin Card */}
              <form
                onSubmit={handleCreateAdmin}
                autoComplete="off"
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="bg-gradient-to-r from-[#071529] via-[#0B2241] to-[#13315C] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2 relative">
                  <div className="h-1 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-amber-300" />
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base">
                        Add New CMS Team Member
                      </h3>
                      <p className="text-[11px] text-slate-300">
                        Automatically synced with Supabase Authentication &amp; CMS permissions
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-500">Full Name</label>
                      <input
                        required
                        type="text"
                        autoComplete="off"
                        value={newAdmin.name}
                        onChange={(e) => setNewAdmin((f) => ({ ...f, name: e.target.value }))}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-500">Email Address</label>
                      <input
                        required
                        type="email"
                        autoComplete="new-email"
                        value={newAdmin.email}
                        onChange={(e) => setNewAdmin((f) => ({ ...f, email: e.target.value }))}
                        placeholder="name@rppakhandbharat.org"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-500">Password</label>
                      <input
                        required
                        minLength={6}
                        type="password"
                        autoComplete="new-password"
                        value={newAdmin.password}
                        onChange={(e) => setNewAdmin((f) => ({ ...f, password: e.target.value }))}
                        placeholder="Min 6 characters"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-500">Access Role</label>
                      <select
                        value={newAdmin.role}
                        onChange={(e) => setNewAdmin((f) => ({ ...f, role: e.target.value }))}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                      >
                        <option value="editor">Editor (Content &amp; News)</option>
                        <option value="moderator">Moderator (Memberships &amp; Enquiries)</option>
                        <option value="super_admin">Super Admin (Full Access)</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] hover:brightness-110 text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Create Admin Account</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Team Directory Table */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-extrabold text-[#0B2241] text-sm">Authorized CMS Administrators</h3>
                  <span className="text-[11px] font-semibold text-slate-500">{adminUsers.length} accounts</span>
                </div>
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                    <tr>
                      <th className="p-4">Administrator</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Role</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {adminUsers.map((u) => {
                      const initials = (u.name || u.email)
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0]?.toUpperCase() || "")
                        .join("");
                      const roleBadge =
                        u.role === "super_admin"
                          ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                          : u.role === "moderator"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-orange-50 border-orange-200 text-[#FF6B00]";
                      return (
                        <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-full bg-[#0B2241] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                                {initials}
                              </span>
                              <span className="font-bold text-[#0B2241]">{u.name}</span>
                            </div>
                          </td>
                          <td className="p-4 text-slate-600 font-medium">{u.email}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full border font-extrabold uppercase text-[10px] ${roleBadge}`}>
                              {u.role.replace("_", " ")}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {u.email.toLowerCase() === data.user.email.toLowerCase() ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 font-semibold text-[11px]">
                                Current Session
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleDeleteAdmin(u.id, u.email)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Remove</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Professional Confirmation Modal (Before Action) */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2241]/55 backdrop-blur-sm p-4">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200/80">
            <div className="h-1.5 w-full tricolor-accent-line" />
            <button
              type="button"
              disabled={confirmBusy}
              onClick={() => setConfirmDialog(null)}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`pt-8 pb-5 px-8 text-center bg-gradient-to-b ${
                confirmDialog.variant === "danger"
                  ? "from-red-50/80 to-white"
                  : confirmDialog.variant === "success"
                  ? "from-emerald-50/80 to-white"
                  : "from-orange-50/80 to-white"
              }`}
            >
              <div
                className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center text-white shadow-lg ring-8 ${
                  confirmDialog.variant === "danger"
                    ? "bg-gradient-to-br from-red-500 to-[#C8102E] ring-red-100 shadow-red-500/25"
                    : confirmDialog.variant === "success"
                    ? "bg-gradient-to-br from-emerald-500 to-[#138808] ring-emerald-100 shadow-emerald-500/25"
                    : "bg-gradient-to-br from-[#FF6B00] to-amber-600 ring-orange-100 shadow-orange-500/25"
                }`}
              >
                <AlertCircle className="w-8 h-8" />
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                <span>RPP CMS Confirmation</span>
              </div>
            </div>

            <div className="px-8 pb-8 text-center space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xl font-extrabold text-[#0B2241]">
                  {confirmDialog.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {confirmDialog.message}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={confirmBusy}
                  onClick={() => setConfirmDialog(null)}
                  className="px-4 py-3 rounded-xl text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={confirmBusy}
                  onClick={executeConfirm}
                  className={`px-4 py-3 rounded-xl text-sm font-bold text-white shadow-md transition-all disabled:opacity-60 ${
                    confirmDialog.variant === "danger"
                      ? "bg-gradient-to-r from-[#C8102E] to-red-700 hover:brightness-110"
                      : confirmDialog.variant === "success"
                      ? "bg-gradient-to-r from-[#138808] to-emerald-700 hover:brightness-110"
                      : "bg-gradient-to-r from-[#0B2241] to-[#13315C] hover:brightness-110"
                  }`}
                >
                  {confirmBusy ? "Saving..." : confirmDialog.confirmLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Professional Success / Error Modal (After Action) */}
      {resultDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2241]/55 backdrop-blur-sm p-4">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200/80">
            <div className="h-1.5 w-full tricolor-accent-line" />
            <button
              type="button"
              onClick={() => setResultDialog(null)}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`pt-8 pb-5 px-8 text-center bg-gradient-to-b ${
                resultDialog.type === "success"
                  ? "from-emerald-50/80 to-white"
                  : "from-red-50/80 to-white"
              }`}
            >
              <div
                className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center text-white shadow-lg ring-8 ${
                  resultDialog.type === "success"
                    ? "bg-gradient-to-br from-emerald-500 to-[#138808] ring-emerald-100 shadow-emerald-500/25"
                    : "bg-gradient-to-br from-red-500 to-[#C8102E] ring-red-100 shadow-red-500/25"
                }`}
              >
                {resultDialog.type === "success" ? (
                  <CheckCircle2 className="w-8 h-8" />
                ) : (
                  <XCircle className="w-8 h-8" />
                )}
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                <span>
                  {resultDialog.type === "success" ? "Action Completed" : "Action Notice"}
                </span>
              </div>
            </div>

            <div className="px-8 pb-8 text-center space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xl font-extrabold text-[#0B2241]">
                  {resultDialog.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {resultDialog.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setResultDialog(null)}
                className={`w-full py-3 rounded-xl text-sm font-bold text-white shadow-md transition-all ${
                  resultDialog.type === "success"
                    ? "bg-gradient-to-r from-[#138808] to-emerald-700 hover:brightness-110"
                    : "bg-gradient-to-r from-[#0B2241] to-[#13315C] hover:brightness-110"
                }`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

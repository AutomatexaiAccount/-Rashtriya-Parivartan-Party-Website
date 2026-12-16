"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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
  Menu,
  PanelLeft,
  Plus,
  ChevronDown,
  Clock,
  Megaphone,
  UserPlus,
  CalendarPlus,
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newMenuOpen, setNewMenuOpen] = useState(false);
  const [memberTodayOnly, setMemberTodayOnly] = useState(false);
  const [memberVisibleCount, setMemberVisibleCount] = useState(10);
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | "new" | "resolved">("all");
  const [enquiryTodayOnly, setEnquiryTodayOnly] = useState(false);
  const [enquiryVisibleCount, setEnquiryVisibleCount] = useState(10);
  const [stateFilter, setStateFilter] = useState<"all" | "active" | "pending_setup">("all");
  const [stateForm, setStateForm] = useState({
    name_en: "",
    name_hi: "",
    status: "pending_setup",
  });
  const [editingState, setEditingState] = useState<{
    id: number;
    name_en: string;
    name_hi: string;
    status: string;
    office_address: string;
    contact_phone: string;
    contact_email: string;
  } | null>(null);
  const [editingPage, setEditingPage] = useState<{
    slug: string;
    title_en: string;
    title_hi: string;
    content_en: string;
    content_hi: string;
  } | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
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

  const todayIso = new Date().toISOString().slice(0, 10);
  const filteredMembers = data.memberships.filter((m) => {
    const statusOk = memberFilter === "all" ? true : m.status === memberFilter;
    const todayOk = !memberTodayOnly
      ? true
      : String(m.created_at || "").slice(0, 10) === todayIso;
    return statusOk && todayOk && matchesSearch(m);
  });
  const visibleMembers = filteredMembers.slice(0, memberVisibleCount);

  const filteredEnquiries = data.enquiries.filter((e) => {
    const statusOk =
      enquiryFilter === "all"
        ? true
        : enquiryFilter === "resolved"
        ? e.status === "resolved"
        : e.status !== "resolved";
    const todayOk = !enquiryTodayOnly
      ? true
      : String(e.created_at || "").slice(0, 10) === todayIso;
    return statusOk && todayOk && matchesSearch(e);
  });
  const visibleEnquiries = filteredEnquiries.slice(0, enquiryVisibleCount);

  const hour = new Date().getHours();
  const hiGreeting = hour < 12 ? "सुप्रभात" : hour < 17 ? "शुभ दोपहर" : "शुभ संध्या";
  const todayDate = new Date().toLocaleDateString("hi-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const roleLabel =
    data.user.role === "super_admin"
      ? "Super Admin"
      : data.user.role === "moderator"
      ? "Moderator"
      : "Editor";

  const navGroups: Array<{ title: string; keys: Tab[] }> = [
    { title: "Overview", keys: ["overview"] },
    { title: "Content", keys: ["banners", "news", "events"] },
    { title: "Community", keys: ["leaders", "memberships", "enquiries", "states", "pages"] },
    { title: "Media", keys: ["gallery"] },
    { title: "Administration", keys: ["settings", "admins"] },
  ];

  return (
    <div
      className="min-h-screen bg-[#F4F6FA] text-[#0F172A] flex flex-col lg:flex-row"
      style={
        {
          "--navy": "#0B1F3A",
          "--saffron": "#FF7A1A",
          "--crimson": "#C8102E",
          "--green": "#16A34A",
        } as React.CSSProperties
      }
    >
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label="Admin navigation"
        className={`fixed lg:sticky lg:self-start top-0 left-0 z-40 h-screen bg-white border-r border-[#E2E8F0] text-slate-700 shrink-0 flex flex-col shadow-sm transition-all duration-200 ${
          sidebarCollapsed ? "lg:w-20" : "lg:w-64"
        } w-64 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="h-1 bg-gradient-to-r from-[#FF7A1A] via-slate-200 to-[#16A34A] shrink-0" />
        <div className="p-4 border-b border-[#E2E8F0] flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl bg-slate-50 border border-[#E2E8F0] overflow-hidden shrink-0 ring-2 ring-[#FF7A1A]/40">
            <Image src="/images/party-logo.png" alt="Logo" fill className="object-contain p-0.5" />
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <div className="text-sm font-extrabold tracking-tight text-[#0B1F3A] truncate">
                RPP Admin CMS
              </div>
              <div className="text-[11px] text-[#FF7A1A] font-bold uppercase tracking-wider truncate">
                {roleLabel}
              </div>
            </div>
          )}
        </div>

        <nav className="p-3 flex-1 overflow-y-auto space-y-3">
          {navGroups.map((group) => {
            const items = navItems.filter((n) => group.keys.includes(n.key));
            if (items.length === 0) return null;
            return (
              <div key={group.title} className="space-y-1">
                {!sidebarCollapsed && (
                  <div className="px-3 pt-2 pb-1 text-[10.5px] font-bold uppercase tracking-widest text-slate-400">
                    {group.title}
                  </div>
                )}
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = tab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      title={sidebarCollapsed ? item.label : undefined}
                      onClick={() => {
                        setTab(item.key);
                        setSearchQuery("");
                        setMobileMenuOpen(false);
                      }}
                      className={`relative flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                        sidebarCollapsed ? "justify-center" : ""
                      } ${
                        isActive
                          ? "bg-[#FFF1E6] text-[#0B1F3A] font-bold"
                          : "text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-[#FF7A1A]" />
                      )}
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[#FF7A1A]" : "text-slate-400"
                        }`}
                      />
                      {!sidebarCollapsed && <span className="flex-1 text-left">{item.label}</span>}
                      {!sidebarCollapsed && item.key === "enquiries" && data.enquiries.filter((e) => e.status !== "resolved").length > 0 && (
                        <span className="bg-[#C8102E] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                          {data.enquiries.filter((e) => e.status !== "resolved").length}
                        </span>
                      )}
                      {!sidebarCollapsed && item.key === "memberships" && data.stats.pendingMemberships > 0 && (
                        <span className="bg-[#FF7A1A] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                          {data.stats.pendingMemberships}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#E2E8F0] space-y-2.5 bg-slate-50/60">
          <div
            className={`flex items-center gap-2.5 p-2 rounded-xl bg-white border border-[#E2E8F0] ${
              sidebarCollapsed ? "justify-center" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-[#FF7A1A] text-white font-bold text-xs flex items-center justify-center shrink-0">
              {data.user.name.charAt(0).toUpperCase()}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0B1F3A] truncate">{data.user.name}</div>
                <span className="inline-block text-[10px] font-bold text-[#C2410C] bg-[#FFF1E6] px-2 py-0.5 rounded-full">
                  {roleLabel}
                </span>
              </div>
            )}
          </div>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-100 text-xs font-semibold text-[#0B1F3A] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-500" />
            {!sidebarCollapsed && <span>View Public Website</span>}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl border border-transparent hover:bg-[#FDECEF] hover:text-[#C8102E] text-xs font-semibold text-slate-500 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-[#E2E8F0] bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-600 hover:text-[#0B1F3A]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((v) => !v)}
              aria-label="Collapse sidebar"
              className="hidden lg:flex w-9 h-9 rounded-xl border border-[#E2E8F0] bg-slate-50 hover:bg-slate-100 items-center justify-center text-slate-600 hover:text-[#0B1F3A] transition-colors"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-[#0B1F3A] leading-tight">
                  {activeNav.label}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                  Admin / {activeNav.label}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {hiGreeting}, {data.user.name} · {todayDate}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="relative flex items-center bg-slate-50 focus-within:bg-white border border-[#E2E8F0] rounded-xl px-3 h-9 w-56 sm:w-68 focus-within:ring-2 focus-within:ring-[#FF7A1A]/40 transition-all">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search in tab..."
                className="w-full bg-transparent text-xs text-slate-800 focus:outline-none"
              />
              <kbd className="hidden sm:inline-block text-[10px] font-semibold text-slate-400 border border-slate-200 bg-white rounded px-1.5 py-0.5 ml-2 shrink-0">
                Ctrl K
              </kbd>
            </div>

            <button
              type="button"
              onClick={() => loadData(true)}
              aria-label="Refresh data"
              title="Refresh data"
              className="w-9 h-9 rounded-xl bg-slate-50 border border-[#E2E8F0] hover:bg-slate-100 flex items-center justify-center text-slate-600 hover:text-[#0B1F3A] transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>

            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8F7EE] border border-[#16A34A]/20 text-[#166534] text-xs font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
              </span>
              {data.backend === "supabase" ? "Live" : "Local"}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6">
          {tab !== "overview" && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFF1E6]/60 border border-[#FF7A1A]/30 rounded-xl px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-[#0B1F3A]">
                <span className="font-extrabold text-[#C2410C]">Where this appears:</span>
                <span className="font-medium text-slate-700">
                  {tab === "banners" && "Homepage top hero slider (/)"}
                  {tab === "news" && "Media pages (/media/press-releases, /media/speeches, /media/latest-news, etc.) & Homepage Latest Updates"}
                  {tab === "events" && "Events & Activities page (/events)"}
                  {tab === "leaders" && "National Leadership (/leadership) & Organization (/organization)"}
                  {tab === "memberships" && "Applications submitted from Join the Party (/join) — approve/reject here"}
                  {tab === "enquiries" && "Messages submitted from Contact Us (/contact)"}
                  {tab === "states" && "State & District Organizations (/states)"}
                  {tab === "pages" && "About Party & Wings pages (/wings/national-council, /wings/womens-wing, etc.)"}
                  {tab === "gallery" && "Photo & Media Gallery (/gallery & /media/photo-gallery)"}
                  {tab === "settings" && "Footer, Contact Us (/contact), Floating Social Bar & Constitution PDF"}
                  {tab === "admins" && "CMS Login access (/admin/login) & role permissions"}
                </span>
              </div>
              <Link
                href={
                  tab === "banners"
                    ? "/"
                    : tab === "news"
                    ? "/media/press-releases"
                    : tab === "events"
                    ? "/events"
                    : tab === "leaders"
                    ? "/leadership"
                    : tab === "memberships"
                    ? "/join"
                    : tab === "enquiries" || tab === "settings"
                    ? "/contact"
                    : tab === "states"
                    ? "/states"
                    : tab === "pages"
                    ? "/wings/national-council"
                    : tab === "gallery"
                    ? "/gallery"
                    : "/"
                }
                target="_blank"
                className="inline-flex items-center gap-1 font-bold text-[#FF7A1A] hover:underline shrink-0"
              >
                <span>Open Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          )}

          {/* OVERVIEW */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    label: "Published Banners",
                    val: data.stats.banners,
                    sub: "Active on homepage",
                    cta: "View →",
                    target: "banners" as Tab,
                    icon: ImageIcon,
                    tileClass: "bg-[#FFF1E6] text-[#C2410C]",
                    attn: false,
                  },
                  {
                    label: "Verified Leaders",
                    val: data.stats.leaders,
                    sub: "Office bearers",
                    cta: "View →",
                    target: "leaders" as Tab,
                    icon: UserCheck,
                    tileClass: "bg-[#E6EBF3] text-[#0B1F3A]",
                    attn: false,
                  },
                  {
                    label: "News & Press",
                    val: data.stats.news,
                    sub: "Articles & speeches",
                    cta: "View →",
                    target: "news" as Tab,
                    icon: Newspaper,
                    tileClass: "bg-[#FDECEF] text-[#C8102E]",
                    attn: false,
                  },
                  {
                    label: "Events",
                    val: data.stats.events,
                    sub: data.stats.events === 0 ? "No upcoming events" : "Scheduled events",
                    cta: data.stats.events === 0 ? "Add →" : "View →",
                    target: "events" as Tab,
                    icon: Calendar,
                    tileClass: "bg-[#E8F7EE] text-[#15803D]",
                    attn: false,
                  },
                  {
                    label: "Gallery Items",
                    val: data.stats.gallery,
                    sub: "Photos & videos",
                    cta: "View →",
                    target: "gallery" as Tab,
                    icon: Camera,
                    tileClass: "bg-[#FFF1E6] text-[#C2410C]",
                    attn: false,
                  },
                  {
                    label: "Membership Apps",
                    val: data.stats.memberships,
                    sub: "Submitted applications",
                    cta: "Review →",
                    target: "memberships" as Tab,
                    icon: Users,
                    tileClass: "bg-[#E6EBF3] text-[#0B1F3A]",
                    attn: false,
                  },
                  {
                    label: "Pending Approvals",
                    val: data.stats.pendingMemberships,
                    sub: data.stats.pendingMemberships === 0 ? "Nothing waiting" : "Needs review",
                    cta: "View →",
                    target: "memberships" as Tab,
                    icon: Clock,
                    tileClass: "bg-[#FDECEF] text-[#C8102E]",
                    attn: data.stats.pendingMemberships > 0 ? "Action" : false,
                  },
                  {
                    label: "Contact Enquiries",
                    val: data.stats.enquiries,
                    sub: data.stats.enquiries === 0 ? "No new messages" : "Citizen messages",
                    cta: "Open →",
                    target: "enquiries" as Tab,
                    icon: Mail,
                    tileClass: "bg-[#E8F7EE] text-[#15803D]",
                    attn: data.stats.enquiries > 0 ? "New" : false,
                  },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setTab(s.target)}
                      className="relative text-left bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 transition-all duration-150 flex flex-col gap-3"
                    >
                      {s.attn && (
                        <span className="absolute top-3.5 right-3.5 bg-[#C8102E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {s.attn}
                        </span>
                      )}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.tileClass}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold text-slate-500">{s.label}</div>
                      <div className="text-3xl font-extrabold text-[#0B1F3A] leading-none">{s.val}</div>
                      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                        <span>{s.sub}</span>
                        <span className="text-[#FF7A1A] font-semibold">{s.cta}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
                <h2 className="text-sm font-extrabold text-[#0B1F3A]">Quick Actions</h2>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setNewMenuOpen((v) => !v)}
                      aria-haspopup="true"
                      aria-expanded={newMenuOpen}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#FF7A1A] hover:bg-[#F06A0C] text-white text-xs font-bold shadow-sm transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>New Content</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    {newMenuOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full mt-2 w-60 bg-white border border-[#E2E8F0] rounded-xl shadow-lg p-1.5 z-30"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setNewMenuOpen(false);
                            setTab("news");
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-[#FFF1E6] hover:text-[#0B1F3A] text-left"
                        >
                          <Megaphone className="w-4 h-4 text-[#FF7A1A]" />
                          Publish News / Speech
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setNewMenuOpen(false);
                            setTab("leaders");
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-[#FFF1E6] hover:text-[#0B1F3A] text-left"
                        >
                          <UserPlus className="w-4 h-4 text-[#FF7A1A]" />
                          Add Leader / Office Bearer
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setNewMenuOpen(false);
                            setTab("events");
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-[#FFF1E6] hover:text-[#0B1F3A] text-left"
                        >
                          <CalendarPlus className="w-4 h-4 text-[#FF7A1A]" />
                          Create Event
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setTab("memberships")}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#0B1F3A] text-[#0B1F3A] text-xs font-bold transition-colors"
                  >
                    <UserCheck className="w-4 h-4 text-[#0B1F3A]" />
                    <span>Review Membership Applications</span>
                    <span className="bg-[#C8102E] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                      {data.stats.pendingMemberships}
                    </span>
                  </button>
                </div>
              </div>

              {/* CMS Roles & Permissions Overview */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-[#0B1F3A]">
                    CMS Roles &amp; Access Rights
                  </h2>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Your Role:{" "}
                    <strong className="text-[#FF7A1A]">{roleLabel}</strong>
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      key: "super_admin",
                      title: "Super Admin",
                      badgeClass: "bg-[#E6EBF3] text-[#0B1F3A]",
                      desc: "Full system control: content, memberships, settings, and creating/removing admin accounts.",
                      tabs: "All Tabs + Manage Admins & Settings",
                    },
                    {
                      key: "editor",
                      title: "Editor",
                      badgeClass: "bg-[#FFF1E6] text-[#C2410C]",
                      desc: "Content & Media team: publish news, speeches, events, banners, leadership, and gallery.",
                      tabs: "Banners, News, Events, Leadership, Wings, Media",
                    },
                    {
                      key: "moderator",
                      title: "Moderator",
                      badgeClass: "bg-[#E8F7EE] text-[#15803D]",
                      desc: "Community review: approve/reject membership applications and resolve contact enquiries.",
                      tabs: "Dashboard, Memberships & Enquiries",
                    },
                  ].map((r) => {
                    const isCurrent = data.user.role === r.key;
                    return (
                      <div
                        key={r.key}
                        className={`rounded-xl border p-4 space-y-2 transition-all ${
                          isCurrent
                            ? "border-[#FF7A1A] bg-[#FFF1E6]/35 shadow-xs"
                            : "border-[#E2E8F0] bg-slate-50/50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${r.badgeClass}`}
                          >
                            {r.title}
                          </span>
                          {isCurrent && (
                            <span className="text-[10px] font-extrabold text-[#FF7A1A] uppercase tracking-wider">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{r.desc}</p>
                        <div className="text-[11px] font-semibold text-[#0B1F3A] pt-1">
                          Access: <span className="font-normal text-slate-500">{r.tabs}</span>
                        </div>
                      </div>
                    );
                  })}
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
                <h2 className="text-sm font-extrabold text-[#0B2241]">Add Photo</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Media Type</label>
                    <select value={galleryForm.media_type} onChange={(e) => setGalleryForm({ ...galleryForm, media_type: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
                      <option value="photo">Photo</option>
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
                    <label className="block text-xs font-bold text-slate-600 mb-1">Image URL *</label>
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
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-600">
                  Showing {visibleMembers.length} of {filteredMembers.length} applications
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { key: "all", label: "All" },
                    { key: "pending", label: "Pending" },
                    { key: "approved", label: "Approved" },
                    { key: "rejected", label: "Declined" },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => {
                        setMemberFilter(f.key);
                        setMemberVisibleCount(10);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        memberFilter === f.key
                          ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMemberTodayOnly((v) => !v);
                      setMemberVisibleCount(10);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      memberTodayOnly
                        ? "bg-[#FF7A1A] text-white border-[#FF7A1A]"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    Today
                  </button>
                </div>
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
                    {visibleMembers.map((m) => (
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
              {filteredMembers.length > memberVisibleCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setMemberVisibleCount((c) => c + 10)}
                    className="px-5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F3A] text-xs font-bold text-[#0B1F3A] shadow-xs transition-colors"
                  >
                    View More ({filteredMembers.length - memberVisibleCount} remaining)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ENQUIRIES */}
          {tab === "enquiries" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-600">
                  Showing {visibleEnquiries.length} of {filteredEnquiries.length} enquiries
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { key: "all" as const, label: "All" },
                    { key: "new" as const, label: "New" },
                    { key: "resolved" as const, label: "Resolved" },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => {
                        setEnquiryFilter(f.key);
                        setEnquiryVisibleCount(10);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        enquiryFilter === f.key
                          ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryTodayOnly((v) => !v);
                      setEnquiryVisibleCount(10);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      enquiryTodayOnly
                        ? "bg-[#FF7A1A] text-white border-[#FF7A1A]"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    Today
                  </button>
                </div>
              </div>

              {visibleEnquiries.map((q) => {
                const isResolved = q.status === "resolved";
                const senderName = String(q.name || "Citizen");
                return (
                  <div
                    key={String(q.id)}
                    className={`bg-white border rounded-2xl p-5 shadow-xs transition-all space-y-3 ${
                      isResolved
                        ? "border-slate-200 opacity-85"
                        : "border-l-4 border-l-[#C8102E] border-slate-200"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#0B1F3A] text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {senderName.charAt(0).toUpperCase()}
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-extrabold text-sm text-[#0B1F3A]">
                              {String(q.subject || "General Enquiry")}
                            </h3>
                            <span
                              className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                                isResolved
                                  ? "bg-emerald-100 text-[#166534]"
                                  : "bg-red-100 text-[#C8102E]"
                              }`}
                            >
                              {isResolved ? "Resolved" : "New"}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                            <span className="font-semibold text-[#0B1F3A]">{senderName}</span>
                            {q.phone ? (
                              <a
                                href={`tel:${String(q.phone)}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
                              >
                                {String(q.phone)}
                              </a>
                            ) : null}
                            {q.email ? (
                              <a
                                href={`mailto:${String(q.email)}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
                              >
                                {String(q.email)}
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>

                      {!isResolved ? (
                        <button
                          type="button"
                          onClick={() =>
                            askConfirm({
                              title: "Mark Enquiry Resolved?",
                              message: `Mark enquiry from "${senderName}" as resolved?`,
                              confirmLabel: "Yes, Resolve",
                              variant: "success",
                              onConfirm: () =>
                                mutate(
                                  "enquiry",
                                  "update",
                                  { id: q.id, status: "resolved" },
                                  "Resolved!",
                                  "Enquiry status updated to resolved."
                                ),
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-green-700 text-white text-xs font-bold shadow-xs transition-colors shrink-0"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Mark Resolved</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-[#166534] text-xs font-bold shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Completed</span>
                        </span>
                      )}
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-xs text-slate-700 leading-relaxed">
                      {String(q.message)}
                    </div>
                  </div>
                );
              })}
              {filteredEnquiries.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
                  No enquiries found.
                </div>
              )}
              {filteredEnquiries.length > enquiryVisibleCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setEnquiryVisibleCount((c) => c + 10)}
                    className="px-5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F3A] text-xs font-bold text-[#0B1F3A] shadow-xs transition-colors"
                  >
                    View More ({filteredEnquiries.length - enquiryVisibleCount} remaining)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STATES */}
          {tab === "states" && (
            <div className="space-y-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askConfirm({
                    title: "Add State / Unit?",
                    message: `Add "${stateForm.name_en}" to States & Units?`,
                    confirmLabel: "Yes, Add State",
                    variant: "success",
                    onConfirm: async () => {
                      await mutate("state", "create", stateForm, "Added!", "State/Unit added.");
                      setStateForm({ name_en: "", name_hi: "", status: "pending_setup" });
                    },
                  });
                }}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs"
              >
                <h2 className="text-sm font-extrabold text-[#0B1F3A]">Add State / Union Territory Unit</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">State Name (English) *</label>
                    <input
                      required
                      value={stateForm.name_en}
                      onChange={(e) => setStateForm({ ...stateForm, name_en: e.target.value })}
                      placeholder="e.g. Uttar Pradesh"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">State Name (Hindi)</label>
                    <input
                      value={stateForm.name_hi}
                      onChange={(e) => setStateForm({ ...stateForm, name_hi: e.target.value })}
                      placeholder="e.g. उत्तर प्रदेश"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Initial Status</label>
                    <select
                      value={stateForm.status}
                      onChange={(e) => setStateForm({ ...stateForm, status: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                    >
                      <option value="pending_setup">pending_setup</option>
                      <option value="active">active</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="bg-[#0B1F3A] hover:bg-[#13315C] text-white text-xs font-bold px-5 py-2.5 rounded-lg">
                  Add State / Unit
                </button>
              </form>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-600">
                  Showing{" "}
                  {
                    data.states.filter(
                      (s) =>
                        (stateFilter === "all" ? true : s.status === stateFilter) &&
                        matchesSearch(s)
                    ).length
                  }{" "}
                  units
                </span>
                <div className="flex items-center gap-2">
                  {[
                    { key: "all" as const, label: "All" },
                    { key: "active" as const, label: "Active" },
                    { key: "pending_setup" as const, label: "Pending" },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setStateFilter(f.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        stateFilter === f.key
                          ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.states
                  .filter(
                    (s) =>
                      (stateFilter === "all" ? true : s.status === stateFilter) &&
                      matchesSearch(s)
                  )
                  .map((s) => {
                  const isEditing = editingState?.id === Number(s.id);
                  return (
                    <div key={String(s.id)} className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-[#0B2241] truncate">
                            {String(s.name_en)} ({String(s.name_hi)})
                          </div>
                          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                            <span>Status:</span>
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                s.status === "active"
                                  ? "bg-emerald-100 text-[#166534]"
                                  : "bg-red-100 text-[#C8102E]"
                              }`}
                            >
                              {String(s.status)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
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
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-100 text-xs font-bold text-[#0B2241]"
                          >
                            Toggle Active
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingState({
                                id: Number(s.id),
                                name_en: String(s.name_en || ""),
                                name_hi: String(s.name_hi || ""),
                                status: String(s.status || "pending_setup"),
                                office_address: String(s.office_address || ""),
                                contact_phone: String(s.contact_phone || ""),
                                contact_email: String(s.contact_email || ""),
                              })
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#FFF1E6] text-[#C2410C] hover:bg-[#FF7A1A] hover:text-white text-xs font-bold transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              askConfirm({
                                title: "Delete State / Unit?",
                                message: `Delete "${String(s.name_en)}" permanently?`,
                                confirmLabel: "Yes, Delete",
                                variant: "danger",
                                onConfirm: () => mutate("state", "delete", { id: s.id }, "Deleted", "State/Unit removed."),
                              })
                            }
                            aria-label="Delete state"
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {isEditing && editingState && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            askConfirm({
                              title: "Save State Changes?",
                              message: `Update "${editingState.name_en}"?`,
                              confirmLabel: "Yes, Save",
                              variant: "success",
                              onConfirm: async () => {
                                await mutate("state", "update", editingState, "Saved!", "State/Unit updated.");
                                setEditingState(null);
                              },
                            });
                          }}
                          className="pt-3 border-t border-slate-100 space-y-2.5"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              required
                              value={editingState.name_en}
                              onChange={(e) => setEditingState({ ...editingState, name_en: e.target.value })}
                              placeholder="Name (English)"
                              className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs"
                            />
                            <input
                              value={editingState.name_hi}
                              onChange={(e) => setEditingState({ ...editingState, name_hi: e.target.value })}
                              placeholder="Name (Hindi)"
                              className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <button type="submit" className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold">
                              Save
                            </button>
                            <button type="button" onClick={() => setEditingState(null)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">
                              Cancel
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PAGES */}
          {tab === "pages" && (
            <div className="space-y-4">
              {data.pages.filter(matchesSearch).map((p) => {
                const slug = String(p.slug);
                const isEditing = editingPage?.slug === slug;
                return (
                  <div
                    key={slug}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm text-[#0B1F3A]">
                          {String(p.title_en)} / {String(p.title_hi)}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          /wings/{slug}
                        </div>
                      </div>
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditingPage({
                              slug,
                              title_en: String(p.title_en || ""),
                              title_hi: String(p.title_hi || ""),
                              content_en: String(p.content_en || ""),
                              content_hi: String(p.content_hi || ""),
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-[#FFF1E6] text-[#C2410C] hover:bg-[#FF7A1A] hover:text-white text-xs font-bold transition-colors shrink-0"
                        >
                          Edit
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!editingPage) return;
                          askConfirm({
                            title: "Save Wing Page?",
                            message: `Update content for "${editingPage.title_en}"?`,
                            confirmLabel: "Yes, Save",
                            variant: "success",
                            onConfirm: async () => {
                              await mutate(
                                "page",
                                "update",
                                editingPage,
                                "Saved!",
                                "Wing page content updated."
                              );
                              setEditingPage(null);
                            },
                          });
                        }}
                        className="space-y-3 pt-2 border-t border-slate-100"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Title (English)
                            </label>
                            <input
                              type="text"
                              required
                              value={editingPage.title_en}
                              onChange={(e) =>
                                setEditingPage({ ...editingPage, title_en: e.target.value })
                              }
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Title (Hindi)
                            </label>
                            <input
                              type="text"
                              value={editingPage.title_hi}
                              onChange={(e) =>
                                setEditingPage({ ...editingPage, title_hi: e.target.value })
                              }
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Description (English)
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={editingPage.content_en}
                            onChange={(e) =>
                              setEditingPage({ ...editingPage, content_en: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Description (Hindi)
                          </label>
                          <textarea
                            rows={3}
                            value={editingPage.content_hi}
                            onChange={(e) =>
                              setEditingPage({ ...editingPage, content_hi: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold hover:bg-[#13315C]"
                          >
                            Save Changes
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPage(null)}
                            className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <p className="text-xs text-slate-600">{String(p.content_en)}</p>
                    )}
                  </div>
                );
              })}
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
                  {
                    key: "official_email",
                    label: "Official Email",
                    hint: "Shows on: Footer & Contact Us (/contact)",
                  },
                  {
                    key: "official_phone",
                    label: "Official Phone",
                    hint: "Shows on: Footer & Contact Us (/contact)",
                  },
                  {
                    key: "facebook_url",
                    label: "Facebook URL",
                    hint: "Shows on: Floating Social Bar & Footer",
                  },
                  {
                    key: "twitter_url",
                    label: "X (Twitter) URL",
                    hint: "Shows on: Floating Social Bar & Footer",
                  },
                  {
                    key: "instagram_url",
                    label: "Instagram URL",
                    hint: "Shows on: Floating Social Bar & Footer",
                  },
                  {
                    key: "youtube_url",
                    label: "YouTube URL",
                    hint: "Shows on: Floating Social Bar & Footer",
                  },
                  {
                    key: "maps_embed_url",
                    label: "Google Maps Embed URL",
                    hint: "Shows on: Contact Us page (/contact) map",
                  },
                  {
                    key: "constitution_pdf_url",
                    label: "Approved Constitution PDF URL",
                    hint: "Shows on: Constitution page (/constitution) download",
                  },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-bold text-slate-700 mb-0.5">{f.label}</label>
                    <p className="text-[11px] text-slate-400 mb-1.5">{f.hint}</p>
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
              {filteredMembers.length > memberVisibleCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setMemberVisibleCount((c) => c + 10)}
                    className="px-5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F3A] text-xs font-bold text-[#0B1F3A] shadow-xs transition-colors"
                  >
                    View More ({filteredMembers.length - memberVisibleCount} remaining)
                  </button>
                </div>
              )}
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
              {filteredMembers.length > memberVisibleCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setMemberVisibleCount((c) => c + 10)}
                    className="px-5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F3A] text-xs font-bold text-[#0B1F3A] shadow-xs transition-colors"
                  >
                    View More ({filteredMembers.length - memberVisibleCount} remaining)
                  </button>
                </div>
              )}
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

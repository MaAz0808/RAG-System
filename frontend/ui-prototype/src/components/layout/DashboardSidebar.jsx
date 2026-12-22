import { NavLink, Link } from "react-router-dom";

import {
  BookOpen,
  LayoutDashboard,
  Files,
  MessageSquare,
  History,
  BarChart3,
  Settings,
  LogOut,
  X,
} from "lucide-react";

const navigation = [
  {
    name: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
    available: true,
  },
  {
    name: "Documents",
    path: "/dashboard/documents",
    icon: Files,
    available: true,
  },
  {
    name: "AI Assistant",
    path: "/dashboard/chat",
    icon: MessageSquare,
    available: false,
  },
  {
    name: "Chat History",
    path: "/dashboard/history",
    icon: History,
    available: false,
  },
  {
    name: "Analytics",
    path: "/dashboard/analytics",
    icon: BarChart3,
    available: false,
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: Settings,
    available: false,
  },
];

export default function DashboardSidebar({
  collapsed,
  mobileOpen,
  onClose,
  onLogout,
}) {
  const hideLabel = collapsed ? "lg:hidden" : "";

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          h-dvh w-72 shrink-0 flex-col
          border-r border-[var(--workspace-border)]
          bg-[var(--workspace-sidebar)]
          lg:sticky lg:top-0 lg:flex
          ${mobileOpen ? "flex" : "hidden"}
          ${collapsed ? "lg:w-20" : "lg:w-72"}
        `}
      >

        {/* Sidebar brand */}

        <div className="flex h-20 items-center gap-3 border-b border-[var(--workspace-border)] px-5">

          <Link
            to="/dashboard"
            onClick={onClose}
            className="flex min-w-0 items-center gap-3"
            aria-label="IntelliStudy dashboard"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <BookOpen size={22} />
            </div>

            <div className={hideLabel}>
              <h1 className="text-lg font-bold text-[var(--workspace-text)]">
                IntelliStudy
              </h1>

              <p className="text-xs text-[var(--workspace-muted)]">
                Learning workspace
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="ml-auto rounded-lg p-1 text-[var(--workspace-muted)] lg:hidden"
          >
            <X size={22} />
          </button>

        </div>

        {/* Navigation */}

        <nav
          aria-label="Dashboard navigation"
          className="flex-1 overflow-y-auto px-3 py-6"
        >

          <p
            className={`mb-3 px-3 text-xs font-semibold tracking-wider text-[var(--workspace-muted)] ${hideLabel}`}
          >
            WORKSPACE
          </p>

          <div className="space-y-1">

            {navigation.map((item) => {
              const Icon = item.icon;

              if (!item.available) {
                return (
                  <button
                    key={item.name}
                    type="button"
                    disabled
                    aria-label={`${item.name}, coming soon`}
                    title={`${item.name} — coming soon`}
                    className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-3 text-sm text-[var(--workspace-subtle)]"
                  >
                    <Icon size={20} className="shrink-0" />

                    <span className={hideLabel}>
                      {item.name}
                    </span>
                  </button>
                );
              }

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/dashboard"}
                  title={item.name}
                  aria-label={item.name}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-3
                    text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "bg-indigo-500/10 text-[var(--workspace-accent)]"
                        : "text-[var(--workspace-muted)] hover:bg-[var(--workspace-hover)] hover:text-[var(--workspace-text)]"
                    }`
                  }
                >
                  <Icon size={20} className="shrink-0" />

                  <span className={hideLabel}>
                    {item.name}
                  </span>
                </NavLink>
              );
            })}

          </div>
        </nav>

        {/* Logout */}

        <div className="border-t border-[var(--workspace-border)] p-3">

          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            aria-label="Sign out"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[var(--workspace-muted)] transition-colors hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut size={20} className="shrink-0" />

            <span className={hideLabel}>
              Sign out
            </span>
          </button>

        </div>
      </aside>
    </>
  );
}
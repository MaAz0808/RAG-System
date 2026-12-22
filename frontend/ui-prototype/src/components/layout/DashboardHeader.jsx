import {
  Menu,
  PanelLeft,
  Sun,
  Moon,
} from "lucide-react";

export default function DashboardHeader({
  user,
  theme,
  toggleTheme,
  collapsed,
  mobileOpen,
  onToggleSidebar,
  onOpenMobile,
}) {
  const initials = (user?.name || "User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0].toUpperCase())
    .join("");

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[var(--workspace-border)] bg-[var(--workspace-bg)] px-4 md:px-8">

      <div className="flex items-center gap-3 md:gap-4">

        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
          className="rounded-lg p-2 text-[var(--workspace-muted)] transition-colors hover:bg-[var(--workspace-hover)] lg:hidden"
        >
          <Menu size={23} />
        </button>

        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          aria-expanded={!collapsed}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden rounded-lg p-2 text-[var(--workspace-muted)] transition-colors hover:bg-[var(--workspace-hover)] lg:block"
        >
          <PanelLeft size={22} />
        </button>

        <div>
          <h2 className="text-sm font-semibold text-[var(--workspace-text)]">
            My workspace
          </h2>

          <p className="hidden text-xs text-[var(--workspace-muted)] sm:block">
            {today}
          </p>
        </div>

      </div>

      <div className="flex items-center gap-3 md:gap-5">

        {/* Theme switch */}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark"
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          title={
            theme === "dark"
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--workspace-border)] text-[var(--workspace-muted)] transition-colors hover:bg-[var(--workspace-hover)]"
        >
          {theme === "dark" ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        <div className="h-8 w-px bg-[var(--workspace-border)]" />

        {/* User information */}

        <div className="flex items-center gap-3">

          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-[var(--workspace-text)]">
              {user?.name || "User"}
            </p>

            <p className="mt-0.5 text-xs text-[var(--workspace-muted)]">
              Student account
            </p>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-indigo-500/20 bg-indigo-500/10 text-sm font-semibold text-[var(--workspace-accent)]">
            {initials}
          </div>

        </div>
      </div>
    </header>
  );
}
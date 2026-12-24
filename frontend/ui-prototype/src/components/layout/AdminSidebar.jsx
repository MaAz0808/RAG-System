import { NavLink } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  Users,
  LogOut,
} from "lucide-react";

const navigation = [
  {
    name: "Overview",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users,
  },
];

export default function AdminSidebar({ onLogout }) {
  return (
    <aside className="flex shrink-0 flex-col border-b border-[var(--workspace-border)] bg-[var(--workspace-sidebar)] lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:border-b-0 lg:border-r">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-[var(--workspace-border)] p-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <BookOpen size={22} />
        </div>

        <div>
          <h1 className="font-bold">IntelliStudy</h1>

          <p className="text-xs text-[var(--workspace-muted)]">
            Administration
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 gap-2 p-3 lg:flex-col">
        <p className="hidden px-3 pb-2 pt-3 text-xs font-semibold uppercase text-[var(--workspace-muted)] lg:block">
          Management
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-500/10 text-[var(--workspace-accent)]"
                    : "text-[var(--workspace-muted)] hover:bg-[var(--workspace-hover)]"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-[var(--workspace-border)] p-3">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[var(--workspace-muted)] hover:bg-red-500/10 hover:text-red-500"
        >
          <LogOut size={19} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
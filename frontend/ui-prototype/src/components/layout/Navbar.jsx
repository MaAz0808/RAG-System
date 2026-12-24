import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  BookOpen,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const links = [
  { name: "Home", path: "/" },
  { name: "Features", path: "/features" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  const { user } = useAuth();

  const [open, setOpen] = useState(false);

  const workspacePath =
    user?.role === "ADMIN"
      ? "/admin/dashboard"
      : "/dashboard";

  const linkStyle = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-600"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const primaryButton =
    "inline-flex items-center justify-center gap-2 rounded-xl " +
    "bg-indigo-600 px-5 py-3 text-sm font-semibold text-white " +
    "transition hover:bg-indigo-700";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">

      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10"
      >

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Intelli<span className="text-indigo-600">Study</span>
          </span>

        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 lg:flex">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* Desktop account actions */}
        <div className="hidden items-center gap-4 lg:flex">

          {user ? (
            <Link
              to={workspacePath}
              className={primaryButton}
            >
              Open workspace
              <ArrowRight size={17} />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className={primaryButton}
              >
                Create account
                <ArrowRight size={17} />
              </Link>
            </>
          )}

        </div>

        {/* Mobile navigation toggle */}
        <button
          type="button"
          onClick={() => setOpen((previous) => !previous)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >

          {open ? <X size={23} /> : <Menu size={23} />}

        </button>

      </nav>

      {/* Mobile navigation */}
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="flex flex-col gap-2 border-t border-slate-200 bg-white p-5 lg:hidden"
        >

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mt-3 flex flex-col gap-3 border-t border-slate-200 pt-4">

            {user ? (
              <Link
                to={workspacePath}
                onClick={() => setOpen(false)}
                className={primaryButton}
              >
                Open workspace
                <ArrowRight size={17} />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-slate-200 py-3 text-center text-sm font-medium text-slate-700"
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className={primaryButton}
                >
                  Create account
                </Link>
              </>
            )}

          </div>

        </nav>
      )}

    </header>
  );
}
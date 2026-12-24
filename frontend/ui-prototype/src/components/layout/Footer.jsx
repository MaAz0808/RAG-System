import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

import useAuth from "../../hooks/useAuth";

const links = [
  { name: "Home", path: "/" },
  { name: "Features", path: "/features" },
  { name: "About", path: "/about" },
];

export default function Footer() {
  const { user } = useAuth();

  const workspacePath =
    user?.role === "ADMIN"
      ? "/admin/dashboard"
      : "/dashboard";

  return (
    <footer className="border-t border-slate-200 bg-white">

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-8 sm:px-8 xl:px-10">

        <Link
          to="/"
          className="inline-flex items-center gap-2.5"
        >

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen size={20} />
          </div>

          <span className="text-lg font-bold text-slate-900">
            Intelli<span className="text-indigo-600">Study</span>
          </span>

        </Link>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600"
        >

          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="transition hover:text-indigo-600"
            >
              {link.name}
            </Link>
          ))}

        </nav>

        <div className="flex flex-wrap items-center gap-5 text-sm">

          {user ? (
            <Link
              to={workspacePath}
              className="font-medium text-indigo-600 hover:text-indigo-800"
            >
              Open workspace
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-600 hover:text-indigo-600"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="font-medium text-indigo-600 hover:text-indigo-800"
              >
                Create account
              </Link>
            </>
          )}

        </div>

      </div>

      <div className="border-t border-slate-100">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4 text-xs text-slate-500 sm:px-8 xl:px-10">

          <p>
            © {new Date().getFullYear()} IntelliStudy
          </p>

          <p>Academic project · Frontend prototype</p>

        </div>

      </div>

    </footer>
  );
}
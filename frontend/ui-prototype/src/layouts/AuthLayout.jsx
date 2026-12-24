import { Link, NavLink, Outlet } from "react-router-dom";
import { BookOpen, ArrowLeft } from "lucide-react";

export default function AuthLayout() {
  function tabClass({ isActive }) {
    return `flex flex-1 items-center justify-center rounded-lg
      px-3 py-2.5 text-sm font-medium transition-colors ${
        isActive
          ? "bg-white text-indigo-600 shadow-sm"
          : "text-slate-500 hover:text-slate-900"
      }`;
  }

  return (
    <div
      className="flex min-h-dvh flex-col bg-[#f7f8fc] text-slate-900 [color-scheme:light]"
      style={{
        backgroundImage: `
          radial-gradient(
            ellipse at 10% 10%,
            #ddd6fe 0%,
            transparent 45%
          ),
          radial-gradient(
            ellipse at 90% 90%,
            #dbeafe 0%,
            transparent 45%
          )
        `,
      }}
    >

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-10">

        <Link to="/" className="flex items-center gap-2.5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen size={22} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Intelli<span className="text-indigo-600">Study</span>
          </span>

        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white/60 hover:text-indigo-600"
        >
          <ArrowLeft size={17} />
          Home
        </Link>

      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-8 pt-3">

        <section className="w-full max-w-[450px] rounded-[28px] border border-white bg-white p-6 shadow-[0_15px_60px_rgba(71,52,120,0.12)] sm:p-8">

          {/* Authentication navigation */}
          <nav
            aria-label="Authentication"
            className="mb-6 flex gap-1 rounded-xl bg-[#f1f0f8] p-1.5"
          >

            <NavLink
              to="/login"
              end
              className={tabClass}
            >
              Sign in
            </NavLink>

            <NavLink
              to="/register"
              end
              className={tabClass}
            >
              Create account
            </NavLink>

          </nav>

          <Outlet />

        </section>

      </main>

    </div>
  );
}
import { Link, Outlet } from "react-router-dom";
import {
  ArrowLeft,
  Files,
  MessageSquare,
  ChartNoAxesColumn,
  Users,
  ShieldCheck,
} from "lucide-react";

import Logo from "../components/common/Logo";

const features = [
  {
    icon: Files,
    title: "Document management",
    description: "Upload, organize and preview your learning documents.",
  },
  {
    icon: MessageSquare,
    title: "Learning conversations",
    description: "Manage document-based conversations and chat history.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Activity overview",
    description: "Track your documents and learning activity.",
  },
];

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-[#080e1c] text-slate-100 lg:grid-cols-[42%_58%]">

      {/* Platform information */}
      <aside className="hidden flex-col justify-between border-r border-slate-800 bg-gradient-to-br from-indigo-950/50 via-slate-900 to-[#080e1c] px-10 py-8 lg:flex xl:px-14">

        <Logo />

        <div className="max-w-md py-10">

          <h2 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
            Your learning workspace
          </h2>

          <p className="mt-4 leading-relaxed text-slate-400">
            Organize your study materials, manage conversations
            and keep track of your learning activity in one place.
          </p>

          <div className="mt-8 space-y-6">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="font-medium text-slate-100">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {feature.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Account roles */}
          <div className="mt-8 space-y-4 border-t border-slate-800 pt-6">

            <div className="flex items-center gap-3">
              <Users size={19} className="shrink-0 text-indigo-400" />

              <p className="text-sm text-slate-400">
                <span className="font-medium text-slate-200">
                  User:
                </span>{" "}
                Documents, conversations and analytics.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck
                size={19}
                className="shrink-0 text-emerald-400"
              />

              <p className="text-sm text-slate-400">
                <span className="font-medium text-slate-200">
                  Admin:
                </span>{" "}
                Account management and platform overview.
              </p>
            </div>

          </div>

        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} IntelliStudy
        </p>

      </aside>

      {/* Authentication section */}
      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10">

        <header className="flex items-center justify-between gap-4">

          <div className="lg:hidden">
            <Logo />
          </div>

          <Link
            to="/"
            className="ml-auto flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

        </header>

        <main className="flex flex-1 items-center justify-center py-6">

          <div className="w-full max-w-md">
            <Outlet />
          </div>

        </main>

      </section>

    </div>
  );
}
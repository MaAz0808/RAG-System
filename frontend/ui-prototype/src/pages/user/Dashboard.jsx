import { Link } from "react-router-dom";

import {
  FileText,
  MessageSquare,
  CircleCheck,
  Activity,
  CloudUpload,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const stats = [
  {
    label: "Total documents",
    value: "—",
    icon: FileText,
    color: "bg-indigo-500/10 text-[var(--workspace-accent)]",
  },
  {
    label: "Conversations",
    value: "—",
    icon: MessageSquare,
    color: "bg-blue-500/10 text-[var(--workspace-blue)]",
  },
  {
    label: "Ready to study",
    value: "—",
    icon: CircleCheck,
    color: "bg-emerald-500/10 text-[var(--workspace-success)]",
  },
  {
    label: "Recent activity",
    value: "—",
    icon: Activity,
    color: "bg-amber-500/10 text-[var(--workspace-warning)]",
  },
];

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}) {
  return (
    <article className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5 transition-colors hover:border-[var(--workspace-border-hover)]">

      <div className={`mb-5 inline-flex rounded-xl p-3 ${color}`}>
        <Icon size={22} />
      </div>

      <p className="text-sm font-medium text-[var(--workspace-muted)]">
        {label}
      </p>

      <h3 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--workspace-text)]">
        {value}
      </h3>

    </article>
  );
}

export default function Dashboard() {
  const { user } = useAuth();

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
        ? "Good afternoon"
        : "Good evening";

  const firstName =
    user?.name?.trim().split(" ")[0] || "there";

  return (
    <div className="space-y-8">

      {/* Personalized welcome */}

      <section className="flex flex-wrap items-end justify-between gap-4">

        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--workspace-text)] md:text-3xl">
            {greeting}, {firstName}
          </h1>

          <p className="mt-2 text-sm text-[var(--workspace-muted)] md:text-base">
            Pick up where you left off, or explore something new today.
          </p>
        </div>

        <Link
          to="/features"
          className="flex items-center gap-2 text-sm font-medium text-[var(--workspace-accent)] hover:underline"
        >
          Explore features
          <ArrowUpRight size={16} />
        </Link>

      </section>

      {/* Dashboard statistics */}

      <section>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">
            Your learning at a glance
          </h2>

          <span className="text-xs text-[var(--workspace-muted)]">
            Statistics not connected yet
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              {...stat}
            />
          ))}

        </div>
      </section>

      {/* Main dashboard content */}

      <div className="grid items-stretch gap-6 xl:grid-cols-[1.4fr_1fr]">

        {/* Documents */}

        <section className="flex flex-col overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">

          <div className="border-b border-[var(--workspace-border)] p-5">
            <h2 className="text-lg font-semibold">
              Your documents
            </h2>

            <p className="mt-1 text-sm text-[var(--workspace-muted)]">
              Keep your learning materials in one place.
            </p>
          </div>

          <div className="flex min-h-72 flex-1 flex-col items-center justify-center p-8 text-center">

            <div className="mb-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4 text-[var(--workspace-accent)]">
              <CloudUpload size={30} />
            </div>

            <h3 className="text-base font-semibold">
              Your library starts here
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--workspace-muted)]">
              Once document upload is available, you can add PDFs,
              organize study materials and ask questions about them.
            </p>

          </div>
        </section>

        {/* Recent conversations */}

        <section className="flex flex-col overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">

          <div className="border-b border-[var(--workspace-border)] p-5">
            <h2 className="text-lg font-semibold">
              Recent conversations
            </h2>

            <p className="mt-1 text-sm text-[var(--workspace-muted)]">
              Continue previous study sessions.
            </p>
          </div>

          <div className="flex min-h-72 flex-1 flex-col items-center justify-center p-8 text-center">

            <div className="mb-5 rounded-2xl bg-[var(--workspace-hover)] p-4 text-[var(--workspace-muted)]">
              <MessageSquare size={30} />
            </div>

            <h3 className="text-base font-semibold">
              No conversations yet
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--workspace-muted)]">
              Your study conversations will appear here when
              the chat module is connected.
            </p>

          </div>
        </section>

      </div>

      {/* Learning tip */}

      <section className="flex items-start gap-4 rounded-2xl border border-indigo-500/15 bg-indigo-500/5 p-5">

        <div className="shrink-0 rounded-xl bg-indigo-500/10 p-3 text-[var(--workspace-accent)]">
          <BookOpen size={22} />
        </div>

        <div>
          <h3 className="font-semibold text-[var(--workspace-accent)]">
            A better way to study
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-[var(--workspace-muted)]">
            Break complex topics into smaller questions and review
            supporting sources to build a deeper understanding.
          </p>
        </div>

      </section>

    </div>
  );
}
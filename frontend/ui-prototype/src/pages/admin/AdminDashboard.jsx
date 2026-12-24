import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  FileText,
  MessageSquare,
  MessagesSquare,
  RefreshCw,
  Loader2,
  AlertCircle,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { adminService } from "../../services/adminService";
import useAuth from "../../hooks/useAuth";

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={21} />
      </div>

      <p className="text-sm text-[var(--workspace-muted)]">
        {label}
      </p>

      <h2 className="mt-2 text-3xl font-bold">{value}</h2>
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    adminService
      .getOverview({
        signal: controller.signal,
      })
      .then((data) => {
        if (controller.signal.aborted) return;

        setOverview(data);
        setError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setError(
          error.response?.data?.message ||
            "Unable to load administration dashboard."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [refresh]);

  function refreshDashboard() {
    setLoading(true);
    setRefresh((value) => value + 1);
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-indigo-500" />
        Loading administration dashboard...
      </div>
    );
  }

  if (error || !overview) {
    return (
      <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-10 text-center">
        <AlertCircle className="mx-auto text-red-500" />

        <p className="mt-4">
          {error || "Dashboard data is unavailable."}
        </p>

        <button
          onClick={refreshDashboard}
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const stats = [
    {
      label: "Total users",
      value: overview.totalUsers,
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-500",
    },
    {
      label: "Active users",
      value: overview.activeUsers,
      icon: UserCheck,
      color: "bg-emerald-500/10 text-emerald-500",
    },
    {
      label: "Disabled users",
      value: overview.disabledUsers,
      icon: UserX,
      color: "bg-red-500/10 text-red-500",
    },
    {
      label: "Total documents",
      value: overview.totalDocuments,
      icon: FileText,
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Conversations",
      value: overview.totalConversations,
      icon: MessageSquare,
      color: "bg-violet-500/10 text-violet-500",
    },
    {
      label: "Total messages",
      value: overview.totalMessages,
      icon: MessagesSquare,
      color: "bg-amber-500/10 text-amber-500",
    },
  ];

  const activePercentage = overview.totalUsers
    ? Math.round(
        (overview.activeUsers / overview.totalUsers) * 100
      )
    : 0;

  const totalAccounts =
    overview.totalUsers + overview.totalAdmins;

  return (
    <div className="space-y-7">
      {/* Welcome */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Welcome, {user?.name || "Administrator"}
          </h1>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Monitor accounts, documents and learning activity.
          </p>
        </div>

        <button
          type="button"
          onClick={refreshDashboard}
          className="flex items-center gap-2 rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-4 py-3 text-sm transition-colors hover:bg-[var(--workspace-hover)]"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Platform statistics */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">
          Platform overview
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Account status */}
        <section className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-6">
          <h2 className="text-lg font-semibold">
            Account status
          </h2>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Current USER accounts
          </p>

          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              <span>Active accounts</span>

              <span className="font-semibold text-[var(--workspace-success)]">
                {activePercentage}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Active accounts"
              aria-valuenow={activePercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-3 h-3 overflow-hidden rounded-full bg-[var(--workspace-hover)]"
            >
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${activePercentage}%` }}
              />
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Active users
              </span>

              <strong>{overview.activeUsers}</strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                Disabled users
              </span>

              <strong>{overview.disabledUsers}</strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <ShieldCheck
                  size={17}
                  className="text-indigo-500"
                />
                Administrators
              </span>

              <strong>{overview.totalAdmins}</strong>
            </div>
          </div>
        </section>

        {/* User management */}
        <section className="flex flex-col rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-6">
          <h2 className="text-lg font-semibold">
            User management
          </h2>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Review registered accounts and manage platform access.
          </p>

          <div className="mt-6 flex items-center gap-4 rounded-xl bg-[var(--workspace-hover)] p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
              <Users size={24} />
            </div>

            <div>
              <p className="text-sm text-[var(--workspace-muted)]">
                Registered accounts
              </p>

              <h3 className="mt-1 text-2xl font-bold">
                {totalAccounts}
              </h3>
            </div>
          </div>

          <div className="mb-6 mt-5 flex items-center gap-2 text-sm text-[var(--workspace-muted)]">
            <ShieldCheck
              size={18}
              className="shrink-0 text-[var(--workspace-success)]"
            />

            Administrator accounts are protected
          </div>

          <Link
            to="/admin/users"
            className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Manage users
            <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>

      <p className="text-xs text-[var(--workspace-muted)]">
        Demo statistics reflect locally stored accounts and activity.
      </p>
    </div>
  );
}
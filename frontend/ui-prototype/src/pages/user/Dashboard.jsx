import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Files,
  FileText,
  HardDrive,
  Layers,
  Upload,
  ArrowUpRight,
  MessageSquare,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { documentService } from "../../services/documentService";
import formatFileSize from "../../utils/formatFileSize";

function StatCard({ label, value, icon: Icon, color, loading }) {
  return (
    <article className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">

      <div className={`mb-5 inline-flex rounded-xl p-3 ${color}`}>
        <Icon size={22} />
      </div>

      <p className="text-sm font-medium text-[var(--workspace-muted)]">
        {label}
      </p>

      {loading ? (
        <div className="mt-3 h-8 w-24 animate-pulse rounded-md bg-[var(--workspace-hover)]" />
      ) : (
        <h3 className="mt-2 text-3xl font-semibold tracking-tight">
          {value}
        </h3>
      )}

    </article>
  );
}

export default function Dashboard() {
  const { user } = useAuth();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    documentService
      .getDocuments({ signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) {
          setDocuments(data);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Unable to load dashboard statistics.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [reloadKey]);

  function refreshDashboard() {
    setLoading(true);
    setError("");
    setReloadKey((previous) => previous + 1);
  }

  // Calculate statistics from available documents.

  const totalDocuments = documents.length;

  const totalSize = documents.reduce(
    (total, document) => total + document.size,
    0
  );

  const totalPdfs = documents.filter(
    (document) => document.category === "PDF"
  ).length;

  const totalCategories = new Set(
    documents.map(
      (document) => document.category || "OTHER"
    )
  ).size;

  const uploadedDocuments = documents.filter(
    (document) => document.status === "UPLOADED"
  ).length;

  const readyDocuments = documents.filter(
    (document) => document.status === "READY"
  ).length;

  const recentDocuments = [...documents]
    .sort(
      (a, b) =>
        new Date(b.uploadedAt) - new Date(a.uploadedAt)
    )
    .slice(0, 5);

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
        ? "Good afternoon"
        : "Good evening";

  const firstName =
    user?.name?.trim().split(" ")[0] || "there";

  const stats = [
    {
      label: "Total documents",
      value: totalDocuments,
      icon: Files,
      color:
        "bg-indigo-500/10 text-[var(--workspace-accent)]",
    },
    {
      label: "Storage used",
      value: formatFileSize(totalSize),
      icon: HardDrive,
      color:
        "bg-emerald-500/10 text-[var(--workspace-success)]",
    },
    {
      label: "PDF documents",
      value: totalPdfs,
      icon: FileText,
      color:
        "bg-amber-500/10 text-[var(--workspace-warning)]",
    },
    {
      label: "File categories",
      value: totalCategories,
      icon: Layers,
      color:
        "bg-blue-500/10 text-[var(--workspace-blue)]",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Welcome section */}

      <section className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {greeting}, {firstName}
          </h1>

          <p className="mt-2 text-sm text-[var(--workspace-muted)]">
            Manage your resources and continue learning.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            title="Refresh dashboard"
            aria-label="Refresh dashboard"
            disabled={loading}
            onClick={refreshDashboard}
            className="rounded-xl border border-[var(--workspace-border)] p-3 hover:bg-[var(--workspace-hover)] disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />
          </button>

          <Link
            to="/dashboard/documents"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Upload size={18} />
            Upload files
          </Link>

        </div>
      </section>

      {/* Error message */}

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4"
        >
          <AlertCircle size={20} className="text-red-500" />

          <p className="flex-1 text-sm">{error}</p>

          <button
            type="button"
            onClick={refreshDashboard}
            className="text-sm font-medium text-[var(--workspace-accent)]"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics cards */}

      <section>
        <h2 className="mb-4 text-lg font-semibold">
          Your learning at a glance
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              {...stat}
              value={error ? "—" : stat.value}
              loading={loading}
            />
          ))}

        </div>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">

        {/* Recent documents */}

        <section className="overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--workspace-border)] p-5">

            <div>
              <h2 className="text-lg font-semibold">
                Recent documents
              </h2>

              <p className="mt-1 text-sm text-[var(--workspace-muted)]">
                Your latest uploaded resources.
              </p>
            </div>

            <Link
              to="/dashboard/documents"
              className="flex items-center gap-1 text-sm font-medium text-[var(--workspace-accent)] hover:underline"
            >
              View all
              <ArrowUpRight size={16} />
            </Link>

          </div>

          {loading ? (
            <div className="space-y-3 p-5">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-lg bg-[var(--workspace-hover)]"
                />
              ))}

            </div>

          ) : error ? (

            <p className="p-8 text-center text-sm text-[var(--workspace-muted)]">
              Documents could not be loaded.
            </p>

          ) : recentDocuments.length === 0 ? (

            <div className="p-10 text-center">

              <Files
                size={36}
                className="mx-auto text-[var(--workspace-muted)]"
              />

              <h3 className="mt-4 font-semibold">
                No documents yet
              </h3>

              <p className="mt-2 text-sm text-[var(--workspace-muted)]">
                Upload your first learning resource.
              </p>

              <Link
                to="/dashboard/documents"
                className="mt-4 inline-block text-sm font-medium text-[var(--workspace-accent)]"
              >
                Upload a file
              </Link>

            </div>

          ) : (

            <div className="divide-y divide-[var(--workspace-border)]">

              {recentDocuments.map((document) => (
                <div
                  key={document.id}
                  className="flex items-center gap-3 p-4"
                >

                  <div className="shrink-0 rounded-xl bg-indigo-500/10 p-3 text-[var(--workspace-accent)]">
                    <FileText size={21} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p
                      title={document.name}
                      className="truncate text-sm font-medium"
                    >
                      {document.name}
                    </p>

                    <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                      {formatFileSize(document.size)}
                      {" · "}
                      {document.category || "OTHER"}
                    </p>

                  </div>

                  <span className="shrink-0 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-[var(--workspace-blue)]">
                    {document.status === "UPLOADED"
                      ? "Uploaded"
                      : document.status}
                  </span>

                </div>
              ))}

            </div>

          )}

        </section>

        <div className="space-y-6">

          {/* Document processing status */}

          <section className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">

            <h2 className="text-lg font-semibold">
              Document status
            </h2>

            <div className="mt-5 space-y-4">

              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--workspace-muted)]">
                  Uploaded
                </p>

                <span className="font-semibold text-[var(--workspace-blue)]">
                  {loading || error ? "—" : uploadedDocuments}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--workspace-muted)]">
                  Ready for AI queries
                </p>

                <span className="font-semibold text-[var(--workspace-success)]">
                  {loading || error ? "—" : readyDocuments}
                </span>
              </div>

            </div>

            <p className="mt-5 rounded-xl bg-[var(--workspace-hover)] p-3 text-xs leading-relaxed text-[var(--workspace-muted)]">
              AI document processing is not connected yet.
              Uploaded files are available in your library.
            </p>

          </section>

          {/* Recent conversations */}

          <section className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">

            <h2 className="text-lg font-semibold">
              Recent conversations
            </h2>

            <div className="py-8 text-center">

              <MessageSquare
                size={32}
                className="mx-auto text-[var(--workspace-muted)]"
              />

              <p className="mt-3 text-sm text-[var(--workspace-muted)]">
                Conversations will appear here after
                the chat module is connected.
              </p>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
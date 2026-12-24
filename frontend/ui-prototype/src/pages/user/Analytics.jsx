import { useEffect, useState } from "react";
import {
  FileText,
  MessageSquare,
  MessagesSquare,
  Layers,
  RefreshCw,
  Loader2,
  AlertCircle,
  BarChart3,
} from "lucide-react";

import { documentService } from "../../services/documentService";
import { chatService } from "../../services/chatService";

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={22} />
      </div>

      <p className="text-sm text-[var(--workspace-muted)]">
        {label}
      </p>

      <h2 className="mt-2 text-3xl font-bold">{value}</h2>
    </div>
  );
}

function dateKey(value) {
  const date = new Date(value);

  return [
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  ].join("-");
}

function getUploadActivity(documents) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();

    date.setDate(date.getDate() - (6 - index));

    const count = documents.filter(
      (document) => dateKey(document.uploadedAt) === dateKey(date)
    ).length;

    return {
      key: dateKey(date),
      label: date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      count,
    };
  });
}

function getDistribution(documents, field) {
  const counts = {};

  documents.forEach((document) => {
    const name = document[field] || "Unknown";

    counts[name] = (counts[name] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((first, second) => second.count - first.count);
}

function DistributionCard({ title, items, total }) {
  return (
    <section className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5 sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>

      <div className="mt-6 space-y-5">
        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-[var(--workspace-muted)]">
            No document data available.
          </p>
        ) : (
          items.map((item) => {
            const percentage = Math.round(
              (item.count / total) * 100
            );

            return (
              <div key={item.name}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-medium">
                    {item.name}
                  </span>

                  <span className="text-[var(--workspace-muted)]">
                    {item.count} files · {percentage}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label={item.name}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2.5 overflow-hidden rounded-full bg-[var(--workspace-hover)]"
                >
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

export default function Analytics() {
  const [documents, setDocuments] = useState([]);
  const [chats, setChats] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      documentService.getDocuments({
        signal: controller.signal,
      }),
      chatService.getChats({
        signal: controller.signal,
      }),
    ])
      .then(([documentList, chatList]) => {
        if (controller.signal.aborted) return;

        setDocuments(documentList);
        setChats(chatList);
        setError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setError(
          error.response?.data?.message ||
            "Unable to load analytics."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [refresh]);

  function refreshAnalytics() {
    setLoading(true);
    setRefresh((value) => value + 1);
  }

  const totalMessages = chats.reduce(
    (total, chat) => total + chat.messageCount,
    0
  );

  const fileCategories = getDistribution(
    documents,
    "category"
  );

  const documentStatuses = getDistribution(
    documents,
    "status"
  );

  const uploadActivity = getUploadActivity(documents);

  const maxUploads = Math.max(
    1,
    ...uploadActivity.map((item) => item.count)
  );

  const weeklyUploads = uploadActivity.reduce(
    (total, item) => total + item.count,
    0
  );

  const stats = [
    {
      label: "Total documents",
      value: documents.length,
      icon: FileText,
      color: "bg-indigo-500/10 text-indigo-500",
    },
    {
      label: "Conversations",
      value: chats.length,
      icon: MessageSquare,
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Total messages",
      value: totalMessages,
      icon: MessagesSquare,
      color: "bg-emerald-500/10 text-emerald-500",
    },
    {
      label: "File categories",
      value: fileCategories.length,
      icon: Layers,
      color: "bg-amber-500/10 text-amber-500",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-indigo-500" />
        Loading analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-10 text-center">
        <AlertCircle className="mx-auto text-red-500" />

        <p className="mt-4">{error}</p>

        <button
          onClick={refreshAnalytics}
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Learning Analytics
          </h1>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Track your documents and conversation activity.
          </p>
        </div>

        <button
          onClick={refreshAnalytics}
          className="flex items-center gap-2 rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-4 py-3 text-sm hover:bg-[var(--workspace-hover)]"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Upload activity */}
      <section className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">
              Document upload activity
            </h2>

            <p className="mt-1 text-sm text-[var(--workspace-muted)]">
              Last 7 days · {weeklyUploads} uploads currently in your library
            </p>
          </div>

          <BarChart3
            size={24}
            className="text-indigo-500"
          />
        </div>

        <div className="mt-8 grid grid-cols-7 gap-2 sm:gap-5">
          {uploadActivity.map((item) => (
            <div
              key={item.key}
              className="flex min-w-0 flex-col items-center"
            >
              <div className="flex h-44 w-full flex-col items-center justify-end">
                <span className="mb-2 text-xs font-medium">
                  {item.count}
                </span>

                <div
                  title={`${item.label}: ${item.count} uploads`}
                  className="w-full max-w-14 rounded-t-lg bg-indigo-500"
                  style={{
                    height:
                      item.count === 0
                        ? "0px"
                        : `${(item.count / maxUploads) * 140}px`,
                  }}
                />

                <div className="w-full border-b border-[var(--workspace-border)]" />
              </div>

              <span className="mt-3 text-center text-xs text-[var(--workspace-muted)]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Document analysis */}
      <div className="grid gap-5 lg:grid-cols-2">
        <DistributionCard
          title="File distribution"
          items={fileCategories}
          total={documents.length}
        />

        <DistributionCard
          title="Document processing status"
          items={documentStatuses}
          total={documents.length}
        />
      </div>

      <div className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4 text-sm text-[var(--workspace-muted)]">
        Analytics are calculated from locally stored documents and
        conversations. AI accuracy and retrieval performance metrics
        will be available after RAG integration and evaluation.
      </div>
    </div>
  );
}
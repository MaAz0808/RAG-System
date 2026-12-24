import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  MessagesSquare,
  Search,
  Plus,
  Pencil,
  Trash2,
  ArrowUpRight,
  Loader2,
  History,
  AlertCircle,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import { chatService } from "../../services/chatService";

function formatDate(date) {
  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ChatActionDialog({ action, onClose, onSave, saving }) {
  const dialog = useRef(null);
  const [title, setTitle] = useState(action.chat.title);

  const isDelete = action.type === "delete";

  useEffect(() => {
    const element = dialog.current;

    element.showModal();

    return () => element.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    if (!isDelete && !title.trim()) return;

    onSave(title.trim());
  }

  return (
    <dialog
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();

        if (!saving) onClose();
      }}
      aria-labelledby="chat-dialog-title"
      className="fixed inset-0 m-auto w-[90vw] max-w-md rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-6 text-[var(--workspace-text)] shadow-xl backdrop:bg-black/50"
    >
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between gap-3">
          <h2
            id="chat-dialog-title"
            className="text-lg font-semibold"
          >
            {isDelete
              ? "Delete conversation?"
              : "Rename conversation"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
            className="rounded-lg p-2 hover:bg-[var(--workspace-hover)]"
          >
            <X size={19} />
          </button>
        </div>

        {isDelete ? (
          <div className="mt-4 space-y-2">
            <p className="break-words font-medium">
              {action.chat.title}
            </p>

            <p className="text-sm text-[var(--workspace-muted)]">
              This conversation and its messages will be permanently
              deleted. Your uploaded documents will not be affected.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-2">
            <label
              htmlFor="conversation-title"
              className="text-sm font-medium"
            >
              Conversation name
            </label>

            <input
              id="conversation-title"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              maxLength={100}
              required
              disabled={saving}
              className="w-full rounded-xl border border-[var(--workspace-border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-indigo-500"
            />

            <p className="text-right text-xs text-[var(--workspace-muted)]">
              {title.length}/100
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="rounded-lg border border-[var(--workspace-border)] px-4 py-2.5 text-sm hover:bg-[var(--workspace-hover)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving || (!isDelete && !title.trim())}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50 ${
              isDelete
                ? "bg-red-600 hover:bg-red-700"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {saving && (
              <Loader2 size={16} className="animate-spin" />
            )}

            {isDelete ? "Delete" : "Save changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default function ChatHistory() {
  const [chats, setChats] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const [action, setAction] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    chatService
      .getChats({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;

        setChats(data);
        setError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setError(
          error.response?.data?.message ||
            "Unable to load conversation history."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [retry]);

  const totalMessages = chats.reduce(
    (total, chat) => total + chat.messageCount,
    0
  );

  const filteredChats = chats
    .filter((chat) =>
      chat.title.toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((first, second) => {
      if (sort === "name") {
        return first.title.localeCompare(second.title);
      }

      const firstDate = new Date(first.updatedAt).getTime();
      const secondDate = new Date(second.updatedAt).getTime();

      return sort === "oldest"
        ? firstDate - secondDate
        : secondDate - firstDate;
    });

  async function handleAction(title) {
    if (!action || saving) return;

    setSaving(true);

    try {
      if (action.type === "delete") {
        await chatService.deleteChat(action.chat.id);

        setChats((previous) =>
          previous.filter((chat) => chat.id !== action.chat.id)
        );

        toast.success("Conversation deleted");
      } else {
        const updatedChat = await chatService.renameChat(
          action.chat.id,
          title
        );

        setChats((previous) =>
          previous.map((chat) =>
            chat.id === updatedChat.id
              ? {
                  ...chat,
                  title: updatedChat.title,
                  updatedAt: updatedChat.updatedAt,
                }
              : chat
          )
        );

        toast.success("Conversation renamed");
      }

      setAction(null);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update conversation."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-indigo-500" />
        Loading conversation history...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-10 text-center">
        <AlertCircle className="mx-auto text-red-500" />

        <p className="mt-4">{error}</p>

        <button
          onClick={() => {
            setLoading(true);
            setRetry((value) => value + 1);
          }}
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Chat History
          </h1>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Review and manage your previous conversations.
          </p>
        </div>

        <Link
          to="/dashboard/chat"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          New conversation
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
            <MessageSquare size={22} />
          </div>

          <p className="text-sm text-[var(--workspace-muted)]">
            Total conversations
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {chats.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <MessagesSquare size={22} />
          </div>

          <p className="text-sm text-[var(--workspace-muted)]">
            Total messages
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {totalMessages}
          </h2>
        </div>
      </div>

      {/* Conversation list */}
      <section className="overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">
        <div className="border-b border-[var(--workspace-border)] p-5">
          <h2 className="text-lg font-semibold">
            Your conversations
          </h2>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            {filteredChats.length} of {chats.length} conversations
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-[var(--workspace-border)] px-4 py-3">
              <Search
                size={18}
                className="text-[var(--workspace-muted)]"
              />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                aria-label="Search conversations"
                placeholder="Search conversations..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort conversations"
              className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-4 py-3 text-sm outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {filteredChats.length === 0 ? (
          <div className="p-12 text-center">
            <History
              size={40}
              className="mx-auto text-[var(--workspace-muted)]"
            />

            <h3 className="mt-4 font-semibold">
              {chats.length === 0
                ? "No conversations yet"
                : "No matching conversations"}
            </h3>

            <p className="mt-2 text-sm text-[var(--workspace-muted)]">
              {chats.length === 0
                ? "Start a conversation with your documents."
                : "Try searching with a different keyword."}
            </p>

            {chats.length === 0 && (
              <Link
                to="/dashboard/chat"
                className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm text-white"
              >
                Start conversation
              </Link>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[var(--workspace-border)]">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                className="flex flex-wrap items-center gap-4 p-5 hover:bg-[var(--workspace-hover)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                  <MessageSquare size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <Link
                    to={`/dashboard/chat?chatId=${encodeURIComponent(chat.id)}`}
                    className="block truncate font-semibold hover:text-[var(--workspace-accent)]"
                  >
                    {chat.title}
                  </Link>

                  <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                    {chat.documentIds.length} documents ·{" "}
                    {chat.messageCount} messages
                  </p>

                  <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                    Updated {formatDate(chat.updatedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/dashboard/chat?chatId=${encodeURIComponent(chat.id)}`}
                    title="Open conversation"
                    aria-label={`Open ${chat.title}`}
                    className="rounded-lg p-2.5 text-indigo-500 hover:bg-indigo-500/10"
                  >
                    <ArrowUpRight size={19} />
                  </Link>

                  <button
                    onClick={() =>
                      setAction({ type: "rename", chat })
                    }
                    title="Rename conversation"
                    aria-label={`Rename ${chat.title}`}
                    className="rounded-lg p-2.5 text-[var(--workspace-muted)] hover:bg-indigo-500/10 hover:text-indigo-500"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() =>
                      setAction({ type: "delete", chat })
                    }
                    title="Delete conversation"
                    aria-label={`Delete ${chat.title}`}
                    className="rounded-lg p-2.5 text-[var(--workspace-muted)] hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {action && (
        <ChatActionDialog
          key={`${action.type}-${action.chat.id}`}
          action={action}
          saving={saving}
          onSave={handleAction}
          onClose={() => setAction(null)}
        />
      )}
    </div>
  );
}
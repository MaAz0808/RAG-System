import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Bot,
  Plus,
  Send,
  FileText,
  MessageSquare,
  Search,
  Copy,
  Loader2,
  ArrowRight,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import toast from "react-hot-toast";

import { chatService } from "../../services/chatService";
import { documentService } from "../../services/documentService";

function formatTime(date) {
  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getError(error, fallback) {
  return error.response?.data?.message || fallback;
}

export default function Chat() {
  const [searchParams, setSearchParams] = useSearchParams();
  const chatId = searchParams.get("chatId");

  const [documents, setDocuments] = useState([]);
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [question, setQuestion] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState("");

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [sending, setSending] = useState(false);

  const [loadError, setLoadError] = useState("");
  const [chatError, setChatError] = useState(null);
  const [retry, setRetry] = useState(0);
  const [chatRetry, setChatRetry] = useState(0);

  const messageArea = useRef(null);

  const chat = activeChat?.id === chatId ? activeChat : null;

  const messages = chat?.messages || [];

  const busy = creating || sending;

  // Load documents and conversation history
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
        setLoadError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setLoadError(
          getError(error, "Unable to load your workspace.")
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [retry]);

  // Load the selected conversation
  useEffect(() => {
    if (!chatId) return;

    const controller = new AbortController();

    chatService
      .getChat(chatId, {
        signal: controller.signal,
      })
      .then((data) => {
        if (controller.signal.aborted) return;

        setActiveChat(data);
        setChatError(null);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setChatError({
          id: chatId,
          message: getError(error, "Unable to load conversation."),
        });
      });

    return () => controller.abort();
  }, [chatId, chatRetry]);

  // Scroll to the latest message
  useEffect(() => {
    if (messageArea.current) {
      messageArea.current.scrollTop =
        messageArea.current.scrollHeight;
    }
  }, [chatId, messages.length, pendingQuestion]);

  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedDocuments = documents.filter((document) =>
    selectedIds.includes(document.id)
  );

  function toggleDocument(id) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function updateHistory(updatedChat) {
    const summary = {
      id: updatedChat.id,
      title: updatedChat.title,
      documentIds: updatedChat.documentIds,
      messageCount: updatedChat.messages.length,
      createdAt: updatedChat.createdAt,
      updatedAt: updatedChat.updatedAt,
    };

    setChats((previous) => [
      summary,
      ...previous.filter((item) => item.id !== summary.id),
    ]);
  }

  function newConversation() {
    setActiveChat(null);
    setSelectedIds([]);
    setQuestion("");
    setChatError(null);
    setSearchParams({});
  }

  function openConversation(id) {
    if (id === chatId) return;

    setActiveChat(null);
    setChatError(null);
    setQuestion("");
    setSearchParams({ chatId: id });
  }

  async function createConversation() {
    if (!selectedDocuments.length) {
      toast.error("Select at least one document.");
      return;
    }

    setCreating(true);

    try {
      const data = await chatService.createChat(
        selectedDocuments.map((document) => document.id)
      );

      updateHistory(data);
      setActiveChat(null);
      setChatError(null);
      setSearchParams({ chatId: data.id });
    } catch (error) {
      toast.error(
        getError(error, "Unable to create conversation.")
      );
    } finally {
      setCreating(false);
    }
  }

  async function handleSend(event) {
    event.preventDefault();

    const text = question.trim();

    if (!text || !chat || sending) return;

    if (text.length > 3000) {
      toast.error("Question must not exceed 3000 characters.");
      return;
    }

    setSending(true);
    setPendingQuestion(text);
    setQuestion("");

    try {
      const updatedChat = await chatService.sendMessage(
        chat.id,
        text
      );

      setActiveChat(updatedChat);
      updateHistory(updatedChat);
    } catch (error) {
      setQuestion(text);

      toast.error(
        getError(error, "Unable to send your question.")
      );
    } finally {
      setPendingQuestion("");
      setSending(false);
    }
  }

  async function copyMessage(content) {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Response copied");
    } catch {
      toast.error("Unable to copy response");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-indigo-500" />
        Loading your workspace...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-10 text-center">
        <AlertCircle className="mx-auto mb-4 text-red-500" />

        <h2 className="font-semibold">{loadError}</h2>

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
            AI Assistant
          </h1>

          <p className="mt-1 text-sm text-[var(--workspace-muted)]">
            Start a conversation with your learning documents.
          </p>
        </div>

        <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
          Mock mode
        </span>
      </div>

      <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
        {/* Conversation sidebar */}
        <aside className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4">
          <button
            onClick={newConversation}
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Plus size={19} />
            New conversation
          </button>

          <h2 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wide text-[var(--workspace-muted)]">
            Recent conversations
          </h2>

          <div className="max-h-80 space-y-1 overflow-y-auto">
            {chats.length === 0 ? (
              <p className="px-2 py-4 text-sm text-[var(--workspace-muted)]">
                No conversations yet.
              </p>
            ) : (
              chats.map((item) => (
                <button
                  key={item.id}
                  disabled={busy}
                  onClick={() => openConversation(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm disabled:opacity-50 ${
                    item.id === chatId
                      ? "bg-indigo-500/10 text-[var(--workspace-accent)]"
                      : "hover:bg-[var(--workspace-hover)]"
                  }`}
                >
                  <MessageSquare
                    size={17}
                    className="shrink-0"
                  />

                  <div className="min-w-0">
                    <p className="truncate font-medium">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                      {item.messageCount} messages
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Main workspace */}
        <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">
          {!chatId ? (
            <div className="p-5 sm:p-8">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                  <BookOpen size={30} />
                </div>

                <h2 className="text-xl font-semibold">
                  What would you like to study?
                </h2>

                <p className="mt-2 text-sm text-[var(--workspace-muted)]">
                  Select one or more documents to begin.
                </p>
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">Your documents</h3>

                <span className="text-sm text-[var(--workspace-muted)]">
                  {selectedDocuments.length} selected
                </span>
              </div>

              <div className="mb-4 flex items-center gap-3 rounded-xl border border-[var(--workspace-border)] px-4 py-3">
                <Search
                  size={18}
                  className="text-[var(--workspace-muted)]"
                />

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search your documents..."
                  aria-label="Search documents"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>

              {documents.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--workspace-border)] p-8 text-center">
                  <FileText className="mx-auto text-[var(--workspace-muted)]" />

                  <p className="mt-3 text-sm">
                    Upload a document to get started.
                  </p>

                  <Link
                    to="/dashboard/documents"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--workspace-accent)]"
                  >
                    Open document library
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : filteredDocuments.length === 0 ? (
                <p className="py-6 text-center text-sm text-[var(--workspace-muted)]">
                  No matching documents found.
                </p>
              ) : (
                <div className="max-h-72 space-y-2 overflow-y-auto">
                  {filteredDocuments.map((document) => (
                    <label
                      key={document.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
                        selectedIds.includes(document.id)
                          ? "border-indigo-500 bg-indigo-500/5"
                          : "border-[var(--workspace-border)] hover:bg-[var(--workspace-hover)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(
                          document.id
                        )}
                        disabled={creating}
                        onChange={() =>
                          toggleDocument(document.id)
                        }
                        className="h-4 w-4 shrink-0 accent-indigo-600"
                      />

                      <FileText
                        size={21}
                        className="shrink-0 text-indigo-500"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {document.name}
                        </p>

                        <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                          {document.category} · {document.status}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={createConversation}
                  disabled={
                    creating || !selectedDocuments.length
                  }
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {creating ? (
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <ArrowRight size={17} />
                  )}

                  Start conversation
                </button>
              </div>
            </div>
          ) : chatError?.id === chatId ? (
            <div className="p-10 text-center">
              <AlertCircle className="mx-auto text-red-500" />

              <p className="mt-4">{chatError.message}</p>

              <button
                onClick={() => {
                  setChatError(null);
                  setChatRetry((value) => value + 1);
                }}
                className="mt-4 text-sm text-[var(--workspace-accent)]"
              >
                Try again
              </button>
            </div>
          ) : !chat ? (
            <div className="flex min-h-96 items-center justify-center gap-2 text-sm">
              <Loader2
                size={20}
                className="animate-spin text-indigo-500"
              />
              Loading conversation...
            </div>
          ) : (
            <>
              {/* Chat header */}
              <header className="border-b border-[var(--workspace-border)] p-5">
                <h2 className="truncate font-semibold">
                  {chat.title}
                </h2>

                <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                  {chat.documentIds.length} selected documents
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {chat.documentIds.map((id) => (
                    <span
                      key={id}
                      className="flex max-w-full items-center gap-2 rounded-lg bg-[var(--workspace-hover)] px-3 py-1.5 text-xs"
                    >
                      <FileText
                        size={14}
                        className="shrink-0"
                      />

                      <span className="truncate">
                        {documents.find(
                          (document) => document.id === id
                        )?.name || "Unavailable document"}
                      </span>
                    </span>
                  ))}
                </div>
              </header>

              {/* Messages */}
              <div
                ref={messageArea}
                role="log"
                aria-label="Conversation messages"
                className="h-[460px] space-y-6 overflow-y-auto p-5 sm:p-6"
              >
                {!messages.length && !sending && (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <Bot
                      size={42}
                      className="mb-4 text-indigo-500"
                    />

                    <h3 className="text-lg font-semibold">
                      Start learning
                    </h3>

                    <p className="mt-2 text-sm text-[var(--workspace-muted)]">
                      Ask your first question about the selected
                      documents.
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === "USER"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "ASSISTANT" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                        <Bot size={20} />
                      </div>
                    )}

                    <div
                      className={`max-w-[90%] sm:max-w-[80%] ${
                        message.role === "USER"
                          ? "rounded-2xl rounded-tr-sm bg-indigo-600 p-4 text-white"
                          : "rounded-2xl rounded-tl-sm border border-[var(--workspace-border)] bg-[var(--workspace-bg)] p-4"
                      }`}
                    >
                      {message.role === "ASSISTANT" && (
                        <p className="mb-2 text-sm font-semibold">
                          IntelliStudy Assistant
                        </p>
                      )}

                      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                        {message.content}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-4">
                        <span className="text-xs opacity-70">
                          {formatTime(message.createdAt)}
                        </span>

                        {message.role === "ASSISTANT" && (
                          <button
                            onClick={() =>
                              copyMessage(message.content)
                            }
                            className="flex items-center gap-1 text-xs hover:text-indigo-500"
                            aria-label="Copy response"
                          >
                            <Copy size={14} />
                            Copy
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {sending && (
                  <>
                    <div className="flex justify-end">
                      <div className="max-w-[80%] whitespace-pre-wrap break-words rounded-2xl bg-indigo-600 p-4 text-sm text-white">
                        {pendingQuestion}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-[var(--workspace-muted)]">
                      <Loader2
                        size={18}
                        className="animate-spin text-indigo-500"
                      />

                      Preparing mock response...
                    </div>
                  </>
                )}
              </div>

              {/* Message input */}
              <footer className="border-t border-[var(--workspace-border)] p-4 sm:p-5">
                <form
                  onSubmit={handleSend}
                  className="flex items-end gap-3 rounded-xl border border-[var(--workspace-border)] p-3 focus-within:border-indigo-500"
                >
                  <textarea
                    value={question}
                    onChange={(event) =>
                      setQuestion(event.target.value)
                    }
                    disabled={sending}
                    maxLength={3000}
                    rows={2}
                    aria-label="Your question"
                    placeholder="Ask a question..."
                    className="min-w-0 flex-1 resize-none bg-transparent p-1 text-sm outline-none"
                  />

                  <button
                    type="submit"
                    disabled={sending || !question.trim()}
                    aria-label="Send message"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40"
                  >
                    {sending ? (
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                    ) : (
                      <Send size={18} />
                    )}
                  </button>
                </form>

                <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[var(--workspace-muted)]">
                  <span>
                    Mock responses only. RAG integration is pending.
                  </span>

                  <span>{question.length}/3000</span>
                </div>
              </footer>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
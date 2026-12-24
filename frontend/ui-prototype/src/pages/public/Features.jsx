import { Link } from "react-router-dom";

import {
  Files,
  Eye,
  MessageSquare,
  History,
  BarChart3,
  Users,
  ArrowRight,
  Info,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const features = [
  {
    icon: Files,
    title: "Document management",
    description:
      "Manage multiple PDFs and other learning materials in a single workspace.",
    items: [
      "Multiple file uploads",
      "Search, filter and sort documents",
      "Download and delete files",
    ],
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: Eye,
    title: "Document previews",
    description:
      "Explore supported documents directly inside your workspace.",
    items: [
      "PDF page navigation and zoom",
      "Image and text previews",
      "Download unsupported formats",
    ],
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MessageSquare,
    title: "Chat workspace",
    description:
      "Explore document-based conversations using the mock chat API.",
    items: [
      "Select multiple documents",
      "Create study conversations",
      "Simulated assistant responses",
    ],
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: History,
    title: "Conversation history",
    description:
      "Keep your previous study conversations organized and accessible.",
    items: [
      "Saved conversations",
      "Search and rename chats",
      "Delete unwanted conversations",
    ],
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: BarChart3,
    title: "Learning analytics",
    description:
      "Understand your document usage and recorded learning activity.",
    items: [
      "Document and storage statistics",
      "File category distribution",
      "Conversation activity",
    ],
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: Users,
    title: "User administration",
    description:
      "Separate workspaces for users and administrators in the demo.",
    items: [
      "USER and ADMIN roles",
      "Registered account management",
      "Enable and disable user accounts",
    ],
    color: "bg-emerald-50 text-emerald-600",
  },
];

export default function Features() {
  const { user } = useAuth();

  const workspacePath =
    user?.role === "ADMIN"
      ? "/admin/dashboard"
      : "/dashboard";

  return (
    <div>

      {/* Page heading */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-[#f8f9fc] to-blue-50">

        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 xl:px-10">

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Platform features
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Explore the document management, conversation and
            administration tools currently available in IntelliStudy.
          </p>

        </div>

      </section>

      {/* Available features */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 xl:px-10">

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map(
            ({ icon: Icon, title, description, items, color }) => (

              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-200"
              >

                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                  <Icon size={24} />
                </div>

                <h2 className="text-lg font-semibold text-slate-900">
                  {title}
                </h2>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {description}
                </p>

                <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                  {items.map((item) => (

                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      {item}
                    </li>

                  ))}

                </ul>

              </article>

            )
          )}

        </div>

        {/* Current development scope */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-5">

          <Info
            size={21}
            className="mt-0.5 shrink-0 text-indigo-600"
          />

          <div>

            <h2 className="font-semibold text-slate-900">
              About the current prototype
            </h2>

            <p className="mt-1 text-sm leading-7 text-slate-600">
              Document management, authentication and conversation
              interfaces use mock APIs and browser storage.
              Actual document retrieval, AI-generated answers
              and source citations require RAG integration.
            </p>

          </div>

        </div>

        <div className="mt-7 flex justify-center">

          <Link
            to={user ? workspacePath : "/login"}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            {user ? "Open workspace" : "Sign in to IntelliStudy"}
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}
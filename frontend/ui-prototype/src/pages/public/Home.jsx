import { Link } from "react-router-dom";

import {
  ArrowRight,
  Files,
  FileText,
  MessageSquare,
  BarChart3,
  Users,
  Upload,
  FolderOpen,
  BookOpen,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

const demoMode =
  import.meta.env.DEV ||
  import.meta.env.VITE_DEMO_MODE === "true";

const features = [
  {
    icon: Files,
    title: "Document library",
    description:
      "Upload multiple PDFs and other files. Search, organize, download and preview your documents.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: MessageSquare,
    title: "Chat and history",
    description:
      "Select documents for mock conversations and revisit, search or manage your saved chats.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: BarChart3,
    title: "Learning activity",
    description:
      "Track document uploads, file categories, conversations and activity through your dashboard.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Users,
    title: "Account management",
    description:
      "Separate USER and ADMIN workspaces with account status management in the demo environment.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const sampleDocuments = [
  {
    name: "Java Basics.pdf",
    type: "PDF",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    name: "Database Notes.pdf",
    type: "PDF",
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Study Notes.txt",
    type: "TXT",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Upload documents",
    description:
      "Add PDFs, notes and other learning materials to your library.",
  },
  {
    icon: FolderOpen,
    title: "Explore your library",
    description:
      "Organize and preview your documents before selecting them for study.",
  },
  {
    icon: MessageSquare,
    title: "Start a conversation",
    description:
      "Select your documents and explore the mock chat workspace.",
  },
];

export default function Home() {
  const { user } = useAuth();

  const workspacePath =
    user?.role === "ADMIN"
      ? "/admin/dashboard"
      : "/dashboard";

  const primaryPath = user ? workspacePath : "/login";

  const primaryLabel = user
    ? "Open workspace"
    : demoMode
      ? "Try the demo"
      : "Sign in";

  return (
    <div>

      {/* Hero section */}
      <section
        className="border-b border-slate-200 bg-[#f7f8fc]"
        style={{
          backgroundImage: `
            radial-gradient(
              ellipse at 5% 10%,
              #ede9fe 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse at 95% 90%,
              #dbeafe 0%,
              transparent 45%
            )
          `,
        }}
      >

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:py-20 xl:px-10">

          <div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">

              Your study materials,

              <span className="mt-2 block text-indigo-600">
                organized in one place.
              </span>

            </h1>

            <p className="mt-5 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Upload and explore your documents, manage study
              conversations and track your learning activity
              with IntelliStudy.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                to={primaryPath}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >

                {primaryLabel}
                <ArrowRight size={18} />

              </Link>

              <a
                href="#workspace-features"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600"
              >
                Explore features
              </a>

            </div>

            <div className="mt-6 max-w-lg border-l-2 border-indigo-300 pl-4 text-sm leading-6 text-slate-500">
              Current prototype includes document management
              and mock conversations. Document-grounded AI
              answers will be available after RAG integration.
            </div>

          </div>

          {/* Example workspace */}
          <div className="overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_20px_65px_rgba(71,52,120,0.12)]">

            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 sm:px-6">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <FolderOpen size={23} />
                </div>

                <div>

                  <h2 className="font-semibold text-slate-900">
                    Document library
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Example workspace
                  </p>

                </div>

              </div>

              <span className="shrink-0 text-xs font-medium text-slate-500">
                3 files
              </span>

            </div>

            <div className="space-y-3 p-5 sm:p-6">

              {sampleDocuments.map((file) => (
                <div
                  key={file.name}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >

                  <div className={`shrink-0 rounded-lg p-2.5 ${file.color}`}>
                    <FileText size={21} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="truncate text-sm font-medium text-slate-900">
                      {file.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Study material
                    </p>

                  </div>

                  <span className="shrink-0 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600">
                    {file.type}
                  </span>

                </div>
              ))}

              <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">

                <MessageSquare
                  size={21}
                  className="mt-0.5 shrink-0 text-indigo-600"
                />

                <div>

                  <h3 className="text-sm font-semibold text-slate-800">
                    Study conversations
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-slate-600">
                    Select one or more documents to start
                    a conversation in the mock workspace.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Available features */}
      <section
        id="workspace-features"
        className="scroll-mt-24 bg-white"
      >

        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-16 xl:px-10">

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

            <div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Your workspace essentials
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Tools available in the current IntelliStudy prototype.
              </p>

            </div>

            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
            >
              View all features
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {features.map(({ icon: Icon, title, description, color }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-200"
              >

                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                  <Icon size={24} />
                </div>

                <h3 className="text-base font-semibold text-slate-900">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* Getting started */}
      <section className="border-y border-slate-200 bg-[#f8f9fc]">

        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-16 xl:px-10">

          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">
            Getting started
          </h2>

          <ol className="mt-10 grid gap-8 md:grid-cols-3">

            {steps.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="flex items-start gap-4"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                  <Icon size={23} />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-900">
                    {index + 1}. {title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {description}
                  </p>

                </div>

              </li>
            ))}

          </ol>

        </div>

      </section>

      {/* Account access */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 xl:px-10">

        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 sm:p-8">

          <div className="flex items-center gap-4">

            <div className="hidden shrink-0 rounded-xl bg-indigo-100 p-3 text-indigo-600 sm:block">
              <BookOpen size={26} />
            </div>

            <div>

              <h2 className="text-xl font-bold text-slate-900">
                {user
                  ? "Continue your learning"
                  : "Create your study workspace"}
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                {user
                  ? "Access your IntelliStudy workspace."
                  : "Register to organize your own learning documents."}
              </p>

            </div>

          </div>

          <Link
            to={user ? workspacePath : "/register"}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >

            {user ? "Open workspace" : "Create account"}

            <ArrowRight size={18} />

          </Link>

        </div>

      </section>

    </div>
  );
}
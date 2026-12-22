
import {
  ArrowRight,
  Sparkles,
  Files,
  MessageSquare,
  Brain,
  ShieldCheck,
  History,
  ChartNoAxesColumn,
  UploadCloud,
  Search,
  BookOpen,
  CheckCircle2,
  FileText,
} from "lucide-react";

import { Link } from "react-router-dom";

const features = [
  {
    icon: Files,
    title: "Multiple PDF Support",
    description:
      "Upload and organize multiple documents in one intelligent workspace.",
  },
  {
    icon: MessageSquare,
    title: "Intelligent AI Chat",
    description:
      "Ask questions across your documents and receive evidence-based answers.",
  },
  {
    icon: Brain,
    title: "AI Learning Tools",
    description:
      "Generate summaries and quizzes to improve your understanding.",
  },
  {
    icon: History,
    title: "Smart Chat History",
    description:
      "Save, organize and revisit previous learning conversations.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Learning Analytics",
    description:
      "Track document activity, learning progress and quiz performance.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Workspace",
    description:
      "Designed for private document access and role-based authorization.",
  },
];

const steps = [
  {
    icon: UploadCloud,
    title: "Upload Documents",
    text: "Add one or multiple PDF documents.",
  },
  {
    icon: Search,
    title: "Process & Retrieve",
    text: "Find relevant information using hybrid retrieval.",
  },
  {
    icon: BookOpen,
    title: "Learn with AI",
    text: "Get answers, citations, summaries and quizzes.",
  },
];

export default function Home() {
  return (
    <div className="bg-[#080e1c]">

      {/* HERO SECTION */}

      <section className="hero-glow px-6 pb-20 pt-14
                          text-center md:pt-20">

        <div className="mx-auto max-w-5xl">

          <div className="mb-8 inline-flex items-center gap-2
                          rounded-full border border-indigo-500/30
                          bg-indigo-500/10 px-4 py-2
                          text-sm text-indigo-300">

            <Sparkles size={16} />
            Next Generation AI Learning Platform

          </div>

          <h1 className="text-4xl font-bold leading-tight
                         tracking-tight text-white md:text-6xl">

            Turn your documents into knowledge.

            <span className="mt-3 block bg-gradient-to-r
                             from-indigo-400 to-purple-400
                             bg-clip-text text-transparent">

              Learn smarter with AI.

            </span>

          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg
                        leading-8 text-slate-400">

            Upload multiple PDFs, ask intelligent questions,
            explore verified sources, generate summaries
            and test your knowledge with IntelliStudy.

          </p>

          <div className="mt-10 flex flex-wrap
                          justify-center gap-4">

            <Link
              to="/register"
              className="flex items-center gap-3 rounded-xl
                         bg-indigo-600 px-7 py-4 font-semibold
                         text-white shadow-lg shadow-indigo-500/20
                         transition hover:bg-indigo-500"
            >
              Start Learning
              <ArrowRight size={20} />
            </Link>

            <a
              href="#features"
              className="rounded-xl border border-slate-700
                         px-7 py-4 font-semibold text-slate-200
                         hover:bg-slate-800"
            >
              Explore Features
            </a>

          </div>

          <div className="mt-9 flex flex-wrap justify-center
                          gap-6 text-sm text-slate-400">

            {[
              "Source-based answers",
              "Multiple documents",
              "Personal workspace",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-emerald-400"
                />
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* APPLICATION PREVIEW */}

        <div className="mx-auto mt-20 grid max-w-5xl
                        overflow-hidden rounded-2xl border
                        border-slate-700 bg-slate-900 text-left
                        shadow-2xl shadow-indigo-500/10
                        md:grid-cols-[1fr_2fr]">

          <aside className="border-b border-slate-800
                            bg-slate-950 p-6 md:border-b-0
                            md:border-r">

            <h3 className="mb-6 font-semibold text-white">
              Document Library
            </h3>

            {["Java Basics.pdf", "DBMS Notes.pdf", "OS.pdf"].map(
              (file) => (
                <div
                  key={file}
                  className="mb-3 flex items-center gap-3
                             rounded-xl border border-slate-800
                             bg-slate-900 p-3"
                >
                  <FileText
                    size={19}
                    className="text-indigo-400"
                  />

                  <span className="text-sm text-slate-300">
                    {file}
                  </span>
                </div>
              )
            )}

            <p className="mt-5 text-xs text-slate-500">
              Illustrative application preview
            </p>

          </aside>

          <div className="p-6 md:p-8">

            <div className="mb-6 flex items-center gap-3">
              <Sparkles className="text-indigo-400" />

              <h3 className="font-semibold text-white">
                IntelliStudy Assistant
              </h3>
            </div>

            <div className="ml-auto max-w-sm rounded-2xl
                            bg-indigo-600/20 p-4 text-slate-200">

              What is inheritance in Java?

            </div>

            <div className="mt-5 rounded-2xl border
                            border-slate-700 bg-slate-800/50 p-5">

              <p className="leading-7 text-slate-300">
                Inheritance allows a child class to inherit
                accessible members from a parent class.
                Java uses the extends keyword for class
                inheritance.
              </p>

              <div className="mt-4 inline-flex items-center
                              gap-2 rounded-lg bg-indigo-500/10
                              px-3 py-2 text-sm text-indigo-300">

                <FileText size={15} />
                Java Basics.pdf · Page 1

              </div>

            </div>

            <div className="mt-5 rounded-xl border
                            border-slate-700 p-4 text-slate-500">

              Ask your documents...

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}

      <section id="features"
               className="mx-auto max-w-7xl px-6 py-24">

        <div className="mb-14 text-center">

          <p className="font-semibold text-indigo-400">
            POWERFUL FEATURES
          </p>

          <h2 className="mt-4 text-3xl font-bold
                         text-white md:text-5xl">

            Everything you need to learn smarter.

          </h2>

          <p className="mt-5 text-slate-400">
            One platform for document-based intelligent learning.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2
                        lg:grid-cols-3">

          {features.map(({ icon: Icon, title, description }) => (

            <article
              key={title}
              className="rounded-2xl border border-slate-800
                         bg-slate-900/60 p-7 transition
                         hover:-translate-y-1
                         hover:border-indigo-500/50"
            >

              <div className="mb-6 flex h-14 w-14
                              items-center justify-center
                              rounded-xl bg-indigo-500/10
                              text-indigo-400">

                <Icon size={27} />

              </div>

              <h3 className="text-xl font-semibold text-white">
                {title}
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                {description}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="border-y border-slate-800
                          bg-slate-900/40 px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <h2 className="text-center text-4xl
                         font-bold text-white">

            How IntelliStudy Works

          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">

            {steps.map(({ icon: Icon, title, text }, index) => (

              <div key={title} className="text-center">

                <div className="mx-auto flex h-20 w-20
                                items-center justify-center
                                rounded-2xl bg-indigo-500/10
                                text-indigo-400">

                  <Icon size={35} />

                </div>

                <p className="mt-5 text-sm text-indigo-400">
                  STEP 0{index + 1}
                </p>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {title}
                </h3>

                <p className="mt-3 text-slate-400">
                  {text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-5xl rounded-3xl
                        border border-indigo-500/20
                        bg-gradient-to-br from-indigo-950
                        to-slate-900 p-12 text-center">

          <h2 className="text-3xl font-bold text-white
                         md:text-4xl">

            Ready to transform your learning?

          </h2>

          <p className="mt-5 text-slate-400">
            Build your personal AI-powered study workspace.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-3
                       rounded-xl bg-indigo-600 px-7 py-4
                       font-semibold text-white
                       hover:bg-indigo-500"
          >
            Create Your Account
            <ArrowRight size={20} />
          </Link>

        </div>

      </section>

    </div>
  );
}

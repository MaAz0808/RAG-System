
import {
  Files,
  MessageSquare,
  History,
  Sparkles,
  Brain,
  ChartNoAxesColumn,
  ShieldCheck,
  Activity,
  Bookmark,
} from "lucide-react";

const features = [
  [Files, "Multiple PDFs", "Manage multiple documents."],
  [MessageSquare, "AI Chat", "Ask document-based questions."],
  [History, "Chat History", "Access previous conversations."],
  [Sparkles, "AI Summary", "Generate concise study notes."],
  [Brain, "AI Quiz", "Test your knowledge."],
  [ChartNoAxesColumn, "Analytics", "Track learning activity."],
  [ShieldCheck, "Role-Based Access", "USER and ADMIN roles."],
  [Activity, "System Status", "Monitor document processing."],
  [Bookmark, "Bookmarks", "Save important answers."],
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <h1 className="text-center text-5xl font-bold text-white">
        Platform Features
      </h1>

      <p className="mt-5 text-center text-slate-400">
        Explore our planned intelligent learning capabilities.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2
                      lg:grid-cols-3">

        {features.map(([Icon, title, text]) => (

          <article
            key={title}
            className="rounded-2xl border border-slate-800
                       bg-slate-900 p-7
                       hover:border-indigo-500/50"
          >

            <Icon size={32} className="text-indigo-400" />

            <h2 className="mt-5 text-xl font-bold text-white">
              {title}
            </h2>

            <p className="mt-3 text-slate-400">
              {text}
            </p>

          </article>

        ))}

      </div>

    </section>
  );
}

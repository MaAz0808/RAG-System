
import { BookOpen, Target, Database, Brain } from "lucide-react";

export default function About() {
  const items = [
    {
      icon: Target,
      title: "Our Objective",
      text: "Make document-based learning intelligent and accessible.",
    },
    {
      icon: Database,
      title: "Hybrid Database",
      text: "Combine relational data, keyword search and vector retrieval.",
    },
    {
      icon: Brain,
      title: "Artificial Intelligence",
      text: "Use retrieval-augmented generation for source-based answers.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">

      <BookOpen size={48} className="mb-6 text-indigo-400" />

      <h1 className="text-5xl font-bold text-white">
        About IntelliStudy
      </h1>

      <p className="mt-7 max-w-3xl text-lg leading-8
                    text-slate-400">

        IntelliStudy is a Retrieval-Augmented Generation
        platform designed to help users interact with
        educational documents, retrieve relevant information
        and learn through AI-powered tools.

      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-3">

        {items.map(({ icon: Icon, title, text }) => (

          <article
            key={title}
            className="rounded-2xl border border-slate-800
                       bg-slate-900 p-7"
          >

            <Icon size={30} className="text-indigo-400" />

            <h2 className="mt-5 text-xl font-bold text-white">
              {title}
            </h2>

            <p className="mt-3 leading-7 text-slate-400">
              {text}
            </p>

          </article>

        ))}

      </div>

    </section>
  );
}

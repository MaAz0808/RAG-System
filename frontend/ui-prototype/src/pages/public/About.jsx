import {
  BookOpen,
  Target,
  Monitor,
  Server,
  Database,
  Brain,
  FileText,
  Search,
  MessageSquare,
} from "lucide-react";

const architecture = [
  {
    icon: Monitor,
    title: "Frontend",
    technology: "React.js and Tailwind CSS",
    description:
      "Responsive user and administrator workspaces with Mock REST API integration.",
    status: "Prototype implemented",
    statusColor: "bg-emerald-50 text-emerald-700",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: Server,
    title: "Backend",
    technology: "Java and Spring Boot",
    description:
      "Planned REST services for authentication, documents, conversations and administration.",
    status: "Integration pending",
    statusColor: "bg-amber-50 text-amber-700",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Database,
    title: "Hybrid database",
    technology: "PostgreSQL and pgvector",
    description:
      "Proposed relational storage and vector retrieval for document-based learning.",
    status: "Schema designed",
    statusColor: "bg-indigo-50 text-indigo-700",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Brain,
    title: "AI and retrieval",
    technology: "Retrieval-Augmented Generation",
    description:
      "Planned document processing, embedding generation, retrieval and source-grounded answers.",
    status: "Implementation pending",
    statusColor: "bg-amber-50 text-amber-700",
    color: "bg-violet-50 text-violet-600",
  },
];

const workflow = [
  {
    icon: FileText,
    title: "Document processing",
    description:
      "Extract text from uploaded PDFs and divide it into smaller chunks.",
  },
  {
    icon: Database,
    title: "Indexing",
    description:
      "Generate embeddings and store document information in the proposed hybrid database.",
  },
  {
    icon: Search,
    title: "Retrieval",
    description:
      "Find relevant document passages using semantic and keyword search.",
  },
  {
    icon: MessageSquare,
    title: "Answer generation",
    description:
      "Generate an answer using retrieved content and provide source references.",
  },
];

export default function About() {
  return (
    <div>

      {/* Introduction */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-[#f8f9fc] to-blue-50">

        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 xl:px-10">

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
            <BookOpen size={30} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            About IntelliStudy
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            IntelliStudy is an academic software development
            project focused on organizing educational documents
            and enabling document-based learning through
            Retrieval-Augmented Generation (RAG).
          </p>

        </div>

      </section>

      {/* Project objective */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 xl:px-10">

        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Target size={25} />
            </div>

            <div>

              <h2 className="text-xl font-bold text-slate-900">
                Project objective
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Help students organize multiple learning documents,
                retrieve relevant information and ask questions
                based on their uploaded materials.
                The intended AI system will use document references
                to improve answer grounding and help reduce
                unsupported responses.
              </p>

            </div>

          </div>

        </article>

      </section>

      {/* Architecture */}
      <section className="mx-auto max-w-7xl px-6 pb-10 sm:px-8 xl:px-10">

        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Technical architecture
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Current implementation and proposed system components.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">

          {architecture.map(
            ({
              icon: Icon,
              title,
              technology,
              description,
              status,
              statusColor,
              color,
            }) => (

              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >

                <div className="flex flex-wrap items-start justify-between gap-3">

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                    <Icon size={24} />
                  </div>

                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColor}`}>
                    {status}
                  </span>

                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {title}
                </h3>

                <p className="mt-1 text-sm font-medium text-indigo-600">
                  {technology}
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {description}
                </p>

              </article>

            )
          )}

        </div>

      </section>

      {/* Proposed RAG workflow */}
      <section className="border-y border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 xl:px-10">

          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Proposed RAG workflow
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-500">
            Planned processing flow after backend and AI integration.
          </p>

          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {workflow.map(
              ({ icon: Icon, title, description }, index) => (

                <li key={title}>

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-semibold text-slate-900">
                    {index + 1}. {title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {description}
                  </p>

                </li>

              )
            )}

          </ol>

        </div>

      </section>

      {/* Development stage */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 xl:px-10">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

          <h2 className="text-xl font-bold text-slate-900">
            Development stage
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            IntelliStudy currently runs as a frontend prototype
            with mock authentication, document management,
            conversation history, analytics and user administration.
            The database schema has been designed, while persistent
            backend services and actual RAG processing are yet
            to be integrated.
          </p>

        </div>

      </section>

    </div>
  );
}

import { useState } from "react";
import {
  FlaskConical,
  Play,
  CheckCircle,
  XCircle,
  LoaderCircle,
} from "lucide-react";

import api from "../../services/api";

const tests = [
  {
    name: "Health API",
    method: "GET",
    url: "/health",
    expectedStatus: 200,
    validate: (data) => data.status === "UP",
  },
  {
    name: "USER Login",
    method: "POST",
    url: "/auth/login",
    expectedStatus: 200,
    data: {
      email: "user@intellistudy.com",
      password: "User@123",
    },
    validate: (data) =>
      data.user?.role === "USER" && Boolean(data.token),
  },
  {
    name: "ADMIN Login",
    method: "POST",
    url: "/auth/login",
    expectedStatus: 200,
    data: {
      email: "admin@intellistudy.com",
      password: "Admin@123",
    },
    validate: (data) =>
      data.user?.role === "ADMIN" && Boolean(data.token),
  },
  {
    name: "Invalid Credentials",
    method: "POST",
    url: "/auth/login",
    expectedStatus: 401,
    data: {
      email: "user@intellistudy.com",
      password: "wrongpassword",
    },
    validate: (data) =>
      data.message === "Invalid email or password",
  },
];

export default function ApiTesting() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function runTests() {
    setLoading(true);
    setResults([]);

    try {
      for (const test of tests) {
        const start = performance.now();

        let result;

        try {
          const response = await api({
            method: test.method,
            url: test.url,
            data: test.data,
            validateStatus: () => true,
          });

          const passed =
            response.status === test.expectedStatus &&
            test.validate(response.data);

          result = {
            ...test,
            passed,
            status: response.status,
            response: response.data,
            time: Math.round(performance.now() - start),
          };
        } catch (error) {
          result = {
            ...test,
            passed: false,
            status: "ERROR",
            response: {
              message: error.message,
            },
            time: Math.round(performance.now() - start),
          };
        }

        setResults((previous) => [...previous, result]);
      }
    } finally {
      setLoading(false);
    }
  }

  const passed = results.filter((item) => item.passed).length;
  const failed = results.filter((item) => !item.passed).length;

  return (
    <div className="min-h-screen bg-[#080e1c] p-6 md:p-12">

      <div className="mx-auto max-w-6xl">

        <div className="flex items-center gap-4">
          <FlaskConical
            size={40}
            className="text-indigo-400"
          />

          <div>
            <h1 className="text-3xl font-bold text-white">
              Mock API Testing
            </h1>

            <p className="mt-2 text-slate-400">
              IntelliStudy Development Environment
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">

          <div className="rounded-xl border border-slate-800
                          bg-slate-900 p-5">
            <p className="text-slate-400">Total Tests</p>
            <h2 className="mt-3 text-3xl font-bold text-white">
              {tests.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800
                          bg-slate-900 p-5">
            <p className="text-slate-400">Passed</p>
            <h2 className="mt-3 text-3xl font-bold
                           text-emerald-400">
              {passed}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800
                          bg-slate-900 p-5">
            <p className="text-slate-400">Failed</p>
            <h2 className="mt-3 text-3xl font-bold text-red-400">
              {failed}
            </h2>
          </div>

        </div>

        <button
          onClick={runTests}
          disabled={loading}
          className="mt-8 flex w-full items-center
                     justify-center gap-3 rounded-xl
                     bg-indigo-600 p-4 font-semibold
                     text-white hover:bg-indigo-500"
        >
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <Play size={20} />
          )}

          {loading ? "Running Tests..." : "Run All API Tests"}
        </button>

        <p className="mt-4 text-sm text-slate-400">
          Completed: {results.length} / {tests.length}
        </p>

        <div className="mt-6 space-y-4">

          {results.map((result) => (

            <article
              key={result.name}
              className="rounded-xl border border-slate-800
                         bg-slate-900 p-5"
            >

              <div className="flex flex-wrap items-center
                              justify-between gap-4">

                <div className="flex items-center gap-3">

                  {result.passed ? (
                    <CheckCircle className="text-emerald-400" />
                  ) : (
                    <XCircle className="text-red-400" />
                  )}

                  <div>
                    <h3 className="font-semibold text-white">
                      {result.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      {result.method} /api{result.url}
                    </p>
                  </div>

                </div>

                <div className="text-right">

                  <p className={
                    result.passed
                      ? "font-bold text-emerald-400"
                      : "font-bold text-red-400"
                  }>
                    {result.passed ? "PASSED" : "FAILED"}
                  </p>

                  <p className="text-sm text-slate-400">
                    HTTP {result.status} · {result.time} ms
                  </p>

                </div>

              </div>

              <details className="mt-5">

                <summary className="cursor-pointer
                                    text-indigo-400">
                  View API Response
                </summary>

                <pre className="mt-3 overflow-x-auto
                                rounded-lg bg-slate-950
                                p-4 text-sm text-emerald-300">
                  {JSON.stringify(result.response, null, 2)}
                </pre>

              </details>

            </article>

          ))}

        </div>

      </div>

    </div>
  );
}

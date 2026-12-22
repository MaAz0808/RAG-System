
import { Outlet } from "react-router-dom";
import {
  Brain,
  CheckCircle,
  Sparkles,
} from "lucide-react";

import Logo from "../components/common/Logo";

const features = [
  "Multiple PDF support",
  "AI-powered conversations",
  "Source-based answers",
  "Personal learning history",
  "Intelligent summaries and quizzes",
];

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#080e1c]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Side */}

        <section className="hidden flex-col justify-between
                            border-r border-slate-800
                            bg-gradient-to-br from-indigo-950
                            via-slate-900 to-slate-950
                            p-12 lg:flex">

          <Logo />

          <div className="max-w-lg">

            <div className="mb-8 flex h-20 w-20
                            items-center justify-center
                            rounded-2xl bg-indigo-500/20
                            text-indigo-400">

              <Brain size={45} />

            </div>

            <div className="mb-5 flex items-center gap-2
                            text-sm text-indigo-400">

              <Sparkles size={16} />
              AI-Powered Learning Platform

            </div>

            <h1 className="text-5xl font-bold
                           leading-tight text-white">

              Learn beyond the pages.

            </h1>

            <p className="mt-6 text-lg leading-8
                          text-slate-400">

              Transform your documents into an intelligent
              learning experience with IntelliStudy.

            </p>

            <div className="mt-10 space-y-5">

              {features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3
                             text-slate-300"
                >

                  <CheckCircle
                    size={20}
                    className="text-indigo-400"
                  />

                  {feature}

                </div>

              ))}

            </div>

          </div>

          <p className="text-sm text-slate-500">

            © {new Date().getFullYear()} IntelliStudy

          </p>

        </section>

        {/* Right Side */}

        <section className="flex min-h-screen flex-col
                            items-center justify-center
                            px-6 py-12">

          <div className="mb-10 lg:hidden">
            <Logo />
          </div>

          <div className="w-full max-w-md">

            <Outlet />

          </div>

        </section>

      </div>

    </div>
  );
}


import { Link } from "react-router-dom";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800
                       bg-slate-950 px-6 py-12">

      <div className="mx-auto grid max-w-7xl gap-10
                      md:grid-cols-3">

        <div>
          <Logo />

          <p className="mt-4 max-w-sm text-sm leading-7
                        text-slate-400">
            IntelliStudy is an AI-powered document learning
            platform designed to make studying smarter,
            faster and more interactive.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-slate-400">
          <h3 className="font-semibold text-white">
            Platform
          </h3>

          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="flex flex-col gap-3 text-slate-400">
          <h3 className="font-semibold text-white">
            Get Started
          </h3>

          <Link to="/login">Sign In</Link>
          <Link to="/register">Create Account</Link>

          <span className="text-sm">
            Retrieval-Augmented Generation
          </span>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t
                      border-slate-800 pt-6 text-center
                      text-sm text-slate-500">

        © {new Date().getFullYear()} IntelliStudy.
        All rights reserved.

      </div>

    </footer>
  );
}

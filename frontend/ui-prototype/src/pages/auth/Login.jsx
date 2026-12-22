
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";

export default function Login() {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login functionality

  async function performLogin(credentials) {

    setError("");
    setLoading(true);

    try {

      const user = await login(credentials, remember);

      toast.success(`Welcome back, ${user.name}!`);

      if (user.role === "ADMIN") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }

    } catch (err) {

      const message =
        err.response?.data?.message ||
        "Login failed. Please try again.";

      setError(message);
      toast.error(message);

    } finally {

      setLoading(false);

    }
  }

  // Form submission

  async function handleSubmit(event) {

    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    await performLogin({
      email: email.trim(),
      password,
    });
  }

  // Demo account login

  async function demoLogin(role) {

    const credentials =
      role === "ADMIN"
        ? {
            email: "admin@intellistudy.com",
            password: "Admin@123",
          }
        : {
            email: "user@intellistudy.com",
            password: "User@123",
          };

    setEmail(credentials.email);
    setPassword(credentials.password);

    await performLogin(credentials);
  }

  return (
    <div>

      {/* Heading */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-white">
          Welcome back
        </h1>

        <p className="mt-3 text-slate-400">
          Sign in to your IntelliStudy workspace.
        </p>

      </div>

      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-500/30
                     bg-red-500/10 p-4 text-sm text-red-400"
        >
          {error}
        </div>
      )}

      {/* Login Form */}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Email */}

        <div>

          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium
                       text-slate-300"
          >
            Email address
          </label>

          <div className="flex items-center gap-3
                          rounded-xl border border-slate-700
                          bg-slate-900 px-4
                          focus-within:border-indigo-500">

            <Mail size={20} className="text-slate-500" />

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading}
              className="w-full bg-transparent py-4
                         text-white outline-none
                         placeholder:text-slate-500"
            />

          </div>

        </div>

        {/* Password */}

        <div>

          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium
                       text-slate-300"
          >
            Password
          </label>

          <div className="flex items-center gap-3
                          rounded-xl border border-slate-700
                          bg-slate-900 px-4
                          focus-within:border-indigo-500">

            <Lock size={20} className="text-slate-500" />

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
              className="min-w-0 w-full bg-transparent
                         py-4 text-white outline-none
                         placeholder:text-slate-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              className="text-slate-400 hover:text-white"
            >

              {showPassword
                ? <EyeOff size={20} />
                : <Eye size={20} />
              }

            </button>

          </div>

        </div>

        {/* Remember Me */}

        <label className="flex cursor-pointer
                          items-center gap-3 text-sm
                          text-slate-300">

          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            disabled={loading}
            className="h-4 w-4 accent-indigo-600"
          />

          Remember me

        </label>

        {/* Sign In Button */}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center
                     gap-3 rounded-xl bg-indigo-600 py-4
                     font-semibold text-white transition
                     hover:bg-indigo-500"
        >

          {loading ? (
            <>
              <LoaderCircle
                size={20}
                className="animate-spin"
              />
              Signing in...
            </>
          ) : (
            <>
              Sign In
              <ArrowRight size={20} />
            </>
          )}

        </button>

      </form>

      {/* Demo Login - Development Only */}

      {(import.meta.env.DEV ||
        import.meta.env.VITE_DEMO_MODE === "true") && (
        <>
          <div className="my-8 flex items-center gap-4">

            <div className="h-px flex-1 bg-slate-800" />

            <span className="text-xs text-slate-500">
              QUICK DEMO ACCESS
            </span>

            <div className="h-px flex-1 bg-slate-800" />

          </div>

          <div className="grid grid-cols-2 gap-4">

            <button
              type="button"
              disabled={loading}
              onClick={() => demoLogin("USER")}
              className="flex flex-col items-center gap-3
                         rounded-xl border border-slate-700
                         bg-slate-900 p-5
                         hover:border-indigo-500"
            >

              <User size={26} className="text-indigo-400" />

              <span className="font-medium text-white">
                USER Demo
              </span>

              <span className="text-xs text-slate-500">
                Student workspace
              </span>

            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => demoLogin("ADMIN")}
              className="flex flex-col items-center gap-3
                         rounded-xl border border-slate-700
                         bg-slate-900 p-5
                         hover:border-indigo-500"
            >

              <ShieldCheck
                size={26}
                className="text-emerald-400"
              />

              <span className="font-medium text-white">
                ADMIN Demo
              </span>

              <span className="text-xs text-slate-500">
                Administration
              </span>

            </button>

          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            Local mock environment. Use dummy credentials only.
          </p>
        </>
      )}

      {/* Registration Link */}

      <p className="mt-8 text-center text-sm text-slate-400">

        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-semibold text-indigo-400
                     hover:text-indigo-300"
        >
          Create account
        </Link>

      </p>

      <Link
        to="/"
        className="mt-5 block text-center text-sm
                   text-slate-500 hover:text-white"
      >
        Back to Home
      </Link>

    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";

const demoMode =
  import.meta.env.DEV ||
  import.meta.env.VITE_DEMO_MODE === "true";

const fieldClass =
  "flex items-center gap-3 rounded-xl border border-slate-200 " +
  "bg-[#f8f9fc] px-4 transition focus-within:border-indigo-500 " +
  "focus-within:bg-white focus-within:ring-2 " +
  "focus-within:ring-indigo-500/10";

const inputClass =
  "min-w-0 w-full bg-transparent py-2.5 text-sm " +
  "text-slate-900 outline-none placeholder:text-slate-400";

const labelClass =
  "mb-1.5 block text-sm font-medium text-slate-700";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function performLogin(credentials) {
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const user = await login(credentials, remember);

      toast.success(`Welcome back, ${user.name}!`);

      navigate(
        user.role === "ADMIN"
          ? "/admin/dashboard"
          : "/dashboard",
        { replace: true }
      );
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

    await performLogin(credentials);
  }

  return (
    <div>

      <h1 className="sr-only">Sign in</h1>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
        >
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Email */}
        <div>

          <label htmlFor="email" className={labelClass}>
            Email address
          </label>

          <div className={fieldClass}>

            <Mail
              size={18}
              className="shrink-0 text-slate-400"
            />

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              placeholder="Enter your email"
              disabled={loading}
              required
              className={inputClass}
            />

          </div>

        </div>

        {/* Password */}
        <div>

          <label htmlFor="password" className={labelClass}>
            Password
          </label>

          <div className={fieldClass}>

            <Lock
              size={18}
              className="shrink-0 text-slate-400"
            />

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              placeholder="Enter your password"
              disabled={loading}
              required
              className={inputClass}
            />

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              className="shrink-0 text-slate-400 hover:text-slate-700"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>

        {/* Remember me */}
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">

          <input
            type="checkbox"
            checked={remember}
            onChange={(event) =>
              setRemember(event.target.checked)
            }
            disabled={loading}
            className="h-4 w-4 accent-indigo-600"
          />

          Remember me

        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >

          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Signing in...
            </>
          ) : (
            "Sign in"
          )}

        </button>

      </form>

      {/* Demo access */}
      {demoMode && (
        <section className="mt-5">

          <div className="mb-4 flex items-center gap-3">

            <div className="h-px flex-1 bg-slate-200" />

            <span className="text-xs font-medium text-slate-500">
              Demo access
            </span>

            <div className="h-px flex-1 bg-slate-200" />

          </div>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              disabled={loading}
              onClick={() => demoLogin("USER")}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50"
            >

              <User size={18} className="text-indigo-600" />

              User demo

            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => demoLogin("ADMIN")}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50"
            >

              <ShieldCheck
                size={18}
                className="text-emerald-600"
              />

              Admin demo

            </button>

          </div>

          <p className="mt-3 text-center text-xs text-slate-500">
            Mock environment. Use dummy credentials only.
          </p>

        </section>
      )}

    </div>
  );
}
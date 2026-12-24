import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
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

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  const strength = [
    form.password.length >= 8,
    /[A-Z]/.test(form.password),
    /[a-z]/.test(form.password),
    /[0-9]/.test(form.password),
    /[^A-Za-z0-9]/.test(form.password),
  ].filter(Boolean).length;

  const strengthLabel =
    form.password.length < 8 || strength <= 2
      ? "Weak"
      : strength <= 4
        ? "Medium"
        : "Strong";

  const strengthColor =
    strengthLabel === "Weak"
      ? "bg-red-500"
      : strengthLabel === "Medium"
        ? "bg-amber-500"
        : "bg-emerald-500";

  const passwordsMismatch =
    form.confirmPassword.length > 0 &&
    form.password !== form.confirmPassword;

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setError("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Account created successfully!");

      navigate("/login", { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Registration failed. Please try again.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>

      <h1 className="sr-only">Create account</h1>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
        >
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">

        {/* Full name */}
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>

          <div className={fieldClass}>

            <User size={18} className="shrink-0 text-slate-400" />

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              disabled={loading}
              required
              className={inputClass}
            />

          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>

          <div className={fieldClass}>

            <Mail size={18} className="shrink-0 text-slate-400" />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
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

            <Lock size={18} className="shrink-0 text-slate-400" />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength={8}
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

          {form.password && (
            <div className="mt-2">

              <div className="flex gap-1">

                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-1 flex-1 rounded-full ${
                      level <= strength
                        ? strengthColor
                        : "bg-slate-200"
                    }`}
                  />
                ))}

              </div>

              <p className="mt-1.5 text-xs text-slate-500">
                Strength: {strengthLabel}
              </p>

            </div>
          )}

          <p className="mt-1.5 text-xs text-slate-500">
            Use at least 8 characters.
          </p>

        </div>

        {/* Confirm password */}
        <div>
          <label
            htmlFor="confirmPassword"
            className={labelClass}
          >
            Confirm password
          </label>

          <div className={fieldClass}>

            <Lock size={18} className="shrink-0 text-slate-400" />

            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              disabled={loading}
              required
              aria-invalid={passwordsMismatch}
              className={inputClass}
            />

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                setShowConfirmPassword((previous) => !previous)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="shrink-0 text-slate-400 hover:text-slate-700"
            >

              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}

            </button>

          </div>

          {passwordsMismatch && (
            <p className="mt-1.5 text-xs text-red-600">
              Passwords do not match.
            </p>
          )}

        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >

          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}

        </button>

      </form>

      {demoMode && (
        <p className="mt-3 text-center text-xs text-slate-500">
          Mock environment. Use dummy credentials only.
        </p>
      )}

    </div>
  );
}
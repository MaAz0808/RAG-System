
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";

const inputClass =
  "w-full min-w-0 bg-transparent py-3.5 text-white " +
  "outline-none placeholder:text-slate-500";

const fieldClass =
  "flex items-center gap-3 rounded-xl border " +
  "border-slate-700 bg-slate-900 px-4 " +
  "focus-within:border-indigo-500";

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

  // Update form values

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  // Password strength

  const strength = [
    form.password.length >= 8,
    /[A-Z]/.test(form.password),
    /[a-z]/.test(form.password),
    /[0-9]/.test(form.password),
    /[^A-Za-z0-9]/.test(form.password),
  ].filter(Boolean).length;

  const strengthLabel =
    strength <= 2
      ? "Weak"
      : strength <= 4
        ? "Medium"
        : "Strong";

  const strengthColor =
    strength <= 2
      ? "bg-red-500"
      : strength <= 4
        ? "bg-yellow-500"
        : "bg-emerald-500";

  // Registration functionality

  async function handleSubmit(event) {

    event.preventDefault();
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

      {/* Heading */}

      <div className="mb-7">

        <h1 className="text-4xl font-bold text-white">
          Create account
        </h1>

        <p className="mt-3 text-slate-400">
          Start your intelligent learning journey.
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

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Full Name */}

        <div>

          <label
            htmlFor="name"
            className="mb-2 block text-sm text-slate-300"
          >
            Full name
          </label>

          <div className={fieldClass}>

            <User size={20} className="text-slate-500" />

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputClass}
              disabled={loading}
              required
            />

          </div>

        </div>

        {/* Email */}

        <div>

          <label
            htmlFor="email"
            className="mb-2 block text-sm text-slate-300"
          >
            Email address
          </label>

          <div className={fieldClass}>

            <Mail size={20} className="text-slate-500" />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={inputClass}
              disabled={loading}
              required
            />

          </div>

        </div>

        {/* Password */}

        <div>

          <label
            htmlFor="password"
            className="mb-2 block text-sm text-slate-300"
          >
            Password
          </label>

          <div className={fieldClass}>

            <Lock size={20} className="text-slate-500" />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              className={inputClass}
              minLength={8}
              disabled={loading}
              required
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

          {/* Password Strength Indicator */}

          {form.password && (

            <div className="mt-3">

              <div className="flex gap-1">

                {[1, 2, 3, 4, 5].map((level) => (

                  <div
                    key={level}
                    className={`h-1.5 flex-1 rounded-full ${
                      level <= strength
                        ? strengthColor
                        : "bg-slate-800"
                    }`}
                  />

                ))}

              </div>

              <p className="mt-2 text-xs text-slate-400">
                Password strength: {strengthLabel}
              </p>

            </div>

          )}

          <p className="mt-2 text-xs text-slate-500">
            Use at least 8 characters.
          </p>

        </div>

        {/* Confirm Password */}

        <div>

          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-sm text-slate-300"
          >
            Confirm password
          </label>

          <div className={fieldClass}>

            <Lock size={20} className="text-slate-500" />

            <input
              id="confirmPassword"
              name="confirmPassword"
              type={
                showConfirmPassword ? "text" : "password"
              }
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className={inputClass}
              disabled={loading}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="text-slate-400 hover:text-white"
            >

              {showConfirmPassword
                ? <EyeOff size={20} />
                : <Eye size={20} />
              }

            </button>

          </div>

          {form.confirmPassword &&
            form.password !== form.confirmPassword && (

              <p className="mt-2 text-xs text-red-400">
                Passwords do not match.
              </p>

            )}

        </div>

        {/* Account Role Information */}

        <div className="flex items-center gap-3 rounded-xl
                        border border-indigo-500/20
                        bg-indigo-500/10 p-4">

          <ShieldCheck
            size={22}
            className="shrink-0 text-indigo-400"
          />

          <div>

            <p className="text-sm font-medium text-indigo-300">
              Personal USER account
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Access your documents and learning workspace.
            </p>

          </div>

        </div>

        {/* Register Button */}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center
                     gap-3 rounded-xl bg-indigo-600 py-4
                     font-semibold text-white
                     hover:bg-indigo-500"
        >

          {loading ? (

            <>
              <LoaderCircle
                size={20}
                className="animate-spin"
              />
              Creating account...
            </>

          ) : (

            <>
              Create Account
              <ArrowRight size={20} />
            </>

          )}

        </button>

      </form>

      {(import.meta.env.DEV ||
        import.meta.env.VITE_DEMO_MODE === "true") && (
        <p className="mt-4 text-center text-xs text-slate-500">
          Mock environment. Use dummy credentials only.
        </p>
      )}

      {/* Login Link */}

      <p className="mt-7 text-center text-sm text-slate-400">

        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-indigo-400
                     hover:text-indigo-300"
        >
          Sign In
        </Link>

      </p>

      <Link
        to="/"
        className="mt-4 block text-center text-sm
                   text-slate-500 hover:text-white"
      >
        Back to Home
      </Link>

    </div>
  );
}

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authService } from "../../../services/authService";
import { useAuth } from "../../../context/AuthContext";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignIn({ onSwitchToSignUp }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Password is required.");
      return;
    }

    try {
      setIsSubmitting(true);
      const { user } = await authService.login(email.trim(), password);
      login(user);
      const from = location.state?.from?.pathname;
      const fallback = user.role === "admin" ? "/admin" : "/";
      navigate(from && user.role !== "admin" ? from : fallback, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="mt-8 text-lg font-bold">Welcome Back</h2>
      <p className="mb-5 mt-1 text-xs text-slate-500">
        Sign in to manage tours, saved villas, and applications.
      </p>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-md border-l-4 border-red-700 bg-red-50 px-3 py-2.5 text-xs text-red-700"
        >
          <strong>Authentication Failed</strong>
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <label
          htmlFor="signin-email"
          className="mb-1.5 mt-3 block text-[11px] font-bold text-slate-600"
        >
          Email Address
        </label>
        <div className="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <input
            type="email"
            id="signin-email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            required
            className="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
          />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <label
            htmlFor="signin-password"
            className="text-[11px] font-bold text-slate-600"
          >
            Password
          </label>
          <Link
            to="/auth/forgot-password"
            className="text-[11px] font-bold text-gold-dark no-underline"
          >
            Forgot Password?
          </Link>
        </div>
        <div className="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <input
            type={showPassword ? "text" : "password"}
            id="signin-password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            className="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="cursor-pointer border-0 bg-transparent text-[11px] text-slate-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <label className="my-4 flex items-center gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember me for 30 days
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full cursor-pointer rounded-lg border-0 bg-navy font-bold text-white hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing In..." : "Sign In to Portal"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        {"Don't have an account? "}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className="cursor-pointer border-0 bg-transparent font-bold text-gold-dark no-underline"
        >
          Sign up
        </button>
      </p>
    </div>
  );
}

export default SignIn;

import { Mail, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import checkPasswordComplexity from "../../../utils/passwordComplexity";
import { authService } from "../../../services/authService";
import { useAuth } from "../../../context/AuthContext";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignUp({ onSwitchToSignIn }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const strength = checkPasswordComplexity(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (strength.score < 3) {
      setError(
        "Password is too weak. Use at least 8 characters with mixed case, numbers, or symbols.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);
      const { user } = await authService.register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });
      login(user);
      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.message || "Unable to create account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="mt-8 text-lg font-bold">Create Your Account</h2>
      <p className="mb-5 mt-1 text-xs text-slate-500">
        {"Unlock Egypt's certified private collection."}
      </p>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-md border-l-4 border-red-700 bg-red-50 px-3 py-2.5 text-xs text-red-700"
        >
          <strong>Registration Failed</strong>
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <label
          htmlFor="signup-fname"
          className="mb-1.5 mt-3 block text-[11px] font-bold text-slate-600"
        >
          Full Name
        </label>
        <div className="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
          <User size={16} />
          <input
            type="text"
            id="signup-fname"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Karim Mansour"
            required
            className="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
          />
        </div>

        <label
          htmlFor="signup-email"
          className="mb-1.5 mt-3 block text-[11px] font-bold text-slate-600"
        >
          Email Address
        </label>
        <div className="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
          <Mail size={16} />
          <input
            type="email"
            id="signup-email"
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
            htmlFor="signup-password"
            className="text-[11px] font-bold text-slate-600"
          >
            Password
          </label>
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
            id="signup-password"
            autoComplete="new-password"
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

        {password.length > 0 && (
          <div className="mt-2">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className={"h-full rounded-full transition-all duration-300 " + strength.color}
                style={{ width: ((strength.score / 5) * 100) + "%" }}
              />
            </div>
            <span className={"text-[11px] font-bold " + strength.text}>
              {strength.label}
            </span>
          </div>
        )}

        <div className="mt-3 flex items-center justify-between">
          <label
            htmlFor="signup-confirm-password"
            className="text-[11px] font-bold text-slate-600"
          >
            Confirm Password
          </label>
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
            type={showConfirmPassword ? "text" : "password"}
            id="signup-confirm-password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            required
            className="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="cursor-pointer border-0 bg-transparent text-[11px] text-slate-500"
          >
            {showConfirmPassword ? "Hide" : "Show"}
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
          {isSubmitting ? "Creating Account..." : "Sign Up to Portal"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        {"I have an account? "}
        <button
          type="button"
          onClick={onSwitchToSignIn}
          className="cursor-pointer border-0 bg-transparent font-bold text-gold-dark no-underline"
        >
          Sign In
        </button>
      </p>
    </div>
  );
}

export default SignUp;

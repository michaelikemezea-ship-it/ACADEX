import API_URL from "../config/Api";
import { useState } from "react";
import {
  BookOpen,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  GraduationCap,
  ShieldCheck,
  Clock,
} from "lucide-react";

function Registration() {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [level, setLevel] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          password,
          level: `${level} Level`,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setSuccessMessage(
        data.message ||
          "Registration successful. Your account is awaiting admin approval.",
      );

      setFullName("");
      setLevel("");
      setEmail("");
      setPassword("");
    } catch (error) {
      setErrorMessage(
        error.message === "Failed to fetch"
          ? "Could not connect to ACADEX server. Please try again."
          : error.message,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-x-hidden bg-[#0B1120] px-4 py-8 text-[#E2E8F0] sm:px-6 sm:py-12">
      <div
        className="w-full max-w-lg min-w-0 animate__animated animate__fadeInUp"
        style={{ animationDuration: "0.7s" }}
      >
        <div className="rounded-2xl border border-blue-500/20 bg-[#111C30] p-5 shadow-2xl shadow-blue-950/30 sm:p-8 md:p-10">
          {/* Logo */}
          <div className="mb-7 text-center sm:mb-8">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 sm:size-14">
              <BookOpen size={28} className="sm:size-[30px]" />
            </div>

            <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              <span className="text-blue-500">aca</span>DEX
            </h1>

            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              Your Academic Knowledge Hub
            </p>
          </div>

          {/* Heading */}
          <div className="mb-7 text-center sm:mb-8">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Create Your Account
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
              Join the acaDEX Computer Science community.
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Full Name */}
            <div className="min-w-0">
              <label
                htmlFor="fullname"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Full Name
              </label>

              <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-[#0B1120] px-3 transition focus-within:border-blue-500 sm:px-4">
                <User size={18} className="shrink-0 text-slate-500" />

                <input
                  id="fullname"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Current Level */}
            <div className="min-w-0">
              <label
                htmlFor="level"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Current Level
              </label>

              <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-[#0B1120] px-3 transition focus-within:border-blue-500 sm:px-4">
                <GraduationCap size={18} className="shrink-0 text-slate-500" />

                <select
                  id="level"
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                  required
                  className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none"
                >
                  <option value="" disabled className="bg-[#0B1120]">
                    Select your current level
                  </option>
                  <option value="100" className="bg-[#0B1120]">
                    100 Level
                  </option>
                  <option value="200" className="bg-[#0B1120]">
                    200 Level
                  </option>
                  <option value="300" className="bg-[#0B1120]">
                    300 Level
                  </option>
                  <option value="400" className="bg-[#0B1120]">
                    400 Level
                  </option>
                </select>
              </div>
            </div>

            {/* Email */}
            <div className="min-w-0">
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email Address
              </label>

              <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-[#0B1120] px-3 transition focus-within:border-blue-500 sm:px-4">
                <Mail size={18} className="shrink-0 text-slate-500" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Password */}
            <div className="min-w-0">
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Password
              </label>

              <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-[#0B1120] px-3 transition focus-within:border-blue-500 sm:px-4">
                <Lock size={18} className="shrink-0 text-slate-500" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a password"
                  required
                  minLength={8}
                  className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-slate-500 transition hover:text-blue-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Messages */}
            {errorMessage && (
              <div className="break-words rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm leading-6 text-red-400 sm:p-4">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="break-words rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm leading-6 text-green-400 sm:p-4">
                <div className="mb-1 flex items-center gap-2 font-semibold">
                  <ShieldCheck size={18} className="shrink-0" />
                  Registration Successful!
                </div>

                {successMessage}

                <p className="mt-3">
                  You can log in after your account has been approved.
                </p>

                <a
                  href="/login"
                  className="mt-3 inline-block font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  Go to Login →
                </a>
              </div>
            )}

            {/* Admin Approval Notice */}
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={22}
                  className="mt-1 shrink-0 text-blue-400"
                />

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-blue-400">
                    Account Approval Required
                  </p>

                  <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">
                    Your account will be reviewed by an acaDEX administrator
                    after registration. You can access restricted course
                    materials once your account has been approved.
                  </p>

                  <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-400">
                    <Clock size={14} className="mt-0.5 shrink-0" />
                    <span>New accounts start as Pending Approval.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-blue-500 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
            >
              {isLoading ? "Submitting..." : "Create Account"}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-7 text-center text-xs leading-6 text-slate-400 sm:mt-8 sm:text-sm">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Login
            </a>
          </p>
        </div>

        {/* Slogan */}
        <p className="mt-5 text-center text-xs text-slate-500 sm:mt-6">
          One Nacos, One Naija!
        </p>
      </div>
    </main>
  );
}

export default Registration;

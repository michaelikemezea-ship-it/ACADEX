import API_URL from "../config/Api";
import { useState } from "react";
import { BookOpen, Mail, Lock, Eye, EyeOff } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed. Please try again.");
        setMessageType("error");
        return;
      }

      if (data.role !== "student") {
        setMessage("This login page is for students only.");
        setMessageType("error");
        return;
      }

      if (data.session?.access_token) {
        sessionStorage.setItem("acadexStudentToken", data.session.access_token);
      }

      setEmail("");
      setPassword("");

      if (data.approval_status === "pending") {
        globalThis.location.assign("/status");
      } else if (data.approval_status === "approved") {
        globalThis.location.assign("/");
      } else if (data.approval_status === "rejected") {
        globalThis.location.assign("/status");
      } else {
        setMessage("Unable to determine your account status.");
        setMessageType("error");
      }
    } catch (error) {
      console.error("Student login error:", error);

      setMessage(
        "Unable to connect to the server. Please make sure the backend is running.",
      );
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-x-hidden bg-[#0B1120] px-4 py-8 text-[#E2E8F0] sm:px-6 sm:py-12">
      <div
        className="w-full max-w-md animate__animated animate__zoomInUp"
        style={{ animationDuration: "0.7s" }}
      >
        <div className="rounded-2xl border border-blue-500/20 bg-[#111C30] p-5 shadow-2xl shadow-blue-950/30 sm:p-8 md:p-10">
          {/* Logo */}
          <div className="mb-7 text-center sm:mb-8">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 sm:size-14">
              <BookOpen size={28} />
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
              Welcome Back!
            </h2>

            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              Login to access your academic resources.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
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
                  autoComplete="username"
                  required
                  className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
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
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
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
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <a
                href="/forgot-password"
                className="text-xs text-blue-400 transition hover:text-blue-300 sm:text-sm"
              >
                Forgot Password?
              </a>
            </div>

            {/* Feedback Message */}
            {message && (
              <div
                className={`break-words rounded-lg border p-3 text-sm ${
                  messageType === "success"
                    ? "border-green-500/30 bg-green-500/10 text-green-400"
                    : "border-red-500/30 bg-red-500/10 text-red-400"
                }`}
                role="alert"
              >
                {message}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-blue-500 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
            >
              {isLoading ? "Logging in..." : "Login to acaDEX"}
            </button>

            <p className="mt-5 text-center text-xs leading-6 text-slate-400 sm:text-sm">
              Waiting for account approval?{" "}
              <a
                href="/status"
                className="font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Check Account Status
              </a>
            </p>
          </form>

          {/* Register Link */}
          <p className="mt-7 text-center text-xs leading-6 text-slate-400 sm:mt-8 sm:text-sm">
            Don't have an account?{" "}
            <a
              href="/register"
              className="font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Create Account
            </a>
          </p>
        </div>

        {/* Slogan */}
        <p className="mt-6 text-center text-xs text-slate-500">
          One Nacos, One Naija!
        </p>
      </div>
    </main>
  );
}

export default Login;

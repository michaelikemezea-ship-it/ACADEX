import { useState } from "react";
import { ArrowLeft, Mail, LockKeyhole } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err.message || "Unable to connect to the server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-x-hidden bg-[#0B1120] px-4 py-8 text-[#E2E8F0] sm:px-6 sm:py-12">
      <div className="w-full max-w-md min-w-0 rounded-2xl border border-blue-500/20 bg-[#111B2E] p-5 shadow-xl sm:p-8">
        <a href="/" className="text-lg font-bold tracking-wide sm:text-xl">
          <span className="text-blue-500">ACA</span>DEX
        </a>

        <div className="mt-7 flex size-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 sm:mt-8 sm:size-14">
          <LockKeyhole size={26} className="sm:size-7" />
        </div>

        <h1 className="mt-5 text-xl font-bold text-white sm:mt-6 sm:text-2xl">
          Forgot Password?
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Enter your registered email address. We'll help you reset your
          password.
        </p>

        {submitted ? (
          <div className="mt-6 break-words rounded-lg border border-blue-500/20 bg-blue-500/10 p-4 text-sm leading-6 text-blue-300">
            If an account exists with that email, a password recovery link will
            be sent. Please check your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 sm:mt-7">
            <label
              htmlFor="forgot-email"
              className="mb-2 block text-sm text-slate-300"
            >
              Email Address
            </label>

            <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-[#0B1120] px-3 transition focus-within:border-blue-500 sm:px-4">
              <Mail size={18} className="shrink-0 text-slate-500" />

              <input
                id="forgot-email"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>

            {error && (
              <p className="mt-3 break-words text-sm leading-6 text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
            >
              {loading ? "Sending..." : "Reset Password"}
            </button>
          </form>
        )}

        <a
          href="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm text-blue-400 transition hover:text-blue-300"
        >
          <ArrowLeft size={16} />
          Back to Login
        </a>
      </div>
    </main>
  );
}

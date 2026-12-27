import { useState } from "react";
import { LockKeyhole, ArrowLeft } from "lucide-react";
import { supabase } from "../config/supabase";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("Your password has been updated successfully.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Unable to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1120] px-4 text-[#E2E8F0]">
      <div className="w-full max-w-md rounded-2xl border border-blue-500/20 bg-[#111B2E] p-8 shadow-xl">
        <a href="/" className="text-xl font-bold tracking-wide">
          <span className="text-blue-500">ACA</span>DEX
        </a>

        <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
          <LockKeyhole size={28} />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-white">Reset Password</h1>

        <p className="mt-3 text-sm text-slate-400">
          Enter your new password below.
        </p>

        {message ? (
          <div className="mt-6 rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-300">
            {message}
            <a href="/login" className="mt-3 block text-blue-400">
              Return to Login
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <input
              type="password"
              required
              minLength={8}
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-3 text-white outline-none"
            />

            <input
              type="password"
              required
              minLength={8}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-3 text-white outline-none"
            />

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}

        <a
          href="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm text-blue-400"
        >
          <ArrowLeft size={16} />
          Back to Login
        </a>
      </div>
    </div>
  );
}

import API_URL from "../config/Api";
import { useState } from "react";
import { BookOpen, Lock, Mail, Eye, EyeOff, ShieldCheck } from "lucide-react";

function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setErrorMessage("");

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
        throw new Error(data.message || "Login failed.");
      }

      if (data.role !== "admin" || !data.session?.access_token) {
        throw new Error(
          "Access denied. This account is not an authorized administrator.",
        );
      }

      sessionStorage.setItem("acadexAdminToken", data.session.access_token);

      globalThis.location.assign("/admin");
    } catch (error) {
      setErrorMessage(
        error.message || "Unable to connect to the server. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B1120] px-6 py-12 text-[#E2E8F0]">
      <div className="w-full max-w-md rounded-2xl border border-blue-500/20 bg-[#111C30] p-8 shadow-2xl shadow-blue-950/30">
        <div className="text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <BookOpen size={30} />
          </div>

          <h1 className="mt-4 text-3xl font-bold text-white">
            <span className="text-blue-500">aca</span>DEX
          </h1>

          <p className="mt-2 text-sm text-slate-400">Administrator Portal</p>
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
          <ShieldCheck className="shrink-0 text-blue-400" size={22} />

          <p className="text-xs leading-5 text-slate-300">
            This portal is reserved for authorized ACADEX administrators.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Administrator Email
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-blue-500/20 bg-[#0B1120] px-4">
              <Mail size={18} className="text-slate-500" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-600"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-blue-500/20 bg-[#0B1120] px-4">
              <Lock size={18} className="text-slate-500" />

              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-500 hover:text-blue-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-blue-500 py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing In..." : "Sign In as Administrator"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default AdminLogin;

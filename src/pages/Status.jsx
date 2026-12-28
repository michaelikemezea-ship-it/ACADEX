import API_URL from "../config/Api";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Clock,
  ShieldCheck,
  ArrowLeft,
  CheckCircle,
  XCircle,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

function Status() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkStatus = async () => {
      const token = sessionStorage.getItem("acadexStudentToken");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/auth/status`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          if (response.status === 401) {
            sessionStorage.removeItem("acadexStudentToken");
            window.location.href = "/login";
            return;
          }

          throw new Error(data.message || "Unable to retrieve account status.");
        }

        setStudent(data.student);
      } catch (err) {
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    checkStatus();
  }, []);

  const status = student?.approval_status;

  const statusDetails = {
    pending: {
      label: "Pending Approval",
      title: "Your Account Is Under Review",
      message:
        "Your registration has been received successfully. An ACADEX administrator will review your account. You'll be able to access restricted course materials once approved.",
      icon: Clock,
      color: "amber",
      next: "Please check back later to see whether your account has been approved.",
    },
    approved: {
      label: "Approved",
      title: "Your Account Is Approved!",
      message:
        "Congratulations! Your account has been approved. You can now access restricted course materials on ACADEX.",
      icon: CheckCircle,
      color: "emerald",
      next: "You can now sign in and explore your available course materials.",
    },
    rejected: {
      label: "Rejected",
      title: "Your Registration Was Not Approved",
      message:
        "Unfortunately, your registration was not approved by the ACADEX administrator.",
      icon: XCircle,
      color: "red",
      next: "Please contact the ACADEX administrator if you need clarification.",
    },
  };

  const details = statusDetails[status];

  const colorStyles = {
    amber: {
      icon: "border-amber-500/20 bg-amber-500/10 text-amber-400",
      badge: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    },
    emerald: {
      icon: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
      badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    },
    red: {
      icon: "border-red-500/20 bg-red-500/10 text-red-400",
      badge: "border-red-500/30 bg-red-500/10 text-red-400",
    },
  };

  const Icon = details?.icon;

  return (
    <main className="flex min-h-screen items-center justify-center overflow-x-hidden bg-[#0B1120] px-4 py-8 text-[#E2E8F0] sm:px-6 sm:py-12">
      <div className="w-full max-w-lg min-w-0">
        <div className="rounded-2xl border border-blue-500/20 bg-[#111C30] p-5 text-center shadow-2xl shadow-blue-950/30 sm:p-8 md:p-10">
          {/* Logo */}
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 sm:size-14">
            <BookOpen size={28} className="sm:size-[30px]" />
          </div>

          <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            <span className="text-blue-500">aca</span>DEX
          </h1>

          <p className="mt-2 text-xs text-slate-400 sm:text-sm">
            Your Academic Knowledge Hub
          </p>

          {loading ? (
            <div className="py-12 sm:py-16">
              <LoaderCircle
                className="mx-auto animate-spin text-blue-400"
                size={38}
              />
              <p className="mt-4 text-sm leading-6 text-slate-400">
                Checking your account status...
              </p>
            </div>
          ) : error ? (
            <div className="mt-8 sm:mt-10">
              <AlertCircle className="mx-auto text-red-400" size={42} />

              <h2 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Unable to Check Status
              </h2>

              <p className="mt-3 break-words text-sm leading-6 text-slate-400">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-6 w-full rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 sm:w-auto"
              >
                Try Again
              </button>
            </div>
          ) : details ? (
            <>
              {/* Status Icon */}
              <div
                className={`mx-auto mt-8 flex size-16 items-center justify-center rounded-full border sm:mt-10 sm:size-20 ${colorStyles[details.color].icon}`}
              >
                <Icon size={32} className="sm:size-[38px]" />
              </div>

              {/* Status Details */}
              <div className="mt-6">
                <span
                  className={`inline-flex max-w-full items-center justify-center rounded-full border px-3 py-2 text-[10px] font-semibold uppercase tracking-wider sm:px-4 sm:text-xs ${colorStyles[details.color].badge}`}
                >
                  {details.label}
                </span>

                <h2 className="mt-5 text-xl font-bold leading-tight text-white sm:text-2xl">
                  {details.title}
                </h2>

                <p className="mt-3 break-words text-sm leading-7 text-slate-400">
                  {details.message}
                </p>
              </div>

              {/* Next Steps */}
              <div className="mt-7 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-left sm:mt-8 sm:p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={22}
                    className="mt-1 shrink-0 text-blue-400"
                  />

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      What happens next?
                    </p>

                    <p className="mt-2 break-words text-xs leading-6 text-slate-400 sm:text-sm">
                      {details.next}
                    </p>
                  </div>
                </div>
              </div>

              {/* Student Information */}
              <p className="mt-5 break-words text-xs leading-6 text-slate-400 sm:text-sm">
                {student.full_name} · {student.level}
              </p>
            </>
          ) : (
            <div className="mt-8 sm:mt-10">
              <AlertCircle className="mx-auto text-amber-400" size={40} />

              <h2 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Unknown Account Status
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Your account has an unrecognized status. Please contact the
                administrator.
              </p>
            </div>
          )}

          {/* Back to Home */}
          <a
            href="/"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 sm:mt-8 sm:w-auto"
          >
            <ArrowLeft size={17} />
            Back to Home
          </a>
        </div>

        {/* Slogan */}
        <p className="mt-5 text-center text-xs text-slate-500 sm:mt-6">
          One Nacos, One Naija!
        </p>
      </div>
    </main>
  );
}

export default Status;

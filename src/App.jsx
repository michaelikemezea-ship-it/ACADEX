import { useState, useEffect } from "react";

import {
  BookOpen,
  Laptop,
  LibraryBigIcon,
  GraduationCap,
  Cpu,
  ArrowUp,
  ArrowRight,
  Sparkles,
  FileText,
  Mail,
  MapPin,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import CourseMaterials from "./pages/CourseMaterials";
import Status from "./pages/Status";
import AdminDashboard from "./pages/AdminDashboard";
import TechResources from "./pages/TechResources";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Registration from "./pages/Registration";
import AdminLogin from "./pages/AdminLogin";
import About from "./pages/About";

const API_URL = import.meta.env.VITE_API_URL || "";

// Responsive Navbar
function Navbar({ isStudentLoggedIn, isAdminLoggedIn, onStudentLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="relative z-50 border-b border-blue-500/30 bg-[#0B1120] px-4 py-3 sm:px-6 sm:py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-[#111C30] sm:h-12 sm:w-12">
            <BookOpen size={24} className="text-blue-400 sm:hidden" />
            <BookOpen size={27} className="hidden text-blue-400 sm:block" />
            <Cpu
              size={15}
              className="absolute -right-1 -top-1 rounded-full bg-[#111C30] text-cyan-400"
            />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
              aca<span className="text-blue-400">DEX</span>
            </h1>
            <p className="text-[8px] tracking-wider text-slate-400 sm:text-[10px]">
              YOUR ACADEMIC KNOWLEDGE HUB
            </p>
          </div>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/30 text-blue-300 transition hover:bg-blue-500/10 md:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="hidden items-center gap-5 text-sm md:flex">
          <a href="/" className="text-white transition hover:text-blue-400">
            Home
          </a>
          <a
            href="/course-materials"
            className="text-slate-300 transition hover:text-blue-400"
          >
            Course Materials
          </a>
          <a
            href="/tech-resources"
            className="text-slate-300 transition hover:text-blue-400"
          >
            Technology Resources
          </a>
          <a
            href="/about"
            className="text-slate-300 transition hover:text-blue-400"
          >
            About
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isStudentLoggedIn ? (
            <>
              <span className="text-sm font-semibold text-blue-400">
                Student
              </span>
              <button
                onClick={onStudentLogout}
                className="inline-flex items-center gap-2 rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <a
                href="/login"
                className="rounded-lg border border-blue-500 px-4 py-2 text-sm text-white transition hover:bg-blue-500/10"
              >
                Login
              </a>
              <a
                href="/register"
                className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Register
              </a>
            </>
          )}

          {isAdminLoggedIn && (
            <a
              href="/admin"
              className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400 transition hover:bg-blue-500 hover:text-white"
            >
              Admin
            </a>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full border-b border-blue-500/30 bg-[#0B1120] px-4 py-5 shadow-2xl shadow-black/40 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 text-sm">
            <a
              href="/"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-white transition hover:bg-blue-500/10"
            >
              Home
            </a>
            <a
              href="/course-materials"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-slate-300 transition hover:bg-blue-500/10 hover:text-blue-400"
            >
              Course Materials
            </a>
            <a
              href="/tech-resources"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-slate-300 transition hover:bg-blue-500/10 hover:text-blue-400"
            >
              Technology Resources
            </a>
            <a
              href="/about"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-slate-300 transition hover:bg-blue-500/10 hover:text-blue-400"
            >
              About
            </a>

            <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
              {isStudentLoggedIn ? (
                <>
                  <span className="px-2 text-sm font-semibold text-blue-400">
                    Student
                  </span>
                  <button
                    onClick={() => {
                      closeMenu();
                      onStudentLogout();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    onClick={closeMenu}
                    className="rounded-lg border border-blue-500 px-4 py-2 text-sm text-white transition hover:bg-blue-500/10"
                  >
                    Login
                  </a>
                  <a
                    href="/register"
                    onClick={closeMenu}
                    className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
                  >
                    Register
                  </a>
                </>
              )}

              {isAdminLoggedIn && (
                <a
                  href="/admin"
                  onClick={closeMenu}
                  className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400"
                >
                  Admin
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [materials, setMaterials] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loadingMaterials, setLoadingMaterials] = useState(true);
  const [materialsError, setMaterialsError] = useState("");

  const [studentToken] = useState(() =>
    sessionStorage.getItem("acadexStudentToken"),
  );

  const [adminToken] = useState(() =>
    sessionStorage.getItem("acadexAdminToken"),
  );

  const currentPath = window.location.pathname;

  // Fetch homepage course materials from the database.
  useEffect(() => {
    if (currentPath !== "/") return;

    const fetchMaterials = async () => {
      const studentAuthToken = sessionStorage.getItem("acadexStudentToken");
      const adminAuthToken = sessionStorage.getItem("acadexAdminToken");
      const token = adminAuthToken || studentAuthToken;

      if (!token) {
        setMaterialsError("Please log in to view course materials.");
        setLoadingMaterials(false);
        return;
      }

      const endpoint = adminAuthToken
        ? `${API_URL}/api/courses/admin`
        : `${API_URL}/api/courses/`;

      try {
        const response = await fetch(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load course materials.");
        }

        setMaterials(data.materials || []);
        setMaterialsError("");
      } catch (error) {
        console.error("Homepage materials error:", error);
        setMaterialsError(error.message || "Unable to load course materials.");
      } finally {
        setLoadingMaterials(false);
      }
    };

    fetchMaterials();
  }, [currentPath]);

  // Protect pages from users who are not logged in.
  if (
    !studentToken &&
    !adminToken &&
    ![
      "/login",
      "/register",
      "/admin-login",
      "/forgot-password",
      "/reset-password",
    ].includes(currentPath) &&
    currentPath !== "/status"
  ) {
    window.location.replace("/login");
    return null;
  }

  // Live search.
  const handleSearchInput = (event) => {
    const value = event.target.value;
    setSearchTerm(value);

    const term = value.trim().toLowerCase();

    if (!term) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    if (loadingMaterials) {
      setSearchResults([]);
      setHasSearched(true);
      return;
    }

    const results = materials.filter((material) => {
      const searchableText = [
        material.title,
        material.course_code,
        material.level,
        material.semester,
        material.file_name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term);
    });

    setSearchResults(results);
    setHasSearched(true);
  };

  // Student logout.
  const handleStudentLogout = async () => {
    const token = sessionStorage.getItem("acadexStudentToken");

    try {
      if (token) {
        await fetch(`${API_URL}/api/auth/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      sessionStorage.removeItem("acadexStudentToken");
      globalThis.location.replace("/login");
    }
  };

  const navbarProps = {
    isStudentLoggedIn: Boolean(studentToken),
    isAdminLoggedIn: Boolean(adminToken),
    onStudentLogout: handleStudentLogout,
  };

  // Course Materials page.
  if (currentPath === "/course-materials") {
    return (
      <div className="min-h-screen bg-[#0B1120] text-[#E2E8F0]">
        <Navbar {...navbarProps} />
        <CourseMaterials />
      </div>
    );
  }

  // Student status page.
  if (currentPath === "/status") {
    return (
      <div className="min-h-screen bg-[#0B1120] text-[#E2E8F0]">
        <Status />
      </div>
    );
  }

  // Admin Dashboard.
  if (currentPath === "/admin") return <AdminDashboard />;

  // Technology Resources.
  if (currentPath === "/tech-resources") {
    return (
      <div className="min-h-screen bg-[#0B1120] text-[#E2E8F0]">
        <Navbar {...navbarProps} />
        <TechResources />
      </div>
    );
  }

  if (currentPath === "/login") return <Login />;
  if (currentPath === "/register") return <Registration />;
  if (currentPath === "/admin-login") return <AdminLogin />;

  // About page.
  if (currentPath === "/about") {
    return (
      <div className="min-h-screen bg-[#0B1120] text-[#E2E8F0]">
        <Navbar {...navbarProps} />
        <About />
      </div>
    );
  }

  if (currentPath === "/forgot-password") return <ForgotPassword />;
  if (currentPath === "/reset-password") return <ResetPassword />;

  // Homepage.
  return (
    <div className="min-h-screen bg-[#0B1120] text-[#E2E8F0]">
      <Navbar {...navbarProps} />

      {/* Hero Section */}
      <section
        className="relative overflow-visible border-b border-blue-500/20 bg-cover bg-center"
        style={{ backgroundImage: "url('/my.png')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/75 to-[#0B1120]/50" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/20" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-20 md:grid-cols-2 md:py-28">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-4 py-2 text-xs font-semibold tracking-wider text-blue-300">
              <GraduationCap size={16} />
              UNN COMPUTER SCIENCE
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Knowledge at your{" "}
              <span className="text-blue-500">fingertips.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Course materials, research and technology resources — all in one
              place.
            </p>

            {/* Live Search Bar and Dropdown */}
            <div className="relative z-30 mt-8 max-w-xl">
              <form
                className="flex flex-col gap-2 rounded-2xl border border-blue-400/30 bg-[#111C30]/95 p-2 shadow-xl shadow-blue-950/30 backdrop-blur-md transition focus-within:border-blue-400 sm:flex-row sm:items-center"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  type="search"
                  value={searchTerm}
                  onChange={handleSearchInput}
                  placeholder="Search courses, topics or PDFs..."
                  className="min-w-0 w-full flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
                  aria-label="Search academic resources"
                  autoComplete="off"
                />

                <button
                  type="submit"
                  className="w-full shrink-0 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-600 sm:w-auto"
                >
                  Search <ArrowRight size={16} className="ml-2 inline" />
                </button>
              </form>

              {/* Search Suggestions Dropdown */}
              {hasSearched && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-y-auto overscroll-contain rounded-xl border border-blue-500/30 bg-[#111C30] shadow-2xl shadow-black/50">
                  {loadingMaterials ? (
                    <p className="p-5 text-center text-sm text-slate-400">
                      Loading course materials...
                    </p>
                  ) : searchResults.length === 0 ? (
                    <p className="p-5 text-center text-sm text-slate-400">
                      No matching course materials found.
                    </p>
                  ) : (
                    <>
                      <div className="sticky top-0 border-b border-blue-500/20 bg-[#111C30] px-4 py-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                          Search Results ({searchResults.length})
                        </p>
                      </div>

                      {searchResults.map((material) => (
                        <a
                          key={material.id}
                          href={`/course-materials?search=${encodeURIComponent(
                            material.course_code || material.title,
                          )}`}
                          className="flex items-center justify-between gap-3 border-b border-slate-700/50 px-4 py-4 transition last:border-0 hover:bg-blue-500/10"
                        >
                          <div className="min-w-0">
                            <p className="break-words text-sm font-semibold text-white">
                              {material.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {material.course_code} • {material.level} •{" "}
                              {material.semester}
                            </p>
                          </div>

                          <ArrowRight
                            size={17}
                            className="shrink-0 text-blue-400"
                          />
                        </a>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Your learning journey starts here.
            </p>
          </div>

          {/* NACOS Slogan Panel */}
          <div className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950 via-[#111C30] to-[#0B1120] p-6 text-center shadow-2xl shadow-blue-950/40 sm:min-h-80 sm:p-8 md:min-h-96">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative">
              <BookOpen
                size={56}
                className="mx-auto text-blue-400 sm:h-16 sm:w-16"
              />
              <Sparkles size={18} className="mx-auto mt-5 text-cyan-400" />

              <p className="mt-3 text-3xl font-['Parisienne'] font-normal text-blue-400 sm:text-4xl">
                One Nacos,
                <br />
                One Naija!
              </p>

              <p className="mt-4 text-xs tracking-widest text-slate-400 sm:text-sm">
                UNIVERSITY OF NIGERIA, NSUKKA
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-blue-200">
                <span className="rounded-full border border-blue-500/30 px-3 py-2">
                  Learn
                </span>
                <span className="rounded-full border border-blue-500/30 px-3 py-2">
                  Research
                </span>
                <span className="rounded-full border border-blue-500/30 px-3 py-2">
                  Build
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Resources */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 text-center sm:mb-12">
          <p className="text-xl font-bold tracking-[0.2em] text-blue-400 sm:text-2xl sm:tracking-[0.3em]">
            Explore acaDEX
          </p>

          <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
            Everything you need to learn
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Find the academic materials and technology resources you need
            throughout your Computer Science journey.
          </p>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-2 md:gap-6">
          <article className="flex flex-col rounded-2xl border border-blue-500/20 bg-[#111C30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/30 sm:p-8">
            <div className="flex size-14 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <LibraryBigIcon size={32} />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-blue-400">
              Academic Learning
            </p>

            <h3 className="mt-3 text-xl font-bold text-white">
              Course Materials
            </h3>

            <p className="mt-3 flex-1 text-sm leading-7 text-slate-400 sm:text-base">
              Access lecture notes, handouts, past questions, and study
              materials for Computer Science students across 100–400 levels.
            </p>

            <a
              href="/course-materials"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:gap-3 hover:text-cyan-300"
            >
              Explore Course Materials <ArrowRight size={17} />
            </a>
          </article>

          <article className="flex flex-col rounded-2xl border border-blue-500/20 bg-[#111C30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/30 sm:p-8">
            <div className="flex size-14 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <Laptop size={32} />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Technology & Innovation
            </p>

            <h3 className="mt-3 text-xl font-bold text-white">
              Technology Journals & Resources
            </h3>

            <p className="mt-3 flex-1 text-sm leading-7 text-slate-400 sm:text-base">
              Discover research papers, programming tutorials, artificial
              intelligence, cybersecurity, web development, and more.
            </p>

            <a
              href="/tech-resources"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:gap-3 hover:text-cyan-300"
            >
              Explore Technology <ArrowRight size={17} />
            </a>
          </article>
        </div>
      </section>

      {/* Recently Added Resources */}
      <section className="border-t border-blue-500/20 bg-[#0D1628] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                Fresh From acaDEX
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
                Recently Added Resources
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Explore the latest course materials uploaded to acaDEX.
              </p>
            </div>

            <a
              href="/course-materials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3 hover:text-cyan-300"
            >
              Browse Materials <ArrowRight size={17} />
            </a>
          </div>

          {loadingMaterials ? (
            <p className="py-10 text-center text-slate-400">
              Loading recently added resources...
            </p>
          ) : materialsError ? (
            <p className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-center text-sm text-red-300">
              {materialsError}
            </p>
          ) : materials.length === 0 ? (
            <p className="rounded-xl border border-blue-500/20 bg-[#111C30] p-8 text-center text-slate-400">
              No course materials have been uploaded yet.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {materials.slice(0, 3).map((material) => (
                <article
                  key={material.id}
                  className="rounded-2xl border border-blue-500/20 bg-[#111C30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-400">
                      Course Material
                    </span>

                    <FileText size={23} className="text-blue-400" />
                  </div>

                  <h3 className="mt-6 break-words text-lg font-bold text-white">
                    {material.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {material.course_code} • {material.level}
                  </p>

                  <p className="mt-4 text-xs text-slate-500">
                    {material.semester}
                  </p>

                  <a
                    href="/course-materials"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3 hover:text-cyan-300"
                  >
                    View Materials <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="border-t border-blue-500/20 bg-[#0B1120] px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-2xl font-semibold uppercase tracking-widest text-blue-400">
            About Us
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Empowering the Next Generation
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-400">
            acaDEX is an academic knowledge hub designed to help Computer
            Science students at the University of Nigeria, Nsukka, access
            learning materials and discover technology resources in one place.
          </p>

          <p className="mt-6 font-semibold text-blue-400">
            One Nacos, One Naija!
          </p>

          <a
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-lg border border-blue-500/40 px-6 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10"
          >
            Learn More About acaDEX <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Back to Top */}
      <div className="flex justify-center py-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 px-5 py-3 text-sm text-blue-400 transition hover:border-blue-500 hover:bg-blue-500/10"
        >
          <ArrowUp size={17} /> Back to Top
        </button>
      </div>

      {/* Footer */}
      <footer className="border-t border-blue-500/20 bg-[#080E1A] px-4 pt-12 pb-8 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">
            <div>
              <a href="/" className="inline-flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-[#111C30]">
                  <BookOpen size={25} className="text-blue-400" />
                  <Cpu
                    size={13}
                    className="absolute -right-1 -top-1 rounded-full bg-[#111C30] text-cyan-400"
                  />
                </div>

                <h3 className="text-2xl font-extrabold tracking-wide text-white">
                  aca<span className="text-blue-400">DEX</span>
                </h3>
              </a>

              <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
                Your academic knowledge hub. Bringing course materials,
                technology resources and learning opportunities together.
              </p>

              <p className="mt-5 font-['Parisienne'] text-2xl text-blue-400">
                One Nacos, One Naija!
              </p>
            </div>

            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                Quick Links
              </h4>

              <ul className="space-y-4 text-sm text-slate-400">
                <li>
                  <a href="/" className="transition hover:text-blue-400">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="transition hover:text-blue-400">
                    About acaDEX
                  </a>
                </li>
                <li>
                  <a
                    href="/course-materials"
                    className="transition hover:text-blue-400"
                  >
                    Course Materials
                  </a>
                </li>
                <li>
                  <a
                    href="/tech-resources"
                    className="transition hover:text-blue-400"
                  >
                    Technology Resources
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                Student Area
              </h4>

              <ul className="space-y-4 text-sm text-slate-400">
                <li>
                  <a href="/login" className="transition hover:text-blue-400">
                    Student Login
                  </a>
                </li>
                <li>
                  <a
                    href="/register"
                    className="transition hover:text-blue-400"
                  >
                    Create Account
                  </a>
                </li>
                <li>
                  <a href="/status" className="transition hover:text-blue-400">
                    Check Account Status
                  </a>
                </li>
                <li>
                  <a
                    href="/forgot-password"
                    className="transition hover:text-blue-400"
                  >
                    Forgot Password
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                Our Community
              </h4>

              <div className="space-y-5 text-sm text-slate-400">
                <p className="flex items-start gap-3 leading-6">
                  <GraduationCap
                    size={19}
                    className="mt-1 shrink-0 text-blue-400"
                  />
                  Computer Science Students
                </p>

                <p className="flex items-start gap-3 leading-6">
                  <MapPin size={19} className="mt-1 shrink-0 text-blue-400" />
                  University of Nigeria, Nsukka
                </p>

                <p className="flex items-start gap-3 leading-6">
                  <Mail size={19} className="mt-1 shrink-0 text-blue-400" />
                  Academic learning and technology discovery
                </p>

                <a
                  href="/about"
                  className="inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-cyan-300"
                >
                  Learn More <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-7 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} acaDEX. All rights reserved.
            </p>

            <p className="text-xs text-slate-500">
              Built for learning. Designed for innovation.
            </p>

            <a
              href="/admin-login"
              className="text-xs text-slate-500 transition hover:text-blue-400"
            >
              Admin Portal
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

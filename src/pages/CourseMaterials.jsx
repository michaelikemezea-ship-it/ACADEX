import { useEffect, useState } from "react";
import {
  BookOpen,
  Search,
  FileText,
  Download,
  GraduationCap,
  CalendarDays,
  FolderOpen,
  LayoutDashboard,
  ArrowUp,
  ExternalLink,
} from "lucide-react";

function CourseMaterials() {
  const [selectedLevel, setSelectedLevel] = useState("100 Level");
  const [selectedSemester, setSelectedSemester] = useState("First Semester");
  const [searchTerm, setSearchTerm] = useState("");
  const [uploadedCourses, setUploadedCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [activeFileId, setActiveFileId] = useState(null);

  // Load course materials from the database
  useEffect(() => {
    const loadCourses = async () => {
      const adminToken = sessionStorage.getItem("acadexAdminToken");
      const studentToken = sessionStorage.getItem("acadexStudentToken");

      const isAdmin = Boolean(adminToken);
      const token = adminToken || studentToken;

      if (!token) {
        setLoadError("Please log in to view course materials.");
        setIsLoading(false);
        return;
      }

      const endpoint = isAdmin
        ? "http://localhost:5000/api/courses/admin"
        : "http://localhost:5000/api/courses";

      try {
        const response = await fetch(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load course materials.");
        }

        const formattedMaterials = (result.materials || []).map((material) => ({
          id: material.id,
          code: material.course_code,
          title: material.title,
          level: material.level,
          semester: material.semester,
          type: "PDF",
          file: material.file_name,
        }));

        setUploadedCourses(formattedMaterials);
        setLoadError("");
      } catch (error) {
        setLoadError(
          error.message || "Could not connect to the ACADEX server.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadCourses();
  }, []);

  const levels = ["100 Level", "200 Level", "300 Level", "400 Level"];

  // Database is the only source of course materials
  const allCourses = uploadedCourses;

  // Search and filter courses
  const filteredCourses = allCourses.filter((course) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      course.code?.toLowerCase().includes(search) ||
      course.title?.toLowerCase().includes(search) ||
      course.file?.toLowerCase().includes(search);

    if (search) {
      return matchesSearch;
    }

    return (
      course.level === selectedLevel && course.semester === selectedSemester
    );
  });

  // Open or download a private PDF using a fresh signed URL
  const handleUploadedPdf = async (course, action) => {
    const adminToken = sessionStorage.getItem("acadexAdminToken");
    const studentToken = sessionStorage.getItem("acadexStudentToken");

    const isAdmin = Boolean(adminToken);
    const token = adminToken || studentToken;

    if (!token) {
      alert("Please log in first.");
      return;
    }

    setActiveFileId(course.id);

    // Open a blank tab immediately to avoid popup blocking
    const pdfWindow =
      action === "open" ? window.open("about:blank", "_blank") : null;

    try {
      const endpoint = isAdmin
        ? `http://localhost:5000/api/courses/admin/${course.id}/link`
        : `http://localhost:5000/api/courses/${course.id}/link`;

      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not access this PDF.");
      }

      if (action === "open") {
        if (pdfWindow) {
          pdfWindow.location.href = result.url;
        } else {
          throw new Error(
            "Your browser blocked the PDF tab. Please allow pop-ups and try again.",
          );
        }
      } else {
        const downloadLink = document.createElement("a");

        downloadLink.href = result.url;
        downloadLink.download = course.file || "course-material.pdf";

        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
      }
    } catch (error) {
      if (pdfWindow && !pdfWindow.closed) {
        pdfWindow.close();
      }

      alert(error.message || "Something went wrong while accessing the PDF.");
    } finally {
      setActiveFileId(null);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0B1120] text-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        {/* Page Heading */}
        <div
          className="animate__animated animate__zoomInDown"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="mt-4 flex flex-col items-start justify-between gap-5 sm:mt-7 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="shrink-0 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400 sm:p-4">
                <GraduationCap size={30} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-400 sm:text-xs sm:tracking-[0.2em]">
                  acaDEX Academic Portal
                </p>

                <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                  Course Materials
                </h1>
              </div>
            </div>

            <div className="flex w-full items-center gap-3 rounded-xl border border-blue-500/20 bg-[#111C30] px-4 py-3 sm:w-auto">
              <BookOpen size={23} className="shrink-0 text-blue-400" />

              <div>
                <p className="text-xs text-slate-500">Department</p>
                <p className="text-sm font-semibold text-white">
                  Computer Science
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            Find lecture notes, study materials and other academic resources
            across all Computer Science levels and semesters.
          </p>
        </div>

        {/* Global Search */}
        <section
          className="mt-7 animate__animated animate__zoomIn sm:mt-9"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-r from-[#111C30] to-[#142443] p-4 sm:p-6 lg:p-8">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-white sm:text-xl">
                Find Your Course
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Search across all levels and both semesters.
              </p>
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-blue-500/30 bg-[#0B1120] px-3 py-3 focus-within:border-blue-400 sm:gap-3 sm:px-4 sm:py-4">
              <Search size={22} className="shrink-0 text-blue-400" />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Enter course code or course title..."
                className="min-w-0 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                aria-label="Search all course materials"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="shrink-0 text-xs font-semibold text-blue-400 hover:text-blue-300"
                >
                  Clear
                </button>
              )}
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Example: COS 141A, Computer Hardware, Probability
            </p>
          </div>
        </section>

        {/* Dashboard Layout */}
        <div className="mt-7 grid min-w-0 gap-6 lg:mt-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-7">
          {/* Left Sidebar */}
          <aside
            className="min-w-0 animate__animated animate__fadeInUp"
            style={{ animationDuration: "0.7s" }}
          >
            <div className="rounded-2xl border border-blue-500/20 bg-[#111C30] p-4 sm:p-5">
              <div className="mb-5 flex items-center gap-3">
                <LayoutDashboard size={20} className="text-blue-400" />
                <h2 className="font-bold text-white">Browse Courses</h2>
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Academic Levels
              </p>

              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => {
                      setSelectedLevel(level);
                      setSearchTerm("");
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-xs font-semibold transition sm:px-4 sm:text-sm ${
                      selectedLevel === level && !searchTerm
                        ? "bg-blue-500 text-white shadow-lg shadow-blue-950/30"
                        : "text-slate-400 hover:bg-blue-500/10 hover:text-white"
                    }`}
                  >
                    <span>{level}</span>
                  </button>
                ))}
              </div>

              <div className="my-5 border-t border-blue-500/15 sm:my-6" />

              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Semester
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {["First Semester", "Second Semester"].map((semester) => (
                  <button
                    key={semester}
                    onClick={() => {
                      setSelectedSemester(semester);
                      setSearchTerm("");
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs transition sm:px-4 sm:text-sm ${
                      selectedSemester === semester && !searchTerm
                        ? "bg-blue-500/15 font-semibold text-blue-300"
                        : "text-slate-400 hover:bg-blue-500/10 hover:text-white"
                    }`}
                  >
                    <CalendarDays size={17} className="shrink-0" />
                    {semester}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Course Directory */}
          <section
            className="min-w-0 animate__animated animate__fadeInUp"
            style={{ animationDuration: "0.7s" }}
          >
            <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Course Directory
                </p>

                <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  {searchTerm ? "Search Results" : `${selectedLevel} Courses`}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  {searchTerm
                    ? "Results from all academic levels and semesters."
                    : selectedSemester}
                </p>
              </div>

              <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                {filteredCourses.length}{" "}
                {filteredCourses.length === 1 ? "Course" : "Courses"} Found
              </span>
            </div>

            {/* Course Results */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-blue-500/20 bg-[#111C30]">
              <div className="border-b border-blue-500/20 bg-[#15233A] px-4 py-4 sm:px-5">
                <h3 className="text-sm font-semibold text-white">
                  Available Courses
                </h3>
              </div>

              {isLoading ? (
                <div className="px-5 py-12 text-center text-sm text-slate-400">
                  Loading course materials...
                </div>
              ) : loadError ? (
                <div className="px-5 py-12 text-center text-sm text-amber-300">
                  {loadError}
                </div>
              ) : selectedLevel === "400 Level" &&
                !searchTerm.trim() &&
                filteredCourses.length === 0 ? (
                <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-[#111C30] to-[#142443] px-4 py-12 text-center sm:px-6 sm:py-16">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    400 Level Course Materials
                  </h3>

                  <span className="mt-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Coming Soon
                  </span>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
                    Course materials for 400 Level will be uploaded soon. Please
                    check back later for lecture notes, handouts and past
                    questions.
                  </p>
                </div>
              ) : filteredCourses.length > 0 ? (
                <div className="divide-y divide-blue-500/10">
                  {filteredCourses.map((course) => (
                    <article
                      key={course.id}
                      className="flex min-w-0 flex-col justify-between gap-4 px-4 py-5 transition hover:bg-blue-500/5 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-6 animate__animated animate__rollIn"
                      style={{ animationDuration: "0.6s" }}
                    >
                      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                        <div className="shrink-0 rounded-xl bg-blue-500/10 p-3 text-blue-400">
                          <FileText size={23} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-bold text-blue-400">
                            {course.code}
                          </p>

                          <h3 className="mt-1 break-words font-semibold text-white">
                            {course.title}
                          </h3>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-md bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                              {course.level}
                            </span>

                            <span className="rounded-md bg-slate-700/40 px-3 py-1 text-xs text-slate-300">
                              {course.semester}
                            </span>

                            <span className="rounded-md bg-slate-700/40 px-3 py-1 text-xs text-slate-300">
                              {course.type}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Course File Actions */}
                      <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                        <button
                          type="button"
                          onClick={() => handleUploadedPdf(course, "open")}
                          disabled={activeFileId === course.id}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/30 px-4 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10 disabled:cursor-wait disabled:opacity-50 sm:w-auto"
                        >
                          <ExternalLink size={17} />
                          {activeFileId === course.id
                            ? "Please wait..."
                            : "Open PDF"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleUploadedPdf(course, "download")}
                          disabled={activeFileId === course.id}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-wait disabled:opacity-50 sm:w-auto"
                        >
                          <Download size={17} />
                          Download
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-12 text-center sm:px-5 sm:py-16">
                  <FolderOpen size={42} className="mx-auto text-slate-500" />

                  <h3 className="mt-4 text-lg font-bold text-white">
                    No courses found
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {searchTerm
                      ? "Try another course code or title."
                      : "Materials for this selection will be added soon."}
                  </p>

                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="mt-5 text-sm font-semibold text-blue-400 hover:text-blue-300"
                    >
                      Clear Search
                    </button>
                  )}
                </div>
              )}
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-500">
              <Download size={14} className="mr-2 inline" />
              Select Open PDF to view a document or Download to save it.
            </p>
          </section>
        </div>

        {/* Back to Top */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 px-5 py-3 text-sm text-blue-400 transition hover:border-blue-500 hover:bg-blue-500/10"
          >
            <ArrowUp size={17} />
            Back to Top
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-8 border-t border-blue-500/20 pt-6 text-center text-xs text-slate-500 sm:text-sm">
          © {new Date().getFullYear()} acaDEX. Your Academic Knowledge Hub.
        </footer>
      </div>
    </main>
  );
}

export default CourseMaterials;

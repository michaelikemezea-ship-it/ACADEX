import { useState, useEffect, useCallback } from "react";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  BookOpen,
  FolderOpen,
  LogOut,
  Menu,
  Bell,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Settings,
  X,
} from "lucide-react";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingMaterials, setLoadingMaterials] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [uploadingMaterial, setUploadingMaterial] = useState(false);
  const [deletingMaterialId, setDeletingMaterialId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const token = sessionStorage.getItem("acadexAdminToken");

  const [newMaterial, setNewMaterial] = useState({
    title: "",
    code: "",
    level: "100 Level",
    semester: "First Semester",
    file: null,
  });

  // Fetch students
  const fetchStudents = useCallback(async () => {
    if (!token) {
      globalThis.location.assign("/admin-login");
      return;
    }

    try {
      setLoadingStudents(true);

      const response = await fetch("http://localhost:5000/api/admin/students", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("acadexAdminToken");
        globalThis.location.assign("/admin-login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Could not load students.");
      }

      setStudents(
        (data.students || []).map((student) => ({
          ...student,
          name: student.full_name,
          status:
            student.approval_status.charAt(0).toUpperCase() +
            student.approval_status.slice(1),
        })),
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoadingStudents(false);
    }
  }, [token]);

  // Fetch course materials
  const fetchMaterials = useCallback(async () => {
    if (!token) {
      globalThis.location.assign("/admin-login");
      return;
    }

    try {
      setLoadingMaterials(true);

      const response = await fetch("http://localhost:5000/api/courses/admin", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("acadexAdminToken");
        globalThis.location.assign("/admin-login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Could not load course materials.");
      }

      setMaterials(
        (data.materials || []).map((material) => ({
          ...material,
          code: material.course_code,
          file: material.file_name,
        })),
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoadingMaterials(false);
    }
  }, [token]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchStudents();
      void fetchMaterials();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [fetchStudents, fetchMaterials]);

  // Approve or reject student
  const updateStudentStatus = async (studentId, action) => {
    try {
      setActionLoading(`${studentId}-${action}`);
      setErrorMessage("");
      setSuccessMessage("");

      const response = await fetch(
        `http://localhost:5000/api/admin/${action}/${studentId}`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("acadexAdminToken");
        globalThis.location.assign("/admin-login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Could not update student.");
      }

      setSuccessMessage(data.message);
      await fetchStudents();
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong.");
    } finally {
      setActionLoading("");
    }
  };

  // Upload course material PDF
  const addMaterial = async (event) => {
    event.preventDefault();

    if (!newMaterial.file) {
      setErrorMessage("Please select a PDF file.");
      return;
    }

    try {
      setUploadingMaterial(true);
      setErrorMessage("");
      setSuccessMessage("");

      const formData = new FormData();
      formData.append("title", newMaterial.title.trim());
      formData.append("course_code", newMaterial.code.trim().toUpperCase());
      formData.append("level", newMaterial.level);
      formData.append("semester", newMaterial.semester);
      formData.append("file", newMaterial.file);

      const response = await fetch("http://localhost:5000/api/courses/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("acadexAdminToken");
        globalThis.location.assign("/admin-login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Course material upload failed.");
      }

      await fetchMaterials();

      setSuccessMessage(
        data.message || "Course material uploaded successfully!",
      );

      setNewMaterial({
        title: "",
        code: "",
        level: "100 Level",
        semester: "First Semester",
        file: null,
      });

      event.target.reset();
    } catch (error) {
      setErrorMessage(error.message || "Unable to upload course material.");
    } finally {
      setUploadingMaterial(false);
    }
  };

  // Delete course material
  const deleteMaterial = async (material) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${material.title}" and its PDF file?`,
    );

    if (!confirmed) return;

    try {
      setDeletingMaterialId(material.id);
      setErrorMessage("");
      setSuccessMessage("");

      const response = await fetch(
        `http://localhost:5000/api/courses/${material.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("acadexAdminToken");
        globalThis.location.assign("/admin-login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Could not delete course material.");
      }

      setSuccessMessage(
        data.message || "Course material deleted successfully.",
      );

      await fetchMaterials();
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong.");
    } finally {
      setDeletingMaterialId("");
    }
  };

  // Technology resources
  const [techResources, setTechResources] = useState([
    {
      id: 1,
      title: "Web Development",
      category: "Development",
      description: "Learn HTML, CSS and JavaScript.",
      link: "https://www.w3schools.com",
    },
  ]);

  const [newTechResource, setNewTechResource] = useState({
    title: "",
    category: "Development",
    description: "",
    link: "",
  });

  const addTechResource = (event) => {
    event.preventDefault();

    setTechResources((current) => [
      ...current,
      { ...newTechResource, id: Date.now() },
    ]);

    setNewTechResource({
      title: "",
      category: "Development",
      description: "",
      link: "",
    });
  };

  // Admin logout
  const handleLogout = () => {
    sessionStorage.removeItem("acadexAdminToken");
    globalThis.location.assign("/admin-login");
  };

  const pendingCount = students.filter(
    (student) => student.status === "Pending",
  ).length;

  const approvedCount = students.filter(
    (student) => student.status === "Approved",
  ).length;

  const rejectedCount = students.filter(
    (student) => student.status === "Rejected",
  ).length;

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Approvals", icon: UserCheck },
    { name: "Course Materials", icon: BookOpen },
    { name: "Tech Resources", icon: FolderOpen },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B1120] text-[#E2E8F0]">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-blue-500/20 bg-[#111C30] p-6 md:block">
          <h1 className="text-2xl font-bold text-white">
            <span className="text-blue-500">aca</span>DEX
          </h1>

          <p className="mt-1 text-xs text-slate-400">Admin Dashboard</p>

          <nav className="mt-10 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => setActiveSection(item.name)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                    activeSection === item.name
                      ? "bg-blue-500/15 text-blue-400"
                      : "text-slate-400 hover:bg-blue-500/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-16 border-t border-blue-500/20 pt-6">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut size={19} />
              Log Out
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-black/70"
              onClick={() => setMobileMenuOpen(false)}
            />

            <aside className="absolute left-0 top-0 flex h-full w-72 max-w-[85vw] flex-col border-r border-blue-500/20 bg-[#111C30] p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    <span className="text-blue-500">aca</span>DEX
                  </h1>

                  <p className="mt-1 text-xs text-slate-400">Admin Dashboard</p>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-500/10 hover:text-white"
                  aria-label="Close navigation"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="mt-10 flex-1 space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setActiveSection(item.name);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                        activeSection === item.name
                          ? "bg-blue-500/15 text-blue-400"
                          : "text-slate-400 hover:bg-blue-500/10 hover:text-white"
                      }`}
                    >
                      <Icon size={19} />
                      {item.name}
                    </button>
                  );
                })}
              </nav>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 border-t border-blue-500/20 px-4 pt-6 text-sm text-slate-400 transition hover:text-red-400"
              >
                <LogOut size={19} />
                Log Out
              </button>
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {/* Header */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-blue-500/20 bg-[#111C30] px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex min-w-0 items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-blue-500/10 hover:text-white md:hidden"
                aria-label="Open navigation"
              >
                <Menu size={23} />
              </button>

              <div className="min-w-0">
                <h2 className="text-base font-semibold text-white sm:text-lg">
                  {activeSection === "Dashboard"
                    ? "Dashboard Overview"
                    : activeSection}
                </h2>

                <p className="text-xs text-slate-400">
                  Welcome back, Administrator
                </p>
              </div>
            </div>

            <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
              <button
                onClick={() => globalThis.location.assign("/")}
                className="flex-1 rounded-lg border border-blue-500/30 px-3 py-2 text-xs font-medium text-blue-400 transition hover:bg-blue-500 hover:text-white sm:flex-none sm:px-4 sm:text-sm"
              >
                Back to ACADEX
              </button>

              <button
                onClick={() => {
                  fetchStudents();
                  fetchMaterials();
                }}
                title="Refresh records"
                className="shrink-0 rounded-lg border border-blue-500/20 p-2 text-slate-400 transition hover:bg-blue-500/10 hover:text-white"
              >
                <Bell size={20} />
              </button>
            </div>
          </header>

          <section className="min-w-0 overflow-x-hidden p-4 sm:p-6 md:p-8">
            {/* Notifications */}
            {errorMessage && (
              <div className="mb-5 break-words rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="mb-5 break-words rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
                {successMessage}
              </div>
            )}

            {/* Dashboard Overview */}
            {activeSection === "Dashboard" && (
              <>
                <div className="mb-8">
                  <h1 className="text-2xl font-bold text-white md:text-3xl">
                    Welcome to ACADEX Admin
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Manage student accounts and academic resources from here.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    {
                      title: "Total Students",
                      count: students.length,
                      icon: Users,
                      color: "text-blue-400",
                    },
                    {
                      title: "Pending Approval",
                      count: pendingCount,
                      icon: Clock,
                      color: "text-amber-400",
                    },
                    {
                      title: "Approved Students",
                      count: approvedCount,
                      icon: CheckCircle,
                      color: "text-green-400",
                    },
                    {
                      title: "Rejected Accounts",
                      count: rejectedCount,
                      icon: XCircle,
                      color: "text-red-400",
                    },
                  ].map((card) => {
                    const Icon = card.icon;

                    return (
                      <div
                        key={card.title}
                        className="rounded-xl border border-blue-500/20 bg-[#111C30] p-5 sm:p-6"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm text-slate-400">{card.title}</p>
                          <Icon className={card.color} size={23} />
                        </div>

                        <h3 className="mt-5 text-3xl font-bold text-white">
                          {loadingStudents ? "..." : card.count}
                        </h3>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-10">
                  <h2 className="text-xl font-bold text-white">
                    Quick Actions
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    Manage the main areas of your platform.
                  </p>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <button
                      onClick={() => setActiveSection("Approvals")}
                      className="rounded-xl border border-blue-500/20 bg-[#111C30] p-5 text-left transition hover:border-blue-400/50 sm:p-6"
                    >
                      <UserCheck className="text-blue-400" size={28} />

                      <h3 className="mt-4 font-semibold text-white">
                        Review Student Approvals
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        Review registrations and approve or reject student
                        accounts.
                      </p>
                    </button>

                    <button
                      onClick={() => setActiveSection("Course Materials")}
                      className="rounded-xl border border-blue-500/20 bg-[#111C30] p-5 text-left transition hover:border-blue-400/50 sm:p-6"
                    >
                      <BookOpen className="text-blue-400" size={28} />

                      <h3 className="mt-4 font-semibold text-white">
                        Manage Course Materials
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        Organize and manage academic PDFs and study materials.
                      </p>
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Students */}
            {activeSection === "Students" && (
              <>
                <div className="mb-8">
                  <h1 className="text-2xl font-bold text-white md:text-3xl">
                    Student Management
                  </h1>

                  <p className="mt-2 text-sm text-slate-400">
                    View and manage registered student accounts.
                  </p>
                </div>

                <div className="mb-6 flex min-w-0 items-center gap-3 rounded-lg border border-blue-500/20 bg-[#111C30] px-3 sm:px-4">
                  <Search size={19} className="shrink-0 text-slate-500" />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name or email..."
                    className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>

                <div className="overflow-x-auto rounded-xl border border-blue-500/20 bg-[#111C30]">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="border-b border-blue-500/20 text-slate-400">
                      <tr>
                        <th className="p-4">Student</th>
                        <th className="p-4">Level</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredStudents.map((student) => (
                        <tr
                          key={student.id}
                          className="border-b border-blue-500/10 last:border-0"
                        >
                          <td className="p-4">
                            <p className="font-medium text-white">
                              {student.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {student.email}
                            </p>
                          </td>

                          <td className="p-4 text-slate-300">
                            {student.level}
                          </td>

                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                student.status === "Approved"
                                  ? "bg-green-500/10 text-green-400"
                                  : student.status === "Rejected"
                                    ? "bg-red-500/10 text-red-400"
                                    : "bg-amber-500/10 text-amber-400"
                              }`}
                            >
                              {student.status}
                            </span>
                          </td>

                          <td className="p-4">
                            <div className="flex gap-3">
                              {student.status === "Pending" ? (
                                <>
                                  <button
                                    disabled={!!actionLoading}
                                    onClick={() =>
                                      updateStudentStatus(student.id, "approve")
                                    }
                                    className="text-xs font-medium text-green-400 hover:text-green-300 disabled:opacity-50"
                                  >
                                    {actionLoading === `${student.id}-approve`
                                      ? "Approving..."
                                      : "Approve"}
                                  </button>

                                  <button
                                    disabled={!!actionLoading}
                                    onClick={() =>
                                      updateStudentStatus(student.id, "reject")
                                    }
                                    className="text-xs font-medium text-red-400 hover:text-red-300 disabled:opacity-50"
                                  >
                                    {actionLoading === `${student.id}-reject`
                                      ? "Rejecting..."
                                      : "Reject"}
                                  </button>
                                </>
                              ) : (
                                <span className="text-xs text-slate-500">
                                  No action available
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {loadingStudents && (
                    <p className="p-8 text-center text-sm text-slate-400">
                      Loading student records...
                    </p>
                  )}

                  {!loadingStudents && filteredStudents.length === 0 && (
                    <p className="p-8 text-center text-sm text-slate-400">
                      No students found.
                    </p>
                  )}
                </div>
              </>
            )}

            {/* Approvals */}
            {activeSection === "Approvals" && (
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Student Approvals
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                  Review and manage student registration requests.
                </p>

                <div className="mt-8 space-y-4">
                  {loadingStudents ? (
                    <p className="text-sm text-slate-400">
                      Loading approval requests...
                    </p>
                  ) : pendingCount === 0 ? (
                    <div className="rounded-xl border border-blue-500/20 bg-[#111C30] p-6 text-center sm:p-8">
                      <CheckCircle
                        className="mx-auto text-green-400"
                        size={35}
                      />

                      <p className="mt-4 font-semibold text-white">
                        All caught up!
                      </p>

                      <p className="mt-2 text-sm text-slate-400">
                        There are no pending approval requests.
                      </p>
                    </div>
                  ) : (
                    students
                      .filter((student) => student.status === "Pending")
                      .map((student) => (
                        <div
                          key={student.id}
                          className="flex flex-col justify-between gap-5 rounded-xl border border-blue-500/20 bg-[#111C30] p-4 sm:flex-row sm:items-center sm:p-5"
                        >
                          <div className="min-w-0">
                            <h3 className="break-words font-semibold text-white">
                              {student.name}
                            </h3>

                            <p className="mt-1 break-all text-sm text-slate-400">
                              {student.email}
                            </p>

                            <p className="mt-2 text-xs text-blue-400">
                              {student.level} · Pending Approval
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <button
                              disabled={!!actionLoading}
                              onClick={() =>
                                updateStudentStatus(student.id, "approve")
                              }
                              className="flex-1 rounded-lg bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400 transition hover:bg-green-500/20 disabled:opacity-50 sm:flex-none"
                            >
                              {actionLoading === `${student.id}-approve`
                                ? "Approving..."
                                : "Approve"}
                            </button>

                            <button
                              disabled={!!actionLoading}
                              onClick={() =>
                                updateStudentStatus(student.id, "reject")
                              }
                              className="flex-1 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50 sm:flex-none"
                            >
                              {actionLoading === `${student.id}-reject`
                                ? "Rejecting..."
                                : "Reject"}
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            )}

            {/* Course Materials */}
            {activeSection === "Course Materials" && (
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Course Materials
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                  Upload, view and manage course materials for students.
                </p>

                <form
                  onSubmit={addMaterial}
                  className="mt-8 grid min-w-0 gap-4 rounded-xl border border-blue-500/20 bg-[#111B2E] p-4 sm:p-6 md:grid-cols-2"
                >
                  <input
                    required
                    placeholder="Course title"
                    value={newMaterial.title}
                    onChange={(e) =>
                      setNewMaterial({ ...newMaterial, title: e.target.value })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white outline-none focus:border-blue-500"
                  />

                  <input
                    required
                    placeholder="Course code (e.g. CSC101)"
                    value={newMaterial.code}
                    onChange={(e) =>
                      setNewMaterial({ ...newMaterial, code: e.target.value })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white outline-none focus:border-blue-500"
                  />

                  <select
                    value={newMaterial.level}
                    onChange={(e) =>
                      setNewMaterial({ ...newMaterial, level: e.target.value })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white"
                  >
                    {["100 Level", "200 Level", "300 Level", "400 Level"].map(
                      (level) => (
                        <option key={level}>{level}</option>
                      ),
                    )}
                  </select>

                  <select
                    value={newMaterial.semester}
                    onChange={(e) =>
                      setNewMaterial({
                        ...newMaterial,
                        semester: e.target.value,
                      })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white"
                  >
                    <option>First Semester</option>
                    <option>Second Semester</option>
                  </select>

                  <input
                    required
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) =>
                      setNewMaterial({
                        ...newMaterial,
                        file: e.target.files[0],
                      })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-xs text-slate-300 sm:text-sm md:col-span-2"
                  />

                  <button
                    type="submit"
                    disabled={uploadingMaterial}
                    className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2"
                  >
                    {uploadingMaterial
                      ? "Uploading PDF..."
                      : "Add Course Material"}
                  </button>
                </form>

                {/* Uploaded Materials */}
                <div className="mt-8 overflow-x-auto rounded-xl border border-blue-500/20 bg-[#111B2E]">
                  <table className="w-full min-w-[700px] text-left text-sm">
                    <thead className="border-b border-slate-700 text-slate-400">
                      <tr>
                        <th className="p-4">Course</th>
                        <th className="p-4">Level</th>
                        <th className="p-4">Semester</th>
                        <th className="p-4">PDF</th>
                        <th className="p-4">Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {materials.map((material) => (
                        <tr
                          key={material.id}
                          className="border-b border-slate-800 text-slate-300"
                        >
                          <td className="p-4">
                            <p className="font-semibold text-white">
                              {material.title}
                            </p>

                            <p className="text-xs text-slate-500">
                              {material.code}
                            </p>
                          </td>

                          <td className="p-4">{material.level}</td>
                          <td className="p-4">{material.semester}</td>
                          <td className="p-4">{material.file}</td>

                          <td className="p-4">
                            <button
                              onClick={() => deleteMaterial(material)}
                              disabled={!!deletingMaterialId}
                              className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {deletingMaterialId === material.id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {loadingMaterials && (
                    <p className="p-6 text-center text-sm text-slate-400">
                      Loading course materials...
                    </p>
                  )}

                  {!loadingMaterials && materials.length === 0 && (
                    <p className="p-6 text-center text-sm text-slate-500">
                      No course materials added yet.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Tech Resources */}
            {activeSection === "Tech Resources" && (
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Tech Resources
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                  Add and manage technology learning resources.
                </p>

                <form
                  onSubmit={addTechResource}
                  className="mt-8 grid min-w-0 gap-4 rounded-xl border border-blue-500/20 bg-[#111B2E] p-4 sm:p-6"
                >
                  <input
                    required
                    placeholder="Resource title"
                    value={newTechResource.title}
                    onChange={(e) =>
                      setNewTechResource({
                        ...newTechResource,
                        title: e.target.value,
                      })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white outline-none focus:border-blue-500"
                  />

                  <select
                    value={newTechResource.category}
                    onChange={(e) =>
                      setNewTechResource({
                        ...newTechResource,
                        category: e.target.value,
                      })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white"
                  >
                    <option>Development</option>
                    <option>Programming</option>
                    <option>Artificial Intelligence</option>
                    <option>Cybersecurity</option>
                    <option>Data Science</option>
                    <option>Design</option>
                    <option>Other</option>
                  </select>

                  <textarea
                    required
                    placeholder="Resource description"
                    value={newTechResource.description}
                    onChange={(e) =>
                      setNewTechResource({
                        ...newTechResource,
                        description: e.target.value,
                      })
                    }
                    rows={4}
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white outline-none focus:border-blue-500"
                  />

                  <input
                    required
                    type="url"
                    placeholder="Resource URL (https://...)"
                    value={newTechResource.link}
                    onChange={(e) =>
                      setNewTechResource({
                        ...newTechResource,
                        link: e.target.value,
                      })
                    }
                    className="min-w-0 w-full rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-sm text-white outline-none focus:border-blue-500"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    Add Tech Resource
                  </button>
                </form>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {techResources.map((resource) => (
                    <div
                      key={resource.id}
                      className="min-w-0 rounded-xl border border-blue-500/20 bg-[#111B2E] p-4 sm:p-5"
                    >
                      <p className="text-xs font-semibold uppercase text-blue-400">
                        {resource.category}
                      </p>

                      <h3 className="mt-2 break-words font-bold text-white">
                        {resource.title}
                      </h3>

                      <p className="mt-2 break-words text-sm leading-6 text-slate-400">
                        {resource.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <a
                          href={resource.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-blue-400 transition hover:text-blue-300"
                        >
                          Visit Resource ↗
                        </a>

                        <button
                          onClick={() =>
                            setTechResources((current) =>
                              current.filter((item) => item.id !== resource.id),
                            )
                          }
                          className="text-sm text-red-400 transition hover:text-red-300"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings */}
            {activeSection === "Settings" && (
              <div>
                <h1 className="text-2xl font-bold text-white">Settings</h1>

                <p className="mt-2 text-sm text-slate-400">
                  Manage your ACADEX platform preferences.
                </p>

                <div className="mt-8 max-w-2xl space-y-6 rounded-xl border border-blue-500/20 bg-[#111B2E] p-4 sm:p-6">
                  <div>
                    <h3 className="font-semibold text-white">
                      Platform Information
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      ACADEX — Your Academic Knowledge Hub
                    </p>

                    <p className="text-sm text-slate-400">
                      University of Nigeria, Nsukka
                    </p>
                  </div>

                  <div className="border-t border-slate-700 pt-5">
                    <h3 className="font-semibold text-white">Admin Account</h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Your administrator account is authenticated through
                      Supabase.
                    </p>
                  </div>

                  <div className="border-t border-slate-700 pt-5">
                    <h3 className="font-semibold text-white">
                      Platform Access
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Student accounts require administrator approval before
                      accessing restricted course materials.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;

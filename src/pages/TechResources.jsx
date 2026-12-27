import {
  ExternalLink,
  Code2,
  BrainCircuit,
  ShieldCheck,
  ChartNoAxesColumnIncreasing,
  GlobeCodeIcon,
  Palette,
  ArrowUp,
  GitBranch,
  Workflow,
  Database,
} from "lucide-react";

function TechResources() {
  const resources = [
    {
      title: "Web Development",
      description:
        "Learn HTML, CSS, JavaScript, React, and how to build modern websites.",
      category: "Programming",
      difficulty: "Beginner",
      access: "Free with Paid Upgrades",
      icon: GlobeCodeIcon,
      link: "https://www.w3schools.com/",
      linkText: "Explore Tutorials",
    },
    {
      title: "Programming Practice",
      description:
        "Improve your coding skills through programming exercises and challenges.",
      category: "Coding",
      difficulty: "Beginner",
      access: "Free",
      icon: Code2,
      link: "https://www.freecodecamp.org/",
      linkText: "Start Practising",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Explore machine learning, AI concepts, and beginner-friendly learning materials.",
      category: "Artificial Intelligence",
      icon: BrainCircuit,
      difficulty: "Intermediate",
      access: "Free Previews + Paid Courses",
      link: "https://www.coursera.org/browse/data-science/machine-learning",
      linkText: "Explore AI",
    },
    {
      title: "Cybersecurity",
      description:
        "Learn about online security, common threats, and ways to protect systems.",
      category: "Security",
      icon: ShieldCheck,
      difficulty: "Beginner",
      access: "Free with Paid Upgrades",
      link: "https://tryhackme.com/",
      linkText: "Explore Security",
    },
    {
      title: "Crypto & Trading Analysis",
      description:
        "Discover deep-dive research covering tokenomics, market trends, and decentralized finance.",
      category: "Tokenomics",
      difficulty: "Advanced",
      access: "Free with Paid Upgrades",
      icon: ChartNoAxesColumnIncreasing,
      link: "https://www.coingecko.com/",
      linkText: "Explore Crypto",
    },
    {
      title: "Data Science & Analytics",
      description:
        "Learn data analysis, visualization, statistics, and machine learning through practical lessons.",
      category: "Data Science",
      difficulty: "Intermediate",
      access: "Free",
      icon: Database,
      link: "https://www.kaggle.com/learn",
      linkText: "Start Learning",
    },
    {
      title: "Graphic Design Mastery",
      description:
        "Learn foundational rules of design layout, typographic balance, visual hierarchy, and color palettes.",
      category: "Design",
      difficulty: "Beginner",
      access: "Free with Paid Upgrades",
      icon: Palette,
      link: "https://www.postermywall.com/",
      linkText: "Start Designing",
    },
    {
      title: "Git & Version Control",
      description:
        "Learn Git, GitHub repositories, commits, branches, and collaboration through practical lessons.",
      category: "Development Tools",
      difficulty: "Beginner",
      access: "Free",
      icon: GitBranch,
      link: "https://skills.github.com/",
      linkText: "Start Learning",
    },
    {
      title: "Software Engineering",
      description:
        "Learn how software is planned, designed, developed, tested, and maintained through structured engineering practices.",
      category: "Software Engineering",
      difficulty: "Beginner",
      access: "Free Preview + Paid Full Access",
      icon: Workflow,
      link: "https://www.coursera.org/learn/introduction-to-software-engineering",
      linkText: "Explore Course",
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0B1120] text-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Page Heading */}
        <div
          className="animate__animated animate__zoomInDown"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="mt-5 flex flex-col justify-between gap-5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="shrink-0 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400 sm:p-4">
                <BrainCircuit size={28} className="sm:h-8 sm:w-8" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-xs">
                  aca<span className="text-blue-400">DEX</span> Learning Hub
                </p>

                <h1 className="mt-1 text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                  Technology Resources
                </h1>
              </div>
            </div>

            <div className="flex w-full items-center gap-3 rounded-xl border border-blue-500/20 bg-[#111C30] px-4 py-3 sm:w-fit">
              <Code2 size={23} className="shrink-0 text-blue-400" />

              <div>
                <p className="text-xs text-slate-500">Resource Collection</p>
                <p className="text-sm font-semibold text-white">
                  Computer Science
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            Explore programming platforms, technology tutorials, artificial
            intelligence, cybersecurity, design resources, and more to grow your
            Computer Science skills.
          </p>
        </div>

        {/* Resource Directory */}
        <section className="mt-10 sm:mt-12">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div
              className="animate__animated animate__fadeInUp"
              style={{ animationDuration: "0.7s" }}
            >
              <p className="text-lg font-semibold tracking-wider text-blue-400 sm:text-xl">
                Explore acaDEX
              </p>

              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                Learning Resources
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Discover useful platforms and start learning.
              </p>
            </div>

            <span className="w-fit rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
              {resources.length} Resources Available
            </span>
          </div>

          {/* Resource Cards */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {resources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  key={resource.title}
                  className="flex min-w-0 flex-col rounded-2xl border border-blue-500/20 bg-[#111C30] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:bg-[#14213A] animate__animated animate__rollIn sm:p-6"
                  style={{ animationDuration: "0.7s" }}
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Icon size={25} />
                  </div>

                  <p className="mt-5 break-words text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {resource.category}
                  </p>

                  <h3 className="mt-2 break-words text-lg font-bold text-white sm:text-xl">
                    {resource.title}
                  </h3>

                  <span className="mt-3 inline-flex w-fit max-w-full rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                    {resource.difficulty}
                  </span>

                  <span className="mt-2 inline-flex w-fit max-w-full flex-wrap rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                    {resource.access}
                  </span>

                  <p className="mt-3 flex-1 break-words text-sm leading-7 text-slate-400">
                    {resource.description}
                  </p>

                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-400 transition hover:bg-blue-500 hover:text-white"
                  >
                    {resource.linkText}
                    <ExternalLink size={16} className="shrink-0" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* Footer Note */}
        <p className="mt-8 text-xs leading-6 text-slate-500 sm:mt-10 sm:text-sm">
          These links lead to external learning platforms. acaDEX does not host
          or own their content.
        </p>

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

export default TechResources;

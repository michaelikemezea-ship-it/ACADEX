import {
  BookOpen,
  GraduationCap,
  Target,
  Lightbulb,
  ArrowUp,
  Users,
  Code2,
  FileText,
  BookMarked,
} from "lucide-react";

function About() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0B1120] px-4 py-10 text-[#E2E8F0] sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Page Heading */}
        <section
          className="relative mt-5 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#111C30] via-[#0B1730] to-[#0B1120] px-5 py-12 text-center animate__animated animate__fadeInDown sm:mt-12 sm:px-12 sm:py-20"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="absolute -right-20 -top-20 size-48 rounded-full bg-blue-500/10 blur-3xl sm:size-64" />
          <div className="absolute -bottom-24 -left-20 size-48 rounded-full bg-blue-600/10 blur-3xl sm:size-64" />

          <div className="relative z-10">
            <p className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-xs">
              Get to Know Us
            </p>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              About <span className="text-blue-500">acaDEX</span>
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-lg sm:leading-8">
              Your academic journey deserves better access to knowledge. acaDEX
              brings academic materials, research, and technology learning
              resources together in one convenient platform.
            </p>

            <p className="mt-7 text-sm font-medium text-blue-300 sm:mt-8">
              Learn. Explore. Build. Grow.
            </p>
          </div>
        </section>

        {/* About acaDEX */}
        <section
          className="mt-12 grid items-stretch gap-5 animate__animated animate__slideInRight sm:mt-16 sm:gap-8 md:grid-cols-2"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="group rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-950/60 to-[#111C30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 sm:size-14">
              <BookOpen size={28} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-white sm:mt-6 sm:text-2xl">
              What is acaDEX?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              acaDEX is an academic knowledge hub created to support Computer
              Science students at the University of Nigeria, Nsukka. It provides
              a central platform for discovering course materials, academic
              resources, research papers, programming tutorials, and other
              technology resources.
            </p>
          </div>

          <div className="group rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-950/60 to-[#111C30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 sm:size-14">
              <GraduationCap size={28} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-white sm:mt-6 sm:text-2xl">
              Who Is It For?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              acaDEX is primarily designed for Computer Science students at UNN,
              from 100 Level to 400 Level. Whether preparing for examinations,
              exploring new technologies, or developing technical skills,
              students can use acaDEX to support their learning journey.
            </p>
          </div>
        </section>

        {/* What acaDEX Offers */}
        <section
          className="mt-14 animate__animated animate__fadeInUp sm:mt-20"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="mb-8 text-center sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
              Explore the Platform
            </p>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              What acaDEX Offers
            </h2>

            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Everything brought together to support your growth.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <article className="group rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111C30] to-[#0D1729] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-7">
              <FileText size={30} className="text-blue-400" />

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Course Materials
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                Access organized academic materials, lecture notes, handouts,
                and other learning resources across different levels and
                semesters.
              </p>
            </article>

            <article className="group rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111C30] to-[#0D1729] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-7">
              <Code2 size={30} className="text-blue-400" />

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Technology Resources
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                Discover programming tutorials, development tools, technical
                guides, and resources for exploring modern technologies.
              </p>
            </article>

            <article className="group rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111C30] to-[#0D1729] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-7 md:col-span-2 lg:col-span-1">
              <BookMarked size={30} className="text-blue-400" />

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Research & Learning
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                Explore technology journals, research materials, and learning
                resources that encourage curiosity and continuous development.
              </p>
            </article>
          </div>
        </section>

        {/* Mission and Vision */}
        <section
          className="mt-14 animate__animated animate__fadeInUp sm:mt-20"
          style={{ animationDuration: "0.7s" }}
        >
          <div className="mb-7 text-center sm:mb-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Our Purpose
            </h2>

            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              What we hope to achieve through acaDEX.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111C30] to-[#0D1729] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-8">
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Target size={25} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Our Mission
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                To make academic learning resources easier to discover and
                access while supporting Computer Science students in their
                academic work, research, and personal development.
              </p>
            </article>

            <article className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#111C30] to-[#0D1729] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 sm:p-8">
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Lightbulb size={25} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                Our Vision
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                To build a valuable academic and technology resource platform
                that inspires learning, encourages research, promotes
                collaboration, and supports innovation.
              </p>
            </article>
          </div>
        </section>

        {/* Community */}
        <section className="relative mt-14 overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950 via-[#111C30] to-[#0B1120] px-5 py-12 text-center shadow-xl shadow-blue-950/20 sm:mt-20 sm:px-8 sm:py-16">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 sm:size-14">
            <Users size={28} />
          </div>

          <h2 className="mt-6 text-xl font-bold text-white sm:text-3xl">
            Built for the Computer Science Community
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            acaDEX brings academic learning and technology discovery together to
            support students throughout their university journey. A place to
            learn, explore, and grow.
          </p>

          <p className="mt-8 font-['Parisienne'] text-3xl text-blue-400 sm:text-5xl">
            One Nacos, One Naija!
          </p>

          <p className="mt-3 text-[10px] tracking-widest text-slate-500 sm:text-xs">
            UNIVERSITY OF NIGERIA, NSUKKA
          </p>
        </section>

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

export default About;

export default function Home() {
  const skills = {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    Backend: ["Node.js", "Express", "REST API", "PostgreSQL", "Supabase"],
    Tools: ["Git", "Docker", "Figma", "VS Code", "Vercel"],
  };

  const projects = [
    {
      title: "프로젝트 1",
      description: "준비 중입니다.",
      tags: ["React", "TypeScript"],
      link: "#",
    },
    {
      title: "프로젝트 2",
      description: "준비 중입니다.",
      tags: ["Next.js", "Supabase"],
      link: "#",
    },
    {
      title: "프로젝트 3",
      description: "준비 중입니다.",
      tags: ["Node.js", "PostgreSQL"],
      link: "#",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/5">
        <span className="font-mono text-sm text-indigo-400 tracking-widest">JH.</span>
        <div className="flex items-center gap-8 text-sm text-zinc-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl">
          <p className="opacity-0-init animate-fade-in-up delay-100 font-mono text-indigo-400 text-sm tracking-[0.3em] mb-6">
            HELLO, WORLD.
          </p>
          <h1 className="opacity-0-init animate-fade-in-up delay-200 text-6xl sm:text-7xl font-bold tracking-tight mb-4 leading-[1.1]">
            안녕하세요,<br />
            <span className="gradient-text">주한</span>입니다.
          </h1>
          <p className="opacity-0-init animate-fade-in-up delay-300 text-xl text-zinc-400 mb-10 leading-relaxed">
            웹 개발자 &nbsp;·&nbsp; 새로운 것을 만드는 것을 좋아합니다
          </p>
          <div className="opacity-0-init animate-fade-in-up delay-400 flex items-center justify-center gap-4 flex-wrap">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors text-sm"
            >
              프로젝트 보기
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 text-zinc-300 font-medium transition-all text-sm"
            >
              연락하기
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600 text-xs">
          <span>scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent" />
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionLabel label="01. ABOUT" />
          <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">저에 대해 소개합니다</h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  웹 개발에 열정을 가진 개발자입니다. 사용자 경험을 중시하며
                  깔끔하고 효율적인 코드를 작성하는 것을 목표로 합니다.
                </p>
                <p>
                  프론트엔드부터 백엔드까지 풀스택으로 개발할 수 있으며,
                  새로운 기술을 배우고 적용하는 것을 즐깁니다.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "프로젝트", value: "10+" },
                { label: "경력", value: "1+" },
                { label: "커밋", value: "500+" },
                { label: "기술 스택", value: "15+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="card-hover p-6 rounded-2xl border border-white/8 bg-white/3 text-center"
                >
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-zinc-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <SectionLabel label="02. SKILLS" />
          <h2 className="mt-4 text-3xl font-bold mb-12">기술 스택</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, list]) => (
              <div
                key={category}
                className="card-hover p-6 rounded-2xl border border-white/8 bg-white/3"
              >
                <h3 className="text-indigo-400 font-mono text-sm tracking-widest mb-4">
                  {category.toUpperCase()}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((skill) => (
                    <span
                      key={skill}
                      className="skill-tag px-3 py-1 rounded-full text-sm border border-white/8 text-zinc-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionLabel label="03. PROJECTS" />
          <h2 className="mt-4 text-3xl font-bold mb-12">프로젝트</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                className="card-hover group block p-6 rounded-2xl border border-white/8 bg-white/3"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8M12 17v4" />
                    </svg>
                  </div>
                  <svg
                    className="text-zinc-600 group-hover:text-indigo-400 transition-colors"
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
                <h3 className="font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-zinc-500 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-2xl mx-auto text-center">
          <SectionLabel label="04. CONTACT" />
          <h2 className="mt-4 text-3xl font-bold mb-4">연락하기</h2>
          <p className="text-zinc-400 mb-10 leading-relaxed">
            새로운 기회나 협업에 항상 열려 있습니다.<br />
            편하게 연락해 주세요!
          </p>
          <a
            href="mailto:bloodisss0724@gmail.com"
            className="inline-block px-10 py-4 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-colors"
          >
            이메일 보내기
          </a>
          <div className="mt-12 flex items-center justify-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-zinc-600 text-sm border-t border-white/5">
        <p>© 2026 주한. All rights reserved.</p>
      </footer>
    </main>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <span className="font-mono text-xs text-indigo-400 tracking-[0.3em]">{label}</span>
  );
}

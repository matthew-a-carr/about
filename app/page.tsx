import Image from 'next/image';

const GITHUB_URL = 'https://github.com/matthew-a-carr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/matthew-carr-17012284';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const projects = [
  {
    name: 'Travel Planner',
    href: 'https://github.com/matthew-a-carr/travel-planner',
    description:
      'Collaborative budget planning for multi-destination, round-the-world trips. Next.js with a DDD-inspired layered architecture, built AI-assisted.',
  },
  {
    name: 'AI Plugins',
    href: 'https://github.com/matthew-a-carr/ai-plugins',
    description:
      'Engineering principles and reusable agent skills, packaged as plugins for Claude Code, Codex, Cursor and more.',
  },
  {
    name: 'This site',
    href: 'https://github.com/matthew-a-carr/about',
    description:
      'One server-rendered Next.js page, tested with Vitest, Playwright and axe.',
  },
];

const principles = [
  {
    title: 'Design for change.',
    text: 'Systems that absorb new demands without rewrites.',
  },
  {
    title: 'Ship safely.',
    text: 'Progressive delivery. Guardrails. Boring releases.',
  },
  {
    title: 'Leave clear trails.',
    text: 'Readable code. Sharp docs. Paved paths.',
  },
  { title: 'Take the slow road.', text: 'Rest is part of the work.' },
];

const skills = [
  { group: 'Languages', items: 'Java, Kotlin, TypeScript, JavaScript' },
  { group: 'Frameworks', items: 'Spring Boot, React, Next.js, Angular' },
  { group: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Snowflake' },
  {
    group: 'Platform',
    items: 'AWS, GCP, Azure, Kubernetes, Docker, Terraform',
  },
  { group: 'Testing', items: 'Cypress' },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-16 pb-24 sm:px-10 sm:pt-28 sm:pb-32">
      <section id="intro">
        <Image
          src="https://avatars.githubusercontent.com/u/76042279?v=4"
          alt="Matthew Carr"
          width={96}
          height={96}
          priority
          className="rounded-full"
        />
        <h1 className="mt-8 font-display text-5xl leading-none text-[color:var(--accent)] sm:text-8xl">
          Matthew Carr
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed sm:text-2xl">
          I&apos;m a Staff Backend Engineer. I put good engineering principles
          into agentic systems. Right now I&apos;m travelling full-time for a
          year and taking life in the slow lane.
        </p>
        <p className="mt-6 flex gap-6 text-lg">
          <a href={GITHUB_URL} {...external} className="link">
            GitHub
          </a>
          <a href={LINKEDIN_URL} {...external} className="link">
            LinkedIn
          </a>
        </p>
      </section>

      <section id="building" className="row">
        <h2 className="row-title">What I&apos;m building</h2>
        <ul className="space-y-7">
          {projects.map((project) => (
            <li key={project.name}>
              <h3 className="text-lg font-semibold">
                <a href={project.href} {...external} className="link">
                  {project.name}
                </a>
              </h3>
              <p className="mt-1 text-[color:var(--soft)]">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="row">
        <h2 className="row-title">How I work</h2>
        <div>
          <p>
            Well-designed systems don&apos;t happen by accident. I capture the
            principles behind them (DDD, clean architecture, safe delivery) as
            living documents and skills that AI agents apply when they write
            code.
          </p>
          <ul className="mt-6 space-y-2">
            {principles.map((principle) => (
              <li key={principle.title}>
                <strong className="font-semibold">{principle.title}</strong>{' '}
                <span className="text-[color:var(--soft)]">
                  {principle.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="row">
        <h2 className="row-title">Technical skills</h2>
        <dl className="space-y-2">
          {skills.map((skill) => (
            <div key={skill.group} className="sm:grid sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold">{skill.group}</dt>
              <dd className="text-[color:var(--soft)]">{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="current" className="row">
        <h2 className="row-title">Out of office</h2>
        <p>
          My day job is Staff Backend Engineer at{' '}
          <a href="https://benifex.com" {...external} className="link">
            Benifex
          </a>
          , on pause while I travel. Back-ish in 2028.
        </p>
      </section>
    </main>
  );
}

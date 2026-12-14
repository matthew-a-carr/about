import Image from 'next/image';
import type { CSSProperties } from 'react';
import BoardingPass from './components/boarding-pass/BoardingPass';
import GsapEffects from './components/effects/GsapEffects';
import FlightPath from './components/flight-path/FlightPath';
import Footer from './components/footer/Footer';
import TechnicalSkills from './components/technical-skills/TechnicalSkills';
import { FAMILY_PAGE_URL, type TripProgress, tripProgress } from './lib/trip';

// The day counter moves on by itself: re-render at most once an hour.
export const revalidate = 3600;

const GITHUB_URL = 'https://github.com/matthew-a-carr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/matthew-carr-17012284';

/** CSS custom properties for colour (--c) and tilt (--r). */
const vars = (values: Record<string, string>) => values as CSSProperties;

const dayJob = [
  { label: 'Role', value: 'Staff Backend Engineer' },
  { label: 'Stack', value: 'Java · Spring Boot · AWS · GCP · Kubernetes' },
  { label: 'Focus', value: 'Engineering principles. Agentic systems.' },
  { label: 'Status', value: 'Out of office. Back-ish in 2028.' },
];

const projects = [
  {
    name: 'Matt and Tina’s Race Across the World',
    href: FAMILY_PAGE_URL,
    description:
      'Our family travel page. Photos go into a shared album and the page does the rest: route map, passport stamps and a postcard for every day, in English and Vietnamese.',
    tags: ['Cloudflare', 'Python', 'Claude'],
    postmark: '🗺️',
    colour: 'var(--spa)',
    tilt: '-0.8deg',
  },
  {
    name: 'Travel Planner',
    href: 'https://github.com/matthew-a-carr/travel-planner',
    description:
      'Collaborative budget planning for multi-destination, round-the-world trips. Built to plan this one. Next.js with a DDD-inspired layered architecture, built AI-assisted.',
    tags: ['Next.js 16', 'TypeScript', 'Drizzle', 'Expo'],
    postmark: '🧳',
    colour: 'var(--coral)',
    tilt: '0.6deg',
  },
  {
    name: 'AI Plugins',
    href: 'https://github.com/matthew-a-carr/ai-plugins',
    description:
      'Engineering principles and reusable agent skills (TDD loops, architecture reviews, design grilling, dependency triage) packaged as plugins for Claude Code, Codex, Cursor and more.',
    tags: ['Go', 'Agent Skills', 'Clean Architecture'],
    postmark: '🧩',
    colour: 'var(--lemon)',
    tilt: '0.5deg',
  },
  {
    name: 'This Site',
    href: 'https://github.com/matthew-a-carr/about',
    description:
      'Built in the open: Next.js 16 and GSAP, server-rendered, tested with Vitest, Playwright and axe. Now dressed for the beach.',
    tags: ['Next.js', 'GSAP', 'Playwright'],
    postmark: '🏖️',
    colour: 'var(--accent)',
    tilt: '-0.6deg',
  },
];

const workPrinciples = [
  {
    title: 'Design for change.',
    text: 'Systems that absorb new demands without rewrites.',
    colour: 'var(--accent)',
  },
  {
    title: 'Ship safely.',
    text: 'Progressive delivery. Guardrails. Boring releases.',
    colour: 'var(--coral)',
  },
  {
    title: 'Leave clear trails.',
    text: 'Readable code. Sharp docs. Paved paths.',
    colour: 'var(--spa)',
  },
  {
    title: 'Take the slow road.',
    text: 'Rest is part of the work. Currently researching this in the field.',
    colour: 'var(--lemon)',
  },
];

const navLinks = [
  { label: 'Hello', href: '#main-content' },
  { label: 'Building', href: '#building' },
  { label: 'About', href: '#about' },
  { label: 'Toolbox', href: '#skills' },
  { label: 'Now', href: '#current' },
  { label: 'Say hi', href: '#contact' },
];

const heroStats = (progress: TripProgress) => [
  progress.stage === 'during'
    ? { value: `Day ${progress.day}`, label: 'in the slow lane' }
    : progress.stage === 'before'
      ? { value: `${progress.daysToGo}`, label: 'days until the slow lane' }
      : { value: `${progress.totalDays}`, label: 'days in the slow lane' },
  { value: '1 year', label: 'off the clock' },
  { value: '0', label: 'stand-ups attended' },
  { value: '1', label: 'laptop, mostly closed' },
];

const progressPercent = (progress: TripProgress) => {
  if (progress.stage === 'during') return progress.percent;
  return progress.stage === 'after' ? 100 : 0;
};

export default function Home() {
  const progress = tripProgress();
  const percent = progressPercent(progress);

  return (
    <main className="min-h-screen font-body text-[color:var(--fg)]">
      <GsapEffects />
      <div aria-hidden="true" className="scroll-progress" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-50 focus:rounded-md focus:bg-[color:var(--fg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[color:var(--bg)]"
      >
        Skip to content
      </a>

      <header className="header-solid sticky top-0 z-30 border-b border-[color:var(--line)]">
        <div className="container mx-auto flex h-[var(--header-h)] items-center gap-3 px-4 sm:px-8">
          <span className="hidden whitespace-nowrap font-display text-lg text-[color:var(--accent)] sm:inline">
            Matthew Carr
          </span>
          <nav
            aria-label="Primary"
            className="flex flex-1 items-center justify-end overflow-x-auto whitespace-nowrap"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link shrink-0">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="main-content" className="hero relative overflow-hidden">
        <span aria-hidden="true" className="awning" />
        <FlightPath />
        <div className="container relative z-10 mx-auto grid items-center gap-14 px-5 pt-16 pb-10 sm:px-8 sm:pt-20 lg:grid-cols-[1.3fr_0.9fr]">
          <div>
            <p className="eyebrow" data-hero>
              Staff Backend Engineer · out of office
            </p>
            <div className="mt-5 flex items-center gap-4">
              <h1
                data-split
                className="font-display text-5xl leading-[1.02] text-[color:var(--accent)] sm:text-7xl"
              >
                Matthew Carr
              </h1>
              <span
                aria-hidden="true"
                className="sticker text-4xl sm:text-6xl"
                style={vars({ '--r': '-10deg' })}
              >
                🐢
              </span>
            </div>
            <p
              data-hero
              className="mt-7 max-w-2xl font-display text-2xl leading-snug font-semibold sm:text-[2rem]"
            >
              I put good engineering principles into agentic systems. Right now
              I&apos;m travelling full-time for a year and taking life in the{' '}
              <span className="highlight">slow lane</span>.
            </p>
            <div data-hero className="mt-9 flex flex-wrap gap-3">
              <a
                href={FAMILY_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Follow our trip <span aria-hidden="true">↗</span>
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div data-hero className="pt-4">
            <BoardingPass progress={progress} />
          </div>
        </div>

        <div
          data-hero
          className="container relative z-10 mx-auto px-5 pb-12 sm:px-8"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {heroStats(progress).map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-[color:var(--soft)]">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="trip-bar mt-7" aria-hidden="true">
            <i style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-2 flex justify-between gap-3 text-[13px] text-[color:var(--soft)]">
            <span className="hidden sm:inline">London, 2 Dec 2026</span>
            <span>{percent}% of the way round</span>
            <span className="hidden sm:inline">Australia, Jan 2028</span>
          </p>
        </div>
      </section>

      {/* Building */}
      <section id="building">
        <div className="container mx-auto px-5 py-24 sm:px-8 sm:py-32">
          <div data-animate className="max-w-2xl">
            <p className="eyebrow" style={vars({ '--c': 'var(--coral)' })}>
              01 · Building
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              What I&apos;m building
              <span
                aria-hidden="true"
                className="sticker ml-3 text-[0.8em]"
                style={vars({ '--r': '10deg' })}
              >
                🛠️
              </span>
            </h2>
            <p className="mt-4 text-[color:var(--soft)]">
              Postcards from the side projects. Some of them are about the trip,
              naturally.
            </p>
          </div>
          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {projects.map((project, index) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                data-animate
                data-delay={`${(index % 2) * 0.1}`}
                className="card postcard group flex flex-col p-7 sm:p-8"
                style={vars({ '--r': project.tilt, '--c': project.colour })}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl leading-tight">
                    {project.name}
                  </h3>
                  <span aria-hidden="true" className="postmark">
                    {project.postmark}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-[15px] text-[color:var(--soft)]">
                  {project.description}
                </p>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span
                    aria-hidden="true"
                    className="text-xl text-[color:var(--soft)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--accent)]"
                  >
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[color:var(--tint)]">
        <div className="container mx-auto px-5 py-24 sm:px-8 sm:py-32">
          <p
            className="eyebrow"
            data-animate
            style={vars({ '--c': 'var(--spa)' })}
          >
            02 · About
          </p>
          <h2
            data-statement
            className="mt-7 max-w-4xl font-display text-3xl leading-snug font-semibold sm:text-5xl"
          >
            Well-designed systems don&apos;t happen by accident. I capture the
            principles behind them — DDD, clean architecture, safe delivery — as
            living documents and skills that AI agents apply when they write
            code.
          </h2>
          <div className="mt-20 grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <figure
              data-animate
              className="polaroid mx-auto w-full max-w-[340px] lg:mx-0"
            >
              <span
                aria-hidden="true"
                className="tape tape-top"
                style={vars({
                  '--tape': 'var(--tape-spa)',
                  '--tape-r': '3deg',
                })}
              />
              <span className="photo block">
                <Image
                  src="https://avatars.githubusercontent.com/u/76042279?v=4"
                  alt="Matthew Carr"
                  width={460}
                  height={460}
                  data-parallax
                  className="h-auto w-full scale-110"
                />
                <span aria-hidden="true" className="date-stamp">
                  &apos;26 12 02
                </span>
              </span>
              <figcaption className="caption">
                Me, before the tan lines.
              </figcaption>
            </figure>
            <div className="grid gap-4 sm:grid-cols-2">
              {workPrinciples.map((principle, index) => (
                <article
                  key={principle.title}
                  data-animate
                  data-delay={`${index * 0.1}`}
                  className="card swatch-top p-6"
                  style={vars({ '--c': principle.colour })}
                >
                  <p className="text-xs font-semibold tracking-[0.14em] text-[color:var(--soft)] uppercase">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[color:var(--soft)]">
                    {principle.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <div className="container mx-auto px-5 py-24 sm:px-8 sm:py-32">
          <div data-animate className="flex flex-col items-center text-center">
            <p className="eyebrow" style={vars({ '--c': 'var(--lemon)' })}>
              03 · Toolbox
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Technical skills
              <span
                aria-hidden="true"
                className="sticker ml-3 text-[0.8em]"
                style={vars({ '--r': '-12deg' })}
              >
                🧰
              </span>
            </h2>
            <p className="mt-4 text-[color:var(--soft)]">
              Passport stamps from a decade of shipping.
            </p>
          </div>
          <div
            data-animate
            data-delay="0.1"
            className="mx-auto mt-14 grid max-w-5xl grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-6"
          >
            <TechnicalSkills />
          </div>
        </div>
      </section>

      {/* Current */}
      <section id="current" className="hero relative overflow-hidden">
        <div className="container mx-auto px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div data-animate>
              <p className="eyebrow">04 · Now</p>
              <h2 className="mt-4 font-display text-4xl text-[color:var(--accent)] sm:text-6xl">
                Out of office
                <span
                  aria-hidden="true"
                  className="sticker ml-3 text-[0.75em]"
                  style={vars({ '--r': '8deg' })}
                >
                  🌴
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-lg">
                For about a year I&apos;m travelling full-time with Tina, taking
                time off to experience life in the slow lane. Fewer stand-ups,
                more sunsets, and a surprising number of buses.
              </p>
              <p className="mt-4 max-w-xl text-[color:var(--soft)]">
                Our family page has the map, the photos and the passport stamps.
                It updates itself every evening, so it&apos;s the best way to
                see where we are.
              </p>
              <a
                href={FAMILY_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8"
              >
                Visit our family page <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div
              data-animate
              data-delay="0.1"
              className="card postcard p-7"
              style={vars({ '--r': '1.2deg' })}
            >
              <span
                aria-hidden="true"
                className="tape tape-top"
                style={vars({ '--tape': 'var(--tape-peach)' })}
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="pass-label">Day job, on pause</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight">
                    Staff Backend Engineer at Benifex
                  </h3>
                </div>
                <a
                  href="https://benifex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Benifex"
                  className="shrink-0 rounded-md border border-[color:var(--line)] bg-white px-3 py-2 transition hover:border-[color:var(--line-strong)]"
                >
                  <Image
                    src="/benifex-green.png"
                    alt="Benifex logo"
                    width={120}
                    height={54}
                    className="h-7 w-auto"
                  />
                </a>
              </div>
              <dl className="mt-6 divide-y divide-[color:var(--line)] border-t border-[color:var(--line)]">
                {dayJob.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[5rem_1fr] gap-3 py-3"
                  >
                    <dt className="pass-label pt-0.5">{row.label}</dt>
                    <dd className="text-[15px] font-medium">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="container mx-auto px-5 py-24 sm:px-8 sm:py-32">
          <div className="flex flex-col items-start gap-10">
            <p
              className="eyebrow"
              data-animate
              style={vars({ '--c': 'var(--peach)' })}
            >
              05 · Say hi
            </p>
            <h2
              data-lines
              className="font-display text-[clamp(2.6rem,8vw,6rem)] leading-[1.02]"
            >
              Not hiring myself out.
              <br />
              <span className="text-[color:var(--accent)]">
                Replies on island time.
              </span>
            </h2>
            <div data-animate className="flex flex-wrap gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[color:var(--line)] py-12">
        <div className="container mx-auto flex flex-col items-center gap-5 px-5 sm:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <Footer />
          </div>
          <p className="text-center text-sm text-[color:var(--soft)]">
            Built in the open. Currently maintained from somewhere with patchy
            Wi-Fi.
          </p>
        </div>
      </footer>
    </main>
  );
}

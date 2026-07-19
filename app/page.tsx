"use client";

import { ArrowUpRight, Download, ExternalLink, Mail } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ContactForm } from "@/components/contact-form";
import { FloatingResumeCta } from "@/components/floating-resume-cta";
import { LogoMarquee } from "@/components/logo-marquee";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { MotionSection, SectionHeader } from "@/components/motion/section";
import { Button } from "@/components/ui/button";
import {
  achievements,
  experiences,
  learning,
  projects,
  skillGroups,
  socials,
} from "@/lib/data";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const isScrollLockedRef = useRef(false);
  const scrollLockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = ["about", "projects", "skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection && !isScrollLockedRef.current) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.2, 0.4, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setActiveSection(sectionId);
    isScrollLockedRef.current = true;

    if (scrollLockTimerRef.current) {
      window.clearTimeout(scrollLockTimerRef.current);
    }

    scrollLockTimerRef.current = window.setTimeout(() => {
      isScrollLockedRef.current = false;
    }, 1200);

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navItems = [
    { label: "About", id: "about", activeSectionId: "about" },
    { label: "Experience", id: "about", activeSectionId: null },
    { label: "Projects", id: "projects", activeSectionId: "projects" },
    { label: "Skills", id: "skills", activeSectionId: "skills" },
    { label: "Contact", id: "contact", activeSectionId: "contact" },
  ];

  return (
    <main id="main" className="relative overflow-hidden">
      <nav className="fixed left-1/2 top-5 z-40 hidden w-[min(860px,calc(100%-2rem))] -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-[#0b1022]/75 px-6 py-3 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl md:flex">
        <a
          href="#main"
          className="flex items-center gap-3 text-base font-semibold text-white"
        >
          <span className="h-7 w-7 flex justify-center items-center rounded-full bg-gradient-to-r from-[#A68AFF] via-[#74A7FF] to-[#00ADFF] text-xs font-bold text-slate-950">
            AS
          </span>
          <span className="font-semibold bg-gradient-to-r from-[#d4b5ff] via-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
            Abhishek
          </span>
        </a>
        <div className="mx-5 h-6 w-px bg-white/10" />
        <div className="flex flex-1 items-center justify-center gap-1 text-base text-slate-400">
          {navItems.map((item) => {
            const isActive = item.activeSectionId
              ? activeSection === item.activeSectionId
              : false;

            return (
              <a
                key={item.label}
                href={`#${item.id}`}
                onClick={(event) => handleNavClick(event, item.id)}
                className={`rounded-full px-4 py-2 transition ${
                  isActive
                    ? "bg-white/15 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)]"
                    : "hover:bg-white/10 hover:text-white"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-base font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100"
        >
          Let&apos;s talk <ArrowUpRight className="size-4" />
        </a>
      </nav>

      <section className="portfolio-hero relative min-h-screen overflow-hidden px-5 pb-12 pt-28 sm:px-8 md:pt-32 lg:px-10">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_right,rgba(226,232,240,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.032)_1px,transparent_1px)] bg-[size:70px_70px] opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,black_72%,transparent_100%)]" />
        <div className="absolute left-[-12rem] top-[-8rem] h-[34rem] w-[45rem] rounded-full bg-indigo-500/20 blur-[120px]" />
        <div className="absolute bottom-[-18rem] right-[-7rem] h-[42rem] w-[43rem] rounded-full bg-teal-400/20 blur-[130px]" />
        <div className="absolute bottom-[-12rem] left-[28%] h-[28rem] w-[34rem] rounded-full bg-rose-300/8 blur-[140px]" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-[1520px] flex-col justify-center">
          <div className="availability-pill mb-10 inline-flex w-fit items-center gap-3 rounded-full border border-violet-300/25 px-4 py-2 text-sm font-medium text-violet-100 shadow-[0_16px_55px_rgba(139,92,246,0.22)] backdrop-blur-xl">
            <span className="availability-dot size-2.5 rounded-full bg-violet-300" />
            Available for new opportunities
          </div>

          <h1 className="max-w-[76rem] font-display text-5xl font-semibold leading-[1.08] tracking-normal text-slate-50 sm:text-6xl lg:text-7xl xl:text-8xl">
            Hi, I&apos;m{" "}
            <span className="hero-name-gradient">Abhishek Singh.</span>
            <span className="block hero-title-gradient">
              Software Developer
            </span>
          </h1>

          <p className="mt-9 max-w-3xl text-lg font-light leading-relaxed text-slate-400 sm:text-xl">
            Building scalable web applications with modern technologies.
            Frontend Engineer with strong backend knowledge — passionate about
            React, TypeScript, Next.js, Node.js, OpenAPI, and Developer
            Experience.
          </p>

          <div className="mt-11 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button
                asChild
                size="lg"
                className="h-14 bg-gradient-to-r from-[#A68AFF] via-[#74A7FF] to-[#00ADFF] px-8 py-4 font-semibold text-black transition hover:from-[#A68AFF]/90 hover:via-[#74A7FF]/90 hover:to-[#00ADFF]/90"
              >
                <a href="#projects">
                  View Projects{" "}
                  <ArrowUpRight className="size-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button
                asChild
                size="lg"
                variant="glass"
                className="h-14 border-white/10 bg-[#0c1020]/70 px-8 text-base font-semibold text-white hover:border-white/20"
              >
                <a href="/resume.pdf" download data-hero-resume-cta>
                  <Download className="size-5" /> Download Resume
                </a>
              </Button>
            </MagneticButton>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:text-white hover:shadow-blue-glow"
                >
                  <Icon className="size-5" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <FloatingResumeCta />

      <LogoMarquee />

      <MotionSection id="about">
        <SectionHeader
          eyebrow="About"
          title="A product-minded developer with a taste for elegant systems."
          description="I like the place where strong engineering meets a polished user experience: typed contracts, composable UI, fast pages, calm interactions, and enough visual spark to make software feel alive."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {experiences.map((item) => (
            <article
              key={item.role}
              className="glass-panel glow-border rounded-3xl p-6 transition hover:-translate-y-1"
            >
              <p className="text-sm font-bold text-cyan-200">{item.period}</p>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-semibold text-violet-200">
                {item.company}
              </p>
              <p className="mt-5 leading-7 text-slate-400">{item.detail}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="skills">
        <SectionHeader
          eyebrow="Skills"
          title="Full-stack skills arranged for shipping real products."
          description="Animated cards, practical categories, and a stack that covers UI, APIs, data, tooling, validation, and deployment."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.title}
                className="glass-panel glow-border rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300/20 to-violet-500/20 text-cyan-200">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection id="tech-stack">
        <SectionHeader
          eyebrow="Tech Stack"
          title="A modern stack with production defaults."
          description="Next.js App Router, TypeScript, Tailwind, Framer Motion, shadcn/ui patterns, Lenis, Zod validation, and Vercel-ready delivery."
        />
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Server Components",
              "Accessible UI",
              "SEO Metadata",
              "Smooth Motion",
              "Typed Forms",
              "API Integration",
              "Responsive Layouts",
              "Vercel Deploys",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm font-semibold text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="projects">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Portfolio pieces that feel closer to products than demos."
          description="Each project card emphasizes the kind of engineering signal modern teams look for: clarity, polish, state, API thinking, and a strong interaction model."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article
                key={project.title}
                className="glass-panel glow-border group rounded-3xl p-6 transition hover:-translate-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="grid size-12 place-items-center rounded-2xl bg-white text-slate-950">
                    <Icon className="size-6" />
                  </div>
                  <ExternalLink className="size-5 text-slate-500 transition group-hover:text-cyan-200" />
                </div>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                  {project.tag}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-400">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/[0.07] px-3 py-1 text-xs font-semibold text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection id="current-learning">
        <SectionHeader
          eyebrow="Current Learning"
          title="Focused growth without losing shipping momentum."
          description="The current roadmap is about deeper architecture, better performance intuition, and stronger confidence through testing."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {learning.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-6"
              >
                <Icon className="size-7 text-cyan-200" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-400">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection id="achievements">
        <SectionHeader
          eyebrow="Achievements"
          title="Signals that matter beyond a stack list."
          description="The goal is not only to know tools, but to use them with taste, consistency, and product judgment."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-panel rounded-3xl p-6">
                <Icon className="size-8 text-violet-200" />
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-400">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </MotionSection>

      <MotionSection id="contact">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">
              Contact
            </p>
            <h2 className="font-display text-4xl font-black tracking-normal text-white sm:text-6xl">
              Let&apos;s build something sharp.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Open to developer roles, product teams, freelance builds, and
              conversations around modern web engineering.
            </p>
            <a
              href="mailto:abhisheksingh3586@gmail.com"
              className="mt-8 inline-flex items-center gap-3 text-cyan-200 transition hover:text-white"
            >
              <Mail className="size-5" />
              abhisheksingh3586@gmail.com
            </a>
          </div>
          <div className="glass-panel glow-border rounded-3xl p-5 sm:p-7">
            <ContactForm />
          </div>
        </div>
      </MotionSection>

      <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-slate-500">
        <p>
          © 2026 Abhishek Singh. Built with Next.js, TypeScript, Tailwind CSS,
          Framer Motion, and Vercel-ready architecture.
        </p>
      </footer>
    </main>
  );
}

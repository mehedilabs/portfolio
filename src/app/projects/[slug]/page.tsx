import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projectsData } from "@/data/portfolioData";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Layers,
  UserCheck,
  Tag,
  ArrowRight,
  GitBranch,
  Monitor,
  Server,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Mehedi Hasan",
    };
  }

  return {
    title: `${project.title} — ${project.tagline} | Mehedi Hasan`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Mehedi Hasan Portfolio`,
      description: project.shortDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : projectsData[0];
  const prevProject =
    currentIndex > 0
      ? projectsData[currentIndex - 1]
      : projectsData[projectsData.length - 1];

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] dark:bg-[#07090e] light:bg-[#f8fafc] text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors duration-300">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 bg-grid-tech">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Back Navigation & Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all projects</span>
            </Link>

            <span className="px-3 py-1 rounded-full bg-[#111827] dark:bg-[#111827] light:bg-slate-200 border border-white/5 text-xs font-mono text-cyan-400">
              {project.category}
            </span>
          </div>

          {/* Project Hero Header */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white dark:text-white light:text-slate-900">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-cyan-300/90 font-medium">
              {project.tagline}
            </p>
            <p className="text-sm sm:text-base text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-3xl leading-relaxed">
              {project.shortDescription}
            </p>
            <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 max-w-3xl leading-relaxed">
              {project.fullDescription}
            </p>

            {/* CTA Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/25 transition-all"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              {project.repositories.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#0f172a] dark:bg-[#0f172a] light:bg-white text-slate-200 dark:text-slate-200 light:text-slate-800 border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>{repo.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Project Screenshot Showcase */}
          <div className="rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 p-2 sm:p-3 shadow-2xl">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-900">
              <ProjectScreenshot
                project={project}
                variant="detail"
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </div>
          </div>

          {/* Project Metadata Ribbon */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Role</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-white dark:text-white light:text-slate-900">
                {project.role}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Category</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-white dark:text-white light:text-slate-900">
                {project.category}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Repositories</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-white dark:text-white light:text-slate-900">
                {project.repositories.length > 1
                  ? "Client & Server"
                  : "Single Repository"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Deployment</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-cyan-400">
                Vercel
              </p>
            </div>
          </div>

          {/* Project Overview */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white dark:text-white light:text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Project Overview</span>
            </h2>
            <div className="p-5 sm:p-8 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 space-y-3">
              {project.overview.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white dark:text-white light:text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Key Features</span>
            </h2>
            <div className="p-5 sm:p-8 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {project.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white dark:text-white light:text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Technology Stack</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {project.technologies.map((tech, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between gap-2"
                >
                  <span className="text-sm font-semibold text-white dark:text-white light:text-slate-900">
                    {tech.name}
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md shrink-0">
                    {tech.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Frontend & Backend Architecture */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white dark:text-white light:text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>
                {project.architecture.backend
                  ? "Frontend & Backend Architecture"
                  : "Application Architecture"}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
              {project.architecture.summary}
            </p>

            <div
              className={`grid grid-cols-1 ${
                project.architecture.backend ? "md:grid-cols-2" : ""
              } gap-4`}
            >
              {/* Frontend / Application Card */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                        <Monitor className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-white dark:text-white light:text-slate-900">
                        {project.architecture.backend
                          ? "Frontend Client"
                          : "Application Stack"}
                      </h3>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {project.architecture.frontend.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300 dark:text-slate-300 light:text-slate-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/5 dark:border-white/5 light:border-slate-200">
                  <a
                    href={project.architecture.frontendRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors break-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {project.architecture.backend
                        ? "View Frontend Repository"
                        : "View GitHub Repository"}
                    </span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Backend Card (only for multi-repo projects) */}
              {project.architecture.backend &&
                project.architecture.backendRepoUrl && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                          <Server className="w-4 h-4" />
                        </div>
                        <h3 className="text-base font-bold text-white dark:text-white light:text-slate-900">
                          Backend Server
                        </h3>
                      </div>

                      <ul className="space-y-2.5">
                        {project.architecture.backend.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-slate-300 dark:text-slate-300 light:text-slate-700"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-white/5 dark:border-white/5 light:border-slate-200">
                      <a
                        href={project.architecture.backendRepoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors break-all"
                      >
                        <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>View Backend Repository</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>
                )}
            </div>
          </div>

          {/* Next / Previous Project Navigation */}
          <div className="pt-8 border-t border-white/10 dark:border-white/10 light:border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="p-5 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 hover:border-cyan-500/40 transition-colors group flex flex-col items-start"
            >
              <span className="text-xs text-slate-500 group-hover:text-cyan-400 flex items-center gap-1 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous Project
              </span>
              <span className="text-base font-bold text-white dark:text-white light:text-slate-900 mt-1">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="p-5 rounded-2xl bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-white border border-white/10 hover:border-cyan-500/40 transition-colors group flex flex-col items-end text-right"
            >
              <span className="text-xs text-slate-500 group-hover:text-cyan-400 flex items-center gap-1 transition-colors">
                Next Project <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="text-base font-bold text-white dark:text-white light:text-slate-900 mt-1">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

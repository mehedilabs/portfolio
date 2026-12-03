"use client";

import React, { useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/portfolioData";
import {
  ArrowDown,
  Download,
  Mail,
  MessageCircle,
  MapPin,
  Sparkles,
  Code2,
  ChevronDown,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

// তোমার stack অনুযায়ী এখানে edit করতে পারবে
const techStack = ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"];

// সব button-এ একই focus ring, যাতে keyboard user-রাও সহজে navigate করতে পারে
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050810]";

export const Hero = () => {
  const [imageError, setImageError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: personalInfo.github,
      icon: <GithubIcon className="w-4 h-4" />,
      hover: "hover:text-cyan-400 hover:border-cyan-500/40",
      external: true,
    },
    {
      label: "LinkedIn",
      href: personalInfo.linkedin,
      icon: <LinkedinIcon className="w-4 h-4" />,
      hover: "hover:text-cyan-400 hover:border-cyan-500/40",
      external: true,
    },
    {
      label: "WhatsApp",
      href: personalInfo.whatsappUrl,
      icon: <MessageCircle className="w-4 h-4" />,
      hover: "hover:text-emerald-400 hover:border-emerald-500/40",
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: <Mail className="w-4 h-4" />,
      hover: "hover:text-cyan-400 hover:border-cyan-500/40",
      external: false,
    },
  ];

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 lg:py-32 overflow-hidden bg-grid-tech"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* ================= Left Column ================= */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0d1627] light:bg-cyan-50 border border-cyan-500/30 text-cyan-300 light:text-cyan-700 text-xs font-medium shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{personalInfo.availability}</span>
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-2">
                <span className="w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent" />
                <span>Hello, I&apos;m</span>
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white light:text-slate-900 leading-[1.1]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500">
                  {personalInfo.name} {personalInfo.lastName}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300 light:text-slate-700">
                {personalInfo.designation}
              </p>
            </div>

            {/* Bio */}
            <p className="text-slate-400 light:text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed">
              {personalInfo.bioShort}
            </p>

            {/* Tech stack chips */}
            <ul
              className="flex flex-wrap gap-2 max-w-xl"
              aria-label="Tech stack"
            >
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-white/10 light:border-slate-200 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* Location */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <button
                onClick={() => scrollTo("projects")}
                className={`group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer ${focusRing}`}
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={() => scrollTo("contact")}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#0f172a] light:bg-white text-slate-200 light:text-slate-800 border border-white/10 light:border-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 light:hover:text-cyan-600 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer ${focusRing}`}
              >
                <span>Let&apos;s Talk</span>
                <MessageCircle className="w-4 h-4" />
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-cyan-400 hover:bg-cyan-500/10 border border-cyan-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all ${focusRing}`}
                title="View Mehedi's Resume (PDF)"
              >
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-1 flex items-center gap-3">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold mr-1">
                Connect
              </span>
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={s.label}
                  title={s.label}
                  className={`w-11 h-11 rounded-xl bg-[#0f172a] light:bg-slate-100 border border-white/10 light:border-slate-300 flex items-center justify-center text-slate-300 light:text-slate-700 hover:-translate-y-0.5 transition-all ${s.hover} ${focusRing}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ================= Right Column ================= */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[19rem] sm:max-w-sm">
              {/* Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-transparent blur-xl opacity-75" />

              {/* Card */}
              <div className="relative rounded-3xl bg-[#0b0f19] light:bg-white border border-cyan-500/20 light:border-slate-200 overflow-hidden shadow-2xl p-3">
                {/* Image */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#131b2e] to-[#0a0e17] flex items-center justify-center group">
                  {!imageError && (
                    <Image
                      src="/images/profile.png"
                      alt="Mehedi Hasan - Full-Stack Web Developer"
                      fill
                      priority
                      sizes="(max-width: 1024px) 320px, 400px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      onError={() => setImageError(true)}
                    />
                  )}

                  {/* Fallback */}
                  {imageError && (
                    <div className="flex flex-col items-center justify-center p-6 text-center text-slate-400">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-500 p-[2px] mb-4 shadow-lg shadow-cyan-500/30">
                        <div className="w-full h-full bg-[#0b0f19] rounded-full flex items-center justify-center">
                          <Code2 className="w-10 h-10 text-cyan-400" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        Mehedi Hasan
                      </h3>
                      <p className="text-xs text-cyan-400 font-medium mb-3">
                        Full-Stack Web Developer
                      </p>
                      <p className="text-[11px] text-slate-400 max-w-[200px] leading-relaxed">
                        Drop your photo into{" "}
                        <code className="text-cyan-300">
                          /public/images/profile.png
                        </code>
                      </p>
                    </div>
                  )}

                  {/* Bottom gradient for smoother look */}
                  {!imageError && (
                    <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0b0f19]/70 to-transparent pointer-events-none" />
                  )}

                  {/* Open to Work pill */}
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#07090e]/85 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                    <span>Open to Work</span>
                  </div>
                </div>

                {/* Bottom strip */}
                <div className="mt-3 p-3 rounded-xl bg-[#0e1626]/80 light:bg-slate-100 border border-white/5 light:border-slate-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-slate-400">
                        Focus
                      </p>
                      <p className="text-xs font-bold text-white light:text-slate-900">
                        Next.js &amp; Full-Stack
                      </p>
                    </div>
                  </div>

                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold border border-cyan-500/30 transition-colors ${focusRing}`}
                    title="View Mehedi's Resume (PDF)"
                  >
                    <span>Resume</span>
                    <Download className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-down hint (শুধু বড় স্ক্রিনে) */}
      <button
        onClick={() => scrollTo("about")}
        aria-label="Scroll down"
        className={`hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 items-center justify-center rounded-full border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors cursor-pointer ${focusRing}`}
      >
        <ChevronDown className="w-5 h-5 motion-safe:animate-bounce" />
      </button>
    </section>
  );
};

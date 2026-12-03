"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Project } from "@/types";
import { BookOpen, HeartHandshake, Layers, ShoppingBasket } from "lucide-react";

interface ProjectScreenshotProps {
  project: Pick<Project, "slug" | "title" | "tagline" | "category" | "image">;
  variant?: "card" | "detail";
  sizes: string;
  priority?: boolean;
  className?: string;
}

const getFallbackIcon = (slug: string, sizeClass: string) => {
  switch (slug) {
    case "wedplan":
      return <HeartHandshake className={`${sizeClass} text-rose-400`} />;
    case "booknook":
      return <BookOpen className={`${sizeClass} text-amber-400`} />;
    case "bazardor":
      return <ShoppingBasket className={`${sizeClass} text-emerald-400`} />;
    default:
      return <Layers className={`${sizeClass} text-cyan-400`} />;
  }
};

const getGradientTheme = (slug: string) => {
  switch (slug) {
    case "wedplan":
      return "from-rose-950/40 via-[#151121] to-[#090e18]";
    case "booknook":
      return "from-amber-950/40 via-[#181410] to-[#090e18]";
    case "bazardor":
      return "from-emerald-950/40 via-[#0d1a19] to-[#090e18]";
    default:
      return "from-cyan-950/40 via-[#0d1726] to-[#090e18]";
  }
};

export const ProjectScreenshot = ({
  project,
  variant = "card",
  sizes,
  priority = false,
  className = "",
}: ProjectScreenshotProps) => {
  const [imageError, setImageError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImageError(true);
    }
  }, [project.image]);

  const isDetail = variant === "detail";

  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-slate-900 flex items-center justify-center ${className}`}
    >
      {!imageError && (
        <Image
          ref={imgRef}
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={sizes}
          priority={priority}
          className={
            isDetail
              ? "object-cover object-top"
              : "object-cover object-top group-hover:scale-105 transition-transform duration-500"
          }
          onError={() => setImageError(true)}
        />
      )}

      {imageError && (
        <div
          className={`w-full h-full p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br ${getGradientTheme(
            project.slug
          )}`}
        >
          <div
            className={`${
              isDetail ? "p-5 rounded-2xl mb-4" : "p-4 rounded-2xl mb-3"
            } bg-white/5 border border-white/10 shadow-lg ${
              !isDetail ? "group-hover:scale-110 transition-transform" : ""
            }`}
          >
            {getFallbackIcon(project.slug, isDetail ? "w-14 h-14" : "w-11 h-11")}
          </div>
          <p
            className={`${
              isDetail ? "text-lg sm:text-xl" : "text-sm"
            } font-bold text-white tracking-wide`}
          >
            {project.title}
          </p>
          <span
            className={`${
              isDetail ? "text-xs sm:text-sm mt-1.5" : "text-[11px] mt-1"
            } text-cyan-400/90 font-mono`}
          >
            {isDetail ? project.tagline : project.category}
          </span>
          {isDetail && (
            <span className="mt-3 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-400 font-mono">
              Preview image pending ({project.image})
            </span>
          )}
        </div>
      )}
    </div>
  );
};

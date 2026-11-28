"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Code2,
  Video,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  Film,
  Eye,
  X,
} from "lucide-react";

import { usePortfolio } from "@/context/PortfolioContext";
import { getMediaUrl, getVideoUrl, getVideoThumbnail } from "@/utils/mediaUtils";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomePage() {
  const { reels, projects, testimonials, socials } = usePortfolio();
  const [selectedMedia, setSelectedMedia] = useState(null);

  const handleMediaClick = (work) => {
    const videoSrc = getVideoUrl(work);
    if (
      !videoSrc &&
      work.link &&
      (work.link.includes("instagram.com") ||
        work.link.includes("youtube.com") ||
        work.link.includes("youtu.be"))
    ) {
      window.open(work.link, "_blank");
    } else {
      setSelectedMedia(work);
    }
  };

  const featuredReels = reels.slice(0, 3);

  return (
    <div className="flex flex-col gap-24 w-full">
      {/* 1. Editorial Hero */}
      <section className="relative w-full border-b border-zinc-200/80 bg-white">
        <div className="bg-subtle-grid">
          <div className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-16 md:pt-16 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.08 } },
                }}
                className="lg:col-span-7 flex flex-col items-start gap-6"
              >
                <motion.div
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  Anandu Ajithkumar &middot; Python Developer &amp; Digital Marketer
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-[-0.025em] leading-[1.1] text-zinc-950"
                >
                  Bridging{" "}
                  <span className="text-blue-700">
                    cinematic editing
                  </span>{" "}
                  &amp;{" "}
                  <span className="text-zinc-800">
                    modern software.
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-zinc-600 text-base sm:text-lg leading-relaxed max-w-xl"
                >
                  I produce retention-focused reels, lead social media growth
                  campaigns, and build full-stack web applications with Django
                  and React.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  <Link
                    href="/works"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-950 text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    View selected works
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-zinc-300 text-zinc-900 text-sm font-medium hover:border-zinc-400 hover:bg-zinc-50 transition-colors"
                  >
                    Get in touch
                  </Link>
                </motion.div>
              </motion.div>

              {/* Right Column: Animated Editor + Developer Motion Graphic */}
              <div className="lg:col-span-5">
                <HeroMotionGraphic />
              </div>
            </div>

            {/* Studio Discipline Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 pt-10 border-t border-zinc-200">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800 flex-shrink-0">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-zinc-950">
                    Commercial &amp; Reel Editing
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                    Pacing, sound design, and color grading in DaVinci &amp; CapCut.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800 flex-shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-zinc-950">
                    Social Media Strategy
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                    Data-backed content calendars, campaign creatives, and reach growth.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800 flex-shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-zinc-950">
                    Full-Stack Engineering
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                    Scalable Django REST APIs paired with fast Next.js interfaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Reels Showcase */}
      <section className="px-5 md:px-8 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium text-blue-700">
              01 / Selected Works
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Featured Reels &amp; Edits
            </h2>
            <p className="text-zinc-600 text-sm max-w-lg">
              Hover any card to preview playback, or open the full player to inspect pacing and sound design.
            </p>
          </div>

          <Link
            href="/works"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:text-blue-700 transition-colors border-b border-zinc-300 hover:border-blue-700 pb-0.5 w-fit"
          >
            Browse all works
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredReels.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              onSelect={() => handleMediaClick(reel)}
            />
          ))}
        </div>
      </section>

      {/* 3. Social Media Footprint */}
      {socials && socials.length > 0 && (
        <section className="px-5 md:px-8 max-w-6xl mx-auto w-full">
          <div className="flex flex-col gap-1.5 mb-8">
            <span className="font-mono text-xs font-medium text-blue-700">
              02 / Managed Channels
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Social Media Footprint
            </h2>
            <p className="text-zinc-600 text-sm max-w-xl">
              Measurable audience growth and consistent creative direction across client pages and channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card p-6 rounded-xl transition-all duration-200 flex flex-col gap-5 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-zinc-200 bg-zinc-100">
                    <img
                      src={getMediaUrl(social.thumbnail)}
                      alt={social.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-zinc-950 font-semibold text-base group-hover:text-blue-700 transition-colors truncate">
                      {social.title}
                    </h3>
                    <span className="text-zinc-500 text-xs font-medium">
                      {social.category}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-500">
                      Reach
                    </span>
                    <span className="font-mono text-zinc-950 font-semibold text-sm mt-0.5">
                      {social.reach || "N/A"}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-500">
                      Engagement
                    </span>
                    <span className="font-mono text-emerald-700 font-semibold text-sm mt-0.5 inline-flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {social.engagement || "N/A"}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 4. Engineering Highlight */}
      <section className="px-5 md:px-8 max-w-6xl mx-auto w-full">
        <div className="bg-white border border-zinc-200 rounded-2xl p-7 md:p-12 shadow-[0_1px_3px_rgba(9,9,11,0.04)] flex flex-col lg:flex-row items-center gap-10">
          <div className="flex flex-col gap-4 lg:w-1/2 text-left">
            <span className="font-mono text-xs font-medium text-blue-700">
              03 / Software Engineering
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950 leading-tight">
              Clean architecture behind the visuals.
            </h2>
            <p className="text-zinc-600 text-sm md:text-base leading-relaxed">
              Alongside video production, I design and ship full-stack web
              applications using Django REST Framework, PostgreSQL, Next.js,
              and computer-vision pipelines.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                "React",
                "Next.js",
                "Tailwind CSS",
                "Django REST",
                "PostgreSQL",
                "YOLOv8",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-xs font-mono text-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-950 text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
              >
                Explore developer projects
                {projects?.length > 0 ? ` (${projects.length})` : ""}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Crisp Code Preview */}
          <div className="w-full lg:w-1/2">
            <div className="bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden shadow-lg font-mono text-xs text-left">
              <div className="bg-zinc-900 px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between text-zinc-400 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                </span>
                <span>portfolio_api/views.py</span>
              </div>
              <div className="p-5 overflow-x-auto text-[11px] md:text-xs text-zinc-300 leading-relaxed">
                <p className="text-zinc-500">
                  # Cached Django REST ViewSet for portfolio delivery
                </p>
                <p>
                  <span className="text-blue-400">from</span> rest_framework{" "}
                  <span className="text-blue-400">import</span> viewsets
                </p>
                <p>
                  <span className="text-blue-400">from</span> django.core.cache{" "}
                  <span className="text-blue-400">import</span> cache
                </p>
                <br />
                <p className="text-zinc-100">
                  <span className="text-blue-400">class</span>{" "}
                  <span className="text-emerald-400">PortfolioItemViewSet</span>
                  (viewsets.ReadOnlyModelViewSet):
                </p>
                <p className="pl-4">serializer_class = PortfolioSerializer</p>
                <p className="pl-4">
                  queryset = PortfolioItem.objects.filter(is_active=
                  <span className="text-amber-300">True</span>)
                </p>
                <br />
                <p className="pl-4">
                  <span className="text-blue-400">def</span>{" "}
                  <span className="text-sky-300">get_queryset</span>(self):
                </p>
                <p className="pl-8">
                  cache_key ={" "}
                  <span className="text-amber-200">&apos;anandu_works_feed&apos;</span>
                </p>
                <p className="pl-8">cached = cache.get(cache_key)</p>
                <p className="pl-8">
                  <span className="text-blue-400">if</span> cached:
                </p>
                <p className="pl-12">
                  <span className="text-blue-400">return</span> cached
                </p>
                <p className="pl-8">queryset = super().get_queryset()</p>
                <p className="pl-8">
                  cache.set(cache_key, queryset,{" "}
                  <span className="text-amber-300">3600</span>)
                </p>
                <p className="pl-8">
                  <span className="text-blue-400">return</span> queryset
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials */}
      {testimonials && testimonials.length > 0 && (
        <section className="px-5 md:px-8 max-w-6xl mx-auto w-full">
          <div className="flex flex-col gap-1.5 mb-8">
            <span className="font-mono text-xs font-medium text-blue-700">
              04 / Client Feedback
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Testimonials
            </h2>
            <p className="text-zinc-600 text-sm max-w-xl">
              Notes from founders, event teams, and creative directors I have collaborated with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="surface-card p-7 rounded-2xl flex flex-col justify-between gap-6 transition-all duration-200"
              >
                <p className="text-zinc-700 text-sm md:text-base leading-relaxed">
                  &ldquo;{testimonial.feedback}&rdquo;
                </p>

                <div className="flex items-center gap-3.5 pt-4 border-t border-zinc-100">
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-zinc-200 flex-shrink-0 bg-zinc-100 flex items-center justify-center">
                    {testimonial.avatar ? (
                      <img
                        src={getMediaUrl(testimonial.avatar)}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-zinc-700 font-semibold text-sm">
                        {testimonial.name?.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display text-zinc-950 text-sm font-semibold">
                      {testimonial.name}
                    </h4>
                    <span className="text-zinc-500 text-xs">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Editorial CTA Banner */}
      <section className="px-5 md:px-8 max-w-6xl mx-auto w-full">
        <div className="rounded-2xl bg-zinc-950 text-white py-14 px-7 md:px-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              Have a project in mind?{" "}
              <span className="text-blue-400">
                Let&apos;s build something lasting.
              </span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Available for commercial reel editing, social media management,
              and custom Django + React web development.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-100 transition-colors flex-shrink-0"
          >
            Start a project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Media Modal */}
      <AnimatePresence>
        {selectedMedia && (() => {
          const modalVideoSrc = getVideoUrl(selectedMedia);
          const modalThumbnailSrc = getVideoThumbnail(
            selectedMedia,
            modalVideoSrc
          );

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMedia(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden border border-zinc-800 shadow-2xl flex items-center justify-center"
              >
                <button
                  onClick={() => setSelectedMedia(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/60 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {modalVideoSrc ? (
                  <>
                    <video
                      src={modalVideoSrc}
                      poster={modalThumbnailSrc}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.target.style.display = "none";
                        if (e.target.nextSibling) {
                          e.target.nextSibling.style.display = "block";
                        }
                      }}
                    />
                    <img
                      src={
                        modalThumbnailSrc ||
                        getMediaUrl(selectedMedia.thumbnail)
                      }
                      alt={selectedMedia.title}
                      className="w-full h-full object-contain"
                      style={{ display: "none" }}
                    />
                  </>
                ) : (
                  <img
                    src={
                      modalThumbnailSrc || getMediaUrl(selectedMedia.thumbnail)
                    }
                    alt={selectedMedia.title}
                    className="w-full h-full object-contain"
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

function ReelCard({ reel, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = React.useRef(null);
  const videoSrc = getVideoUrl(reel);
  const hasVideo = !!videoSrc;
  const thumbnailSrc = getVideoThumbnail(reel, videoSrc);

  React.useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered && hasVideo) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered, hasVideo]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="surface-card rounded-xl overflow-hidden transition-all duration-200 flex flex-col h-[420px] group"
    >
      {/* Media Viewport */}
      <div className="h-56 relative overflow-hidden bg-zinc-950 flex items-center justify-center">
        {hasVideo ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            src={videoSrc}
            poster={thumbnailSrc}
            preload="metadata"
            loop
            muted
            playsInline
            onError={(e) => {
              e.target.style.display = "none";
              if (e.target.nextSibling) {
                e.target.nextSibling.style.display = "block";
              }
            }}
          />
        ) : null}
        <img
          src={thumbnailSrc || getMediaUrl(reel.thumbnail)}
          alt={reel.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ display: hasVideo ? "none" : "block" }}
        />

        {reel.reach && (
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/95 text-zinc-900 text-[11px] font-mono font-medium shadow-sm">
            {reel.reach} reach
          </div>
        )}

        {hasVideo && !isHovered && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
            <div className="w-11 h-11 rounded-full bg-white/95 text-zinc-950 flex items-center justify-center shadow-md">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </div>
          </div>
        )}
      </div>

      {/* Card Details */}
      <div className="p-5 flex flex-col justify-between flex-grow text-left">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-mono font-medium text-blue-700">
            {reel.category}
          </span>
          <h3 className="font-display text-zinc-950 text-base font-semibold group-hover:text-blue-700 transition-colors leading-snug line-clamp-2">
            {reel.title}
          </h3>
          <p className="text-zinc-600 text-xs line-clamp-2 leading-relaxed">
            {reel.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 mt-4 pt-3.5 border-t border-zinc-100">
          {reel.engagement && (
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 font-medium">Engagement</span>
              <span className="font-mono text-emerald-700 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                {reel.engagement}
              </span>
            </div>
          )}

          <button
            onClick={onSelect}
            className="w-full py-2.5 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 text-zinc-900 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {hasVideo ? (
              <Film className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            {hasVideo ? "Watch video" : "View post"}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

const waveformHeights = [35, 72, 48, 92, 58, 100, 44, 84, 54, 78, 42, 68];

function HeroMotionGraphic() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 shadow-[0_12px_36px_-16px_rgba(9,9,11,0.12)] flex flex-col gap-3">
        {/* Studio Header */}
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pb-2 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-zinc-900 font-medium">
              edit_engine.py &times; timeline
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">
            24fps &middot; 200 OK
          </span>
        </div>

        {/* Dual Pane: Code + Speed-Ramp Motion Curve */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Code / API Pane */}
          <div className="bg-zinc-950 rounded-xl p-3.5 border border-zinc-800 font-mono text-[10px] leading-relaxed text-zinc-300 flex flex-col justify-between min-h-[152px]">
            <div className="flex items-center justify-between text-zinc-500 text-[9px] pb-2 border-b border-zinc-800/80">
              <span>views.py</span>
              <span className="text-emerald-400">Django REST</span>
            </div>

            <div className="flex flex-col gap-1 my-2">
              <div className="text-zinc-500"># sync reel &amp; UI</div>
              <div>
                <span className="text-blue-400">def</span>{" "}
                <span className="text-sky-300">publish_cut</span>(clip):
              </div>
              <motion.div
                animate={{
                  backgroundColor: [
                    "rgba(37, 99, 235, 0.14)",
                    "rgba(37, 99, 235, 0.03)",
                    "rgba(37, 99, 235, 0.14)",
                  ],
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="pl-2.5 pr-1 py-0.5 rounded text-zinc-100 border-l-2 border-blue-500"
              >
                cut = ramp(clip, fps=
                <span className="text-amber-300">24</span>)
              </motion.div>
              <div className="pl-3">
                <span className="text-blue-400">return</span> api.push(cut)
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80 text-[9px]">
              <span className="text-zinc-400">Next.js 16</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                ready
              </span>
            </div>
          </div>

          {/* Velocity Curve & Keyframe Motion Pane */}
          <div className="bg-zinc-50 rounded-xl p-3.5 border border-zinc-200 flex flex-col justify-between min-h-[152px]">
            <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
              <span>speed_ramp.curve</span>
              <span className="text-blue-700 font-medium">ease(0.22, 1)</span>
            </div>

            {/* Animated Bezier Curve SVG */}
            <div className="relative h-20 w-full my-1">
              <svg
                viewBox="0 0 180 76"
                className="w-full h-full overflow-visible"
                aria-label="Motion velocity curve"
              >
                {/* Subtle Graph Grid */}
                <line
                  x1="0"
                  y1="19"
                  x2="180"
                  y2="19"
                  stroke="#e4e4e7"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="38"
                  x2="180"
                  y2="38"
                  stroke="#e4e4e7"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="57"
                  x2="180"
                  y2="57"
                  stroke="#e4e4e7"
                  strokeDasharray="3 3"
                />

                {/* Handle Lines */}
                <line x1="12" y1="62" x2="58" y2="62" stroke="#93c5fd" strokeWidth="1" />
                <line x1="122" y1="14" x2="168" y2="14" stroke="#93c5fd" strokeWidth="1" />

                {/* Animated Velocity Path */}
                <motion.path
                  d="M 12 62 C 58 62, 62 14, 102 22 C 132 28, 134 14, 168 14"
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.15 }}
                  animate={{ pathLength: [0.2, 1, 1, 0.2] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Keyframe Nodes */}
                <circle cx="12" cy="62" r="3.5" fill="#09090b" />
                <motion.circle
                  cx="102"
                  cy="22"
                  r="4"
                  fill="#1d4ed8"
                  animate={{ scale: [1, 1.35, 1] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                />
                <circle cx="168" cy="14" r="3.5" fill="#09090b" />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 pt-1.5 border-t border-zinc-200/80">
              <span>keyframes: 03</span>
              <span className="text-zinc-800 font-medium">LUT + Foley</span>
            </div>
          </div>
        </div>

        {/* Synchronized Multi-Track Timeline */}
        <div className="relative bg-zinc-50 border border-zinc-200/80 rounded-xl p-3 flex flex-col gap-2 overflow-hidden">
          {/* Scrubbing Playhead */}
          <motion.div
            animate={{ left: ["8%", "91%", "8%"] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1.5 bottom-1.5 w-[1.5px] bg-blue-600 z-10 pointer-events-none"
          >
            <span className="absolute -top-0.5 -left-[4px] w-2.5 h-2.5 rounded-sm bg-blue-600 rotate-45" />
          </motion.div>

          {/* V1 Video Track */}
          <div className="flex items-center gap-2">
            <span className="w-6 text-[10px] font-mono text-zinc-400 flex-shrink-0">
              V1
            </span>
            <div className="flex-1 flex items-center gap-1.5 h-5">
              <div className="h-full w-[38%] rounded bg-zinc-900 px-2 flex items-center text-[9px] font-mono text-white truncate">
                a_roll_4k.mov
              </div>
              <div className="h-full w-[34%] rounded bg-blue-600 px-2 flex items-center text-[9px] font-mono text-white truncate">
                speed_ramp
              </div>
              <div className="h-full flex-1 rounded bg-zinc-300" />
            </div>
          </div>

          {/* A1 Audio Foley Track */}
          <div className="flex items-center gap-2">
            <span className="w-6 text-[10px] font-mono text-zinc-400 flex-shrink-0">
              A1
            </span>
            <div className="flex-1 flex items-center gap-1 h-5 rounded bg-emerald-50 border border-emerald-200 px-2 overflow-hidden">
              {waveformHeights.map((h, i) => (
                <motion.span
                  key={i}
                  animate={{
                    height: [
                      `${Math.max(25, h * 0.35)}%`,
                      `${Math.min(85, h * 0.85)}%`,
                      `${Math.max(25, h * 0.4)}%`,
                    ],
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.09,
                    ease: "easeInOut",
                  }}
                  className="flex-1 rounded-full bg-emerald-600/75"
                />
              ))}
            </div>
          </div>

          {/* CODE / API Track */}
          <div className="flex items-center gap-2">
            <span className="w-6 text-[10px] font-mono text-zinc-400 flex-shrink-0">
              API
            </span>
            <div className="flex-1 flex items-center gap-1.5 h-5">
              <div className="h-full w-[32%] rounded bg-zinc-200 px-2 flex items-center text-[9px] font-mono text-zinc-700 truncate">
                build.tsx
              </div>
              <div className="h-full flex-1 rounded bg-white border border-zinc-200 px-2 flex items-center justify-between text-[9px] font-mono text-zinc-600">
                <span>POST /deploy</span>
                <span className="text-emerald-700 font-semibold">synced</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dual-Craft Footer */}
        <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-0.5 font-mono">
          <span>DaVinci &middot; CapCut</span>
          <span className="inline-flex items-center gap-1.5 text-zinc-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            Django &middot; React
          </span>
        </div>
      </div>
    </motion.div>
  );
}

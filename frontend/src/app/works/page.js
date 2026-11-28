"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { getMediaUrl, getVideoUrl, getVideoThumbnail } from "@/utils/mediaUtils";
import { Play, TrendingUp, Eye, ArrowUpRight, Film, X } from "lucide-react";

const categories = [
  "Reel Editing",
  "Posters & Creatives",
  "Social Media Management",
];

export default function WorksPage() {
  const { getAllWorks } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState("Reel Editing");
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

  const allWorks = getAllWorks();

  const filteredWorks =
    selectedCategory === "All"
      ? allWorks
      : allWorks.filter(
          (work) =>
            work.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col gap-10 w-full pt-6">
      {/* Page Header */}
      <div className="text-left flex flex-col gap-2.5">
        <span className="font-mono text-xs font-medium text-blue-700">
          Creative Catalog
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950">
          Selected{" "}
          <span className="text-blue-700">
            Works
          </span>
        </h1>
        <p className="text-zinc-600 text-sm md:text-base max-w-2xl leading-relaxed">
          A curated archive of wedding and travel reels, promotional poster
          creatives, and managed social media channels.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto pb-3 gap-2 border-b border-zinc-200">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer z-10 ${
                isActive
                  ? "text-white"
                  : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
              }`}
            >
              {cat}
              {isActive && (
                <motion.span
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 bg-zinc-950 rounded-lg -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Works Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredWorks.map((work) => (
            <WorkCard
              key={work.id}
              work={work}
              onSelect={() => handleMediaClick(work)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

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
                        getMediaUrl(
                          selectedMedia.thumbnail || selectedMedia.image
                        )
                      }
                      alt={selectedMedia.title}
                      className="w-full h-full object-contain"
                      style={{ display: "none" }}
                    />
                  </>
                ) : (
                  <img
                    src={
                      modalThumbnailSrc ||
                      getMediaUrl(
                        selectedMedia.thumbnail || selectedMedia.image
                      )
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

      {/* Empty State */}
      {filteredWorks.length === 0 && (
        <div className="bg-white border border-zinc-200 rounded-2xl py-20 px-6 text-center max-w-lg mx-auto w-full">
          <Film className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
          <h3 className="font-display text-zinc-950 text-base font-semibold">
            No items in this category yet
          </h3>
          <p className="text-zinc-500 text-xs mt-1">
            Check back soon or switch categories to view other published work.
          </p>
        </div>
      )}
    </div>
  );
}

function WorkCard({ work, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = React.useRef(null);
  const videoSrc = getVideoUrl(work);
  const hasVideo = !!videoSrc;
  const thumbnailSrc = getVideoThumbnail(work, videoSrc);

  React.useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered && hasVideo) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered, hasVideo]);

  const actionLabel = work.title?.includes("Footie Masterz")
    ? "View channel"
    : work.title?.includes("Heavenly Events") ||
        work.title?.includes("Pramora Media")
      ? "View page"
      : hasVideo
        ? "Watch video"
        : "View post";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="surface-card rounded-xl overflow-hidden transition-all duration-200 flex flex-col h-[440px] group"
    >
      {/* Visual Viewport */}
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
          src={thumbnailSrc || getMediaUrl(work.thumbnail || work.image)}
          alt={work.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ display: hasVideo ? "none" : "block" }}
        />

        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-zinc-900 text-[11px] font-medium shadow-sm">
          {work.category}
        </div>

        {work.reach && (
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-zinc-950/90 text-white text-[11px] font-mono">
            {work.reach} reach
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

      {/* Card Body */}
      <div className="p-5 flex flex-col justify-between flex-grow text-left">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display text-zinc-950 text-base font-semibold group-hover:text-blue-700 transition-colors leading-snug line-clamp-2">
            {work.title}
          </h3>
          <p className="text-zinc-600 text-xs line-clamp-2 leading-relaxed">
            {work.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 mt-4 pt-3.5 border-t border-zinc-100">
          {work.engagement && (
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 font-medium">Growth metrics</span>
              <span className="font-mono text-emerald-700 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                {work.engagement}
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
            {actionLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

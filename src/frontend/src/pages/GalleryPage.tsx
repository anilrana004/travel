import { ChevronLeft, ChevronRight, Download, Share2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "../data/gallery";
import type { GalleryItem } from "../data/gallery";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const lightboxIndex = lightbox
    ? filtered.findIndex((g) => g.id === lightbox.id)
    : -1;

  const navLightbox = (dir: 1 | -1) => {
    if (lightboxIndex < 0) return;
    const next = (lightboxIndex + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  return (
    <div
      className="pt-16 min-h-screen"
      style={{ background: "var(--ew-gray-lt)" }}
    >
      {/* Hero */}
      <div
        className="py-16 text-center"
        style={{
          background: "var(--ew-white)",
          borderBottom: "1px solid var(--ew-gray-mid)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "var(--ew-red)" }}
          >
            Visual Stories
          </span>
          <h1 className="section-title mt-2 mx-auto block">
            Himalayan Gallery
          </h1>
          <p className="mt-4 text-sm" style={{ color: "var(--ew-text-lt)" }}>
            60+ stunning images from across the Himalayas — Uttarakhand &amp;
            Himachal Pradesh
          </p>
        </motion.div>
      </div>

      {/* Filter tabs */}
      <div className="bg-white py-4 shadow-sm sticky top-16 z-20">
        <div className="container mx-auto px-4 flex flex-wrap gap-2 justify-center">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
              style={
                activeCategory === cat
                  ? { background: "var(--ew-red)", color: "#fff" }
                  : {
                      background: "var(--ew-gray-lt)",
                      color: "var(--ew-text-lt)",
                    }
              }
              data-ocid={`gallery.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <div className="container mx-auto px-4 py-10">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: Math.min(i * 0.03, 0.6) }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                className="w-full text-left group relative rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all"
                onClick={() => setLightbox(item)}
                data-ocid={`gallery.item.${i + 1}`}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(192,0,28,0.65)" }}
                >
                  <span className="text-white text-3xl mb-2">⛶</span>
                  <p className="text-white font-bold text-sm px-3 text-center">
                    {item.title}
                  </p>
                  <p className="text-white/70 text-xs mt-0.5">{item.credit}</p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <dialog
          open
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 w-full h-full max-w-none max-h-none border-none"
          style={{ background: "rgba(0,0,0,0.92)" }}
          aria-label="Image lightbox"
          data-ocid="gallery.lightbox"
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 text-white rounded-full p-2 transition-colors hover:opacity-80"
            style={{ background: "rgba(255,255,255,0.15)" }}
            aria-label="Close lightbox"
            data-ocid="gallery.lightbox.close_button"
          >
            <X size={24} />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={() => navLightbox(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white rounded-full p-2 transition-colors hover:opacity-80"
            style={{ background: "rgba(255,255,255,0.15)" }}
            aria-label="Previous image"
            data-ocid="gallery.lightbox.prev"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={() => navLightbox(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white rounded-full p-2 transition-colors hover:opacity-80"
            style={{ background: "rgba(255,255,255,0.15)" }}
            aria-label="Next image"
            data-ocid="gallery.lightbox.next"
          >
            <ChevronRight size={28} />
          </button>

          <div className="max-w-4xl w-full">
            <img
              src={lightbox.src.replace("w=800", "w=1200")}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="text-white text-center mt-4 flex items-center justify-between px-2">
              <div>
                <p className="font-bold">{lightbox.title}</p>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {lightbox.category} · Photo: {lightbox.credit}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={lightbox.src}
                  download
                  className="flex items-center gap-1.5 text-sm text-white px-3 py-2 rounded-full transition-colors hover:opacity-80"
                  style={{ background: "var(--ew-orange)" }}
                  aria-label="Download image"
                  data-ocid="gallery.lightbox.download"
                >
                  <Download size={14} /> Download
                </a>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(lightbox.src)}
                  className="flex items-center gap-1.5 text-sm text-white px-3 py-2 rounded-full transition-colors hover:opacity-80"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                  aria-label="Share image"
                  data-ocid="gallery.lightbox.share"
                >
                  <Share2 size={14} /> Share
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";

const allImages = [
  { src: "/SCHOOL MENTORSHIP/IMG-20221125-WA0003.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_210449.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_174048.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_174046.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_174042.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_173910.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_173837.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_173727.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221020_145042.jpg",  category: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221020_131537.jpg",  category: "School Mentorship" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.18 PM.jpeg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.16 PM.jpeg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.13 PM.jpeg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.12 PM.jpeg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.10 PM.jpeg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/IMG-20221125-WA0022.jpg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/IMG-20221125-WA0005.jpg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/IMG-20221125-WA0006.jpg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/IMG-20221125-WA0008.jpg", category: "Corporate Services" },
  { src: "/CORPORATE SERVICES/IMG-20221125-WA0009.jpg", category: "Corporate Services" },
];

const categories = ["All", "School Mentorship", "Corporate Services"];

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? allImages
    : allImages.filter(img => img.category === activeCategory);

  const prev = () => setLightbox(p => p !== null ? (p === 0 ? filtered.length - 1 : p - 1) : null);
  const next = () => setLightbox(p => p !== null ? (p + 1) % filtered.length : null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* ── Page header ── */}
      <section className="pt-32 pb-16 bg-section-alt">
        <div className="container mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Gallery</span>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-foreground mt-3 mb-4">
            Moments of <span className="text-[#ea5d00]">Transformation</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Capturing the impact of our training sessions, workshops, and speaking engagements
            across various organisations and educational institutions.
          </p>
        </div>
      </section>

      {/* ── Filter tabs + grid ── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto">

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-[#ea5d00] text-white shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:border-[#ea5d00]/50 hover:text-foreground"
                }`}
              >
                {cat}
                <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                  activeCategory === cat ? "bg-white/20" : "bg-muted"
                }`}>
                  {cat === "All" ? allImages.length : allImages.filter(i => i.category === cat).length}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3]"
                onClick={() => setLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={`${image.category} ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="inline-block bg-[#ea5d00] text-white text-xs font-bold px-2 py-1 rounded-full w-fit mb-1">
                    {image.category}
                  </span>
                  <p className="text-white text-xs opacity-80">Click to enlarge</p>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No images in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-section-alt">
        <div className="container mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Work With George</span>
          <h2 className="text-3xl font-extrabold text-foreground mt-3 mb-4">
            Want to see George in action at your next event?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Book George for corporate training, motivational talks, conferences, or personal coaching.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#ea5d00] text-white px-10 py-4 rounded-lg font-bold hover:bg-[#d35400] transition"
          >
            Book George for Your Event →
          </Link>
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button
            onClick={e => { e.stopPropagation(); setLightbox(null); }}
            className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 rounded-full p-2 transition"
          >
            <X size={24} />
          </button>

          {/* Prev */}
          <button
            onClick={e => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next */}
          <button
            onClick={e => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition"
          >
            <ChevronRight size={24} />
          </button>

          {/* Image */}
          <img
            src={filtered[lightbox].src}
            alt={filtered[lightbox].category}
            className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl object-contain"
            onClick={e => e.stopPropagation()}
          />

          {/* Caption */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <span className="bg-[#ea5d00] text-white text-xs font-bold px-3 py-1.5 rounded-full">
              {filtered[lightbox].category}
            </span>
            <span className="text-white/50 text-sm">
              {lightbox + 1} / {filtered.length}
            </span>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default GalleryPage;

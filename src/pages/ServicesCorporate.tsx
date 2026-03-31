import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Building2, CheckCircle2, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const corporateImages = [
  "WhatsApp Image 2023-04-03 at 8.27.18 PM.jpeg",
  "WhatsApp Image 2023-04-03 at 8.27.16 PM.jpeg",
  "WhatsApp Image 2023-04-03 at 8.27.13 PM.jpeg",
  "WhatsApp Image 2023-04-03 at 8.27.12 PM.jpeg",
  "WhatsApp Image 2023-04-03 at 8.27.10 PM.jpeg",
  "IMG-20221125-WA0022.jpg", "IMG-20221125-WA0005.jpg", "IMG-20221125-WA0006.jpg",
  "IMG-20221125-WA0008.jpg", "IMG-20221125-WA0009.jpg", "IMG-20221125-WA0010.jpg",
  "IMG-20221125-WA0011.jpg", "IMG-20221125-WA0012.jpg", "IMG-20221125-WA0013.jpg",
  "IMG-20221125-WA0014.jpg", "IMG-20221125-WA0015.jpg", "IMG-20221125-WA0016.jpg",
  "IMG-20221125-WA0017.jpg", "IMG-20221125-WA0018.jpg", "IMG-20221125-WA0019.jpg",
  "IMG-20221125-WA0020.jpg", "IMG-20221125-WA0021.jpg", "IMG-20221125-WA0003.jpg",
  "IMG-20221125-WA0004.jpg", "IMG-20221125-WA0007.jpg", "IMG_20211217_230018.jpg",
  "IMG_9386.JPG", "IMG_9580.JPG", "IMG_9582.JPG", "IMG_9586.JPG",
  "IMG_9594.JPG", "IMG_9597.JPG", "IMG_9599.JPG", "IMG_9600.JPG",
  "IMG_9671.JPG", "IMG_9669.JPG", "IMG_9653.JPG", "IMG_9636.JPG",
  "IMG_9387.JPG", "IMG_9489.jfif", "IMG_9491.JPG",
  "IMG-20211118-WA0036.jpg", "IMG-20211118-WA0027.jpg", "IMG-20211118-WA0022.jpg",
  "IMG-20211118-WA0020.jpg", "IMG-20211113-WA0036.jpg", "IMG-20211113-WA0033.jpg",
  "IMG-20211113-WA0030.jpg", "DSC_0223.JPG", "DSC_0220.JPG", "DSC_0218.JPG",
  "DSC_0216.JPG", "DSC_0214.JPG", "DSC_0205.JPG", "Dsc_.jpg",
];

const features = [
  "Leadership Development",
  "Team Building Workshops",
  "Strategic Planning Sessions",
  "Performance Management",
  "HR Consulting",
  "Executive Coaching",
];

const ServicesCorporatePage = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const id = setInterval(() => {
      if (el.scrollLeft + el.offsetWidth >= el.scrollWidth) {
        el.scrollTo({ left: 0, behavior: "auto" });
      } else {
        el.scrollLeft += 2;
      }
    }, 20);
    return () => clearInterval(id);
  }, []);

  const prev = () => setLightbox(p => p !== null ? (p === 0 ? corporateImages.length - 1 : p - 1) : null);
  const next = () => setLightbox(p => p !== null ? (p + 1) % corporateImages.length : null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* ── Hero ── */}
      <section className="pt-32 pb-16 bg-section-alt">
        <div className="container mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center mx-auto mb-6">
            <Building2 className="h-8 w-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Services</span>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-foreground mt-3 mb-4">
            Corporate <span className="text-[#ea5d00]">Services</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Empowering organisations through tailored training, strategy, and leadership solutions.
          </p>
        </div>
      </section>

      {/* ── Offerings ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">What's Included</span>
              <h2 className="text-3xl font-extrabold text-foreground mt-3 mb-8">
                Our Corporate Offerings
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 text-[#ea5d00] flex-shrink-0" />
                    <span className="text-foreground font-medium text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 mt-8 bg-[#ea5d00] text-white px-8 py-3.5 rounded-lg font-bold hover:bg-[#d35400] transition text-sm"
              >
                Book a Corporate Session <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Preview images */}
            <div className="grid grid-cols-2 gap-3">
              {corporateImages.slice(0, 4).map((img, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group"
                  onClick={() => setLightbox(i)}
                >
                  <img
                    src={`/CORPORATE SERVICES/${img}`}
                    alt={`Corporate ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Scrolling gallery ── */}
      <section className="py-24 bg-section-alt">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Gallery</span>
              <h2 className="text-3xl font-extrabold text-foreground mt-2">Corporate Services Gallery</h2>
            </div>
            <p className="text-muted-foreground text-sm hidden md:block">Click any image to enlarge</p>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-3 cursor-grab"
            style={{ scrollbarWidth: "thin" }}
          >
            {corporateImages.map((img, i) => (
              <div
                key={img}
                className="flex-shrink-0 w-64 h-44 rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={`/CORPORATE SERVICES/${img}`}
                  alt={`Corporate ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto">
          <div className="bg-[#ea5d00] rounded-2xl p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-2">Ready to Transform Your Organisation?</h2>
              <p className="text-white/80">Contact us to book a corporate training or learn more about our business solutions.</p>
            </div>
            <Link
              to="/contact"
              className="flex-shrink-0 bg-white text-[#ea5d00] font-bold px-10 py-4 rounded-lg hover:bg-white/90 transition"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button onClick={e => { e.stopPropagation(); setLightbox(null); }} className="absolute top-4 right-4 text-white hover:text-gray-300">
            <X size={32} />
          </button>
          <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-3 hover:bg-black/70">
            <ChevronLeft size={24} />
          </button>
          <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-3 hover:bg-black/70">
            <ChevronRight size={24} />
          </button>
          <img
            src={`/CORPORATE SERVICES/${corporateImages[lightbox]}`}
            alt="Corporate Service"
            className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl object-contain"
            onClick={e => e.stopPropagation()}
          />
          <div className="absolute bottom-4 text-white/60 text-sm">
            {lightbox + 1} / {corporateImages.length}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ServicesCorporatePage;

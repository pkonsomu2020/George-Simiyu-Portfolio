import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GraduationCap, CheckCircle2, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const mentorshipImages = [
  "IMG-20221125-WA0003.jpg", "IMG_20221105_210449.jpg", "IMG_20221105_174048.jpg",
  "IMG_20221105_174046.jpg", "IMG_20221105_174042.jpg", "IMG_20221105_173910.jpg",
  "IMG_20221105_173837.jpg", "IMG_20221105_173727.jpg", "IMG_20221020_145042.jpg",
  "IMG_20221020_131537.jpg", "IMG_20221020_131529.jpg", "IMG_20221020_131501.jpg",
  "IMG_20221020_131455.jpg", "IMG_20221020_131421.jpg", "IMG_20221020_131407.jpg",
  "IMG_20221015_120411.jpg", "IMG_20221013_092631.jpg",
  "IMG-20221011-WA0026.jpg", "IMG-20221011-WA0025.jpg", "IMG-20221011-WA0023.jpg",
  "IMG-20221011-WA0022.jpg", "IMG-20221011-WA0019.jpg", "IMG-20221011-WA0018.jpg",
  "IMG-20221011-WA0015.jpg", "IMG-20221011-WA0012.jpg",
  "IMG_20221010_154414.jpg", "IMG_20221010_154122.jpg",
  "IMG_20221009_135045.jpg", "IMG_20221009_134941.jpg", "IMG_20221009_134839.jpg",
  "IMG_20221005_210938.jpg", "IMG_20221005_210701.jpg",
  "IMG-20221005-WA0008.jpg", "IMG-20221005-WA0009.jpg",
  "IMG-20220724-WA0006.jpg", "IMG_20220724_165002.jpg",
  "IMG-20220724-WA0007.jpg", "IMG-20220724-WA0008.jpg", "IMG-20220724-WA0009.jpg",
  "IMG-20220724-WA0001.jpg", "IMG_20211127_191003.jpg", "IMG_20211127_190827.jpg",
  "20211127_164033.jpg", "20211127_164136.jpg", "20211127_164204.jpg", "20211127_164247.jpg",
  "IMG_20210901_165354.jpg", "IMG_20210901_165352.jpg", "IMG_20210901_162046.jpg",
  "IMG_20210901_161724.jpg", "IMG_20210901_161707.jpg",
  "IMG_20210611_171500.jpg", "IMG_20210611_171436.jpg", "IMG_20210611_171317.jpg",
  "IMG_20210611_171228.jpg", "IMG_20210611_171316.jpg",
  "IMG-20210131-WA0034.jpg", "IMG-20210131-WA0026.jpg",
  "IMG-20210131-WA0022.jpg", "IMG-20210131-WA0019.jpg", "29.jpg",
];

const features = [
  "Student Council Training",
  "Academic Excellence Programs",
  "Career Guidance Sessions",
  "Leadership Skills Development",
  "Study Skills Workshops",
  "Motivational Speaking",
];

const ServicesSchoolMentorshipPage = () => {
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

  const prev = () =>
    setLightbox(p => (p !== null ? (p === 0 ? mentorshipImages.length - 1 : p - 1) : null));
  const next = () =>
    setLightbox(p => (p !== null ? (p + 1) % mentorshipImages.length : null));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <section className="pt-32 pb-16 bg-section-alt">
        <div className="container mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center mx-auto mb-6">
            <GraduationCap className="h-8 w-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Services</span>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-foreground mt-3 mb-4">
            School <span className="text-[#ea5d00]">Mentorship</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Unlocking student potential through mentorship, leadership, and academic excellence.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">What's Included</span>
              <h2 className="text-3xl font-extrabold text-foreground mt-3 mb-8">What We Offer</h2>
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
                Book a Mentorship Session <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {mentorshipImages.slice(0, 4).map((img, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group"
                  onClick={() => setLightbox(i)}
                >
                  <img
                    src={`/SCHOOL MENTORSHIP/${img}`}
                    alt={`Mentorship ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-section-alt">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Gallery</span>
              <h2 className="text-3xl font-extrabold text-foreground mt-2">School Mentorship Gallery</h2>
            </div>
            <p className="text-muted-foreground text-sm hidden md:block">Click any image to enlarge</p>
          </div>
          <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-3" style={{ scrollbarWidth: "thin" }}>
            {mentorshipImages.map((img, i) => (
              <div
                key={img}
                className="flex-shrink-0 w-64 h-44 rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={`/SCHOOL MENTORSHIP/${img}`}
                  alt={`Mentorship ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto">
          <div className="bg-[#ea5d00] rounded-2xl p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-2">Ready to Inspire Your Students?</h2>
              <p className="text-white/80">Contact us to book a mentorship program or learn more about our school offerings.</p>
            </div>
            <Link to="/contact" className="flex-shrink-0 bg-white text-[#ea5d00] font-bold px-10 py-4 rounded-lg hover:bg-white/90 transition">
              Contact Us →
            </Link>
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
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
            src={`/SCHOOL MENTORSHIP/${mentorshipImages[lightbox]}`}
            alt="School Mentorship"
            className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl object-contain"
            onClick={e => e.stopPropagation()}
          />
          <div className="absolute bottom-4 text-white/60 text-sm">
            {lightbox + 1} / {mentorshipImages.length}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ServicesSchoolMentorshipPage;

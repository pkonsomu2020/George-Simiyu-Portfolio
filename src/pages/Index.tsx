import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";

/* ── Gallery Preview ─────────────────────────────────────── */
const galleryPreview = [
  { src: "/SCHOOL MENTORSHIP/IMG-20221125-WA0003.jpg",                         label: "School Mentorship" },
  { src: "/SCHOOL MENTORSHIP/IMG_20221105_210449.jpg",                         label: "School Mentorship" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.18 PM.jpeg",  label: "Corporate Training" },
  { src: "/CORPORATE SERVICES/WhatsApp Image 2023-04-03 at 8.27.16 PM.jpeg",  label: "Corporate Training" },
];

const GallerySummary = () => (
  <section id="gallery-summary" className="py-32 bg-section-alt">
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Gallery</span>
          <h2 className="text-4xl font-extrabold mt-2 text-foreground">
            Moments of <span className="text-[#ea5d00]">Transformation</span>
          </h2>
        </div>
        <Link
          to="/gallery"
          className="flex-shrink-0 border border-[#ea5d00] text-[#ea5d00] px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#ea5d00] hover:text-white transition"
        >
          View Full Gallery →
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {galleryPreview.map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
            <img
              src={img.src}
              alt={img.label}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white text-xs font-semibold">{img.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Books Preview ───────────────────────────────────────── */
const books = [
  { title: "Dream, Dare, Do",              image: "/INSPIRED E-BOOKS/E-BOOK 1.jpeg", price: "$13.17" },
  { title: "Believe, Begin Become",        image: "/INSPIRED E-BOOKS/E-BOOK 2.jpeg", price: "$13.17" },
  { title: "Golden Strategies",            image: "/INSPIRED E-BOOKS/E-BOOK 3.jpeg", price: "$13.17" },
  { title: "From Resolution To Execution", image: "/INSPIRED E-BOOKS/E-BOOK 4.jpeg", price: "$13.17" },
];

const BooksSummary = () => (
  <section id="books-summary" className="py-32 bg-background">
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Books</span>
          <h2 className="text-4xl font-extrabold mt-2 text-foreground">
            International <span className="text-[#ea5d00]">Bestsellers</span>
          </h2>
        </div>
        <Link
          to="/books"
          className="flex-shrink-0 border border-[#ea5d00] text-[#ea5d00] px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#ea5d00] hover:text-white transition"
        >
          View All Books →
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {books.map((book, i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all group"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="font-bold text-sm text-foreground leading-snug">{book.title}</p>
              <p className="text-[#ea5d00] font-bold text-sm mt-1">{book.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Contact CTA ─────────────────────────────────────────── */
const ContactCTA = () => (
  <section className="py-32 bg-section-alt">
    <div className="container mx-auto text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Get In Touch</span>
      <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mt-4 mb-6">
        Ready to Start Your<br />
        <span className="text-[#ea5d00]">Transformation Journey?</span>
      </h2>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
        Book George for corporate training, motivational talks, conferences, or personal coaching.
      </p>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 bg-[#ea5d00] text-white px-10 py-4 rounded-lg font-bold hover:bg-[#d35400] transition text-base"
      >
        Contact George →
      </Link>
    </div>
  </section>
);

/* ── Page ────────────────────────────────────────────────── */
const Index = () => (
  <div className="min-h-screen">
    <Header />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <GallerySummary />
    <BooksSummary />
    <ContactCTA />
    <Footer />
  </div>
);

export default Index;

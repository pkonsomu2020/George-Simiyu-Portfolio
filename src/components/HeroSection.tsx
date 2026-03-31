import { ArrowRight } from "lucide-react";
import simiyuHero from "@/assets/simiyu-hero.jpeg";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const heroImages = [
  { src: simiyuHero,                    alt: "George Simiyu - Professional Speaker" },
  { src: "/Simiyu_HERO IMG.jpeg",       alt: "George Simiyu - Corporate Trainer" },
  { src: "/Simiyu_HERO 2 IMG.jpeg",     alt: "George Simiyu - HR Expert" },
  { src: "/Simiyu_HERO 3 IMG.jpeg",     alt: "George Simiyu - Motivational Speaker" },
];

const stats = [
  { value: "500+", label: "Corporate Events" },
  { value: "10+",  label: "Books Published" },
  { value: "15+",  label: "Years Experience" },
  { value: "50K+", label: "Lives Impacted" },
];

export const HeroSection = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(p => (p + 1) % heroImages.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-background"
    >
      {/* Subtle orange glow — visible in both modes */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-[0.07] dark:opacity-[0.12]"
        style={{
          background: "radial-gradient(circle, #ea5d00 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="container mx-auto pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: copy ── */}
          <div className="space-y-8">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00] border border-[#ea5d00]/40 px-3 py-1 rounded-full">
              Personal Coach &amp; Mentor
            </span>

            <div>
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-none text-foreground mb-4">
                GEORGE<br />
                <span className="text-[#ea5d00]">SIMIYU</span>
              </h1>
              <p className="text-xl text-muted-foreground font-light tracking-wide">
                Author · Professional Speaker · HR Expert
              </p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Transforming lives through inspirational speaking, corporate training,
              and personal development. Helping individuals and organisations reach
              their full potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#ea5d00] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#d35400] transition text-sm"
              >
                Book a Session <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-4 rounded-lg font-semibold hover:bg-muted transition text-sm"
              >
                Learn More
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4 pt-4 border-t border-border">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl lg:text-3xl font-extrabold text-[#ea5d00]">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: image carousel ── */}
          <div className="relative">
            {/* Glow ring */}
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none opacity-20 dark:opacity-30"
              style={{
                background: "radial-gradient(circle at center, #ea5d00 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              {heroImages.map((img, i) => (
                <img
                  key={i}
                  src={img.src}
                  alt={img.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    i === idx ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}

              {/* Quote overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white/90 text-sm italic leading-relaxed">
                  "One of the signs of maturity and growth is your ability to see
                  what's wrong with YOU and to work on getting better."
                </p>
                <p className="text-[#ea5d00] text-xs mt-2 font-semibold">— Quote of the Week</p>
              </div>
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {heroImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === idx ? "bg-[#ea5d00] w-6" : "bg-border w-2"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

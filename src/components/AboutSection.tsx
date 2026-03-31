import { Award, Users, BookOpen, Mic } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  { icon: <Mic className="h-6 w-6" />,      title: "Professional Speaker",  desc: "Renowned corporate trainer and emcee, locally and internationally." },
  { icon: <Award className="h-6 w-6" />,    title: "HR Expert (CHRP-K)",    desc: "Certified Human Resource Professional with deep expertise." },
  { icon: <Users className="h-6 w-6" />,    title: "Business Strategist",   desc: "Founder of INSPIRED-TALKS.inc, transforming organisations worldwide." },
  { icon: <BookOpen className="h-6 w-6" />, title: "International Author",  desc: "Published author of international bestsellers in personal development." },
];

export const AboutSection = () => (
  <section id="about" className="py-32 bg-section-alt">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-20 items-center">

        {/* Image */}
        <div className="relative">
          <div
            className="absolute -inset-4 rounded-3xl pointer-events-none opacity-10"
            style={{ background: "radial-gradient(circle, #ea5d00, transparent 70%)" }}
          />
          <img
            src="/Simiyu_HERO IMG.jpeg"
            alt="George Simiyu"
            className="relative w-full rounded-2xl shadow-2xl object-cover aspect-[4/5]"
          />
          {/* Floating badge */}
          <div className="absolute -bottom-6 -right-6 bg-[#ea5d00] text-white rounded-2xl p-5 shadow-xl">
            <div className="text-3xl font-extrabold">15+</div>
            <div className="text-xs font-semibold opacity-90 mt-1">Years of<br />Excellence</div>
          </div>
        </div>

        {/* Copy */}
        <div className="space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">About Me</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold mt-3 leading-tight text-foreground">
              Transforming Lives<br />Through{" "}
              <span className="text-[#ea5d00]">Inspiration</span>
            </h2>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed">
            George Simiyu is a professional speaker, author, and the most sought-after
            corporate trainer and emcee both locally and internationally. Founder of{" "}
            <strong className="text-foreground">INSPIRED-TALKS.inc</strong> — specialising
            in corporate training, school mentorship, life coaching, and personal development.
          </p>

          {/* 4 highlight cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover:border-[#ea5d00]/40 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center flex-shrink-0">
                  {h.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">{h.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 rounded-lg font-semibold hover:bg-[#ea5d00] hover:text-white transition text-sm"
          >
            Read Full Bio →
          </Link>
        </div>
      </div>
    </div>
  </section>
);

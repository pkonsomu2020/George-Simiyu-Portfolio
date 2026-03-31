import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Award, Users, BookOpen, Mic, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  { icon: <Mic className="h-6 w-6" />,      title: "Professional Speaker",  desc: "Renowned corporate trainer and emcee both locally and internationally." },
  { icon: <Award className="h-6 w-6" />,    title: "HR Expert (CHRP-K)",    desc: "Certified Human Resource Professional with extensive expertise." },
  { icon: <Users className="h-6 w-6" />,    title: "Business Strategist",   desc: "Founder of INSPIRED-TALKS.inc, transforming organizations worldwide." },
  { icon: <BookOpen className="h-6 w-6" />, title: "International Author",  desc: "Published author of international bestsellers in personal development." },
];

const achievements = [
  "Certified Professional Trainer",
  "Frequent TV & Radio Contributor",
  "Seasoned HR Management Lecturer",
  "Corporate Training Specialist",
  "Life Coaching Expert",
  "Academic Mentorship Leader",
];

const stats = [
  { value: "500+", label: "Corporate Events" },
  { value: "10+",  label: "Books Published" },
  { value: "15+",  label: "Years Experience" },
  { value: "50K+", label: "Lives Impacted" },
];

const AboutMePage = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Header />

    {/* ── Hero banner ── */}
    <section className="pt-32 pb-20 bg-section-alt">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="relative order-2 lg:order-1">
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
          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">About Me</span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-foreground leading-tight">
              George<br /><span className="text-[#ea5d00]">Simiyu</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              George Simiyu is a professional speaker, author, and the most sought-after
              corporate trainer and emcee both locally and internationally. He is a business
              strategist and HR expert (CHRP-K), and the founder of{" "}
              <strong className="text-foreground">INSPIRED-TALKS.inc</strong>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              His company specialises in corporate training, school academic mentorship programs,
              life coaching, and personal development. He is a frequent contributor to personal
              development programs on TV and radio, a seasoned lecturer of Human Resource
              Management, and a certified professional trainer.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 pt-4 border-t border-border">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-extrabold text-[#ea5d00]">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Highlights ── */}
    <section className="py-24 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Expertise</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mt-3">
            What I Bring to the Table
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:border-[#ea5d00]/40 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center mx-auto mb-4">
                {h.icon}
              </div>
              <h3 className="font-bold text-foreground mb-2">{h.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Bio + Achievements ── */}
    <section className="py-24 bg-section-alt">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Mission */}
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Mission</span>
            <h2 className="text-3xl font-extrabold text-foreground">
              Transforming Lives Through Inspired Leadership
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              George's mission is to inspire, educate, and empower individuals and organisations
              to achieve their highest potential through transformative learning experiences.
              Every engagement is designed to create lasting change — not just in the room,
              but in the lives of every participant.
            </p>
            <blockquote className="border-l-4 border-[#ea5d00] pl-5 py-2">
              <p className="text-foreground italic text-lg leading-relaxed">
                "One of the signs of maturity and growth is your ability to see what's wrong
                with YOU and to work on getting better."
              </p>
              <footer className="text-[#ea5d00] text-sm font-semibold mt-2">— George Simiyu</footer>
            </blockquote>
          </div>

          {/* Achievements */}
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Achievements</span>
            <h2 className="text-3xl font-extrabold text-foreground">
              Professional Credentials
            </h2>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <div key={i} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 text-[#ea5d00] flex-shrink-0" />
                  <span className="text-foreground font-medium text-sm">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="py-24 bg-background">
      <div className="container mx-auto text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Let's Connect</span>
        <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mt-3 mb-4">
          Ready to Work Together?
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
          Contact George for speaking engagements, mentorship, or collaboration opportunities.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-[#ea5d00] text-white px-10 py-4 rounded-lg font-bold hover:bg-[#d35400] transition"
        >
          Contact Me <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>

    <Footer />
  </div>
);

export default AboutMePage;

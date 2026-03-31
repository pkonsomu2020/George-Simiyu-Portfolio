import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Building2, GraduationCap, Users, Lightbulb, Target, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const mainServices = [
  {
    icon: <Building2 className="h-8 w-8" />,
    title: "Corporate Services",
    desc: "Comprehensive corporate training, business strategy consulting, and organisational development programs.",
    features: ["Leadership Development", "Team Building Workshops", "Strategic Planning", "Executive Coaching"],
    link: "/services-corporate-services",
    hasPage: true,
  },
  {
    icon: <GraduationCap className="h-8 w-8" />,
    title: "School Mentorship",
    desc: "Academic mentorship and student development programs designed to unlock student potential.",
    features: ["Student Council Training", "Academic Excellence", "Career Guidance", "Motivational Speaking"],
    link: "/services-school-mentorship-programmes",
    hasPage: true,
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Personal Development",
    desc: "Life coaching and personal growth programs to help individuals achieve their goals.",
    features: ["One-on-One Coaching", "Goal Setting", "Communication Skills", "Personal Branding"],
    link: "/contact",
    hasPage: false,
  },
];

const additionalServices = [
  { icon: <Lightbulb className="h-6 w-6" />,  title: "Keynote Speaking",     desc: "Inspiring presentations for conferences, seminars, and corporate events." },
  { icon: <Target className="h-6 w-6" />,     title: "Business Strategy",    desc: "Strategic planning and business development consulting services." },
  { icon: <TrendingUp className="h-6 w-6" />, title: "Performance Coaching", desc: "Individual and team performance enhancement programs." },
];

const ServicesPage = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Header />

    {/* ── Page header ── */}
    <section className="pt-32 pb-16 bg-section-alt">
      <div className="container mx-auto text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">What I Offer</span>
        <h1 className="text-4xl lg:text-6xl font-extrabold text-foreground mt-3 mb-4">
          Our <span className="text-[#ea5d00]">Services</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Explore a range of professional services designed to inspire, empower, and transform
          individuals and organisations.
        </p>
      </div>
    </section>

    {/* ── Main 3 services ── */}
    <section className="py-24 bg-background">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {mainServices.map((s, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-[#ea5d00]/40 hover:-translate-y-1 transition-all group"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              {/* Card top accent */}
              <div className="h-1 bg-[#ea5d00]" />

              <div className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center mb-6">
                  {s.icon}
                </div>
                <h2 className="text-xl font-extrabold text-foreground mb-3">{s.title}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>

                {/* Feature list */}
                <ul className="space-y-2 mb-8">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ea5d00] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to={s.link}
                  className="inline-flex items-center gap-1 text-[#ea5d00] text-sm font-bold group-hover:gap-2 transition-all"
                >
                  {s.hasPage ? "Explore Service" : "Get in Touch"} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Additional services ── */}
    <section className="py-24 bg-section-alt">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">Also Available</span>
          <h2 className="text-3xl font-extrabold text-foreground mt-3">Additional Expertise</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {additionalServices.map((s, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 hover:border-[#ea5d00]/40 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center flex-shrink-0">
                {s.icon}
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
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
            <h2 className="text-3xl font-extrabold text-white mb-2">Ready to get started?</h2>
            <p className="text-white/80">Book George for your next event, training, or coaching session.</p>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 bg-white text-[#ea5d00] font-bold px-10 py-4 rounded-lg hover:bg-white/90 transition"
          >
            Book a Consultation →
          </Link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default ServicesPage;

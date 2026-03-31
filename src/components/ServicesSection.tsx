import { Building2, GraduationCap, Users, Lightbulb, Target, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const mainServices = [
  {
    icon: <Building2 className="h-7 w-7" />,
    title: "Corporate Services",
    desc: "Leadership development, team building, strategic planning, HR consulting, and executive coaching for organisations.",
    link: "/services-corporate-services",
  },
  {
    icon: <GraduationCap className="h-7 w-7" />,
    title: "School Mentorship",
    desc: "Student council training, academic excellence programs, career guidance, and motivational speaking for schools.",
    link: "/services-school-mentorship-programmes",
  },
  {
    icon: <Users className="h-7 w-7" />,
    title: "Personal Development",
    desc: "One-on-one life coaching, goal setting, communication skills, self-confidence building, and personal branding.",
    link: "/contact",
  },
];

const extras = [
  { icon: <Lightbulb className="h-5 w-5" />,  title: "Keynote Speaking",     desc: "Inspiring addresses for conferences and events" },
  { icon: <Target className="h-5 w-5" />,     title: "Strategic Planning",   desc: "Organisational strategy development and implementation" },
  { icon: <TrendingUp className="h-5 w-5" />, title: "Performance Coaching", desc: "Individual and team performance enhancement" },
];

export const ServicesSection = () => (
  <section id="services" className="py-32 bg-background">
    <div className="container mx-auto">

      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea5d00]">What I Offer</span>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mt-3 mb-4">
          Services Built to <span className="text-[#ea5d00]">Empower</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          From boardrooms to classrooms — tailored programs that unlock potential at every level.
        </p>
      </div>

      {/* 3 main cards */}
      <div className="grid lg:grid-cols-3 gap-6 mb-12">
        {mainServices.map((s, i) => (
          <div
            key={i}
            className="group relative rounded-2xl p-8 border border-border bg-card hover:border-[#ea5d00]/50 hover:-translate-y-1 transition-all"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="w-12 h-12 rounded-xl bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center mb-6">
              {s.icon}
            </div>
            <h3 className="text-foreground font-bold text-xl mb-3">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
            <Link
              to={s.link}
              className="inline-flex items-center gap-1 text-[#ea5d00] text-sm font-semibold group-hover:gap-2 transition-all"
            >
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* 3 extra services */}
      <div className="rounded-2xl p-8 grid md:grid-cols-3 gap-6 mb-12 border border-border bg-section-alt">
        {extras.map((e, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#ea5d00]/10 text-[#ea5d00] flex items-center justify-center flex-shrink-0">
              {e.icon}
            </div>
            <div>
              <h4 className="text-foreground font-semibold text-sm">{e.title}</h4>
              <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{e.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA banner */}
      <div className="rounded-2xl p-10 flex flex-col lg:flex-row items-center justify-between gap-6 bg-[#ea5d00]">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1">Ready to transform your organisation?</h3>
          <p className="text-white/80 text-sm">Book George for training, keynotes, coaching, or mentorship.</p>
        </div>
        <Link
          to="/contact"
          className="flex-shrink-0 bg-white text-[#ea5d00] font-bold px-8 py-3.5 rounded-lg hover:bg-white/90 transition text-sm"
        >
          Book a Consultation →
        </Link>
      </div>
    </div>
  </section>
);

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mail, Phone, MapPin, Calendar, Clock } from "lucide-react";
import { useState } from "react";

const services = [
  "Corporate Training",
  "School Mentorship",
  "Keynote Speaking",
  "Business Strategy",
  "Performance Coaching",
  "Personal Development"
];

const ContactPage = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    service: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const apiUrl = import.meta.env.VITE_API_URL
        ? `${import.meta.env.VITE_API_URL}/api/contact`
        : "/api/contact";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message);
        setForm({
          fullName: "",
          email: "",
          phone: "",
          organization: "",
          service: "",
          message: "",
        });
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Network error.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-muted/30 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#ea5d00' }}>
              Let's Start <span className="text-gradient">Your</span> Transformation Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to book George for your next corporate training, motivational talk, conference, or personal coaching session? Get in touch today.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* Form Section */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-2">Send a Message</h3>
              <p className="text-muted-foreground mb-6">Fill out the form below and George will get back to you within 24 hours.</p>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name *</label>
                  <input name="fullName" type="text" placeholder="Your full name" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ea5d00]" required value={form.fullName} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email Address *</label>
                  <input name="email" type="email" placeholder="your.email@example.com" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ea5d00]" required value={form.email} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone Number</label>
                  <input name="phone" type="tel" placeholder="+254 700 000 000" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ea5d00]" value={form.phone} onChange={handleChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Organization</label>
                  <input name="organization" type="text" placeholder="Your company or school" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ea5d00]" value={form.organization} onChange={handleChange} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Service Interested In</label>
                  <select name="service" value={form.service} onChange={handleChange} className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ea5d00]">
                    <option value="">Select a service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Message *</label>
                  <textarea name="message" placeholder="Tell us about your event, goals, and how George can help..." className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ea5d00]" rows={5} required value={form.message} onChange={handleChange} />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="w-full bg-[#18181b] text-white py-2 rounded font-semibold hover:bg-[#ea5d00] hover:text-white transition flex items-center justify-center gap-2" disabled={loading}>
                    <span className="material-icons">{loading ? "Sending..." : "Send Message"}</span>
                  </button>
                </div>
                {success && <div className="md:col-span-2 text-green-600 text-center font-medium">{success}</div>}
                {error && <div className="md:col-span-2 text-red-600 text-center font-medium">{error}</div>}
              </form>
            </div>
            {/* Info Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h4 className="text-lg font-bold mb-4">Get in Touch</h4>
                <div className="flex items-center gap-3 mb-3">
                  <Mail className="h-5 w-5 text-[#ea5d00]" />
                  <span className="text-sm">info@georgesimiyu.com</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="h-5 w-5 text-[#ea5d00]" />
                  <span className="text-sm">+254 721 375 372</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#ea5d00]" />
                  <span className="text-sm">Nairobi, Kenya</span>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h4 className="text-lg font-bold mb-4">Quick Information</h4>
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="h-5 w-5 text-[#ea5d00]" />
                  <span className="text-sm font-medium">Booking Lead Time</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3 ml-8">2-4 weeks advance notice preferred</p>
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="h-5 w-5 text-[#ea5d00]" />
                  <span className="text-sm font-medium">Response Time</span>
                </div>
                <p className="text-sm text-muted-foreground ml-8">Within 24 hours on business days</p>
              </div>
              <div className="bg-[#fff7f0] rounded-2xl p-6 text-center">
                <p className="italic text-muted-foreground mb-2">
                  "One of the signs of maturity and growth is your ability to see what's wrong with YOU and to work on getting better."
                </p>
                <span className="text-[#ea5d00] font-semibold">— George Simiyu</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage; 

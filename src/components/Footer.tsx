import { Mail, Phone, MapPin, BookOpen, Users, Building2 } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    { name: "Corporate Training", id: "services" },
    { name: "School Mentorship", id: "services" },
    { name: "Keynote Speaking", id: "services" },
    { name: "Life Coaching", id: "services" },
    { name: "Business Strategy", id: "services" }
  ];

  const quickLinks = [
    { name: "About Me", id: "about" },
    { name: "Services", id: "services" },
    { name: "Gallery", id: "gallery" },
    { name: "My Books", id: "books" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">INSPIRED TALKS</h3>
              <p className="text-primary-foreground/80 text-sm">
                George Simiyu - Professional Speaker, Author & HR Expert
              </p>
            </div>
            
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Transforming lives through inspirational speaking, corporate training, 
              and personal development programs across Kenya and internationally.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4" />
                <span className="text-sm">info@georgesimiyu.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+254 721 375 372</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(service.id)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Expertise</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Building2 className="h-5 w-5 text-primary-foreground/60 mt-0.5" />
                <div>
                  <h5 className="font-medium text-sm">Corporate Training</h5>
                  <p className="text-primary-foreground/70 text-xs">
                    Leadership development and team building
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Users className="h-5 w-5 text-primary-foreground/60 mt-0.5" />
                <div>
                  <h5 className="font-medium text-sm">Mentorship</h5>
                  <p className="text-primary-foreground/70 text-xs">
                    Academic and professional guidance
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <BookOpen className="h-5 w-5 text-primary-foreground/60 mt-0.5" />
                <div>
                  <h5 className="font-medium text-sm">Author</h5>
                  <p className="text-primary-foreground/70 text-xs">
                    International bestselling books
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-primary-foreground/70 text-sm">
                © {currentYear} George Simiyu - INSPIRED TALKS. All rights reserved.
              </p>
              <p className="text-primary-foreground/60 text-xs mt-1">
                CHRP-K | Professional Speaker | International Author
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-primary-foreground/80 text-sm font-medium">
                "Transforming lives through inspired leadership"
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

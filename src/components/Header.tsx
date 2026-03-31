import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Helper to check if a path is active
  const isActive = (path: string | string[]) => {
    if (Array.isArray(path)) {
      return path.some((p) => location.pathname.startsWith(p));
    }
    return location.pathname === path;
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img
                src="/GEORGE SIMIYU LOGO.jpeg"
                alt="George Simiyu Logo"
                className="h-12 w-auto rounded shadow-md"
                style={{ maxHeight: 48 }}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-foreground hover:text-accent transition-colors rounded-md px-3 py-1.5 ${isActive("/") ? "bg-[#ea5d00] text-white" : ""}`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-foreground hover:text-primary transition-colors rounded-md px-3 py-1.5 ${isActive("/about") ? "bg-[#ea5d00] text-white" : ""}`}
            >
              About Me
            </Link>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className={`${isActive(["/services", "/services-corporate-services", "/services-school-mentorship-programmes"]) ? "bg-[#ea5d00] text-white" : ""}`}>Services</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[400px]">
                      <NavigationMenuLink asChild>
                        <Link
                          to="/services"
                          className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground ${isActive("/services") ? "bg-[#ea5d00] text-white" : ""}`}
                        >
                          <div className="text-sm font-medium leading-none">All Services</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Complete overview of all services offered
                          </p>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          to="/services-corporate-services"
                          className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground ${isActive("/services-corporate-services") ? "bg-[#ea5d00] text-white" : ""}`}
                        >
                          <div className="text-sm font-medium leading-none">Corporate Services</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Training, coaching, and business strategy
                          </p>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          to="/services-school-mentorship-programmes"
                          className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground ${isActive("/services-school-mentorship-programmes") ? "bg-[#ea5d00] text-white" : ""}`}
                        >
                          <div className="text-sm font-medium leading-none">School Mentorship</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Academic mentorship and student development
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Link to="/gallery" className={`text-foreground hover:text-accent transition-colors rounded-md px-3 py-1.5 ${isActive("/gallery") ? "bg-[#ea5d00] text-white" : ""}`}>
              Gallery
            </Link>
            <Link to="/books" className={`text-foreground hover:text-primary transition-colors rounded-md px-3 py-1.5 ${isActive("/books") ? "bg-[#ea5d00] text-white" : ""}`}>
              My Books
            </Link>
            <Link
              to="/contact"
              className={`text-foreground hover:text-primary transition-colors rounded-md px-3 py-1.5 ${isActive("/contact") ? "bg-[#ea5d00] text-white" : ""}`}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/about") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Me
              </Link>
              <Link
                to="/services"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/services") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                All Services
              </Link>
              <Link
                to="/services-corporate-services"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/services-corporate-services") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Corporate Services
              </Link>
              <Link
                to="/services-school-mentorship-programmes"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/services-school-mentorship-programmes") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                School Mentorship
              </Link>
              <Link
                to="/gallery"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/gallery") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link
                to="/books"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/books") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                My Books
              </Link>
              <Link
                to="/contact"
                className={`text-left text-foreground hover:text-primary transition-colors py-2 rounded-md px-2 ${isActive("/contact") ? "bg-[#ea5d00] text-white" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

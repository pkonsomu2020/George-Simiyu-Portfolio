import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Gallery from "./pages/Gallery";
import Books from "./pages/Books";
import Services from "./pages/Services";
import ServicesSchoolMentorship from "./pages/ServicesSchoolMentorship";
import ServicesCorporate from "./pages/ServicesCorporate";
import AboutMePage from "./pages/AboutMe";
import ContactPage from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutMePage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/books" element={<Books />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services-school-mentorship-programmes" element={<ServicesSchoolMentorship />} />
            <Route path="/services-corporate-services" element={<ServicesCorporate />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;


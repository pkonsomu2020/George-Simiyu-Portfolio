import { useState } from "react";
import { Mail, Phone, MapPin, Send, Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    service: "",
    message: ""
  });
  
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, and message are required.",
        variant: "destructive"
      });
      return;
    }

    // In a real implementation, this would send the form data to a server
    console.log("Form submitted:", formData);
    
    toast({
      title: "Message sent successfully!",
      description: "Thank you for your inquiry. George will get back to you within 24 hours.",
    });
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      organization: "",
      service: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: "george@inspiredtalks.co.ke",
      action: "mailto:george@inspiredtalks.co.ke"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: "+254 722 123 456",
      action: "tel:+254722123456"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      details: "Nairobi, Kenya",
      action: ""
    }
  ];

  const quickInfo = [
    {
      icon: <Calendar className="h-5 w-5" />,
      title: "Booking Lead Time",
      detail: "2-4 weeks advance notice preferred"
    },
    {
      icon: <Clock className="h-5 w-5" />,
      title: "Response Time",
      detail: "Within 24 hours on business days"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30 animate-fade-in">
      <div className="container mx-auto max-w-6xl animate-fade-in">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">Contact</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#ea5d00' }}>
            Let's Start Your
            <span className="text-gradient"> Transformation Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to book George for your next corporate training, motivational talk, conference, 
            or personal coaching session? Get in touch today.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl">Send a Message</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and George will get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+254 700 000 000"
                      />
                    </div>
                    <div>
                      <label htmlFor="organization" className="block text-sm font-medium mb-2">
                        Organization
                      </label>
                      <Input
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        placeholder="Your company or school"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select a service</option>
                      <option value="keynote">Keynote Speaking</option>
                      <option value="corporate-training">Corporate Training</option>
                      <option value="school-mentorship">School Mentorship</option>
                      <option value="life-coaching">Life Coaching</option>
                      <option value="business-strategy">Business Strategy</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your event, goals, and how George can help..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info & Quick Details */}
          <div className="space-y-8">
            {/* Contact Information */}
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-xl">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{info.title}</h4>
                      {info.action ? (
                        <a 
                          href={info.action}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.details}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Information */}
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle>Quick Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {quickInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="text-secondary mt-1">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{info.title}</h4>
                      <p className="text-sm text-muted-foreground">{info.detail}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quote */}
            <Card className="border-0 shadow-card bg-accent/5 border-accent/20">
              <CardContent className="pt-6">
                <blockquote className="italic text-center">
                  <p className="text-muted-foreground mb-4">
                    "One of the signs of maturity and growth is your ability to see what's wrong with YOU and to work on getting better."
                  </p>
                  <footer className="text-sm font-semibold text-accent">
                    — George Simiyu
                  </footer>
                </blockquote>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

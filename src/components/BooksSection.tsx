import { BookOpen, Star, ExternalLink, ShoppingCart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const BooksSection = () => {
  const books = [
    {
      title: "Leadership Excellence",
      subtitle: "Transforming Organizations Through Effective Leadership",
      description: "A comprehensive guide to developing leadership skills that drive organizational success and inspire teams to achieve their highest potential.",
      category: "Leadership",
      rating: 4.8,
      reviews: 127,
      cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      status: "International Bestseller"
    },
    {
      title: "The Growth Mindset",
      subtitle: "Unlocking Your Personal and Professional Potential",
      description: "Discover the strategies and mindsets that successful people use to overcome challenges and achieve extraordinary results in all areas of life.",
      category: "Personal Development",
      rating: 4.9,
      reviews: 203,
      cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      status: "New Release"
    },
    {
      title: "Corporate Culture Revolution",
      subtitle: "Building High-Performance Teams in the Modern Workplace",
      description: "Learn how to create and maintain a positive corporate culture that attracts top talent and drives sustainable business growth.",
      category: "Business Strategy",
      rating: 4.7,
      reviews: 156,
      cover: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      status: "Bestseller"
    },
    {
      title: "Student Success Blueprint",
      subtitle: "Academic Excellence Through Strategic Learning",
      description: "A practical guide for students, educators, and parents on developing effective study habits and achieving academic excellence.",
      category: "Education",
      rating: 4.6,
      reviews: 89,
      cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      status: "Popular Choice"
    }
  ];

  const handlePurchase = (bookTitle: string) => {
    // In a real implementation, this would handle the purchase process
    console.log(`Purchase requested for: ${bookTitle}`);
    // For now, scroll to contact section
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="books" className="py-20">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">My Books</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#ea5d00' }}>
            International
            <span className="text-gradient"> Bestsellers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover transformative insights through George's collection of internationally 
            acclaimed books on leadership, personal development, and organizational excellence.
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
          {books.map((book, index) => (
            <Card key={index} className="hover-lift border-0 shadow-card group">
              <div className="relative">
                <div className="aspect-[3/4] overflow-hidden rounded-t-xl">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                
                {/* Status Badge */}
                <Badge 
                  variant={book.status === "International Bestseller" ? "default" : "secondary"}
                  className="absolute top-4 left-4"
                >
                  {book.status}
                </Badge>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className={`h-4 w-4 ${index % 2 === 0 ? 'text-accent' : 'text-primary'}`} />
                  <span className="text-sm text-muted-foreground">{book.category}</span>
                </div>
                <CardTitle className="text-xl leading-tight">{book.title}</CardTitle>
                <p className={`text-sm font-medium ${index % 2 === 0 ? 'text-accent' : 'text-primary'}`}>{book.subtitle}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {book.description}
                </p>
                
                {/* Rating */}
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(book.rating) 
                            ? "fill-yellow-400 text-yellow-400" 
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{book.rating}</span>
                  <span className="text-sm text-muted-foreground">({book.reviews} reviews)</span>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm" 
                    className={`flex-1 ${index % 2 === 0 ? 'bg-accent hover:bg-accent/90' : 'bg-primary hover:bg-primary/90'}`}
                    onClick={() => handlePurchase(book.title)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Purchase
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Author Bio */}
        <div className="bg-gradient-accent rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              About the Author
            </h3>
            <p className="text-white/90 text-lg leading-relaxed mb-8">
              George Simiyu brings decades of experience in leadership development, 
              corporate training, and personal coaching to his writing. His books have 
              transformed thousands of lives and organizations worldwide, making complex 
              concepts accessible and actionable for readers at all levels.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">10+</div>
                <div className="text-white/80">Published Books</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">50K+</div>
                <div className="text-white/80">Copies Sold</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">4.8</div>
                <div className="text-white/80">Average Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto bg-muted/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-6">
              Get notified about new book releases, exclusive content, and special offers.
            </p>
            <Button 
              size="lg"
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Subscribe to Newsletter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

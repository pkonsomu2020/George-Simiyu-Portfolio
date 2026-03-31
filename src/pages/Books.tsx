import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const books = [
  {
    title: "Dream, Dare, Do",
    image: "/INSPIRED E-BOOKS/E-BOOK 1.jpeg",
    price: "$13.17"
  },
  {
    title: "Believe, Begin Become",
    image: "/INSPIRED E-BOOKS/E-BOOK 2.jpeg",
    price: "$13.17"
  },
  {
    title: "Golden Strategies for Academic Excellence",
    image: "/INSPIRED E-BOOKS/E-BOOK 3.jpeg",
    price: "$13.17"
  },
  {
    title: "From Resolution To Execution",
    image: "/INSPIRED E-BOOKS/E-BOOK 4.jpeg",
    price: "$13.17"
  },
  {
    title: "Job Seeking Skills Handbook",
    image: "/INSPIRED E-BOOKS/E-BOOK 5.jpeg",
    price: "$13.17"
  }
];

const BooksPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section id="books" className="py-20 bg-muted/30 min-h-screen animate-fade-in">
          <div className="container mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#ea5d00' }}>
                My Books
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore George Simiyu's collection of inspired e-books.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center animate-fade-in">
              {books.map((book, idx) => (
                <Card key={idx} className="w-full max-w-xs bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center">
                  <img src={book.image} alt={book.title} className="w-full h-72 object-cover mb-4" />
                  <CardContent className="w-full text-center">
                    <div className="font-semibold text-lg text-gray-900 mb-1 truncate" title={book.title}>{book.title}</div>
                    <div className="text-[#ea5d00] font-bold text-base mb-2">{book.price}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BooksPage; 

import { Link, useLocation } from "wouter";
import { Phone, MessageCircle, Menu, X, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const links = [
    { href: "/", label: "Home" },
    { href: "/vehicles", label: "Inventory" },
    { href: "/import-process", label: "Import Process" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground text-sm py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" /> +233 24 413 1540
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span>Premium Japanese Imports to Ghana</span>
            <Link href="/admin" className="hover:text-primary transition-colors">Admin</Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="font-serif font-bold text-xl md:text-2xl leading-none uppercase tracking-wider">
              The Excellent
            </span>
            <span className="text-primary font-bold text-sm tracking-widest">
              Nissan Elgrand Motors
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/vehicles">View Inventory</Link>
            </Button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-28 bg-background z-40 p-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="text-lg font-medium p-4 border-b hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="w-full mt-4 bg-primary text-primary-foreground">
            <Link href="/vehicles" onClick={() => setIsMenuOpen(false)}>View Inventory</Link>
          </Button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <span className="font-serif font-bold text-2xl uppercase tracking-wider block mb-2">
              The Excellent
            </span>
            <span className="text-primary font-bold text-sm tracking-widest block mb-6">
              Nissan Elgrand Motors
            </span>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The premier importer of luxury Nissan Elgrand MPVs from Japan to Ghana. Delivering excellence, reliability, and unparalleled luxury.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-xl mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {links.map(link => (
                <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-serif text-xl mb-6">Contact Us</h4>
            <div className="flex flex-col gap-4 text-muted-foreground">
              <p>Accra, Ghana</p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" /> +233 24 413 1540
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary" /> WhatsApp Available
              </p>
              <p>Mon - Sat: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} The Excellent Nissan Elgrand Motors. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/233244131540"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}

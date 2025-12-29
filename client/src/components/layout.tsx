import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { useState } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Our Brands", path: "/#brands" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-background font-body text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
              G
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl tracking-tight text-primary leading-none">
                Genvica
              </span>
              <span className="text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground font-semibold">
                Pharmaceuticals
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-1",
                  location === item.path
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link 
              href="/contact" 
              className="ml-4 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className="text-lg font-medium p-2 hover:bg-muted rounded transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-border mt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-sm">
                  G
                </div>
                <span className="font-heading font-bold text-lg text-primary">
                  Genvica
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Delivering trusted pharmaceutical solutions for a healthier global community. Dedicated to innovation, quality, and care.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="/brands" className="hover:text-primary transition-colors">Our Brands</Link></li>
                <li><Link href="/sustainability" className="hover:text-primary transition-colors">Sustainability</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-foreground mb-6">Contact</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>123 Pharma Way, MedCity</li>
                <li>contact@genvica.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-foreground mb-6">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="p-2 rounded-full bg-white border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© 2025 Genvica Pharmaceuticals. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Use</a>
              <a href="#" className="hover:text-foreground">Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

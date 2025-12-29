import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Facebook, Twitter, Linkedin } from "lucide-react";
import { useState } from "react";
import logoImg from "@assets/Untitled_design_(3)_1767005849337.png";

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
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-white/70 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-3 group cursor-pointer hover:opacity-80 transition-opacity">
              <img 
                src={logoImg} 
                alt="Genvica Pharmaceuticals" 
                className="h-12 w-auto"
              />
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  className={cn(
                    "text-sm font-semibold transition-all relative py-1",
                    location === item.path
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-gradient-genvica"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/contact">
              <a className="ml-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold hover:shadow-xl hover:shadow-secondary/40 transition-all hover:scale-105">
                Get in Touch
              </a>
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
          <div className="md:hidden border-t border-border bg-white p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  className="text-base font-semibold p-2 hover:text-primary rounded transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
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
      <footer className="bg-primary text-white border-t border-primary/20 mt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <img 
                src={logoImg} 
                alt="Genvica" 
                className="h-10 w-auto brightness-0 invert"
              />
              <p className="text-sm text-white/80 leading-relaxed">
                Delivering trusted pharmaceutical solutions for a healthier global community. Innovation meets care.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/#brands" className="hover:text-white transition-colors">Our Brands</Link></li>
                <li><Link href="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-6">Contact</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li>123 Pharma Way, MedCity</li>
                <li>contact@genvica.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-6">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-secondary transition-all text-white hover:scale-110">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-secondary transition-all text-white hover:scale-110">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-secondary transition-all text-white hover:scale-110">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
            <p>© 2025 Genvica Pharmaceuticals. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
              <a href="#" className="hover:text-white">Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

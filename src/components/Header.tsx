import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 transition-transform duration-200 hover:scale-105 cursor-pointer">
            <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">Q</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-semibold text-foreground text-lg leading-tight">
                Qatar Services
              </h1>
              <p className="text-xs text-muted-foreground">Government Portal</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" className="text-foreground/80 hover:text-foreground transition-all duration-200 hover:scale-105">
              Services
            </Button>
            <Button variant="ghost" className="text-foreground/80 hover:text-foreground transition-all duration-200 hover:scale-105">
              Information
            </Button>
            <Button variant="ghost" className="text-foreground/80 hover:text-foreground transition-all duration-200 hover:scale-105">
              About
            </Button>
            <Button variant="ghost" className="text-foreground/80 hover:text-foreground transition-all duration-200 hover:scale-105">
              Contact
            </Button>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Globe className="h-5 w-5" />
            </Button>
            <Button variant="default" size="sm" className="hidden sm:flex">
              Login
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start">Services</Button>
              <Button variant="ghost" className="justify-start">Information</Button>
              <Button variant="ghost" className="justify-start">About</Button>
              <Button variant="ghost" className="justify-start">Contact</Button>
              <Button variant="default" className="mt-2">Login</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

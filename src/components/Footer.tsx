import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-4 transition-transform duration-200 hover:scale-105 cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">Q</span>
              </div>
              <div>
                <h3 className="font-semibold text-background">Qatar Services</h3>
                <p className="text-xs text-background/60">Government Portal</p>
              </div>
            </div>
            <p className="text-sm text-background/70 mb-4">
              Your official gateway to government services. Available 24/7 with AI-powered assistance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["All Services", "My Applications", "Track Status", "Help Center"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition-all duration-200 hover:translate-x-1 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <h4 className="font-semibold text-background mb-4">Popular Services</h4>
            <ul className="space-y-2">
              {["Passport Services", "Vehicle Registration", "Business Permits", "Visa Services"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-background/70 hover:text-background transition-all duration-200 hover:translate-x-1 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <h4 className="font-semibold text-background mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-background/70 transition-colors duration-200 hover:text-background cursor-pointer">
                <Phone className="h-4 w-4" />
                <span>+974 4000 0000</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-background/70 transition-colors duration-200 hover:text-background cursor-pointer">
                <Mail className="h-4 w-4" />
                <span>support@qatarservices.gov.qa</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70 transition-colors duration-200 hover:text-background cursor-pointer">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Government Complex, Doha, Qatar</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <p className="text-sm text-background/60">
            © 2025 Qatar Services Portal. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-background/60 hover:text-background transition-all duration-200 hover:scale-105">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-background/60 hover:text-background transition-all duration-200 hover:scale-105">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-background/60 hover:text-background transition-all duration-200 hover:scale-105 flex items-center gap-1">
              Accessibility
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

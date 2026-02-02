import { Button } from "@/components/ui/button";
import { ArrowRight, Search, Bot, MessageSquare, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background gradient with pattern */}
      <div className="absolute inset-0 gradient-hero geometric-pattern" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-2xl" />

      <div className="container relative mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/90 text-sm mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Your gateway to government services
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
            Government Services
            <span className="block text-primary-foreground/80">Made Simple</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Access all government services in one place. Apply for documents, pay bills, 
            check eligibility, and get instant help from our AI Assistant.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <Button variant="gold" size="xl" className="group">
              Explore Services
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="heroOutline" size="xl">
              <Search className="h-5 w-5" />
              Search Services
            </Button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground">150+</div>
              <div className="text-sm text-primary-foreground/70">Services Available</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground">24/7</div>
              <div className="text-sm text-primary-foreground/70">AI Support</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground">1M+</div>
              <div className="text-sm text-primary-foreground/70">Citizens Served</div>
            </div>
          </div>
        </div>

        {/* AI Bot Illustration - Right Side */}
        <div className="hidden lg:flex justify-center items-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <div className="relative group cursor-pointer">
            {/* Subtle glow */}
            <div className="absolute inset-0 bg-secondary/20 rounded-full blur-3xl scale-125 opacity-60" />
            
            {/* Main bot container */}
            <div className="relative bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-3xl p-8 shadow-2xl transition-all duration-300 group-hover:shadow-secondary/20 group-hover:border-secondary/30">
              {/* Bot head */}
              <div className="w-40 h-40 mx-auto bg-gradient-to-br from-secondary to-secondary/80 rounded-3xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Bot className="w-20 h-20 text-secondary-foreground" />
              </div>
              
              {/* Chat bubble */}
              <div className="absolute -top-4 -right-4 bg-primary-foreground/95 rounded-2xl px-4 py-2 shadow-lg">
                <div className="flex items-center gap-2 text-primary">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm font-medium">How can I help?</span>
                </div>
              </div>
              
              {/* AI Powered badge */}
              <div className="absolute -bottom-2 -left-4 bg-primary-foreground/95 rounded-2xl px-3 py-1.5 shadow-lg">
                <div className="flex items-center gap-1.5 text-accent">
                  <Sparkles className="w-3 h-3" />
                  <span className="text-xs font-medium">AI Powered</span>
                </div>
              </div>
              
              {/* Bot body text */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-primary-foreground mb-2 transition-colors duration-300 group-hover:text-secondary">AI Assistant</h3>
                <p className="text-sm text-primary-foreground/70">Ask me anything about<br />government services</p>
              </div>
              
              {/* Typing indicator */}
              <div className="mt-4 flex justify-center gap-1.5">
                <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Bot, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ChatPanel from "./ChatPanel";

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const handleMinimize = () => {
    setIsMinimized(true);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-6 right-4 md:right-6 z-50">
        {/* Pulse animation behind button */}
        {!isOpen && !isMinimized && (
          <div className="absolute inset-0 bg-primary rounded-full animate-pulse-subtle opacity-50 scale-110" />
        )}
        
        <Button
          onClick={isOpen ? handleClose : handleOpen}
          className={cn(
            "relative h-16 w-16 rounded-full shadow-large",
            "bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground",
            "transition-all duration-300 hover:scale-105",
            isOpen && "rotate-0"
          )}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Bot className="h-8 w-8" />
          )}
        </Button>

        {/* Tooltip */}
        {!isOpen && (
          <div className="absolute bottom-full right-0 mb-2 px-4 py-2 bg-foreground text-background text-sm rounded-xl shadow-medium whitespace-nowrap animate-bounce-subtle flex items-center gap-2">
            <Bot className="h-4 w-4" />
            Need help? Ask AI Bot
            <div className="absolute top-full right-5 border-4 border-transparent border-t-foreground" />
          </div>
        )}
      </div>

      {/* Chat panel */}
      <ChatPanel
        isOpen={isOpen}
        onClose={handleClose}
        onMinimize={handleMinimize}
      />

      {/* Minimized state */}
      {isMinimized && (
        <div 
          className="fixed bottom-28 right-4 md:right-6 z-50 cursor-pointer animate-fade-in"
          onClick={handleOpen}
        >
          <div className="bg-card rounded-full px-4 py-2 shadow-medium border border-border flex items-center gap-2 hover:shadow-large transition-shadow">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-medium text-foreground">Continue with AI Bot</span>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;

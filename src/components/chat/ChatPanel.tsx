import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, X, Minimize2, Bot, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import ChatMessage from "./ChatMessage";
import { ChatMessage as ChatMessageType, WELCOME_MESSAGE, getAIResponse } from "@/lib/chatUtils";

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onMinimize: () => void;
}

const ChatPanel = ({ isOpen, onClose, onMinimize }: ChatPanelProps) => {
  const [messages, setMessages] = useState<ChatMessageType[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    // Get AI response
    const aiResponse = getAIResponse(content);
    setIsTyping(false);
    setMessages(prev => [...prev, aiResponse]);
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  if (!isOpen) return null;

  return (
    <div 
      className={cn(
        "fixed bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] md:w-[420px] h-[600px] max-h-[calc(100vh-8rem)]",
        "bg-card rounded-2xl shadow-chat border border-border",
        "flex flex-col overflow-hidden z-50",
        "animate-slide-in-right"
      )}
    >
      {/* Header */}
      <div className="gradient-hero px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-primary-foreground flex items-center gap-2">
              AI Assistant
              <Sparkles className="h-4 w-4 text-secondary" />
            </h3>
            <p className="text-xs text-primary-foreground/70">
              Here to help you 24/7
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
            onClick={onMinimize}
          >
            <Minimize2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            onQuickAction={handleQuickAction}
          />
        ))}
        
        {/* Typing indicator */}
        {isTyping && (
          <ChatMessage
            message={{
              id: "typing",
              role: "assistant",
              content: "",
              timestamp: new Date(),
              isTyping: true,
            }}
          />
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-card">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 rounded-full px-4 bg-muted border-0 focus-visible:ring-primary"
            disabled={isTyping}
          />
          <Button
            type="submit"
            variant="chatSend"
            size="icon"
            disabled={!inputValue.trim() || isTyping}
            className="flex-shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          AI-powered assistance for government services
        </p>
      </form>
    </div>
  );
};

export default ChatPanel;

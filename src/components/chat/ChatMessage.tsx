import ReactMarkdown from 'react-markdown';
import { cn } from "@/lib/utils";
import { ChatMessage as ChatMessageType } from "@/lib/chatUtils";
import { Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatMessageProps {
  message: ChatMessageType;
  onQuickAction?: (action: string) => void;
}

const ChatMessage = ({ message, onQuickAction }: ChatMessageProps) => {
  const isUser = message.role === "user";
  
  return (
    <div
      className={cn(
        "flex gap-3 animate-fade-in",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
          isUser 
            ? "bg-primary text-primary-foreground" 
            : "bg-accent text-accent-foreground"
        )}
      >
        {isUser ? (
          <User className="h-4 w-4" />
        ) : (
          <Bot className="h-4 w-4" />
        )}
      </div>

      {/* Message bubble */}
      <div className={cn("flex flex-col gap-2 max-w-[80%]", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-chat-assistant text-chat-assistant-foreground rounded-bl-md"
          )}
        >
          {message.isTyping ? (
            <div className="flex items-center gap-1 py-1">
              <span className="w-2 h-2 bg-current rounded-full animate-typing" />
              <span className="w-2 h-2 bg-current rounded-full animate-typing" style={{ animationDelay: "0.2s" }} />
              <span className="w-2 h-2 bg-current rounded-full animate-typing" style={{ animationDelay: "0.4s" }} />
            </div>
          ) : (
            <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Quick action buttons */}
        {!isUser && message.quickActions && message.quickActions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {message.quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs h-8 px-3 rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                onClick={() => onQuickAction?.(action.action)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <span className="text-xs text-muted-foreground px-1">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isTyping?: boolean;
  quickActions?: QuickAction[];
}

export interface QuickAction {
  label: string;
  action: string;
}

export const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hello! I'm your AI Assistant for Qatar Government Services. I can help you:\n\n• **Find the right service** for your needs\n• **Explain procedures** and requirements\n• **Guide you** through applications\n\nHow can I help you today?",
  timestamp: new Date(),
  quickActions: [
    { label: "What service do I need?", action: "What service do I need?" },
    { label: "How to renew documents?", action: "How do I renew my document?" },
    { label: "Check requirements", action: "What documents do I need to apply?" },
  ],
};

// Simulated AI responses based on user queries
export const getAIResponse = (userMessage: string): ChatMessage => {
  const lowerMessage = userMessage.toLowerCase();
  
  // Service finding
  if (lowerMessage.includes("what service") || lowerMessage.includes("which service") || lowerMessage.includes("need help finding")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "I'd be happy to help you find the right service! Let me ask a few questions:\n\n**What are you trying to do?**\n\nPlease select one of these categories or describe your need:",
      timestamp: new Date(),
      quickActions: [
        { label: "Apply for ID/Passport", action: "I need to apply for a passport or ID" },
        { label: "Vehicle related", action: "I have a vehicle-related request" },
        { label: "Start a business", action: "I want to start a business" },
        { label: "Healthcare services", action: "I need healthcare services" },
      ],
    };
  }

  // Passport/ID services
  if (lowerMessage.includes("passport") || lowerMessage.includes("id") || lowerMessage.includes("identity")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "For **Passport and ID Services**, here's what you need to know:\n\n**📋 Required Documents:**\n• Valid ID card or expiring passport\n• Recent passport-sized photo\n• Proof of residence\n• Payment receipt\n\n**⏱️ Processing Time:** 3-5 business days\n\n**💰 Fees:** QAR 200 for standard processing\n\nWould you like me to guide you through the application process?",
      timestamp: new Date(),
      quickActions: [
        { label: "Start application", action: "Yes, help me start the application" },
        { label: "Check eligibility", action: "How do I check my eligibility?" },
        { label: "Track my application", action: "I want to track an existing application" },
      ],
    };
  }

  // Document renewal
  if (lowerMessage.includes("renew") || lowerMessage.includes("renewal")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "Here's how to **renew your document**:\n\n**Step 1:** Log in to your account or create one\n\n**Step 2:** Select the document type for renewal\n\n**Step 3:** Upload required documents:\n• Current document (expiring)\n• Recent photo\n• Address proof\n\n**Step 4:** Pay the renewal fee online\n\n**Step 5:** Schedule pickup or delivery\n\n✅ **Pro tip:** Start your renewal 30 days before expiry to avoid late fees.",
      timestamp: new Date(),
      quickActions: [
        { label: "Start renewal now", action: "I want to start my renewal now" },
        { label: "Check fees", action: "What are the renewal fees?" },
        { label: "Different question", action: "I have a different question" },
      ],
    };
  }

  // Vehicle services
  if (lowerMessage.includes("vehicle") || lowerMessage.includes("car") || lowerMessage.includes("license") || lowerMessage.includes("traffic")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "**Vehicle Services** available:\n\n🚗 **Registration & Licensing**\n• New vehicle registration\n• License plate services\n• Vehicle transfer\n\n📝 **Driver Services**\n• License renewal\n• International permit\n• Points check\n\n💳 **Payments**\n• Traffic fines\n• Registration fees\n\nWhich service interests you?",
      timestamp: new Date(),
      quickActions: [
        { label: "Register vehicle", action: "How do I register a new vehicle?" },
        { label: "Pay traffic fines", action: "I want to pay traffic fines" },
        { label: "Renew license", action: "How do I renew my driving license?" },
      ],
    };
  }

  // Business services
  if (lowerMessage.includes("business") || lowerMessage.includes("company") || lowerMessage.includes("commercial")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "**Starting a Business in Qatar**:\n\n**Step 1:** Choose business structure\n• Sole proprietorship\n• Limited liability (LLC)\n• Branch of foreign company\n\n**Step 2:** Reserve trade name\n\n**Step 3:** Obtain initial approval\n\n**Step 4:** Register with Ministry\n\n**Step 5:** Get commercial registration\n\n📍 **Estimated time:** 2-3 weeks\n💰 **Costs:** Starting from QAR 2,000\n\nShall I explain any step in detail?",
      timestamp: new Date(),
      quickActions: [
        { label: "Explain LLC", action: "Tell me more about LLC registration" },
        { label: "Required documents", action: "What documents do I need?" },
        { label: "Start process", action: "Help me start the registration" },
      ],
    };
  }

  // Healthcare
  if (lowerMessage.includes("health") || lowerMessage.includes("hospital") || lowerMessage.includes("doctor") || lowerMessage.includes("medical")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "**Healthcare Services:**\n\n🏥 **Appointments**\n• Book with specialists\n• View upcoming visits\n• Cancel/reschedule\n\n📋 **Medical Records**\n• Access your records\n• Download reports\n• Share with providers\n\n💊 **Prescriptions**\n• Refill requests\n• Pharmacy locator\n\n🆔 **Health Card**\n• Apply for health card\n• Check coverage\n\nWhat would you like to do?",
      timestamp: new Date(),
      quickActions: [
        { label: "Book appointment", action: "I want to book a doctor's appointment" },
        { label: "Health card", action: "How do I apply for a health card?" },
        { label: "Medical records", action: "How can I access my medical records?" },
      ],
    };
  }

  // Application tracking
  if (lowerMessage.includes("track") || lowerMessage.includes("status") || lowerMessage.includes("application")) {
    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "To **track your application**:\n\n1. You'll need your **Application Reference Number** (sent via SMS/email)\n\n2. Visit the tracking portal or use the mobile app\n\n3. Enter your reference number and ID\n\n**Current average processing times:**\n• Passport: 3-5 days\n• Vehicle registration: 1-2 days\n• Business license: 2-3 weeks\n\nDo you have a reference number to check?",
      timestamp: new Date(),
      quickActions: [
        { label: "Go to tracking", action: "Take me to the tracking portal" },
        { label: "No reference number", action: "I don't have my reference number" },
        { label: "Different service", action: "I need help with something else" },
      ],
    };
  }

  // Default response
  return {
    id: Date.now().toString(),
    role: "assistant",
    content: "I understand you need help with: **\"" + userMessage + "\"**\n\nLet me guide you to the right service. Could you tell me a bit more about what you're trying to accomplish?\n\nOr you can choose from these common requests:",
    timestamp: new Date(),
    quickActions: [
      { label: "Document services", action: "I need help with documents" },
      { label: "Vehicle services", action: "I need vehicle services" },
      { label: "Business services", action: "I need business services" },
      { label: "Talk to human", action: "I'd like to talk to a human agent" },
    ],
  };
};

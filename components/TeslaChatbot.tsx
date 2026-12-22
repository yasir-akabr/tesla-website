
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bot,
  X,
  Send,
  MessageCircle,
  Sparkles,
  RotateCcw,
  ArrowRight,
} from "lucide-react";

type Message = {
  role: "bot" | "user";
  text: string;
  link?: string;
  linkText?: string;
};

const quickQuestions = [
  "What courses do you offer?",
  "Tell me about NEET",
  "Tell me about JEE",
  "How can I apply?",
  "Where is TESLA located?",
  "How can I contact TESLA?",
  "Tell me about scholarships",
  "How do I login?",
];

const initialMessages: Message[] = [
  {
    role: "bot",
    text: "Welcome to TESLA Medical & IIT Classes! 👋\n\nI'm your TESLA Assistant. Ask me about our courses, admissions, scholarships, student login or contact details.",
  },
];

function getBotReply(question: string): Message {
  const q = question.toLowerCase().trim();

  // Greetings
  if (
    /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)
  ) {
    return {
      role: "bot",
      text: "Hello! 👋 Welcome to TESLA Medical & IIT Classes, Anantnag. I'm your TESLA Assistant. I can help you with courses, admissions, scholarships, faculty, student login and contact information. What would you like to know?",
    };
  }

  // Social Networks
  if (
    q.includes("social") ||
    q.includes("instagram") ||
    q.includes("facebook") ||
    q.includes("youtube") ||
    q.includes("follow") ||
    q.includes("linkedin")
  ) {
    return {
      role: "bot",
      text: "You can find TESLA's available social media links on our Contact page. Visit the page to explore our social networks.",
      link: "/contact",
      linkText: "Explore Social Networks",
    };
  }

  // Address and Directions
  if (
    q.includes("address") ||
    q.includes("location") ||
    q.includes("where") ||
    q.includes("direction") ||
    q.includes("directions") ||
    q.includes("map") ||
    q.includes("reach") ||
    q.includes("located")
  ) {
    return {
      role: "bot",
      text: "📍 TESLA Medical & IIT Classes\n\nNear Hafiz Petrol Pump, Batengoo, Anantnag, Jammu & Kashmir, India - 192124.\n\nUse Google Maps to find directions to our institute.",
      link: "https://www.google.com/maps/search/?api=1&query=Tesla+SpeedLabs+Medical+and+IIT+Classes+Anantnag",
      linkText: "Get Directions",
    };
  }

  // Phone Number
  if (
    q.includes("phone") ||
    q.includes("mobile") ||
    q.includes("call") ||
    q.includes("telephone") ||
    q.includes("contact number")
  ) {
    return {
      role: "bot",
      text: "📞 Contact TESLA Medical & IIT Classes:\n\n+91-9103168387\n+91-9103168386\n\nOur team can assist you with course and admission enquiries.",
    };
  }

  // Email
  if (
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("gmail")
  ) {
    return {
      role: "bot",
      text: "📧 Our official email address is:\n\ninfo@teslaclassesanantnag.com",
      link: "mailto:info@teslaclassesanantnag.com",
      linkText: "Send an Email",
    };
  }

  // Contact
  if (
    q.includes("contact") ||
    q.includes("support") ||
    q.includes("talk to") ||
    q.includes("customer care")
  ) {
    return {
      role: "bot",
      text: "Here are the contact details of TESLA Medical & IIT Classes:\n\n📍 Near Hafiz Petrol Pump, Batengoo, Anantnag, Jammu & Kashmir, India - 192124.\n\n📞 +91-9103168387\n📞 +91-9103168386\n\n📧 info@teslaclassesanantnag.com",
      link: "/contact",
      linkText: "Visit Contact Page",
    };
  }

  // NEET
  if (
    q.includes("neet") ||
    q.includes("medical") ||
    q.includes("biology") ||
    q.includes("repeaters") ||
    q.includes("year long")
  ) {
    return {
      role: "bot",
      text: "🎓 NEET Preparation at TESLA\n\nOur NEET academic programmes include:\n\n• NEET Year Long\n• NEET Repeaters\n\nThese programmes are designed for students preparing for medical entrance examinations.",
      link: "/courses/neet",
      linkText: "Explore NEET Courses",
    };
  }

  // JEE
  if (
    q.includes("jee") ||
    q.includes("engineering") ||
    q.includes("iit") ||
    q.includes("mains") ||
    q.includes("advanced")
  ) {
    return {
      role: "bot",
      text: "🚀 JEE Preparation at TESLA\n\nOur JEE programmes include:\n\n• JEE Mains\n• JEE Advanced\n\nExplore our academic programme details for engineering entrance preparation.",
      link: "/courses/jee",
      linkText: "Explore JEE Courses",
    };
  }

  // School and Integrated
  if (
    q.includes("foundation") ||
    q.includes("school") ||
    q.includes("integrated") ||
    q.includes("class 8") ||
    q.includes("class 9") ||
    q.includes("class 10") ||
    q.includes("class 11") ||
    q.includes("class 12") ||
    q.includes("8th") ||
    q.includes("9th") ||
    q.includes("10th") ||
    q.includes("11th") ||
    q.includes("12th")
  ) {
    return {
      role: "bot",
      text: "📚 School & Integrated Programmes\n\nTESLA offers academic programmes for students from Class 8th to Class 12th.\n\nExplore our School & Integrated page to learn about the available programmes.",
      link: "/courses/school-integrated",
      linkText: "Explore School & Integrated",
    };
  }

  // All Courses
  if (
    q.includes("courses") ||
    q.includes("course") ||
    q.includes("programmes") ||
    q.includes("programs") ||
    q.includes("academic")
  ) {
    return {
      role: "bot",
      text: "🎓 Our Academic Programmes\n\n1. NEET Preparation\n   Year Long & Repeaters\n\n2. JEE Preparation\n   Mains & Advanced\n\n3. School & Integrated\n   Classes 8th to 12th\n\nWhich programme are you interested in?",
      link: "/courses/neet",
      linkText: "Explore Academic Programmes",
    };
  }

  // Faculty
  if (
    q.includes("faculty") ||
    q.includes("teacher") ||
    q.includes("teachers") ||
    q.includes("professor")
  ) {
    return {
      role: "bot",
      text: "Want to know about TESLA's academic team and teaching approach? Visit our Faculty page to explore our academic philosophy and subject expertise.",
      link: "/faculty",
      linkText: "Explore Faculty",
    };
  }

  // Career
  if (
    q.includes("career") ||
    q.includes("job") ||
    q.includes("jobs") ||
    q.includes("vacancy") ||
    q.includes("employment") ||
    q.includes("recruitment") ||
    q.includes("work with")
  ) {
    return {
      role: "bot",
      text: "💼 Interested in working with TESLA?\n\nVisit our Career page for information about employment opportunities for freshers and experienced candidates.\n\nHR Email: hr@teslananatnag.com",
      link: "/career",
      linkText: "Explore Career Opportunities",
    };
  }

  // Scholarship
  if (
    q.includes("scholarship") ||
    q.includes("discount") ||
    q.includes("scholarship test") ||
    q.includes("admission test")
  ) {
    return {
      role: "bot",
      text: "🏆 TESLA Admission & Scholarship Test\n\nVisit our Scholarship page to learn about scholarship opportunities and the admission test process.\n\nFor exact dates and eligibility details, please contact the institute.",
      link: "/scholarship",
      linkText: "Explore Scholarships",
    };
  }

  // About
  if (
    q.includes("about") ||
    q.includes("institute") ||
    q.includes("who are you") ||
    q.includes("about tesla")
  ) {
    return {
      role: "bot",
      text: "Welcome to TESLA Medical & IIT Classes!\n\nTESLA provides academic programmes for students preparing for medical, engineering and school-level studies.\n\nVisit our About page to learn more about the institute.",
      link: "/about",
      linkText: "About TESLA",
    };
  }

  // Student Login
  if (
    q.includes("student login") ||
    q.includes("login") ||
    q.includes("sign in") ||
    q.includes("student portal") ||
    q.includes("password")
  ) {
    return {
      role: "bot",
      text: "🎓 Already a TESLA student?\n\nVisit our Student Login page to access the student login interface.",
      link: "/student-login",
      linkText: "Student Login",
    };
  }

  // Apply Now and Admissions
  if (
    q.includes("admission") ||
    q.includes("apply") ||
    q.includes("application") ||
    q.includes("registration") ||
    q.includes("join") ||
    q.includes("enroll") ||
    q.includes("enrol")
  ) {
    return {
      role: "bot",
      text: "📝 Start Your Journey with TESLA!\n\nYou can submit your admission enquiry through our online application form.\n\nSelect your preferred course and programme to get started.",
      link: "/apply-now",
      linkText: "Apply Now",
    };
  }

  // Fees
  if (
    q.includes("fee") ||
    q.includes("fees") ||
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("payment")
  ) {
    return {
      role: "bot",
      text: "For the latest course fees and payment details, please contact TESLA directly. Our team can provide accurate information about your selected programme.",
      link: "/contact",
      linkText: "Ask About Fees",
    };
  }

  // Home
  if (
    q.includes("home") ||
    q.includes("homepage") ||
    q.includes("website")
  ) {
    return {
      role: "bot",
      text: "Welcome to TESLA Medical & IIT Classes! Explore our courses, faculty, scholarships, career opportunities and admission information.",
      link: "/",
      linkText: "Visit Home Page",
    };
  }

  // Default response
  return {
    role: "bot",
    text: "Thank you for contacting TESLA! 😊\n\nI can help you with:\n\n• Home and About\n• NEET Preparation\n• JEE Mains & Advanced\n• School & Integrated Classes\n• Faculty and Career\n• Scholarships\n• Student Login\n• Admissions and Apply Now\n• Address and Directions\n• Phone and Email\n• Social Networks\n\nPlease ask me a question or choose one of the suggested topics.",
    link: "/contact",
    linkText: "Contact TESLA",
  };
}

export default function TeslaChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    const question = text.trim();

    if (!question || isTyping) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: question,
      },
    ]);

    setInput("");
    setIsTyping(true);

    replyTimeoutRef.current = window.setTimeout(() => {
      const reply = getBotReply(question);

      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
      replyTimeoutRef.current = null;
    }, 650);
  };

  // Reset conversation without closing the chatbot
  const resetChat = () => {
    if (replyTimeoutRef.current !== null) {
      window.clearTimeout(replyTimeoutRef.current);
      replyTimeoutRef.current = null;
    }

    setMessages(initialMessages);
    setInput("");
    setIsTyping(false);
  };

  // Close chatbot and automatically clear conversation history
  const closeChat = () => {
    if (replyTimeoutRef.current !== null) {
      window.clearTimeout(replyTimeoutRef.current);
      replyTimeoutRef.current = null;
    }

    setIsOpen(false);
    setMessages(initialMessages);
    setInput("");
    setIsTyping(false);
  };

  // Clean up pending reply when component unmounts
  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current !== null) {
        window.clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-[9999] font-sans">
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open TESLA Assistant"
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#134883] text-white shadow-[0_12px_35px_rgba(19,72,131,0.35)] transition-all duration-300 hover:scale-110 hover:bg-[#0D3564]"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#134883] opacity-20" />

          <MessageCircle
            size={29}
            className="relative z-10"
          />

          <span className="absolute right-[72px] whitespace-nowrap rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#134883] opacity-0 shadow-lg transition group-hover:opacity-100">
            Chat with TESLA
          </span>

          <span className="absolute right-1 top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="flex h-[min(600px,calc(100dvh-40px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-[24px] border border-[#E5EAF1] bg-white shadow-[0_25px_80px_rgba(7,31,64,0.25)]">

          {/* Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#071F40] via-[#134883] to-[#2B659D] px-5 py-5 text-white">
            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full border-[25px] border-white/5" />
            <div className="absolute -bottom-12 right-20 h-28 w-28 rounded-full bg-white/5" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-lg">
                  <Bot size={27} />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold tracking-wide">
                    TESLA Assistant
                  </h3>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400" />

                    <span className="text-xs font-medium text-white/80">
                      Online · Ready to help
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={resetChat}
                  aria-label="Reset chat"
                  className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw size={17} />
                </button>

                <button
                  onClick={closeChat}
                  aria-label="Close chat"
                  className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={21} />
                </button>
              </div>
            </div>

            <div className="relative mt-4 flex items-center gap-2 text-xs text-white/75">
              <Sparkles size={14} className="text-[#F2CF00]" />
              Your guide to learning and admissions
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F9FC] px-4 py-5">
            <div className="text-center">
              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400 shadow-sm">
                TESLA Support
              </span>
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-end gap-2 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "bot" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                    <Bot size={17} />
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-[13px] leading-6 shadow-sm ${
                    message.role === "user"
                      ? "rounded-br-sm bg-[#134883] text-white"
                      : "rounded-bl-sm border border-gray-100 bg-white text-[#26364A]"
                  }`}
                >
                  <p className="whitespace-pre-wrap">
                    {message.text}
                  </p>

                  {message.link && (
                    <a
                      href={message.link}
                      target={
                        message.link.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        message.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={() => {
                        if (!message.link?.startsWith("http")) {
                          closeChat();
                        }
                      }}
                      className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#F2CF00] px-3 py-2.5 text-xs font-extrabold text-[#071F40] transition hover:bg-[#E4BD00]"
                    >
                      {message.linkText}
                      <ArrowRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                  <Bot size={17} />
                </div>

                <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-4 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#134883]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#134883] [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#134883] [animation-delay:300ms]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className="border-t border-gray-100 bg-white px-4 pb-3 pt-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Suggested Questions
              </p>

              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-[#DCE5F0] bg-[#F8FAFD] px-3 py-2 text-[11px] font-semibold text-[#134883] transition hover:border-[#F2CF00] hover:bg-[#FFFBE5]"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-gray-100 bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="h-12 min-w-0 flex-1 rounded-xl bg-[#F3F6FA] px-4 text-sm text-[#071F40] outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#134883]/20"
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#134883] text-white transition hover:bg-[#0D3564] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </form>

          {/* Footer */}
          <div className="bg-white pb-2 text-center">
            <p className="text-[9px] font-medium text-gray-400">
              Powered by TESLA Medical & IIT Classes
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

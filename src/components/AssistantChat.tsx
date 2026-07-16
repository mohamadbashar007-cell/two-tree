import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Bot, Sparkles, User, Coffee } from "lucide-react";

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

const PRESET_PROMPTS = [
  { text: "أنا محتار وعايز حاجة غرقانة شوكولاتة! 🍫", query: "أقترح لي أصناف غرقانة بالشوكولاتة ومثالية من المنيو" },
  { text: "إيه أصناف دبي الجديدة بالبستاشيو؟ 💚", query: "كلمنا عن أصناف دبي الجديدة بالبستاشيو والكنافة المتوفرة؟" },
  { text: "إيه هي خلطة 'لخبطيطة' السحرية؟ 👀", query: "ما هي لخبطيطة تو تري الإمبراطورية وبكام سعرها؟" },
  { text: "عايز كوكتيل أو عصير فريش منعش 🍹", query: "اقترح لي عصير طبيعي أو كوكتيل مميز ومنعش للصيف" }
];

export default function AssistantChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load a welcoming message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          role: "model",
          content: "يا هلا ومية سهلاً يا باشا! نورت كافيه **Two Tree (Sweet Time)** بالعاشر من رمضان! 🌴💚\n\nأنا مساعدك الباريستا الذكي. أقدر أساعدك النهاردة تختار أحلى كريب، وافل، أو مشروب يظبط يومك ويعلي مزاجك. تحب تجرب إيه النهاردة؟"
        }
      ]);
    }
  }, [isOpen]);

  // Keep scroll focused on latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (userPrompt: string) => {
    if (!userPrompt.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: "user", content: userPrompt };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userPrompt,
          history: messages
        })
      });

      const data = await response.json();
      const modelResponseText = data.text || "حصل تشويش بسيط، قولي يا فنان حابب تاكل وافل إيه النهاردة؟";
      
      setMessages(prev => [...prev, { role: "model", content: modelResponseText }]);
    } catch (e) {
      console.error(e);
      // Hard fallback if backend was unavailable
      setMessages(prev => [...prev, {
        role: "model",
        content: "حبيبي يا غالي! عندي تراجع بسيط بالشبكة، بس من عنيا، أنصحك بشدة تجرب **لخبطيطة تو تري** (100 ج.م) أو **طاجن وافل نار** (115 ج.م) هيروق مزاجك لدرجة فوق الخيال! وتقدر تطلبهم أونلاين على طول بضغطة زرار! 😉"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-45" dir="rtl">
      
      {/* Floating Toggle Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="open-assistant-chat"
          className="bg-brand-pink text-white p-4 sm:p-4.5 rounded-full shadow-2xl hover:bg-brand-pink/90 active:scale-95 transition-all duration-300 flex items-center gap-2 group border-3 border-white anim-pulse cursor-pointer pink-drip-shadow"
        >
          <Bot className="w-6 h-6 animate-pulse group-hover:rotate-12 transition-transform" />
          <span className="text-xs font-black max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-500 ease-out whitespace-nowrap">
            مساعد تو تري الذكي
          </span>
          <span className="inline-flex h-2 w-2 rounded-full bg-teal-300 absolute top-1 right-1" />
        </button>
      )}

      {/* Expanded Chat Overlay Window Box */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[380px] h-[500px] bg-white rounded-3xl shadow-2xl border-2 border-brand-teal/20 flex flex-col overflow-hidden transform transition-all duration-300 origin-bottom-right">
          
          {/* Header */}
          <div className="bg-[#52b2b2] text-white p-4 flex items-center justify-between relative shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot className="w-5 h-5 text-white animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold flex items-center gap-1">
                  شيف تو تري الآلي
                  <Sparkles className="w-3.5 h-3.5 fill-white text-yellow-300" />
                </h4>
                <p className="text-[10px] text-white/85 font-medium">حاضر للطلبات وتوصيات الحلويات</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-1 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages Log */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-neutral-50/70"
          >
            {messages.map((msg, idx) => {
              const isAi = msg.role === "model";
              return (
                <div 
                  key={idx}
                  className={`flex items-start gap-2.5 ${!isAi ? "flex-row-reverse" : ""}`}
                >
                  <div className={`p-1.5 rounded-full ${isAi ? "bg-[#52b2b2]/10 text-brand-teal" : "bg-brand-pink/10 text-brand-pink"}`}>
                    {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  
                  <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed font-medium shadow-xs border ${
                    isAi 
                      ? "bg-white text-neutral-800 border-neutral-100 rounded-tr-none" 
                      : "bg-[#ea5e9c] text-white border-brand-pink rounded-tl-none font-bold"
                  }`}>
                    {/* Preserve rich formatting of line-breaks in text representation */}
                    <p className="whitespace-pre-line">{msg.content}</p>
                  </div>
                </div>
              );
            })}

            {/* Waiting/Typing dots animate spinner */}
            {isLoading && (
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-full bg-brand-teal/10 text-brand-teal">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-white text-neutral-500 rounded-2xl rounded-tr-none p-3.5 border border-neutral-100 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-75" />
                  <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-150" />
                  <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-220" />
                </div>
              </div>
            )}
          </div>

          {/* Preset Helper Prompts Block wrapper */}
          {messages.length > 0 && messages.length < 5 && !isLoading && (
            <div className="px-3.5 py-2 bg-white border-t border-neutral-100 flex gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap">
              {PRESET_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(prompt.query)}
                  className="bg-brand-cream/80 border border-brand-teal/20 hover:border-brand-teal hover:bg-brand-cream hover:shadow-xs px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-extrabold text-neutral-700 transition active:scale-95 flex-shrink-0"
                >
                  {prompt.text}
                </button>
              ))}
            </div>
          )}

          {/* Bottom input handler */}
          <div className="p-3.5 bg-white border-t border-neutral-100 flex items-center gap-2">
            <input
              type="text"
              placeholder="اكتب رسالة للشيف الآلي (مثال: سعر بومب دبي بكم؟)..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputMessage)}
              className="flex-1 text-xs p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-brand-teal focus:bg-white font-medium"
            />
            <button
              onClick={() => handleSendMessage(inputMessage)}
              disabled={!inputMessage.trim() || isLoading}
              className="bg-brand-pink hover:bg-brand-pink/90 text-white p-2.5 rounded-xl transition shadow-md active:scale-90 disabled:opacity-30 flex items-center justify-center"
            >
              <Send className="w-4 h-4 text-white transform rotate-180" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

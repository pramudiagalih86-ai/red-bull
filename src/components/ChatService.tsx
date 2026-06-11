import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Bot, 
  User, 
  HelpCircle, 
  Sparkles, 
  Cpu, 
  Compass, 
  ShieldAlert,
  Trash2
} from "lucide-react";
import { ChatMessage } from "../types";

export default function ChatService() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-msg",
      role: "model",
      text: "Selamat datang di Oracle Red Bull Racing Service! 🏎️💨 Saya adalah Virtual Race Engineer Anda. \n\nTanyakan apa saja tentang maha karya aerodinamika kami (seperti kedahsyatan RB20 dan dominasi historis RB19), unit daya turbo-hibrida Honda, atau konsultasi paket VIP Paddock Club korporat. Bagaimana saya bisa membantu Anda hari ini, Bro?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterChips = [
    { label: "Bandingkan RB19 vs RB20 🤝", query: "Bisa berikan perbandingan aerodinamika pendongkrak performs antara RB19 dan RB20?" },
    { label: "Paket VIP Paddock Club 🎟️", query: "Saya tertarik dengan paket VIP Paddock Club dan hospitality kolaborasi marketing, bagaimana infonya?" },
    { label: "Mesin Honda RBPTH001 ⚙️", query: "Bisa jelaskan detail spesifikasi power unit Honda RBPTH001 V6 hybrid?" },
    { label: "Sistem DRS Menghancurkan Hambatan 💨", query: "Bagaimana sayap belakang DRS (Drag Reduction System) bekerja memotong hambatan udara?" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = `usr-${Math.random().toString(36).substr(2, 9)}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Map chat messages format for API history requirement
      const apiHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: apiHistory,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal terhubung dengan Race Control.");
      }

      const data = await response.json();
      
      const responseMsgId = `model-${Math.random().toString(36).substr(2, 9)}`;
      const assistantMessage: ChatMessage = {
        id: responseMsgId,
        role: "model",
        text: data.text || "Mohon maaf bung, sinyal telemetri kami terganggu. Bisa diulangi?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsgId = `err-${Math.random().toString(36).substr(2, 9)}`;
      const errorMessage: ChatMessage = {
        id: errorMsgId,
        role: "model",
        text: "🚨 [Sinyal Radio Terputus]: Maaf Sobat Balap, sambungan telemetri ke pitbox terganggu. Periksa koneksi internet Anda atau coba rev kembali beberapa saat lagi!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome-msg",
        role: "model",
        text: "Sesi telemetri radio berhasil di-reset. 🏁 Ada infomasi teknis atau komersial F1 Red Bull yang ingin Anda diskusikan sekarang, Bro?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="bg-[#0c1624] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[520px]" id="chat-pitbox">
      {/* Pit Radio Header */}
      <div className="bg-black/30 px-6 py-4 border-b border-white/10 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-[#E10600] flex items-center justify-center border border-[#FFCC00]/30 text-white">
              <Bot className="w-5.5 h-5.5 text-white" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-[#0B131E] animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-black italic uppercase tracking-tighter text-white flex items-center gap-1.5">
              <span>RBR Virtual GP Race Engineer</span>
              <span className="text-[9px] text-[#FFCC00] bg-white/5 border border-white/10 px-2 py-0.5 rounded font-black italic uppercase tracking-tighter">
                AI ACTIVE
              </span>
            </h4>
            <p className="text-[10px] text-white/50 font-mono tracking-wide uppercase">Oracle Red Bull Radio Channel #1</p>
          </div>
        </div>

        {/* Clear Radio chat button */}
        <button
          onClick={handleClearChat}
          className="p-2 rounded-lg text-white/60 hover:text-[#E10600] hover:bg-white/5 transition-colors cursor-pointer"
          title="Reset Telemetri Radio"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scrolling Arena */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-[#0B131E] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-3 max-w-[85%] ${
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold border ${
                  msg.role === "user"
                    ? "bg-[#E10600] text-white border-[#E10600]/30"
                    : "bg-[#0b162c] text-[#FFCC00] border-white/10"
                }`}
              >
                {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className="space-y-1">
                <div
                  className={`p-3.5 rounded-xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap font-sans ${
                    msg.role === "user"
                      ? "bg-[#E10600] text-white rounded-tr-none shadow-md border border-[#E10600]/25 font-medium"
                      : "bg-white/5 text-white/90 rounded-tl-none border border-white/10"
                  }`}
                >
                  {msg.text}
                </div>
                <span className={`text-[9px] font-mono text-white/40 block ${
                  msg.role === "user" ? "text-right" : "text-left"
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Loader Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-3 mr-auto max-w-[80%]"
          >
            <div className="w-8 h-8 rounded-full shrink-0 bg-[#0b162c] border border-white/10 text-[#FFCC00] flex items-center justify-center">
              <Cpu className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl rounded-tl-none flex items-center gap-1.5 skeleton">
              <span className="w-2 h-2 rounded-full bg-[#E10600] animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 rounded-full bg-[#FFCC00] animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "300ms" }} />
              <span className="text-[10px] font-mono text-white/40 pl-1.5 select-none uppercase">Pit radio transmitting telemetry...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Instant Action Starter Chips */}
      <div className="p-3 border-t border-white/10 bg-black/20 shrink-0">
        <div className="flex gap-2 pb-1 overflow-x-auto whitespace-nowrap scrollbar-none items-center">
          <span className="text-[10px] font-mono text-white/40 uppercase flex items-center gap-1 shrink-0 bg-white/5 px-2 py-1 rounded">
            <Compass className="w-3.5 h-3.5 text-[#FFCC00]" /> Suggestion:
          </span>
          {starterChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip.query)}
              disabled={isLoading}
              className="text-[11px] font-black italic uppercase bg-white/5 text-white/90 border border-white/10 px-3 py-1.5 rounded-lg hover:bg-[#E10600] hover:text-white hover:border-[#E10600] transition-all duration-300 shrink-0 cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Message Form Console */}
      <div className="p-4 bg-black/40 border-t border-white/10 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputMessage);
          }}
          className="flex items-center gap-3"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isLoading}
            placeholder="Ketik pertanyaan seputar teknis F1 Red Bull di sini..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white placeholder-white/45 focus:outline-none focus:border-[#E10600]"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
              !inputMessage.trim() || isLoading
                ? "bg-white/5 border-white/10 text-white/30 cursor-not-allowed"
                : "bg-[#E10600] hover:brightness-110 text-white border-transparent hover:shadow-[0_0_12px_rgba(225,6,0,0.25)]"
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

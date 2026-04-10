import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  time: string;
}

const quickReplies = [
  "Cara melacak pesanan?",
  "Kebijakan pengembalian",
  "Metode pembayaran",
  "Hubungi CS langsung",
];

const botResponses: Record<string, string> = {
  "cara melacak pesanan": "Untuk melacak pesanan:\n1. Buka menu **Pesanan Saya** di profil\n2. Klik pesanan yang ingin dilacak\n3. Anda akan melihat status pengiriman real-time\n\nAtau masukkan nomor resi di halaman tracking kami! 📦",
  "kebijakan pengembalian": "Kebijakan pengembalian SMANTI STORE:\n• ✅ 7 hari setelah barang diterima\n• ✅ Barang harus dalam kondisi asli\n• ✅ Sertakan bukti foto/video\n• ✅ Refund dalam 3-5 hari kerja\n\nHubungi CS untuk bantuan lebih lanjut! 🔄",
  "metode pembayaran": "Metode pembayaran yang tersedia:\n• 💳 Kartu Kredit/Debit (Visa, Mastercard)\n• 🏦 Transfer Bank (BCA, Mandiri, BNI, BRI)\n• 📱 E-Wallet (GoPay, OVO, DANA, ShopeePay)\n• 🏪 Gerai (Alfamart, Indomaret)\n• 💰 COD (Cash on Delivery)\n\nSemua transaksi dijamin aman! 🔒",
  "hubungi cs langsung": "Tim CS kami siap membantu! 👋\n\n📞 Telepon: 021-1234-5678\n📧 Email: cs@smantistore.com\n💬 Live Chat: Anda sedang menggunakannya!\n⏰ Jam operasional: 24/7\n\nKetik pertanyaan Anda dan kami akan segera membantu!",
};

function getBotReply(text: string): string {
  const lower = text.toLowerCase();
  for (const [key, val] of Object.entries(botResponses)) {
    if (lower.includes(key) || key.includes(lower)) return val;
  }
  if (lower.includes("harga") || lower.includes("diskon")) {
    return "Kami punya banyak promo menarik! 🎉 Cek halaman Flash Sale untuk diskon hingga 70%. Atau gunakan fitur pencarian untuk menemukan produk impian Anda!";
  }
  if (lower.includes("ongkir") || lower.includes("kirim")) {
    return "Gratis ongkir untuk pembelian di atas Rp100.000! 🚚 Estimasi pengiriman:\n• Jabodetabek: 1-2 hari\n• Pulau Jawa: 2-3 hari\n• Luar Jawa: 3-7 hari";
  }
  if (lower.includes("halo") || lower.includes("hi") || lower.includes("hey")) {
    return "Halo! 👋 Selamat datang di SMANTI STORE. Ada yang bisa saya bantu hari ini? Silakan tanya apa saja atau pilih topik di bawah!";
  }
  return "Terima kasih atas pertanyaannya! 😊 Saya akan membantu Anda. Bisa jelaskan lebih detail? Atau pilih salah satu topik bantuan di bawah.\n\nJika butuh bantuan langsung, ketik **'hubungi CS langsung'** untuk info kontak kami.";
}

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Halo! 👋 Selamat datang di SMANTI STORE!\nAda yang bisa saya bantu?", sender: "bot", time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEnd = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = { id: Date.now(), text: text.trim(), sender: "user", time: now };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(text);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, sender: "bot", time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) }]);
      setTyping(false);
    }, 800 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 gradient-primary rounded-full p-4 text-primary-foreground shadow-lg shadow-primary/30 hover:scale-110 transition-transform"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-success animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden flex flex-col"
            style={{ height: "500px" }}
          >
            {/* Header */}
            <div className="gradient-primary px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary-foreground/20 p-2">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-primary-foreground text-sm">SMANTI Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs text-primary-foreground/80">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-primary-foreground/20 transition-colors">
                <X className="h-5 w-5 text-primary-foreground" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ scrollBehavior: "smooth" }}>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "bot" && (
                    <div className="shrink-0 rounded-full bg-primary/10 p-1.5 h-7 w-7 flex items-center justify-center mt-1">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                    </div>
                  )}
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "gradient-primary text-primary-foreground rounded-br-md"
                      : "bg-secondary text-foreground rounded-bl-md"
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.sender === "user" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                      {msg.time}
                    </p>
                  </div>
                  {msg.sender === "user" && (
                    <div className="shrink-0 rounded-full bg-primary/10 p-1.5 h-7 w-7 flex items-center justify-center mt-1">
                      <User className="h-3.5 w-3.5 text-primary" />
                    </div>
                  )}
                </motion.div>
              ))}
              {typing && (
                <div className="flex gap-2 items-start">
                  <div className="shrink-0 rounded-full bg-primary/10 p-1.5 h-7 w-7 flex items-center justify-center">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEnd} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto shrink-0">
              {quickReplies.map(q => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="shrink-0 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-border p-3 shrink-0">
              <form
                onSubmit={e => { e.preventDefault(); sendMessage(input); }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ketik pesan..."
                  className="flex-1 rounded-full border border-border bg-secondary px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="gradient-primary rounded-full p-2.5 text-primary-foreground disabled:opacity-40 hover:scale-105 transition-transform"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;

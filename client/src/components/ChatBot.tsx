import { MessageCircle, X, Send, Share2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour ! 👋 Je suis l\'assistant Dehbi Voyages. Comment puis-je vous aider ?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fallbackResponse = 'Je peux vous renseigner sur nos services, destinations, réservations et voyages organisés. Pour un prix ou une disponibilité exacte, contactez Dehbi Voyages sur WhatsApp au +212 6 63 38 10 04 ou par email à Dehbivoyages23@gmail.com.';

  const handleShareOnWhatsApp = () => {
    const transcript = messages
      .map((message) => `${message.sender === 'user' ? 'Client' : 'Dehbi Assistant'} : ${message.text}`)
      .join('\n\n');
    const whatsappMessage = `Bonjour Dehbi Voyages, voici ma conversation avec Dehbi Assistant :\n\n${transcript}\n\nMerci de me répondre au sujet de ma demande.`;
    window.open(`https://wa.me/212663381004?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Ajouter le message de l'utilisateur
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const history = [...messages, userMessage]
        .slice(-10)
        .map((message) => ({ role: message.sender === 'user' ? 'user' as const : 'assistant' as const, content: message.text }));
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      const payload = await response.json() as { reply?: string };
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: response.ok && payload.reply ? payload.reply : fallbackResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch {
      setMessages((prev) => [...prev, {
        id: (Date.now() + 1).toString(),
        text: fallbackResponse,
        sender: 'bot',
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 left-6 z-40 flex items-center justify-center gap-2 rounded-full border border-[#6BFF42]/60 bg-[#2E7D32] p-3 text-[#F2FFE9] shadow-lg shadow-[#2E7D32]/35 transition-all duration-300 hover:scale-105 hover:bg-[#256628] focus:outline-none focus:ring-2 focus:ring-[#6BFF42] focus:ring-offset-2 focus:ring-offset-background font-semibold text-sm"
          title="Chat Assistant"
        >
          <MessageCircle size={20} />
          <span className="hidden sm:inline">Assistant</span>
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#B8E986] text-xs font-bold text-[#173C20]">
            ?
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 z-50 flex w-96 max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#6BFF42]/40 bg-[#F2FAEC] shadow-2xl shadow-[#173C20]/25">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#2E7D32] to-[#4E9F3D] p-4 text-white">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} />
              <div>
                <h3 className="font-semibold">Dehbi Assistant</h3>
                <p className="text-xs text-[#E6FFD8]">En ligne 24/7 · Agent IA</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Fermer Dehbi Assistant"
              onClick={() => setIsOpen(false)}
              className="rounded p-1 transition-colors hover:bg-[#256628]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#EAF5E2] p-4" style={{ maxHeight: '400px' }}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-[#4E9F3D] text-white rounded-br-none'
                      : 'bg-white text-[#173C20] border border-[#B8D7A3] rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-[#E6FFD8]' : 'text-[#63805D]'}`}>
                    {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-lg rounded-bl-none border border-[#B8D7A3] bg-white px-4 py-2 text-[#173C20]">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="border-t border-[#B8D7A3] bg-[#F7FCF2] p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Posez votre question..."
                className="flex-1 rounded-lg border border-[#B8D7A3] bg-white px-3 py-2 text-sm text-[#173C20] focus:outline-none focus:ring-2 focus:ring-[#4E9F3D]"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="rounded-lg bg-[#2E7D32] px-4 py-2 text-white transition-colors hover:bg-[#256628] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="mt-2 text-xs text-[#63805D]">
              💡 Posez des questions sur nos voyages, tarifs, réservations, etc.
            </p>
            <button
              type="button"
              onClick={handleShareOnWhatsApp}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1EBE5D] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
              aria-label="Envoyer la conversation de Dehbi Assistant sur WhatsApp"
            >
              <Share2 size={16} aria-hidden="true" />
              Envoyer la conversation sur WhatsApp
            </button>
          </form>
        </div>
      )}
    </>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mic, MicOff, Volume2, VolumeX, Sparkles, AlertCircle, Bot, User } from 'lucide-react';
import { ChatMessage, LanguageCode } from '../types';
import { DICTIONARY } from '../data';

interface SakinChatProps {
  currentLanguage: LanguageCode;
}

const CHAT_DICT = {
  assistantTitle: {
    ar: 'مساعدك السياحي بالذكاء الاصطناعي',
    ber: 'Amsellef inek n usiged s IA',
    fr: 'Votre conseiller touristique intelligent',
    en: 'Your intelligent tourist advisor',
    es: 'Su asesor turístico inteligente'
  },
  sttError: {
    ar: 'خطأ في التعرف على الصوت. يرجى المحاولة ثانية.',
    ber: 'Erreur n tmeslayt. Ales-d.',
    fr: 'Erreur de reconnaissance vocale. Réessayez.',
    en: 'Speech recognition error. Please try again.',
    es: 'Error de reconocimiento de voz. Inténtelo de nuevo.'
  },
  sttNotSupported: {
    ar: 'التعرف على الصوت غير مدعوم في هذا المتصفح.',
    ber: 'Reconnaissance vocale ur telli deg iminig-agi.',
    fr: 'La reconnaissance vocale n’est pas supportée sur ce navigateur.',
    en: 'Speech recognition is not supported on this browser.',
    es: 'El reconocimiento de voz no es compatible con este navegador.'
  },
  connectionError: {
    ar: 'تعذر الاتصال بـ "ساكن" حاليًا. يرجى التحقق من الاتصال بالإنترنت.',
    ber: 'Ur nezmir ara ad nmeslay d Sakin. Sgured internet.',
    fr: 'Impossible de joindre Sakin pour le moment. Veuillez vérifier votre connexion.',
    en: 'Unable to connect to Sakin right now. Please check your internet connection.',
    es: 'Imposible conectar con Sakin en este momento. Por favor verifique su conexión.'
  },
  unmuteSound: {
    ar: 'تفعيل الصوت',
    ber: 'Sers imesli',
    fr: 'Activer le son',
    en: 'Enable sound',
    es: 'Activar sonido'
  },
  muteSound: {
    ar: 'كتم الصوت',
    ber: 'Kkes imesli',
    fr: 'Désactiver le son',
    en: 'Disable sound',
    es: 'Desactivar sonido'
  },
  speakVoice: {
    ar: 'التحدث بصوت مسموع',
    ber: 'Msel s taɣect',
    fr: 'Parler de vive voix',
    en: 'Speak aloud',
    es: 'Hablar en voz alta'
  }
};

export default function SakinChat({ currentLanguage }: SakinChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'sakin',
      text: DICTIONARY.welcomeMessage[currentLanguage],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Dynamically translate the welcome message when currentLanguage changes
  useEffect(() => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === 'welcome'
          ? { ...msg, text: DICTIONARY.welcomeMessage[currentLanguage] }
          : msg
      )
    );
  }, [currentLanguage]);

  // Handle Speech Recognition (STT)
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      // Select appropriate language code
      const langMap: { [key in LanguageCode]: string } = {
        ar: 'ar-DZ',
        ber: 'kab-DZ',
        fr: 'fr-FR',
        en: 'en-US',
        es: 'es-ES',
        de: 'de-DE'
      };
      rec.lang = langMap[currentLanguage] || 'fr-FR';

      rec.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      rec.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setInputValue(text);
      };

      rec.onerror = (e: any) => {
        console.error(e);
        setError(CHAT_DICT.sttError[currentLanguage]);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [currentLanguage]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setError(CHAT_DICT.sttNotSupported[currentLanguage]);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  // Handle Text-to-Speech (TTS)
  const speakText = (text: string) => {
    if (isMuted) return;
    
    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    // Clean text from markdown bold/italic tags
    const cleanText = text.replace(/[\*\#\_]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Configure voice lang
    const langMap: { [key in LanguageCode]: string } = {
      ar: 'ar-DZ',
      ber: 'fr-FR', // Fallback as Tamazight speech models are rare in Web Speech API
      fr: 'fr-FR',
      en: 'en-US',
      es: 'es-ES',
      de: 'de-DE'
    };
    utterance.lang = langMap[currentLanguage] || 'fr-FR';
    utterance.rate = 1.0;

    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue.trim();
    setInputValue('');
    setError(null);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Package clean history for context
      const chatHistory = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-6) // Keep last 6 exchanges for token conservation
        .map((m) => ({
          sender: m.sender,
          text: m.text,
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatHistory,
          language: currentLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error('Server returned an error');
      }

      const data = await response.json();
      const botReply = data.text;

      const botMessage: ChatMessage = {
        id: `sakin-${Date.now()}`,
        sender: 'sakin',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
      speakText(botReply);
    } catch (err) {
      console.error(err);
      setError(CHAT_DICT.connectionError[currentLanguage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="sakin-chat-section" className="flex flex-col h-[600px] bg-sleek-card backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-transparent to-sleek-accent/5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-sleek-accent flex items-center justify-center shadow-lg shadow-sleek-accent/20">
              <Bot className="w-5 h-5 text-black" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-sleek-card"></span>
          </div>
          <div>
            <h3 className="font-display font-semibold text-white tracking-wide text-lg flex items-center gap-2">
              {DICTIONARY.guideTab[currentLanguage]} <Sparkles className="w-4 h-4 text-sleek-accent animate-pulse" />
            </h3>
            <p className="text-xs text-white/50">
              {CHAT_DICT.assistantTitle[currentLanguage]}
            </p>
          </div>
        </div>

        {/* Audio Mute Switch */}
        <button
          onClick={() => {
            const nextMute = !isMuted;
            setIsMuted(nextMute);
            if (nextMute) window.speechSynthesis.cancel();
          }}
          className={`p-2 rounded-lg border transition-all ${
            isMuted
              ? 'border-red-500/30 text-red-400 bg-red-950/20'
              : 'border-white/10 text-white/60 hover:text-white hover:bg-white/5'
          }`}
          title={isMuted ? CHAT_DICT.unmuteSound[currentLanguage] : CHAT_DICT.muteSound[currentLanguage]}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-gray-850 bg-sleek-inner">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'user' ? 'bg-sleek-accent/20 border border-sleek-accent/30 text-sleek-accent' : 'bg-white/10 text-white'
                }`}
              >
                {msg.sender === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4 text-black" />
                )}
              </div>

              <div
                className={`p-4 rounded-2xl leading-relaxed text-xs shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-sleek-accent/20 text-white rounded-tr-none border border-sleek-accent/20'
                    : 'bg-white/5 text-white/90 rounded-tl-none border border-white/5'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div className="text-[10px] text-white/30 mt-2 text-right">{msg.timestamp}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 animate-pulse">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-tl-none text-white/70">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-sleek-accent rounded-full animate-bounce"></span>
                <span className="w-2.5 h-2.5 bg-sleek-accent rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2.5 h-2.5 bg-sleek-accent rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Error Banner */}
      {error && (
        <div className="mx-6 mb-2 p-3 bg-red-950/30 border border-red-500/20 rounded-xl flex items-center gap-2 text-xs text-red-400">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 bg-sleek-card border-t border-white/10 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleListening}
          className={`p-3 rounded-xl transition-all ${
            isListening
              ? 'bg-red-600 text-white animate-pulse'
              : 'bg-white/5 hover:bg-white/10 text-white/50 hover:text-white'
          }`}
          title={CHAT_DICT.speakVoice[currentLanguage]}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={DICTIONARY.placeholderChat[currentLanguage]}
          className="flex-1 bg-black/40 text-white placeholder-white/30 px-5 py-3 rounded-full border border-white/10 focus:outline-none focus:border-sleek-accent text-xs transition-colors"
        />

        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="p-3 bg-sleek-accent hover:brightness-110 text-black rounded-full transition-all shadow-lg shadow-sleek-accent/15 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}


import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, X, Send, Bot, Loader2, User, Globe, MapPin, 
  BrainCircuit, Image as ImageIcon, Settings2, ChevronDown 
} from 'lucide-react';
import { PRODUCTS } from '../types';
import GlassCard from './GlassCard';

// --- Configuration Types ---
type AI_MODE = 'chat' | 'search' | 'maps' | 'thinking' | 'image';
type IMG_SIZE = '1K' | '2K' | '4K';
type IMG_RATIO = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

// --- System Instruction ---
const SYSTEM_INSTRUCTION = `You are "Shanti", the advanced AI Beauty Advisor for Shanti Enterprises.
Your goal is to help customers find the perfect cosmetic products.

Our Product Catalog:
${JSON.stringify(PRODUCTS.map(p => ({ 
    name: p.name, 
    brand: p.brand, 
    category: p.category, 
    description: p.description,
    price: p.price
})))}

Rules:
1. Be friendly, futuristic, and professional.
2. For specific products, refer to our catalog.
`;

// --- Message Interface ---
interface Source {
    title: string;
    uri: string;
    type: 'web' | 'map';
}

interface Message {
  role: 'user' | 'model';
  text?: string;
  image?: string; // Base64 string for generated images
  sources?: Source[];
}

const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm Shanti. Choose a mode below to start: Chat, Search, Maps, Deep Think, or Image Gen." }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Settings State
  const [mode, setMode] = useState<AI_MODE>('chat');
  const [imgSize, setImgSize] = useState<IMG_SIZE>('1K');
  const [imgRatio, setImgRatio] = useState<IMG_RATIO>('1:1');
  const [showSettings, setShowSettings] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing, showSettings]);

  // --- Helper: Get Geolocation ---
  const getGeolocation = async (): Promise<{latitude: number, longitude: number} | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) resolve(null);
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        () => resolve(null) // Fail gracefully
      );
    });
  };

  // --- Main Send Handler ---
  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsProcessing(true);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        let response: GenerateContentResponse | null = null;
        let finalResponseText = "";
        let finalImage = "";
        let collectedSources: Source[] = [];

        // --- 1. SEARCH GROUNDING (gemini-3-flash-preview) ---
        if (mode === 'search') {
            response = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: userMsg,
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                    tools: [{ googleSearch: {} }],
                },
            });
            finalResponseText = response?.text || "";
            
            // Extract Search Sources
            const chunks = response?.candidates?.[0]?.groundingMetadata?.groundingChunks;
            if (chunks) {
                chunks.forEach((c: any) => {
                    if (c.web) collectedSources.push({ title: c.web.title, uri: c.web.uri, type: 'web' });
                });
            }
        }

        // --- 2. MAPS GROUNDING (gemini-2.5-flash) ---
        else if (mode === 'maps') {
            const coords = await getGeolocation();
            response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: userMsg,
                config: {
                    systemInstruction: "You are a location expert. Help users find stores and distributors.",
                    tools: [{ googleMaps: {} }],
                    toolConfig: coords ? {
                        retrievalConfig: { latLng: coords }
                    } : undefined
                },
            });
            finalResponseText = response?.text || "";

            // Extract Map Sources
            const chunks = response?.candidates?.[0]?.groundingMetadata?.groundingChunks;
            if (chunks) {
                chunks.forEach((c: any) => {
                    if (c.web) collectedSources.push({ title: c.web.title, uri: c.web.uri, type: 'web' }); // Sometimes maps returns web chunks
                    // Maps grounding structure can vary, typically contained in groundingChunks
                });
            }
        }

        // --- 3. DEEP THINKING (gemini-3-pro-preview) ---
        else if (mode === 'thinking') {
            response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: userMsg,
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                    thinkingConfig: { thinkingBudget: 32768 } // Max budget
                },
            });
            finalResponseText = response?.text || "";
        }

        // --- 4. IMAGE GENERATION (gemini-3-pro-image-preview) ---
        else if (mode === 'image') {
             response = await ai.models.generateContent({
                model: 'gemini-3-pro-image-preview',
                contents: { parts: [{ text: userMsg }] },
                config: {
                    imageConfig: {
                        imageSize: imgSize,
                        aspectRatio: imgRatio
                    }
                }
            });

            // Extract Image
            const parts = response?.candidates?.[0]?.content?.parts;
            if (parts) {
                for (const part of parts) {
                    if (part.inlineData) {
                        finalImage = part.inlineData.data;
                    } else if (part.text) {
                        finalResponseText += part.text;
                    }
                }
            }
            if (!finalResponseText && finalImage) finalResponseText = "Here is your generated image:";
        }

        // --- 5. GENERAL CHAT (gemini-3-pro-preview) ---
        else {
             // Chat mode default
             const chat = ai.chats.create({
                model: 'gemini-3-pro-preview',
                config: { systemInstruction: SYSTEM_INSTRUCTION }
             });
             const chatResp = await chat.sendMessage(userMsg);
             finalResponseText = chatResp.text || "";
        }

        // --- Update UI ---
        setMessages(prev => [...prev, { 
            role: 'model', 
            text: finalResponseText, 
            image: finalImage,
            sources: collectedSources.length > 0 ? collectedSources : undefined
        }]);

    } catch (error: any) {
        console.error("AI Error:", error);
        setMessages(prev => [...prev, { role: 'model', text: `Error: ${error.message || "Something went wrong."}` }]);
    } finally {
        setIsProcessing(false);
    }
  };

  // --- Render Mode Icon ---
  const getModeIcon = (m: AI_MODE) => {
    switch(m) {
        case 'search': return <Globe size={16} />;
        case 'maps': return <MapPin size={16} />;
        case 'thinking': return <BrainCircuit size={16} />;
        case 'image': return <ImageIcon size={16} />;
        default: return <Bot size={16} />;
    }
  };

  const getModeLabel = (m: AI_MODE) => {
      switch(m) {
          case 'search': return "Google Search";
          case 'maps': return "Maps Locator";
          case 'thinking': return "Deep Think";
          case 'image': return "Image Studio";
          default: return "AI Chat";
      }
  };

  return (
    <>
      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_25px_rgba(219,39,119,0.6)] border border-white/20 text-white flex items-center justify-center overflow-hidden group"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full"></div>
        {isOpen ? <X size={28} /> : <Sparkles size={28} className="animate-pulse" />}
      </motion.button>

      {/* Main Container */}
      <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                className="fixed bottom-24 right-4 md:right-6 z-50 w-[95vw] md:w-[400px] h-[650px] max-h-[80vh]"
            >
                <GlassCard className="flex flex-col h-full overflow-hidden border-pink-500/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] !bg-gray-900/90 backdrop-blur-3xl">
                    
                    {/* Header */}
                    <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                                    <Bot size={20} className="text-white"/>
                                </div>
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-900 rounded-full"></span>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg leading-none">Shanti AI</h3>
                                <p className="text-[10px] text-pink-300 font-mono tracking-wider flex items-center gap-1 mt-1">
                                    {getModeIcon(mode)} {getModeLabel(mode)}
                                </p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setShowSettings(!showSettings)}
                            className={`p-2 rounded-full hover:bg-white/10 transition-colors ${showSettings ? 'bg-white/10 text-pink-400' : 'text-gray-400'}`}
                        >
                            <Settings2 size={20} />
                        </button>
                    </div>

                    {/* Settings Panel */}
                    <AnimatePresence>
                        {showSettings && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="bg-black/40 border-b border-white/10 overflow-hidden"
                            >
                                <div className="p-4 space-y-4">
                                    {/* Mode Selector */}
                                    <div>
                                        <label className="text-xs text-gray-400 font-bold uppercase mb-2 block">Select Mode</label>
                                        <div className="grid grid-cols-5 gap-2">
                                            {(['chat', 'search', 'maps', 'thinking', 'image'] as AI_MODE[]).map((m) => (
                                                <button
                                                    key={m}
                                                    onClick={() => setMode(m)}
                                                    className={`p-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-all ${
                                                        mode === m ? 'bg-pink-500/20 text-pink-400 border border-pink-500/50' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                                    }`}
                                                >
                                                    {getModeIcon(m)}
                                                    <span className="text-[9px]">{m.charAt(0).toUpperCase() + m.slice(1)}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Image Settings (Only visible in image mode) */}
                                    {mode === 'image' && (
                                        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
                                            <div>
                                                <label className="text-xs text-gray-400 font-bold uppercase mb-2 block">Resolution</label>
                                                <div className="relative">
                                                    <select 
                                                        value={imgSize}
                                                        onChange={(e) => setImgSize(e.target.value as IMG_SIZE)}
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:border-pink-500 appearance-none outline-none"
                                                    >
                                                        <option value="1K" className="bg-gray-900">1K</option>
                                                        <option value="2K" className="bg-gray-900">2K</option>
                                                        <option value="4K" className="bg-gray-900">4K</option>
                                                    </select>
                                                    <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-400 font-bold uppercase mb-2 block">Aspect Ratio</label>
                                                <div className="relative">
                                                    <select 
                                                        value={imgRatio}
                                                        onChange={(e) => setImgRatio(e.target.value as IMG_RATIO)}
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:border-pink-500 appearance-none outline-none"
                                                    >
                                                        <option value="1:1" className="bg-gray-900">1:1 (Square)</option>
                                                        <option value="3:4" className="bg-gray-900">3:4 (Portrait)</option>
                                                        <option value="4:3" className="bg-gray-900">4:3 (Landscape)</option>
                                                        <option value="9:16" className="bg-gray-900">9:16 (Mobile)</option>
                                                        <option value="16:9" className="bg-gray-900">16:9 (Wide)</option>
                                                    </select>
                                                    <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((m, i) => (
                            <motion.div 
                                key={i} 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex flex-col gap-1 max-w-[85%] ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                                    <div className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-white/10' : 'bg-gradient-to-br from-purple-500/50 to-pink-500/50'}`}>
                                            {m.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                                        </div>
                                        <div className={`
                                            p-3 rounded-2xl text-sm leading-relaxed
                                            ${m.role === 'user' 
                                                ? 'bg-pink-600 text-white rounded-tr-none shadow-lg' 
                                                : 'bg-white/10 border border-white/10 text-gray-100 rounded-tl-none backdrop-blur-md'}
                                        `}>
                                            {/* Text Content */}
                                            {m.text && <p className="whitespace-pre-wrap">{m.text}</p>}

                                            {/* Image Content */}
                                            {m.image && (
                                                <div className="mt-2 rounded-lg overflow-hidden border border-white/20">
                                                    <img src={`data:image/png;base64,${m.image}`} alt="Generated" className="w-full h-auto" />
                                                </div>
                                            )}

                                            {/* Sources/Grounding */}
                                            {m.sources && m.sources.length > 0 && (
                                                <div className="mt-3 pt-2 border-t border-white/10">
                                                    <p className="text-[10px] uppercase text-gray-400 font-bold mb-1 flex items-center gap-1">
                                                        <Globe size={10} /> References
                                                    </p>
                                                    <ul className="space-y-1">
                                                        {m.sources.map((s, idx) => (
                                                            <li key={idx}>
                                                                <a href={s.uri} target="_blank" rel="noopener noreferrer" className="text-xs text-pink-300 hover:text-white truncate block max-w-[200px]">
                                                                    {s.title || s.uri}
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        
                        {isProcessing && (
                            <div className="flex justify-start">
                                <div className="flex gap-2">
                                     <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/50 to-pink-500/50 flex-shrink-0 flex items-center justify-center">
                                        <Sparkles size={14} />
                                    </div>
                                    <div className="bg-white/10 border border-white/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                                        <Loader2 size={16} className="animate-spin text-pink-400"/>
                                        <span className="text-xs text-gray-400 animate-pulse">
                                            {mode === 'thinking' ? 'Deep thinking...' : mode === 'image' ? 'Generating art...' : 'Processing...'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-white/10 bg-white/5">
                        <div className="relative group">
                            <input 
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder={
                                    mode === 'image' ? "Describe the image you want..." :
                                    mode === 'search' ? "Ask about latest prices/news..." :
                                    mode === 'thinking' ? "Ask a complex question..." :
                                    "Type your message..."
                                }
                                disabled={isProcessing}
                                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-pink-500 text-sm text-white placeholder-gray-500 transition-all shadow-inner disabled:opacity-50"
                            />
                            <button 
                                onClick={handleSend}
                                disabled={isProcessing || !input.trim()}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-pink-500/20 text-pink-400 hover:bg-pink-500 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-pink-400"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAdvisor;

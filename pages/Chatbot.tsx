
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

export const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'Hello! I am MindWELL AI. I am here to listen and support you. You can type or speak to me.',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeakingEnabled, setIsSpeakingEnabled] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Speech Recognition Refs
  const recognitionRef = useRef<any>(null);
  // Track the latest input value to avoid stale closures in event listeners
  const inputStateRef = useRef(input);
  // Track the text that was present before the current speech session started
  const baseInputRef = useRef('');

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Keep inputStateRef in sync
  useEffect(() => {
    inputStateRef.current = input;
  }, [input]);

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = true; // Enable interim results for immediate feedback
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onstart = () => {
            setIsListening(true);
            // Snapshot the current input so we can append to it
            baseInputRef.current = inputStateRef.current;
        };

        recognitionRef.current.onresult = (event: any) => {
            let currentTranscript = '';
            
            // Collect all transcript results (interim and final)
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                currentTranscript += event.results[i][0].transcript;
            }

            // Append current speech to the base input
            // Add a space if the base input is not empty and doesn't end with a space
            const separator = baseInputRef.current && !baseInputRef.current.match(/\s$/) ? ' ' : '';
            setInput(baseInputRef.current + separator + currentTranscript);
        };

        recognitionRef.current.onerror = (event: any) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
            if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                alert("Microphone access blocked. Please allow microphone permission in your browser settings to use voice features.");
            }
        };

        recognitionRef.current.onend = () => {
            setIsListening(false);
        };
    } else {
        console.warn("Speech Recognition API not supported in this browser.");
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const speakText = (text: string) => {
      if (!isSpeakingEnabled) return;
      
      // Cancel any current speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 1;
      utterance.pitch = 1;
      
      // Try to find a nice female voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => voice.name.includes('Google US English') || voice.name.includes('Samantha'));
      if (preferredVoice) utterance.voice = preferredVoice;

      window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
      if (!recognitionRef.current) {
          alert("Your browser does not support voice input. Please use Chrome or Edge.");
          return;
      }

      if (isListening) {
          recognitionRef.current.stop();
          setIsListening(false);
      } else {
          // baseInput set in onstart
          try {
            recognitionRef.current.start();
          } catch (e) {
            console.error("Failed to start recognition:", e);
            alert("Could not start microphone. Please ensure you have granted permission.");
            setIsListening(false);
          }
      }
  };

  const handleSend = async (e: React.FormEvent | null, manualText?: string) => {
    if (e) e.preventDefault();
    
    const textToSend = manualText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await geminiService.sendMessage(userMsg.text);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, botMsg]);
      speakText(responseText);

    } catch (error) {
       console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-white flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-2.5 rounded-2xl shadow-lg shadow-teal-100">
                <Bot className="text-white" size={24} />
            </div>
            <div>
                <h2 className="font-bold text-gray-900">MindWELL Assistant</h2>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <p className="text-xs text-gray-500 font-medium">Online & Listening</p>
                </div>
            </div>
        </div>
        
        <button 
            onClick={() => setIsSpeakingEnabled(!isSpeakingEnabled)}
            className={`p-2 rounded-full transition-all ${isSpeakingEnabled ? 'bg-teal-100 text-teal-600' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
            title={isSpeakingEnabled ? "Mute Voice" : "Enable Voice Output"}
        >
            {isSpeakingEnabled ? <Volume2 size={20}/> : <VolumeX size={20}/>}
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-4 text-sm md:text-base leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-teal-600 text-white rounded-br-none'
                  : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none px-5 py-4 shadow-sm">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <form onSubmit={handleSend} className="flex gap-3 max-w-4xl mx-auto items-end">
          <div className="flex-1 bg-gray-100 rounded-3xl flex items-center p-2 transition-all focus-within:ring-2 focus-within:ring-teal-500 focus-within:bg-white border border-transparent focus-within:border-teal-200">
            <button
                type="button"
                onClick={toggleListening}
                className={`p-3 rounded-full transition-all duration-300 ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-500 hover:bg-gray-200'}`}
                title="Speak"
            >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isListening ? "Listening..." : "Type a message..."}
                className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 py-3 px-2 text-gray-700 placeholder-gray-400"
                rows={1}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend(e);
                    }
                }}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-teal-600 text-white p-4 rounded-full hover:bg-teal-700 transition-all shadow-lg shadow-teal-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none hover:scale-105 active:scale-95"
          >
            <Send size={20} />
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-2">
            MindWELL AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

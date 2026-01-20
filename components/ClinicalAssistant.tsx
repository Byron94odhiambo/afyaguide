
import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, User, Bot, Loader2, Info, Square, MicOff } from 'lucide-react';
import { Language } from '../types';
import { clinicalChat } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isAudio?: boolean;
}

const ClinicalAssistant: React.FC<{ lang: Language }> = ({ lang }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: lang === 'en' 
      ? "Jambo! I am MedGemma, your clinical assistant. How can I help you support a mother today?" 
      : "Jambo! Mimi ni MedGemma, msaidizi wako wa kliniki. Nawezaje kukusaidia kumlinda mama leo?" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, isLoading, isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await handleAudioSend(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingDuration(0);
      timerRef.current = window.setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Please grant microphone permissions to use voice input.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleAudioSend = async (blob: Blob) => {
    setIsLoading(true);
    setMessages(prev => [...prev, { role: 'user', content: "🎤 Sent a voice message", isAudio: true }]);

    try {
      const base64 = await blobToBase64(blob);
      const response = await clinicalChat({ data: base64, mimeType: 'audio/webm' }, []);
      setMessages(prev => [...prev, { role: 'assistant', content: response || "Pole, I couldn't process the audio." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Error processing audio query." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await clinicalChat(userMsg, []);
    setMessages(prev => [...prev, { role: 'assistant', content: response || "Something went wrong." }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      {/* Header */}
      <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
            <Bot size={24} />
          </div>
          <div>
            <h3 className="font-bold">MedGemma Advisor</h3>
            <p className="text-xs text-indigo-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              {lang === 'en' ? 'Multimodal Audio/Text Active' : 'Sauti/Maandishi Inatumika'}
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <Info size={20} />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-white border border-slate-200 text-slate-600 shadow-sm'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-700 shadow-sm rounded-tl-none'
              }`}>
                {msg.isAudio ? (
                  <div className="flex items-center gap-2 italic">
                    <Mic size={14} />
                    <span>{msg.content}</span>
                  </div>
                ) : msg.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-indigo-600 shadow-sm flex items-center justify-center">
                <Loader2 size={16} className="animate-spin" />
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-2xl rounded-tl-none flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}
        {isRecording && (
          <div className="flex justify-end">
            <div className="flex gap-3 items-center bg-rose-50 border border-rose-200 px-4 py-2 rounded-2xl animate-pulse">
              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                {lang === 'en' ? 'Recording' : 'Inarekodi'} {formatDuration(recordingDuration)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2 max-w-4xl mx-auto bg-slate-100 p-2 rounded-2xl focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
          <button 
            onClick={isRecording ? stopRecording : startRecording}
            className={`p-2 rounded-xl transition-all shadow-sm ${
              isRecording 
                ? 'bg-rose-600 text-white animate-pulse' 
                : 'text-slate-500 hover:text-indigo-600 hover:bg-white'
            }`}
            title={isRecording ? "Stop Recording" : "Voice Message"}
          >
            {isRecording ? <Square size={20} /> : <Mic size={20} />}
          </button>
          
          <input 
            type="text" 
            disabled={isRecording}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isRecording ? "Listening..." : (lang === 'en' ? "Ask about symptoms, protocols..." : "Uliza kuhusu dalili, itifaki...")}
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 disabled:opacity-50"
          />
          
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading || isRecording}
            className={`p-2 rounded-xl transition-all shadow-md ${
              input.trim() && !isLoading && !isRecording ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-300 text-slate-50 cursor-not-allowed'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-2">
          MedGemma is an AI assistant. {lang === 'en' ? 'Voice input enabled.' : 'Sauti inatumika.'}
        </p>
      </div>
    </div>
  );
};

export default ClinicalAssistant;

"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, X, MessageSquare, Sparkles, Volume2, Waves, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { voiceChatAction } from "@/features/voice/actions";
import { useRouter } from "next/navigation";
import { usePostHog } from "posthog-js/react";

export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const router = useRouter();
  const posthog = usePostHog();

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Web Speech API for Hindi
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "hi-IN";

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            const final = event.results[i][0].transcript;
            setTranscript(final);
            processSpeech(final);
          } else {
            interimTranscript += event.results[i][0].transcript;
            setTranscript(interimTranscript);
          }
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript("");
      setAiResponse("");
      setIsListening(true);
      recognitionRef.current?.start();
    }
  };

  const processSpeech = async (text: string) => {
    if (!text) return;
    setIsThinking(true);

    // Tracking query trigger
    posthog.capture("voice_assistant_query", {
        transcript: text,
        has_text: !!text
    });

    try {
      const res = await voiceChatAction(text, { role: "farmer", state: "Punjab" });
      if (res.text) {
        setAiResponse(res.text);
        speakText(res.text);
        
        // Tracking successful AI response
        posthog.capture("voice_assistant_response", {
            action_intent: res.action || "none"
        });

        if (res.action && res.action !== "none") {
            const routeMap: any = {
                "navigate_to_listings": "/farmer/listings",
                "navigate_to_diagnose": "/farmer/diagnose",
                "navigate_to_schemes": "/farmer/schemes"
            };
            if (routeMap[res.action]) {
                setTimeout(() => router.push(routeMap[res.action]), 2000);
            }
        }
      }
    } catch (err) {
      console.error("Voice AI error:", err);
    } finally {
      setIsThinking(false);
    }
  };

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "hi-IN";
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div 
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <Button 
          onClick={() => setIsOpen(!isOpen)}
          className={`h-16 w-16 rounded-full shadow-2xl p-0 transition-all duration-300 relative overflow-hidden group ${
            isOpen ? "bg-red-500 hover:bg-red-600" : "bg-green-700 hover:bg-green-800"
          }`}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          
          <span className="absolute inset-0 bg-white/20 animate-ping opacity-0 group-hover:opacity-100 duration-1000 group-hover:block hidden" />
        </Button>
      </motion.div>

      {/* Voice Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 z-50"
          >
            <Card className="border-0 shadow-2xl rounded-[2rem] overflow-hidden ring-4 ring-green-50 bg-white shadow-green-200/50">
              <div className="bg-gradient-to-br from-green-700 to-green-900 p-6 text-white text-center relative">
                <Badge className="bg-white/10 text-white border-0 mb-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  AI Voice Hub
                </Badge>
                <div className="flex justify-center mb-4">
                    <div className="relative">
                        <div className={`p-4 rounded-full bg-white/10 transition-all duration-300 ${isListening ? "animate-pulse bg-green-400/20" : ""}`}>
                            {isThinking ? <Loader2 className="h-8 w-8 animate-spin" /> : isListening ? <Waves className="h-8 w-8" /> : isSpeaking ? <Volume2 className="h-8 w-8" /> : <Sparkles className="h-8 w-8" />}
                        </div>
                    </div>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">How can I help you?</h3>
                <p className="text-[10px] font-bold text-green-100/70 mt-2 uppercase">नमस्ते, आप मुझसे कुछ भी पूछ सकते हैं।</p>
              </div>

              <CardContent className="p-6 space-y-4 min-h-[160px] flex flex-col justify-center text-center">
                <AnimatePresence mode="wait">
                    {transcript && (
                        <motion.div 
                            key="transcript"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-gray-50 p-4 rounded-2xl border border-gray-100"
                        >
                            <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Hearing</p>
                            <p className="text-sm font-bold text-gray-700 leading-relaxed">"{transcript}"</p>
                        </motion.div>
                    )}

                    {aiResponse && (
                        <motion.div 
                            key="response"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-green-50 p-4 rounded-2xl border border-green-100"
                        >
                            <p className="text-[10px] font-black uppercase text-green-700 mb-1 tracking-widest">Assistant</p>
                            <p className="text-sm font-bold text-green-800 leading-relaxed">{aiResponse}</p>
                        </motion.div>
                    )}

                    {!transcript && !aiResponse && !isThinking && (
                        <motion.div 
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-4"
                        >
                            <div className="h-12 w-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                                <MessageSquare className="h-6 w-6" />
                            </div>
                            <p className="text-xs font-bold text-gray-400">Press the mic button and speak in Hindi or English triggers nodes effortlessly.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
              </CardContent>

              <div className="p-6 pt-0">
                <Button 
                   onClick={toggleListening}
                   disabled={isThinking || isSpeaking}
                   className={`w-full h-14 rounded-2xl font-black uppercase text-xs tracking-widest transition-all ${
                     isListening ? "bg-red-100 text-red-600 hover:bg-red-200" : "bg-green-700 text-white hover:bg-green-800 shadow-xl shadow-green-100"
                   }`}
                >
                    {isListening ? (
                         <>Stop Manual Trigger</>
                    ) : (
                         <><Mic className="h-4 w-4 mr-2" /> Start Listening</>
                    )}
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

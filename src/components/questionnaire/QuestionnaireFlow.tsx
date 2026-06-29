"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { useTTS } from '@/hooks/useTTS';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { ProgressBar } from './ProgressBar';
import { LanguageSelector } from './LanguageSelector';
import { ChatMessage, MessageProps } from './ChatMessage';
import { SummaryBlock } from './SummaryBlock';
import { SuggestionBlock } from './SuggestionBlock';
import { ArrowRight, Mic, Sparkles, User, Phone, MapPin, GraduationCap, Briefcase, Award, FileText, Zap, Sun, Moon } from 'lucide-react';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export const QuestionnaireFlow = () => {
  const { t, language, setLanguage } = useTranslation();
  const { speak, stop: stopTTS } = useTTS(language);

  const totalSteps = 5;
  const totalPhases = 3;
  const [currentPhase, setCurrentPhase] = useState(1);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<MessageProps[]>([]);
  const [micLocked, setMicLocked] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  // Initialize first question
  useEffect(() => {
    if (messages.length === 0) {
      const questionText = t(`questions.1`);
      setMessages([{
        id: 'q-1',
        type: 'ai',
        text: questionText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      // Attempt to play TTS on mount (might be blocked by browser without user interaction, 
      // but we do it when language changes or starts)
      speak(questionText);
    }
  }, [t, speak, messages.length]);

  // Update language of all existing AI questions if language changes
  useEffect(() => {
    if (messages.length > 0) {
      setMessages(prev => prev.map(msg => {
        if (msg.type === 'ai') {
          // Re-translate based on step logic (we assume id is 'q-1', 'q-2' etc.)
          const stepMatch = msg.id.match(/q-(\d+)/);
          if (stepMatch && stepMatch[1]) {
            return { ...msg, text: t(`questions.${stepMatch[1]}`) };
          }
        }
        return msg;
      }));
    }
  }, [language, t]);

  // Update input text when speech transcript changes
  useEffect(() => {
    if (listening && transcript) {
      setInputText(transcript);
    }
  }, [transcript, listening]);

  // Handle auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Cleanup toast on unmount
  useEffect(() => {
    return () => {
      toast.dismiss('mic-toast');
    };
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#0E5A6F', '#ffffff']
    });
  };

  const handleSend = () => {
    if (!inputText.trim() || micLocked) return;

    const userText = inputText.trim();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Create new array with user answer
    const newMessages: MessageProps[] = [...messages, {
      id: `a-${currentStep}-${Date.now()}`,
      type: 'user',
      text: userText,
      timestamp: time
    }];

    setAnswers(prev => ({ ...prev, [currentStep]: userText }));
    setInputText("");
    resetTranscript();

    // Add next question if available
    if (currentStep < totalSteps) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      const nextQuestion = t(`questions.${nextStep}`);

      newMessages.push({
        id: `q-${nextStep}`,
        type: 'ai',
        text: nextQuestion,
        timestamp: time
      });
      speak(nextQuestion);
    } else if (currentStep === totalSteps) {
      // Transition to Phase 2
      setCurrentPhase(2);
      toast.success("Questions terminées !");
    }

    setMessages(newMessages);
  };

  const handleSummarySave = (step: number, newValue: string) => {
    setAnswers(prev => ({ ...prev, [step]: newValue }));
  };

  const handleFinalSubmit = () => {
    setCurrentPhase(3);
    toast.success("Informations validées !");
  };

  const handlePhase3Submit = () => {
    triggerConfetti();
    toast.success("Redirection vers les modèles...");
  };

  const suggestions = [
    { icon: Award, title: "Titre plus impactant", desc: "Ajoutez des mots clés pertinents", type: 'note' as const, label: "Haute" },
    { icon: FileText, title: "Résumé professionnel", desc: "Rendez-le plus percutant", type: 'button' as const, label: "Corriger" },
    { icon: Briefcase, title: "Expérience", desc: "Détaillez vos missions", type: 'button' as const, label: "Corriger" },
    { icon: Zap, title: "Compétences", desc: "Ajoutez des compétences clés", type: 'note' as const, label: "Haute" },
  ];

  // Helper for SummaryBlock icons and labels
  const getSummaryConfig = (step: number) => {
    const configs: Record<number, { icon: any, label: string }> = {
      1: { icon: User, label: "Nom complet" },
      2: { icon: Phone, label: "Téléphone" },
      3: { icon: MapPin, label: "Localisation" },
      4: { icon: GraduationCap, label: "Dernier diplôme" },
      5: { icon: Briefcase, label: "Profession" },
    };
    return configs[step] || { icon: User, label: "Information" };
  };

  const toggleListening = () => {
    if (!browserSupportsSpeechRecognition) {
      toast.error("Votre navigateur ne supporte pas la reconnaissance vocale.");
      return;
    }

    if (micLocked) {
      SpeechRecognition.stopListening();
      setMicLocked(false);
      toast.dismiss('mic-toast');
    } else {
      resetTranscript();
      const langCode = language === 'fr' ? 'fr-FR' : language === 'en' ? 'en-US' : 'fr-FR';
      SpeechRecognition.startListening({ continuous: true, language: langCode });
      setMicLocked(true);
      toast.loading("Enregistrement vocal en cours...", { id: 'mic-toast' });
    }
  };

  return (
    <div className="flex flex-col w-full max-w-lg mx-auto h-full max-h-[100dvh] pt-6 pb-2 px-4 relative z-10 overflow-hidden">

      {/* Header Area (Fixed) */}
      <div className="shrink-0 flex flex-col items-center mt-2 w-full">
        <div className="flex items-center w-full justify-between gap-4">
          <div className="flex-1">
            <ProgressBar
              currentStep={currentPhase}
              totalSteps={totalPhases}
              label={t('step', { current: currentPhase, total: totalPhases })}
            />
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-10 h-10 shrink-0 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-gray-200 dark:border-white/10 shadow-sm flex items-center justify-center hover:scale-105 transition-all duration-300"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-gold" />
            ) : (
              <Moon className="w-5 h-5 text-petrol" />
            )}
          </button>
        </div>
        <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
        {currentPhase === 1 && (
          <span className="text-xs text-petrol/60 font-semibold mt-1">
            Question {currentStep} sur {totalSteps}
          </span>
        )}
      </div>

      {/* Main Content Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto w-full px-2 py-4 scroll-smooth">
        {currentPhase === 1 && (
          <>
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                {...msg}
                onPlayAudio={msg.type === 'ai' ? () => speak(msg.text) : undefined}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}

        {currentPhase === 2 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col w-full px-2 pb-10"
          >
            <div className="mb-6 mt-2 text-center">
              <h2 className="text-2xl font-bold text-petrol mb-1">Résumé de vos informations</h2>
              <p className="text-sm text-petrol/60 font-medium">Vérifiez que tout est correct</p>
            </div>
            
            <div className="flex flex-col gap-0 w-full">
              {[1, 2, 3, 4, 5].map((step) => {
                const config = getSummaryConfig(step);
                return (
                  <SummaryBlock 
                    key={step}
                    icon={config.icon}
                    label={config.label}
                    value={answers[step]}
                    onSave={(val) => handleSummarySave(step, val)}
                  />
                );
              })}
            </div>
          </motion.div>
        )}

        {currentPhase === 3 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col w-full px-2 pb-10"
          >
            <div className="mb-6 mt-2 flex items-center gap-4 text-left">
              <div className="relative w-28 h-28 shrink-0">
                <Image 
                  src="/images/suggestions IA.png" 
                  alt="Robot IA" 
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-2xl font-bold text-petrol mb-1">Suggestions IA ✨</h2>
                <p className="text-sm text-petrol/60 font-medium leading-relaxed">
                  Nous avons des suggestions pour améliorer votre CV
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-0 w-full">
              {suggestions.map((sug, i) => (
                <SuggestionBlock
                  key={i}
                  icon={sug.icon}
                  title={sug.title}
                  description={sug.desc}
                  actionType={sug.type}
                  actionLabel={sug.label}
                  onActionClick={() => toast('Correction appliquée !', { icon: '✨' })}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Area (Fixed) */}
      <div className="shrink-0 w-full pt-2 flex flex-col items-center">
        {currentPhase === 1 && (
          <>
            <div className="flex items-center gap-2 mb-2 text-sm text-gray-500 font-medium">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>Cliquez sur une question pour la <span className="text-gold">réécouter</span> à voix haute.</span>
            </div>

            <div className="w-full relative bg-white dark:bg-zinc-900 rounded-full shadow-lg border border-gray-100 dark:border-zinc-800 flex items-center p-2 pl-6">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Écrivez ou parlez votre réponse..."
                disabled={micLocked}
                className="flex-1 bg-transparent border-none focus:outline-none text-gray-700 dark:text-gray-200 text-base placeholder:text-gray-400 disabled:opacity-50"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSend();
                }}
              />

              <div className="flex items-center gap-2">
                {/* Mic Button */}
                <div className="relative flex items-center justify-center">
                  {micLocked && (
                    <>
                      <motion.div
                        className="absolute inset-[-12px] rounded-full bg-gold/20 pointer-events-none"
                        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.div
                        className="absolute inset-[-6px] rounded-full bg-gold/40 pointer-events-none"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0.2, 0.8] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                      />
                    </>
                  )}
                  <button
                    onClick={toggleListening}
                    className={`relative z-10 p-3 rounded-full transition-all duration-300 ${micLocked
                      ? 'bg-petrol text-white shadow-inner shadow-black/30 scale-95'
                      : 'bg-green-50 text-petrol hover:bg-green-100 shadow-sm'
                      }`}
                  >
                    <Mic className={`w-5 h-5 ${micLocked ? 'animate-pulse' : ''}`} />
                  </button>
                </div>

                {/* Send Button */}
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim() || micLocked}
                  className="p-3 mr-1 rounded-full bg-gradient-to-tr from-gold to-yellow-400 text-white shadow-md hover:scale-105 disabled:opacity-40 disabled:hover:scale-100 transition-all duration-300"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        )}
        {currentPhase === 2 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="w-full"
          >
            <button 
              onClick={handleFinalSubmit}
              className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 text-white rounded-full p-2 pl-8 shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="font-bold text-lg">Suggestions IA</span>
              <div className="w-12 h-12 bg-gradient-to-tr from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-inner">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
            </button>
          </motion.div>
        )}

        {currentPhase === 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="w-full"
          >
            <button 
              onClick={handlePhase3Submit}
              className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 text-white rounded-full p-2 pl-8 shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="font-bold text-lg">Choisir le modèles de cv</span>
              <div className="w-12 h-12 bg-gradient-to-tr from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-inner">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
            </button>
          </motion.div>
        )}
      </div>

    </div>
  );
};

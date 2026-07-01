"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { useTTS } from '@/hooks/useTTS';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { ProgressBar } from './ProgressBar';
import { LanguageSelector } from './LanguageSelector';
import { ChatMessage, MessageProps } from './ChatMessage';
import { SummaryBlock } from './SummaryBlock';
import { SuggestionPhase } from './SuggestionPhase';
import { TemplatePhase } from './TemplatePhase';
import { ScorePhase } from './ScorePhase';
import { VerificationPhase } from './VerificationPhase';
import { FinalPhase } from './FinalPhase';
import { ArrowLeft, ArrowRight, Mic, User, Phone, MapPin, GraduationCap, Briefcase, Sun, Moon, CheckCircle, Volume2, Pencil } from 'lucide-react';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export const QuestionnaireFlow = () => {
  const { t, language, setLanguage } = useTranslation();
  const { speak, stop: stopTTS } = useTTS(language);

  const totalSteps = 5;
  const totalPhases = 7;
  const [currentPhase, setCurrentPhase] = useState(1);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedTemplate, setSelectedTemplate] = useState<string>('professionnel');
  const [selectedColor, setSelectedColor] = useState<string>('#0E5A6F');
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
      setCurrentStep(nextStep => nextStep + 1);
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
    setCurrentPhase(4);
    toast.success("Choisissez votre modèle de CV !");
  };

  const handlePhase4Submit = () => {
    setCurrentPhase(5);
    toast.success(`Modèle "${selectedTemplate}" appliqué !`);
  };

  const handlePhase5Submit = () => {
    setCurrentPhase(6);
  };

  const handlePhase6Submit = () => {
    setCurrentPhase(7);
    triggerConfetti();
    toast.success("Votre CV est prêt !");
  };

  const handleRestart = () => {
    setAnswers({});
    setMessages([]);
    setCurrentStep(1);
    setCurrentPhase(1);
    toast.success("Nouvelle session commencée");
  };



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

  const handleGoBack = () => {
    if (currentPhase > 1) {
      setCurrentPhase(prev => prev - 1);
    }
  };

  // Desktop sidebar navigation steps
  const sidebarSteps = [
    { id: 1, label: t('Questions & Informations'), phases: [1, 2] },
    { id: 2, label: t('Suggestions IA'), phases: [3] },
    { id: 3, label: t('Choix du modèle'), phases: [4] },
    { id: 4, label: t('Score & Finalisation'), phases: [5, 6, 7] },
  ];

  const isStepAccessible = (stepId: number) => {
    if (stepId === 1) return true;
    if (stepId === 2) return currentPhase >= 3;
    if (stepId === 3) return currentPhase >= 4;
    if (stepId === 4) return currentPhase >= 5;
    return false;
  };

  const handleStepClick = (stepId: number) => {
    if (!isStepAccessible(stepId)) return;
    if (stepId === 1) {
      setCurrentPhase(1);
    } else if (stepId === 2) {
      setCurrentPhase(3);
    } else if (stepId === 3) {
      setCurrentPhase(4);
    } else if (stepId === 4) {
      setCurrentPhase(5);
    }
  };

  return (
    <div className="w-full h-full min-h-[100dvh] max-h-[100dvh] overflow-hidden relative">
      {/* DESKTOP LAYOUT (>= lg) */}
      <div className="hidden lg:flex w-full h-full overflow-hidden bg-gray-50 dark:bg-[#090a0f] text-gray-800 dark:text-gray-100">
        {/* Sidebar */}
        <div className="w-72 shrink-0 border-r border-gray-200/40 dark:border-white/5 bg-white/30 dark:bg-white/[0.02] backdrop-blur-xl p-6 flex flex-col justify-between h-full">
          <div>
            {/* Logo */}
            <div className="relative w-36 h-12 mb-8 mt-2">
              <Image
                src={isDarkMode ? "/images/LOGO_UJUZAI_fond_sombre.png" : "/images/LOGO_UJUZAI_HD.png"}
                alt="UjuzAI"
                fill
                sizes="144px"
                className="object-contain"
              />
            </div>
            
            {/* Language Selector */}
            <div className="mb-8">
              <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
            </div>

            {/* Navigation Steps */}
            <div className="flex flex-col gap-2.5">
              {sidebarSteps.map((step) => {
                const isCurrent = step.phases.includes(currentPhase);
                const isAccessible = isStepAccessible(step.id);
                return (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(step.id)}
                    disabled={!isAccessible}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[14px] font-bold text-left transition-all duration-300 ${
                      isCurrent
                        ? 'bg-petrol dark:bg-white/10 text-white shadow-md'
                        : isAccessible
                          ? 'text-petrol/60 dark:text-gray-400 hover:bg-gray-200/40 dark:hover:bg-white/5 hover:scale-[1.01]'
                          : 'text-gray-300 dark:text-gray-700 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isCurrent
                        ? 'bg-white text-petrol dark:bg-gold dark:text-petrol'
                        : isAccessible
                          ? 'bg-petrol/10 dark:bg-white/5 text-petrol dark:text-gold'
                          : 'bg-gray-100 dark:bg-white/3 text-gray-300 dark:text-gray-700'
                    }`}>
                      {step.id}
                    </div>
                    <span className="flex-1 truncate">{step.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sidebar Bottom links */}
          <div className="flex flex-col gap-3 border-t border-gray-100/50 dark:border-white/5 pt-4">
            <button className="flex items-center gap-3 text-sm font-semibold text-gray-400 dark:text-gray-500 hover:text-petrol dark:hover:text-gold transition-colors text-left px-2">
              <span className="text-[14px]">{t("Besoin d'aide ?")}</span>
            </button>
            <button className="flex items-center gap-3 text-sm font-semibold text-gray-400 dark:text-gray-500 hover:text-petrol dark:hover:text-gold transition-colors text-left px-2">
              <span className="text-[14px]">{t("Paramètres")}</span>
            </button>
          </div>
        </div>

        {/* Main Content Pane */}
        <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden relative">
          {/* Top Navbar */}
          <div className="h-16 shrink-0 px-8 flex items-center justify-between border-b border-gray-100 dark:border-white/5 bg-white/10 dark:bg-transparent backdrop-blur-sm">
            <div>
              {/* Back Button */}
              {currentPhase > 1 && (
                <button
                  onClick={handleGoBack}
                  className="flex items-center gap-2 text-sm font-bold text-petrol/60 dark:text-gray-400 hover:text-petrol dark:hover:text-gold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t("Retour")}</span>
                </button>
              )}
            </div>

            {/* Dark/Light mode switch */}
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

          {/* Phase Content Area */}
          <div className="flex-1 overflow-hidden p-8 flex flex-col">
            {(currentPhase === 1 || currentPhase === 2) ? (
              <div className="flex-1 flex gap-8 overflow-hidden h-full">
                {/* Column 2: Discussion */}
                <div className="flex-1 flex flex-col h-full overflow-hidden bg-white/30 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-6 shadow-sm">
                  {/* Chat Header */}
                  <div className="mb-4 shrink-0">
                    <h1 className="text-xl font-extrabold text-petrol dark:text-gray-100">
                      {t("Conversation avec UjuzAI")}
                    </h1>
                    <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-1">
                      {t("Répondez à nos questions, nous construisons votre CV étape par étape.")}
                    </p>
                  </div>

                  {/* Chat Messages */}
                  <div className="flex-1 overflow-y-auto px-1 py-2 flex flex-col scroll-smooth">
                    {messages.map((msg) => (
                      <ChatMessage
                        key={msg.id}
                        {...msg}
                        onPlayAudio={msg.type === 'ai' ? () => speak(msg.text) : undefined}
                      />
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Chat Input Row */}
                  <div className="mt-4 shrink-0">
                    {currentStep <= totalSteps ? (
                      <div className="flex flex-col">
                        <div className="flex items-center justify-center gap-1.5 mb-2.5 text-[11px] text-gray-400/70 dark:text-gray-500/60 font-medium">
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{t('Appuyez sur le message pour le réécouter')}</span>
                        </div>
                        <div className="w-full flex items-center gap-2.5">
                          <div className="flex-1 relative isolate overflow-hidden rounded-full border border-white/30 dark:border-white/[0.10] shadow-[0_2px_16px_rgba(0,0,0,0.05)]">
                            <div className="absolute inset-0 -z-10 bg-white/70 dark:bg-white/[0.06] backdrop-blur-2xl" />
                            <div className="flex items-center p-1 pl-5">
                              <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder={t('Écrivez ou parlez votre réponse...')}
                                disabled={micLocked}
                                className="flex-1 bg-transparent border-none focus:outline-none text-gray-700 dark:text-gray-200 text-sm font-medium placeholder:text-gray-400/60 dark:placeholder:text-gray-500/50"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleSend();
                                }}
                              />
                              <button
                                onClick={toggleListening}
                                className={`p-2 rounded-full transition-colors ${micLocked ? 'bg-petrol text-white animate-pulse' : 'text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10'}`}
                              >
                                <Mic className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <button
                            onClick={handleSend}
                            disabled={!inputText.trim() || micLocked}
                            className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-yellow-400 text-white flex items-center justify-center shadow-md hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 transition-all"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="h-12" />
                    )}
                  </div>
                </div>

                {/* Column 3: Validation */}
                <div className="w-80 shrink-0 flex flex-col h-full overflow-hidden bg-white/30 dark:bg-white/[0.01] border border-white/20 dark:border-white/[0.05] rounded-3xl p-6 shadow-sm">
                  <div className="mb-4 shrink-0">
                    <h2 className="text-lg font-extrabold text-petrol dark:text-gray-100">
                      {t("Résumé de vos informations")}
                    </h2>
                    <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-1">
                      {t("Vérifiez que tout est correct")}
                    </p>
                  </div>

                  <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1.5">
                    {/* Cascade slide down items based on answered steps */}
                    <AnimatePresence>
                      {[1, 2, 3, 4, 5].map((step) => {
                        const config = getSummaryConfig(step);
                        const hasAnswer = !!answers[step];
                        if (!hasAnswer) return null;

                        return (
                          <motion.div
                            key={step}
                            initial={{ opacity: 0, y: -30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                          >
                            <SummaryBlock
                              icon={config.icon}
                              label={config.label}
                              value={answers[step]}
                              onSave={(val: string) => handleSummarySave(step, val)}
                            />
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Modifier Button */}
                  {currentStep > totalSteps && (
                    <div className="mt-4 shrink-0">
                      <button
                        onClick={() => {
                          toast.success(t("Cliquez sur le crayon d'un champ pour le modifier"));
                        }}
                        className="w-full py-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-bold text-petrol dark:text-gray-300 hover:bg-gray-150 dark:hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                      >
                        <Pencil className="w-4 h-4" />
                        {t("Modifier")}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col min-h-0 justify-between">
                {currentPhase === 4 ? (
                  <div className="flex-1 flex flex-col min-h-0 mb-6">
                    <TemplatePhase
                      onSelect={(id: string) => setSelectedTemplate(id)}
                      selectedTemplate={selectedTemplate}
                      onSubmit={handlePhase4Submit}
                      selectedColor={selectedColor}
                      onSelectColor={setSelectedColor}
                    />
                  </div>
                ) : currentPhase >= 5 ? (
                  <div className="flex-1 flex flex-col min-h-0 mb-6">
                    <FinalPhase
                      userName={answers[1]}
                      onRestart={handleRestart}
                      selectedTemplate={selectedTemplate}
                      answers={answers}
                      selectedColor={selectedColor}
                    />
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto pr-2 mb-6">
                    {currentPhase === 3 && <SuggestionPhase onSubmit={handlePhase3Submit} />}
                  </div>
                )}

                {/* Continue button for phases 3, 5, 6 on desktop */}
                {currentPhase === 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="shrink-0 flex justify-end"
                  >
                    <button
                      onClick={handlePhase3Submit}
                      className="w-64 flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1 pl-5 shadow-md dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                    >
                      <span className="font-bold text-xs">{t('Choisir le modèle de CV')}</span>
                      <div className="w-9 h-9 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-sm">
                        <ArrowRight className="w-4.5 h-4.5 text-white" />
                      </div>
                    </button>
                  </motion.div>
                )}
              </div>
            )}

            {/* Bottom Continuer button spanning both columns (when currentPhase is 1 or 2 and chat completed) */}
            {(currentPhase === 1 || currentPhase === 2) && currentStep > totalSteps && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 shrink-0"
              >
                <button
                  onClick={() => setCurrentPhase(3)}
                  className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.01]"
                >
                  <span className="font-bold text-[17px]">{t('Continuer')}</span>
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE/TABLET LAYOUT (< lg) */}
      <div className="flex lg:hidden flex-col w-full max-w-lg mx-auto h-full max-h-[100dvh] pt-6 pb-2 px-4 relative z-10 overflow-hidden">
        {/* Header Area (Fixed) */}
        <div className="shrink-0 flex flex-col items-center mt-2 w-full">
          <div className="flex items-center w-full justify-between gap-3">
            {/* Back Button */}
            <button
              onClick={handleGoBack}
              disabled={currentPhase <= 1}
              className={`w-11 h-11 shrink-0 rounded-2xl bg-white/80 dark:bg-white/8 backdrop-blur-xl shadow-[0_2px_10px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.25)] border border-gray-100/80 dark:border-white/10 flex items-center justify-center transition-all duration-300 ${
                currentPhase <= 1
                  ? 'opacity-0 pointer-events-none'
                  : 'hover:scale-105 active:scale-95'
              }`}
            >
              <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>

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
                <h2 className="text-2xl font-bold text-petrol dark:text-gray-100 mb-1">{t('Résumé de vos informations')}</h2>
                <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">{t('Vérifiez que tout est correct')}</p>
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
                      onSave={(val: string) => handleSummarySave(step, val)}
                    />
                  );
                })}
              </div>
            </motion.div>
          )}

          {currentPhase === 3 && (
            <SuggestionPhase onSubmit={handlePhase3Submit} />
          )}

          {currentPhase === 4 && (
            <TemplatePhase
              onSelect={(id: string) => setSelectedTemplate(id)}
              selectedTemplate={selectedTemplate}
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
            />
          )}

          {currentPhase === 5 && (
            <ScorePhase />
          )}

          {currentPhase === 6 && (
            <VerificationPhase 
              answers={answers} 
              onSaveAnswer={handleSummarySave} 
            />
          )}

          {currentPhase === 7 && (
            <FinalPhase 
              userName={answers[1]} 
              onRestart={handleRestart} 
              selectedTemplate={selectedTemplate}
              answers={answers}
              selectedColor={selectedColor}
            />
          )}
        </div>

        {/* Bottom Area (Fixed) */}
        {currentPhase < 7 && (
          <div className="shrink-0 w-full pt-2 flex flex-col items-center">
            {currentPhase === 1 && (
              <>
                {currentStep <= totalSteps ? (
                  <>
                    <div className="flex items-center justify-center gap-1.5 mb-3 text-[12px] text-gray-400/70 dark:text-gray-500/60 font-medium">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{t('Appuyez sur le message pour le réécouter')}</span>
                    </div>

                    <div className="w-full flex items-center gap-2.5">
                      <div className="flex-1 relative isolate overflow-hidden rounded-full border border-white/30 dark:border-white/[0.10] shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.25)]">
                        <div className="absolute inset-0 -z-10 bg-white/70 dark:bg-white/[0.06] backdrop-blur-2xl" />
                        <div className="flex items-center p-1.5 pl-5">
                          <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder={t('Écrivez ou parlez votre réponse...')}
                            disabled={micLocked}
                            className="flex-1 bg-transparent border-none focus:outline-none text-gray-700 dark:text-gray-200 text-[14.5px] font-medium placeholder:text-gray-400/60 dark:placeholder:text-gray-500/50 disabled:opacity-50"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSend();
                            }}
                          />

                          <div className="relative flex items-center justify-center shrink-0">
                            {micLocked && (
                              <>
                                <motion.div
                                  className="absolute inset-[-8px] rounded-full bg-gold/15 pointer-events-none"
                                  animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                />
                                <motion.div
                                  className="absolute inset-[-4px] rounded-full bg-gold/25 pointer-events-none"
                                  animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.2, 0.8] }}
                                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                                />
                              </>
                            )}
                            <button
                              onClick={toggleListening}
                              className={`relative z-10 p-2.5 rounded-full transition-all duration-300 ${micLocked
                                ? 'bg-petrol text-white shadow-inner shadow-black/20 scale-95'
                                : 'bg-gray-100/60 dark:bg-white/[0.08] text-gray-400 dark:text-gray-500 hover:bg-gray-200/60 dark:hover:bg-white/[0.12]'
                                }`}
                            >
                              <Mic className={`w-4.5 h-4.5 ${micLocked ? 'animate-pulse' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={handleSend}
                        disabled={!inputText.trim() || micLocked}
                        className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-gold to-yellow-400 text-white shadow-[0_4px_16px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_24px_rgba(212,175,55,0.5)] hover:scale-105 disabled:opacity-25 disabled:hover:scale-100 disabled:shadow-none transition-all duration-300 flex items-center justify-center"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="w-full"
                  >
                    <button 
                      onClick={() => setCurrentPhase(3)}
                      className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/[0.07] dark:hover:bg-white/[0.10] dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                    >
                      <span className="font-bold text-[17px]">{t('Continuer')}</span>
                      <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                        <ArrowRight className="w-6 h-6 text-white" />
                      </div>
                    </button>
                  </motion.div>
                )}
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
                  className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <span className="font-bold text-[17px]">{t('Suggestions IA')}</span>
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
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
                  className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <span className="font-bold text-[17px]">{t('Choisir le modèle de CV')}</span>
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                </button>
              </motion.div>
            )}

            {currentPhase === 4 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="w-full"
              >
                <button 
                  onClick={handlePhase4Submit}
                  className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <span className="font-bold text-[17px]">{t('Continuer')}</span>
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                </button>
              </motion.div>
            )}

            {currentPhase === 5 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="w-full"
              >
                <button 
                  onClick={handlePhase5Submit}
                  className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <span className="font-bold text-[17px]">{t('Vérification Finale')}</span>
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                </button>
              </motion.div>
            )}

            {currentPhase === 6 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="w-full"
              >
                <button 
                  onClick={handlePhase6Submit}
                  className="w-full flex items-center justify-between bg-petrol hover:bg-petrol/90 dark:bg-white/10 dark:hover:bg-white/15 dark:backdrop-blur-xl text-white rounded-full p-1.5 pl-7 shadow-lg dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] border border-transparent dark:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <span className="font-bold text-[17px]">{t('Générer mon CV')}</span>
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center shadow-md">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

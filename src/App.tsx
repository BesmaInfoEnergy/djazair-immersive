/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Compass, Map, BookOpen, ShoppingBag, Trophy, Globe, Sparkles, ChevronRight, Menu, X } from 'lucide-react';
import { LanguageCode } from './types';
import { LANGUAGES, DICTIONARY } from './data';

// Component imports
import SakinChat from './components/SakinChat';
import ArViewer from './components/ArViewer';
import ItineraryPlanner from './components/ItineraryPlanner';
import TravelJournal from './components/TravelJournal';
import Marketplace from './components/Marketplace';
import QuizSection from './components/QuizSection';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('fr');
  const [activeTab, setActiveTab] = useState<'chat' | 'ar' | 'itinerary' | 'journal' | 'marketplace' | 'quiz'>('chat');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active language config
  const langConfig = LANGUAGES.find((l) => l.code === currentLanguage) || LANGUAGES[0];
  const isRtl = langConfig.dir === 'rtl';

  const tabItems = [
    { id: 'chat', label: DICTIONARY.guideTab[currentLanguage], icon: Bot },
    { id: 'ar', label: DICTIONARY.arTab[currentLanguage], icon: Compass },
    { id: 'itinerary', label: DICTIONARY.itineraryTab[currentLanguage], icon: Map },
    { id: 'journal', label: DICTIONARY.journalTab[currentLanguage], icon: BookOpen },
    { id: 'marketplace', label: DICTIONARY.marketplaceTab[currentLanguage], icon: ShoppingBag },
    { id: 'quiz', label: DICTIONARY.gamificationTab[currentLanguage], icon: Trophy },
  ] as const;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-sleek-bg text-sleek-text flex flex-col font-sans relative overflow-hidden"
    >
      {/* Sleek Floating Dust Particles Background Simulation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute w-2 h-2 bg-sleek-accent rounded-full opacity-15 sand-particle top-1/4 left-1/4"></div>
        <div className="absolute w-1.5 h-1.5 bg-sleek-accent rounded-full opacity-20 sand-particle top-1/3 right-1/4 [animation-delay:2s]"></div>
        <div className="absolute w-2 h-2 bg-amber-800 rounded-full opacity-10 sand-particle bottom-1/4 left-1/3 [animation-delay:4s]"></div>
        <div className="absolute w-1 h-1 bg-amber-600 rounded-full opacity-20 sand-particle top-10 right-20 [animation-delay:1s]"></div>
        <div className="absolute w-3 h-3 bg-sleek-accent rounded-full opacity-5 sand-particle bottom-10 right-1/3 [animation-delay:5s]"></div>
      </div>

      {/* Sleek Header Bar */}
      <header className="sticky top-0 z-40 bg-sleek-card/90 backdrop-blur-md border-b border-white/10 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-sleek-accent flex items-center justify-center font-bold text-black shadow-lg shadow-sleek-accent/15">
            <span className="text-md">🇩🇿</span>
          </div>
          <div>
            <h1 className="font-display font-extrabold text-white text-lg tracking-wider uppercase leading-none flex items-center gap-2">
              {DICTIONARY.appName[currentLanguage]} <Sparkles className="w-4 h-4 text-sleek-accent" />
            </h1>
            <p className="text-[10px] text-sleek-accent tracking-[0.15em] font-medium mt-1">
              دزاير إميرسيف • ⵜⴰⵎⴰⵣⵉⵖⵜ • DJAZAIR IMMERSIVE
            </p>
          </div>
        </div>

        {/* Desktop Language Selector & Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex bg-white/5 rounded-full p-1 border border-white/10 text-xs font-mono">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setCurrentLanguage(lang.code);
                  window.speechSynthesis.cancel(); // Stop any pending speech on language swap
                }}
                className={`px-3 py-1 rounded-full text-xs transition-all ${
                  currentLanguage === lang.code
                    ? 'bg-sleek-accent text-black font-bold shadow-sm'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-white/60 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-sleek-card border-b border-white/10 px-6 py-4 z-30"
          >
            {/* Language Selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setCurrentLanguage(lang.code);
                    window.speechSynthesis.cancel();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    currentLanguage === lang.code
                      ? 'bg-sleek-accent text-black'
                      : 'bg-white/5 text-white/60'
                  }`}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>

            {/* Nav Links */}
            <div className="space-y-2">
              {tabItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full p-3 rounded-xl text-left text-sm font-semibold flex items-center gap-3 border ${
                      activeTab === item.id
                        ? 'bg-sleek-accent/10 border-sleek-accent text-white'
                        : 'bg-transparent border-transparent text-white/60'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-sleek-accent" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Tabs Bar for Desktop */}
      <nav className="hidden md:flex justify-center border-b border-white/5 bg-sleek-card/40 py-1.5 px-6">
        <div className="flex gap-2 max-w-5xl w-full justify-between">
          {tabItems.map((item) => {
            const Icon = item.icon;
            const isTabActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-medium tracking-wide transition-all flex items-center justify-center gap-2 border ${
                  isTabActive
                    ? 'bg-sleek-inner border-white/10 text-white font-semibold shadow-md shadow-sleek-accent/5'
                    : 'bg-transparent border-transparent text-white/60 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isTabActive ? 'text-sleek-accent' : 'text-white/40'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="h-full"
          >
            {activeTab === 'chat' && <SakinChat currentLanguage={currentLanguage} />}
            {activeTab === 'ar' && <ArViewer currentLanguage={currentLanguage} />}
            {activeTab === 'itinerary' && <ItineraryPlanner currentLanguage={currentLanguage} />}
            {activeTab === 'journal' && <TravelJournal currentLanguage={currentLanguage} />}
            {activeTab === 'marketplace' && <Marketplace currentLanguage={currentLanguage} />}
            {activeTab === 'quiz' && <QuizSection currentLanguage={currentLanguage} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <footer className="bg-black/60 border-t border-white/5 py-8 text-center text-xs text-white/40 font-light px-6 space-y-2">
        <p>
          © 2026 Djazair Immersive. Développé pour le concours national{' '}
          <a
            href="https://www.mta.gov.dz/ia-tour-algerie-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sleek-accent hover:underline transition-colors"
          >
            IA Tour Algérie 2026
          </a>{' '}
          organisé par le{' '}
          <a
            href="https://www.mta.gov.dz/ia-tour-algerie-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-white/70 hover:text-white underline transition-all"
          >
            Ministère du Tourisme et de l'Artisanat
          </a>.
        </p>
        <p>
          Réalisé avec passion par{' '}
          <a
            href="https://besma-info-energy.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sleek-accent hover:underline transition-colors"
          >
            BesmaInfoEnergy
          </a>.
        </p>
        <p className="mt-1 font-mono text-[10px] text-white/20">
          SYS: EXECUTING PRE-COMPILE OK | MULTILINGUAL STABLE | SLEEK THEME ACTIVE
        </p>
      </footer>
    </div>
  );
}

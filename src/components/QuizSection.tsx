/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle, XCircle, RefreshCw, Trophy, BookOpen, ChevronRight, HelpCircle } from 'lucide-react';
import { QuizQuestion, LanguageCode } from '../types';
import { QUIZ_QUESTIONS } from '../data';

interface QuizSectionProps {
  currentLanguage: LanguageCode;
}

interface Badge {
  id: string;
  name: { [key in LanguageCode]: string };
  desc: { [key in LanguageCode]: string };
  points: number;
  icon: string;
}

const BADGES: Badge[] = [
  {
    id: 'badge1',
    name: { ar: 'مستكشف الأوراس', ber: 'Explorateur n’Aures', fr: 'Explorateur de l’Aurès', en: 'Explorer of Aurès', es: 'Explorador del Aurès', de: 'Erforscher von Aurès' },
    desc: { ar: 'أجاب بشكل صحيح على لغز تيمقاد الرومانية.', ber: 'Yura asteqsi n Timgad.', fr: 'A répondu correctement à l’énigme de Timgad la Romaine.', en: 'Correctly answered the riddle of Roman Timgad.', es: 'Respondió correctamente al enigma de Timgad la Romana.', de: 'Hat das Rätsel des römischen Timgad richtig beantwortet.' },
    points: 100,
    icon: '🏛️'
  },
  {
    id: 'badge2',
    name: { ar: 'حارس القصبة', ber: 'Aɛessas n Taqsebat', fr: 'Gardien de la Casbah', en: 'Guardian of the Casbah', es: 'Guardián de la Casbah', de: 'Wächter der Kasbah' },
    desc: { ar: 'فك رموز تاريخ قصبة الجزائر العريقة.', ber: 'Yura asteqsi n Taqsebat.', fr: 'A déchiffré l’histoire de la Casbah d’Alger.', en: 'Deciphered the history of the Casbah of Algiers.', es: 'Descifró la historia de la Casbah de Argel.', de: 'Entzifferte die Geschichte der Kasbah von Algier.' },
    points: 150,
    icon: '🏰'
  },
  {
    id: 'badge3',
    name: { ar: 'رحالة الصحراء الكبرى', ber: 'Amsafet n Tnezruft', fr: 'Nomade du Sahara', en: 'Sahara Nomad', es: 'Nómada del Sahara', de: 'Nomade der Sahara' },
    desc: { ar: 'أثبت معرفته برسومات الطاسيلي الأثرية.', ber: 'Yura asteqsi n Tassili.', fr: 'A prouvé ses connaissances sur l’art rupestre du Tassili.', en: 'Proven knowledge about Tassili rock art.', es: 'Demostró sus conocimientos sobre el arte rupestre del Tassili.', de: 'Bewies Kenntnisse über die Felsbildkunst des Tassili.' },
    points: 200,
    icon: '🐪'
  }
];

const QUIZ_DICT = {
  questionLabel: {
    ar: 'السؤال',
    ber: 'Asteqsi',
    fr: 'QUESTION',
    en: 'QUESTION',
    es: 'PREGUNTA'
  },
  didYouKnow: {
    ar: 'هل تعلم ؟',
    ber: 'D acu teẓriḍ ?',
    fr: 'Saviez-vous ?',
    en: 'Did you know?',
    es: '¿Sabía que...?'
  },
  chooseAnswer: {
    ar: 'يرجى اختيار إجابة لتأكيدها.',
    ber: 'Fren asmekti i wakken ad t-tsenteḍ.',
    fr: 'Veuillez choisir une réponse pour valider.',
    en: 'Please choose an answer to validate.',
    es: 'Por favor, elija una respuesta para validar.'
  },
  validate: {
    ar: 'تأكيد الإجابة',
    ber: 'Senteḍ',
    fr: 'Valider',
    en: 'Validate',
    es: 'Validar'
  },
  next: {
    ar: 'التالي',
    ber: 'Uḍfir',
    fr: 'Suivant',
    en: 'Next',
    es: 'Siguiente'
  },
  challengeCompleted: {
    ar: 'تم اجتياز التحدي التاريخي بنجاح !',
    ber: 'Yemmed udfiq umezruy !',
    fr: 'Défi Historique Relevé !',
    en: 'Historical Challenge Met!',
    es: '¡Desafío Histórico Superado!'
  },
  challengeCompletedDesc: {
    ar: 'لقد اكتسبت معرفة قيمة وممتازة بالتاريخ الجزائري المجيد.',
    ber: 'Tlemdeḍ aṭas n tmusni ɣef umezruy n Dzayer.',
    fr: 'Vous avez acquis de formidables connaissances sur la glorieuse histoire algérienne.',
    en: 'You have acquired great knowledge of the glorious Algerian history.',
    es: 'Ha adquirido un gran conocimiento sobre la gloriosa historia argelina.'
  },
  finalScore: {
    ar: 'النتيجة النهائية',
    ber: 'Agemmuḍ aneggaru',
    fr: 'Score Final',
    en: 'Final Score',
    es: 'Puntaje Final'
  },
  restartChallenge: {
    ar: 'إعادة التحدي',
    ber: 'Ales adfiq',
    fr: 'Recommencer le Défi',
    en: 'Restart Challenge',
    es: 'Reiniciar Desafío'
  },
  unlockedBadges: {
    ar: 'أوسمتي المكتسبة',
    ber: 'Ibadgen inu',
    fr: 'Mes Badges Débloqués',
    en: 'My Unlocked Badges',
    es: 'Mis Insignias Desbloqueadas'
  },
  unlockedBadgesDesc: {
    ar: 'تقدم في المغامرة لتثري سجل استكشافاتك الثقافية.',
    ber: 'Senfali deg usiged i wakken ad d-tawiḍ tiyaḍ.',
    fr: "Progressez dans l'aventure pour enrichir votre palmarès d'exploration.",
    en: 'Progress in the adventure to enrich your exploration record.',
    es: 'Progrese en la aventura para enriquecer su registro de exploración.'
  }
};

export default function QuizSection({ currentLanguage }: QuizSectionProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState<string[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  const activeQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedAnswer(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || hasSubmitted) return;

    setHasSubmitted(true);
    const isCorrect = selectedAnswer === activeQuestion.correctIndex;

    if (isCorrect) {
      setScore((prev) => prev + 50);
      
      // Determine if a badge needs to be unlocked
      let badgeIdToUnlock = '';
      if (activeQuestion.monumentId === 'timgad') badgeIdToUnlock = 'badge1';
      if (activeQuestion.monumentId === 'casbah') badgeIdToUnlock = 'badge2';
      if (activeQuestion.monumentId === 'tassili') badgeIdToUnlock = 'badge3';

      if (badgeIdToUnlock && !unlockedBadgeIds.includes(badgeIdToUnlock)) {
        setUnlockedBadgeIds((prev) => [...prev, badgeIdToUnlock]);
      }
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setHasSubmitted(false);

    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setHasSubmitted(false);
    setScore(0);
    setUnlockedBadgeIds([]);
    setShowSummary(false);
  };

  return (
    <div id="quiz-challenges-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-white" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      {/* Quiz Board */}
      <div className="lg:col-span-8 p-6 bg-sleek-card rounded-2xl border border-white/10 shadow-xl flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!showSummary ? (
            <motion.div
              key={activeQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Question progress */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-xs text-white/50 font-mono">
                  {QUIZ_DICT.questionLabel[currentLanguage]} {currentIdx + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <span className="text-xs px-2.5 py-1 bg-sleek-accent/20 text-sleek-accent rounded-full font-bold">
                  🎯 +50 PTS
                </span>
              </div>

              {/* Main Question */}
              <h3 className="font-display font-semibold text-lg text-white leading-relaxed">
                {activeQuestion.question[currentLanguage]}
              </h3>

              {/* Options */}
              <div className="space-y-2">
                {activeQuestion.options[currentLanguage].map((opt, idx) => {
                  let buttonStyle = 'bg-white/5 border-white/10 text-white/80 hover:border-sleek-accent/40';
                  
                  if (selectedAnswer === idx && !hasSubmitted) {
                    buttonStyle = 'bg-sleek-accent/10 border-sleek-accent text-white';
                  } else if (hasSubmitted) {
                    if (idx === activeQuestion.correctIndex) {
                      buttonStyle = 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold';
                    } else if (selectedAnswer === idx) {
                      buttonStyle = 'bg-rose-950/20 border-rose-500 text-rose-400';
                    } else {
                      buttonStyle = 'bg-white/2 border-white/5 text-white/30';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={hasSubmitted}
                      className={`w-full p-4 rounded-xl border text-xs transition-all flex items-center justify-between ${buttonStyle} ${currentLanguage === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      <span>{opt}</span>
                      {hasSubmitted && idx === activeQuestion.correctIndex && (
                        <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0 mx-2" />
                      )}
                      {hasSubmitted && selectedAnswer === idx && idx !== activeQuestion.correctIndex && (
                        <XCircle className="w-4.5 h-4.5 text-rose-500 shrink-0 mx-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Action Panel */}
              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {hasSubmitted ? (
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-white/50 uppercase tracking-widest flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-sleek-accent" /> {QUIZ_DICT.didYouKnow[currentLanguage]}
                    </p>
                    <p className="text-[11px] text-white/70 mt-1 leading-relaxed">
                      {activeQuestion.explanation[currentLanguage]}
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <HelpCircle className="w-4 h-4 text-sleek-accent/75" /> {QUIZ_DICT.chooseAnswer[currentLanguage]}
                  </div>
                )}

                <div className="shrink-0">
                  {!hasSubmitted ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={selectedAnswer === null}
                      className="px-5 py-2.5 bg-sleek-accent disabled:opacity-50 hover:brightness-110 text-black rounded-xl text-xs font-bold transition-all shadow-lg shadow-sleek-accent/10"
                    >
                      {QUIZ_DICT.validate[currentLanguage]}
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-md"
                    >
                      {QUIZ_DICT.next[currentLanguage]} <ChevronRight className={`w-4 h-4 ${currentLanguage === 'ar' ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6"
            >
              <Trophy className="w-16 h-16 text-sleek-accent mx-auto animate-bounce" />
              <div>
                <h3 className="font-display font-bold text-2xl text-white">{QUIZ_DICT.challengeCompleted[currentLanguage]}</h3>
                <p className="text-sm text-white/50 mt-1">
                  {QUIZ_DICT.challengeCompletedDesc[currentLanguage]}
                </p>
              </div>

              <div className="max-w-xs mx-auto p-4 bg-sleek-inner border border-white/10 rounded-xl">
                <span className="text-xs text-white/50 uppercase tracking-widest">{QUIZ_DICT.finalScore[currentLanguage]}</span>
                <div className="text-4xl font-display font-black text-sleek-accent mt-1">{score} PTS</div>
              </div>

              <button
                onClick={handleRestartQuiz}
                className="px-6 py-3 bg-sleek-accent hover:brightness-110 text-black rounded-xl text-xs font-bold transition-all flex items-center gap-2 mx-auto shadow-lg shadow-sleek-accent/10"
              >
                <RefreshCw className="w-4 h-4" /> {QUIZ_DICT.restartChallenge[currentLanguage]}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Badges Panel */}
      <div className="lg:col-span-4 p-5 bg-sleek-card rounded-2xl border border-white/10 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-bold text-white text-md flex items-center gap-2">
            <Award className="w-5 h-5 text-sleek-accent" /> {QUIZ_DICT.unlockedBadges[currentLanguage]}
          </h4>
          <p className="text-xs text-white/50 mt-1 mb-4">
            {QUIZ_DICT.unlockedBadgesDesc[currentLanguage]}
          </p>

          <div className="space-y-3">
            {BADGES.map((badge) => {
              const isUnlocked = unlockedBadgeIds.includes(badge.id) || showSummary; // Unlock all on completion for satisfaction
              return (
                <div
                  key={badge.id}
                  className={`p-3 rounded-xl border transition-all flex items-center gap-3 ${
                    isUnlocked
                      ? 'bg-sleek-accent/10 border-sleek-accent/30 text-white'
                      : 'bg-white/2 border-white/5 text-white/30 opacity-60'
                  }`}
                >
                  <span className="text-2xl">{badge.icon}</span>
                  <div>
                    <h5 className={`text-xs font-bold ${isUnlocked ? 'text-sleek-accent' : 'text-white/40'}`}>
                      {badge.name[currentLanguage]}
                    </h5>
                    <p className="text-[10px] text-white/50 mt-0.5 leading-snug">
                      {badge.desc[currentLanguage]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 mt-6 text-center text-[10px] text-white/30 font-mono">
          IA TOUR ALGÉRIE 2026 - GAMIFICATION ENGINE
        </div>
      </div>
    </div>
  );
}

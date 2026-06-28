/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Map, CheckCircle2, Award, Compass, Sparkles, Send } from 'lucide-react';
import { LanguageCode } from '../types';
import { DICTIONARY } from '../data';

interface ItineraryPlannerProps {
  currentLanguage: LanguageCode;
}

interface ActivityDay {
  day: number;
  title: string;
  activities: string[];
  location: string;
}

interface ItineraryResult {
  title: string;
  description: string;
  days: ActivityDay[];
}

const PLANNER_DICT = {
  destination: {
    ar: 'الوجهة المقصودة',
    ber: 'Adeg',
    fr: 'Destination',
    en: 'Destination',
    es: 'Destino'
  },
  duration: {
    ar: 'مدة الرحلة',
    ber: 'Tanzagt',
    fr: 'Durée',
    en: 'Duration',
    es: 'Duración'
  },
  theme: {
    ar: 'الاهتمامات',
    ber: 'Thématique',
    fr: 'Thématique',
    en: 'Theme',
    es: 'Temática'
  },
  days: {
    ar: 'أيام',
    ber: 'Ussan',
    fr: 'Jours',
    en: 'Days',
    es: 'Días'
  },
  loadingText: {
    ar: 'جاري تخطيط المسار بالذكاء الاصطناعي...',
    ber: 'IA la ihseb...',
    fr: 'Calcul en cours...',
    en: 'Planning with AI...',
    es: 'Planificando con IA...'
  },
  aiPlanTitle: {
    ar: 'خطة الرحلة المقترحة بالذكاء الاصطناعي',
    ber: 'Aray n usiged s IA',
    fr: 'Plan d’Excursion IA',
    en: 'AI Excursion Plan',
    es: 'Plan de Excursión con IA'
  },
  mapTitle: {
    ar: 'خارطة المسار',
    ber: 'Takarḍa n ubrid',
    fr: 'Carte de Trajectoire',
    en: 'Trajectory Map',
    es: 'Mapa de Trayectoria'
  },
  mapDesc: {
    ar: 'اعرض المحطات والوقفات الجغرافية لرحلتك المخصصة.',
    ber: 'Wali imukan n usiged inek.',
    fr: 'Visualisez les escales géolocalisées de votre voyage personnalisé.',
    en: 'Visualize the geolocated stops of your custom journey.',
    es: 'Visualice las paradas geolocalizadas de su viaje personalizado.'
  },
  dayLabel: {
    ar: 'اليوم',
    ber: 'Ass',
    fr: 'Jour',
    en: 'Day',
    es: 'Día'
  },
  readyTravel: {
    ar: 'جاهز للانطلاق!',
    ber: 'Hegga-d i usafet!',
    fr: 'Prêt à voyager !',
    en: 'Ready to travel!',
    es: '¡Listo para viajar!'
  },
  rewardDesc: {
    ar: 'احفظ خطة السفر هذه في دفترك لتحصل على شارة مرشد سياحي.',
    ber: 'Sekles aray n ubrid i wakken ad d-tawiḍ badge.',
    fr: "Sauvegardez ce plan d'itinéraires dans votre carnet de voyage pour obtenir un badge de guide.",
    en: 'Save this itinerary plan in your travel journal to unlock a guide badge.',
    es: 'Guarde este plan de itinerario en su diario de viaje para desbloquear una insignia de guía.'
  },
  budgetLabel: {
    ar: 'الميزانية المتاحة',
    ber: 'Budget',
    fr: 'Budget',
    en: 'Travel Budget',
    es: 'Presupuesto'
  },
  budgetEco: {
    ar: 'اقتصادي 💰',
    ber: 'Eco 💰',
    fr: 'Économique 💰',
    en: 'Budget 💰',
    es: 'Económico 💰'
  },
  budgetStd: {
    ar: 'متوسط 💰💰',
    ber: 'Std 💰💰',
    fr: 'Standard 💰💰',
    en: 'Standard 💰💰',
    es: 'Estándar 💰💰'
  },
  budgetLux: {
    ar: 'فاخر 💰💰💰',
    ber: 'Lux 💰💰💰',
    fr: 'Luxe 💰💰💰',
    en: 'Luxury 💰💰💰',
    es: 'Lujo 💰💰💰'
  }
};

export default function ItineraryPlanner({ currentLanguage }: ItineraryPlannerProps) {
  const regionKeys = ['batna', 'alger', 'sahara', 'oran'];
  const themeKeys = ['history', 'nature', 'gastronomy', 'crafts'];

  const [regionKey, setRegionKey] = useState('batna');
  const [duration, setDuration] = useState('3');
  const [themeKey, setThemeKey] = useState('history');
  const [budget, setBudget] = useState('Standard');
  const [isLoading, setIsLoading] = useState(false);
  const [itinerary, setItinerary] = useState<ItineraryResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const regionOptions = {
    ar: ['باتنة والشرق الأثري', 'الجزائر العاصمة والوسط', 'تمنراست وجانت (الصحراء)', 'وهران والغرب المتوسطي'],
    ber: ['Batna / L’Aures', 'Algiers / Tamaneɣt', 'Sahara / Janet', 'Oran / Lɣerb'],
    fr: ['Batna et l’Aurès Antique', 'Alger et la Casbah (Centre)', 'Djanet et le Tassili (Sahara)', 'Oran et Tlemcen (Ouest)'],
    en: ['Batna & Ancient Aurès', 'Algiers & Casbah (Center)', 'Djanet & Tassili (Sahara)', 'Oran & Tlemcen (West)'],
    es: ['Batna y el Aurès Antiguo', 'Argel y la Casbah (Centro)', 'Djanet y el Tassili (Sahara)', 'Orán y Tremecén (Oeste)']
  };

  const themeOptions = {
    ar: ['آثار وتاريخ عريق', 'طبيعة ومغامرات صحراوية', 'أطعمة وطبخ تقليدي', 'صناعات يدوية ومتاحف'],
    ber: ['Amezruy', 'Tanezruft d tagrest', 'Učči', 'Artisanat'],
    fr: ['Histoire & Archéologie', 'Nature & Aventure Saharienne', 'Gastronomie & Terroir', 'Artisanat & Folklore'],
    en: ['History & Archaeology', 'Sahara Nature & Adventure', 'Gastronomy & Culture', 'Crafts & Folklore'],
    es: ['Historia y Arqueología', 'Naturaleza y Aventura en el Sahara', 'Gastronomía y Cultura', 'Artesanía y Folklore']
  };

  const currentRegions = regionOptions[currentLanguage] || regionOptions['fr'];
  const currentThemes = themeOptions[currentLanguage] || themeOptions['fr'];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setIsSaved(false);

    const selectedRegionName = currentRegions[regionKeys.indexOf(regionKey)] || currentRegions[0];
    const selectedThemeName = currentThemes[themeKeys.indexOf(themeKey)] || currentThemes[0];

    try {
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region: selectedRegionName,
          duration,
          theme: selectedThemeName,
          budget,
          language: currentLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate');
      }

      const data = await response.json();
      setItinerary(data);
    } catch (err) {
      console.error(err);
      setError('Erreur lors de la communication avec l’IA de planification. Réessayez.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveItinerary = () => {
    if (!itinerary) return;
    setIsSaved(true);
    
    try {
      const journalRaw = localStorage.getItem('djazair_travel_journal');
      const journal = journalRaw ? JSON.parse(journalRaw) : [];
      
      const monMap: Record<string, string> = {
        batna: 'timgad',
        alger: 'casbah',
        sahara: 'tassili',
        oran: 'tipaza'
      };
      
      const monId = monMap[regionKey] || 'timgad';
      
      const newEntry = {
        id: `itinerary-${Date.now()}`,
        monumentId: monId,
        notes: currentLanguage === 'ar' 
          ? `مسار مخصص بالذكاء الاصطناعي: "${itinerary.title}". المخطط يحتوي على ${itinerary.days.length} أيام بميزانية ${budget}. تم الحفظ والبدء بالرحلة!`
          : `Itinéraire IA : "${itinerary.title}". Ce circuit personnalisé de ${itinerary.days.length} jours avec budget ${budget} a été enregistré avec succès !`,
        date: new Date().toISOString().split('T')[0],
        rating: 5
      };
      
      localStorage.setItem('djazair_travel_journal', JSON.stringify([newEntry, ...journal]));
      localStorage.setItem('djazair_guide_badge_unlocked', 'true');
      
      // Dispatch storage event to trigger immediate updates across tabs
      window.dispatchEvent(new Event('storage'));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div id="itinerary-planner-section" className="space-y-6">
      {/* Input Selection Panel */}
      <div className="p-6 bg-sleek-card rounded-2xl border border-white/10 shadow-xl">
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {PLANNER_DICT.destination[currentLanguage]}
            </label>
            <select
              value={regionKey}
              onChange={(e) => setRegionKey(e.target.value)}
              className="w-full p-3 bg-black/40 rounded-xl border border-white/10 text-white text-xs focus:outline-none focus:border-sleek-accent transition-colors"
            >
              {regionKeys.map((key, idx) => (
                <option key={key} value={key} className="bg-sleek-card text-white">
                  {currentRegions[idx]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {PLANNER_DICT.duration[currentLanguage]}
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full p-3 bg-black/40 rounded-xl border border-white/10 text-white text-xs focus:outline-none focus:border-sleek-accent transition-colors"
            >
              <option value="2" className="bg-sleek-card">2 {PLANNER_DICT.days[currentLanguage]}</option>
              <option value="3" className="bg-sleek-card">3 {PLANNER_DICT.days[currentLanguage]}</option>
              <option value="5" className="bg-sleek-card">5 {PLANNER_DICT.days[currentLanguage]}</option>
              <option value="7" className="bg-sleek-card">7 {PLANNER_DICT.days[currentLanguage]}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {PLANNER_DICT.theme[currentLanguage]}
            </label>
            <select
              value={themeKey}
              onChange={(e) => setThemeKey(e.target.value)}
              className="w-full p-3 bg-black/40 rounded-xl border border-white/10 text-white text-xs focus:outline-none focus:border-sleek-accent transition-colors"
            >
              {themeKeys.map((key, idx) => (
                <option key={key} value={key} className="bg-sleek-card text-white">
                  {currentThemes[idx]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {PLANNER_DICT.budgetLabel[currentLanguage]}
            </label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full p-3 bg-black/40 rounded-xl border border-white/10 text-white text-xs focus:outline-none focus:border-sleek-accent transition-colors"
            >
              <option value="Économique" className="bg-sleek-card">{PLANNER_DICT.budgetEco[currentLanguage]}</option>
              <option value="Standard" className="bg-sleek-card">{PLANNER_DICT.budgetStd[currentLanguage]}</option>
              <option value="Luxe" className="bg-sleek-card">{PLANNER_DICT.budgetLux[currentLanguage]}</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-sleek-accent hover:brightness-110 text-black rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-sleek-accent/10 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Compass className="w-4 h-4 animate-spin" />
                <span>{PLANNER_DICT.loadingText[currentLanguage]}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{DICTIONARY.generateItineraryBtn[currentLanguage]}</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error Output */}
      {error && (
        <div className="p-4 bg-red-950/20 border border-red-500/20 text-red-400 rounded-xl text-sm flex items-center gap-2">
          <span>{error}</span>
        </div>
      )}

      {/* Result Output */}
      <AnimatePresence mode="wait">
        {itinerary && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Roadmap */}
            <div className="lg:col-span-8 space-y-6">
              <div className="p-5 bg-gradient-to-r from-sleek-accent/10 to-sleek-card rounded-xl border border-sleek-accent/20">
                <span className="px-2.5 py-1 bg-sleek-accent/20 text-sleek-accent rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {PLANNER_DICT.aiPlanTitle[currentLanguage]}
                </span>
                <h3 className="text-2xl font-display font-bold text-white mt-2 leading-none">
                  {itinerary.title}
                </h3>
                <p className="text-sm text-white/70 mt-2 italic font-light">
                  {itinerary.description}
                </p>
              </div>

              {/* Step roadmap */}
              <div className="relative border-l-2 border-dashed border-white/10 pl-6 ml-4 space-y-6 py-2">
                {itinerary.days.map((dayItem, index) => (
                  <motion.div
                    key={dayItem.day}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    {/* Circle pin indicator */}
                    <span className="absolute -left-10 top-0.5 w-7 h-7 rounded-full bg-sleek-inner border-2 border-sleek-accent text-sleek-accent font-bold text-xs flex items-center justify-center shadow-md">
                      {dayItem.day}
                    </span>

                    <div className="p-4 bg-sleek-card rounded-xl border border-white/5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-semibold text-white text-sm">
                          {dayItem.title}
                        </h4>
                        <span className="text-[11px] px-2.5 py-1 bg-white/5 border border-white/10 text-white/60 rounded-lg">
                          📍 {dayItem.location}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-2">
                        {dayItem.activities.map((act, actIndex) => (
                          <li key={actIndex} className="text-xs text-white/80 flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-sleek-accent shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Map Preview */}
            <div className="lg:col-span-4">
              <div className="p-5 bg-sleek-card rounded-2xl border border-white/10 h-full flex flex-col justify-between space-y-6">
                <div>
                  <h4 className="font-display font-bold text-white text-sm flex items-center gap-2">
                    <Map className="w-4 h-4 text-sleek-accent" /> {PLANNER_DICT.mapTitle[currentLanguage]}
                  </h4>
                  <p className="text-xs text-white/50 mt-1">
                    {PLANNER_DICT.mapDesc[currentLanguage]}
                  </p>
                </div>

                {/* Vector Custom Map Simulation */}
                <div className="relative w-full h-[250px] bg-sleek-inner rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
                  {/* Visual cartographic lines and dots */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  
                  {/* Drawing connecting path */}
                  <svg className="absolute inset-0 w-full h-full">
                    <path
                      d="M 60 180 Q 150 50 240 120"
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2.5"
                      strokeDasharray="6,4"
                      className="animate-[dash_5s_linear_infinite]"
                    />
                  </svg>

                  {/* Escales Markers */}
                  {itinerary.days.map((dayItem, dIdx) => (
                    <div
                      key={dayItem.day}
                      className="absolute group"
                      style={{
                        bottom: dIdx === 0 ? '50px' : dIdx === 1 ? '150px' : '90px',
                        left: dIdx === 0 ? '60px' : dIdx === 1 ? '140px' : '230px',
                      }}
                    >
                      <div className="relative flex items-center justify-center">
                        <span className="w-3.5 h-3.5 rounded-full bg-sleek-accent border-2 border-sleek-inner z-10 animate-ping absolute"></span>
                        <span className="w-3.5 h-3.5 rounded-full bg-sleek-accent border-2 border-sleek-inner z-10"></span>
                        <div className="absolute top-5 bg-sleek-card text-[10px] text-white px-2 py-0.5 rounded border border-white/10 whitespace-nowrap shadow-lg">
                          {PLANNER_DICT.dayLabel[currentLanguage]} {dayItem.day}: {dayItem.location}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="absolute top-3 right-3 text-[10px] text-white/30 font-mono tracking-widest bg-black/40 px-2 py-0.5 rounded">
                     SYS: CARTO_LIVE
                  </div>
                </div>

                {/* Travel rewards */}
                <button
                  type="button"
                  onClick={handleSaveItinerary}
                  disabled={isSaved}
                  className={`w-full p-4 border rounded-xl flex gap-3 items-center transition-all text-left ${
                    isSaved
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                      : 'bg-sleek-accent/10 hover:bg-sleek-accent/20 border-sleek-accent/20 hover:border-sleek-accent/40 text-white cursor-pointer active:scale-[0.98]'
                  }`}
                >
                  <Award className={`w-8 h-8 shrink-0 ${isSaved ? 'text-emerald-400' : 'text-sleek-accent'}`} />
                  <div className="flex-1">
                    <h5 className="text-xs font-bold">
                      {isSaved 
                        ? (currentLanguage === 'ar' ? 'تم الحفظ بنجاح! 🏆' : 'Itinéraire sauvegardé ! 🏆')
                        : PLANNER_DICT.readyTravel[currentLanguage]}
                    </h5>
                    <p className="text-[10px] text-white/50 mt-0.5 leading-relaxed">
                      {isSaved
                        ? (currentLanguage === 'ar' 
                            ? 'تمت إضافة خطة رحلتك بنجاح إلى دفتر السفر الخاص بك وتم تفعيل وسام المرشد!' 
                            : 'Votre plan d’itinéraire a bien été ajouté à votre carnet de voyage !')
                        : PLANNER_DICT.rewardDesc[currentLanguage]}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

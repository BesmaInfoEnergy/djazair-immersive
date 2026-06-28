/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Star, Camera, FileText, Download, Plus, Trash2, Tag, Calendar, RefreshCw } from 'lucide-react';
import { TravelJournalEntry, LanguageCode } from '../types';
import { MONUMENTS } from '../data';

interface TravelJournalProps {
  currentLanguage: LanguageCode;
}

const JOURNAL_DICT = {
  writeNote: {
    ar: 'تدوين ملاحظة سفر',
    ber: 'Aru tanzagt usiged',
    fr: 'Rédiger une note de voyage',
    en: 'Write a travel note',
    es: 'Escribir una nota de viaje',
  },
  visitedLocation: {
    ar: 'المعلم الذي تم زيارته',
    ber: 'Adeg n usiged',
    fr: 'Lieu visité',
    en: 'Visited place',
    es: 'Lugar visitado',
  },
  rating: {
    ar: 'تقييم التجربة',
    ber: 'Tazrawt',
    fr: 'Note d’évaluation',
    en: 'Rating',
    es: 'Calificación',
  },
  impressions: {
    ar: 'انطباعاتي وذكرياتي',
    ber: 'Ikatas d usmekti inu',
    fr: 'Mes impressions & souvenirs',
    en: 'My impressions & memories',
    es: 'Mis impresiones y recuerdos',
  },
  placeholderText: {
    ar: 'اصنع ذكرياتك هنا، ما الذي شعرت به أمام هذه المعالم الشامخة...',
    ber: 'Aru asmekti inek n usiged...',
    fr: 'Racontez votre expérience, ce que vous avez ressenti devant ces vestiges ou paysages...',
    en: 'Tell your experience, how you felt in front of these ancient ruins or landscapes...',
    es: 'Cuente su experiencia, cómo se sintió frente a estas ruinas o paisajes antiguos...',
  },
  saveSouvenir: {
    ar: 'حفظ الذكرى في الدفتر',
    ber: 'Sekles asmekti',
    fr: 'Enregistrer le souvenir',
    en: 'Save memory',
    es: 'Guardar recuerdo',
  },
  multilingualExport: {
    ar: 'تصدير متعدد اللغات',
    ber: 'Asuffeɣ s waṭas n tmeslayin',
    fr: 'Export Multilingue',
    en: 'Multilingual Export',
    es: 'Exportación Multilingüe',
  },
  exportDesc: {
    ar: 'قم بتحميل دفتر رحلاتك بالكامل بصيغة PDF جاهزة للطباعة.',
    ber: 'Zdem akk tizmamin n usiged inek s PDF.',
    fr: "Téléchargez l'intégralité de vos récits de voyage au format PDF imprimable.",
    en: 'Download your entire travel journal in a printable PDF format.',
    es: 'Descargue todo su diario de viaje en un formato PDF listo para imprimir.',
  },
  emptyJournal: {
    ar: 'لم تقم بتدوين أي ذكرى بعد. اكتب أول ذكرى لك الآن!',
    ber: 'Ulac tizmamin n usiged. Aru asmekti amezwaru!',
    fr: 'Aucune note enregistrée dans votre carnet de voyage. Rédigez votre premier souvenir !',
    en: 'No notes recorded in your travel journal. Write your first memory!',
    es: 'No hay notas registradas en su diario de viaje. ¡Escriba su primer recuerdo!',
  },
  pdfTitle: {
    ar: 'جزائر إيمرسيف - دفتر السفر',
    ber: 'Djazair Immersive - Tazmamt',
    fr: 'Djazair Immersive - Carnet de Voyage',
    en: 'Djazair Immersive - Travel Journal',
    es: 'Djazair Immersive - Carnet de Viaje',
  },
  pdfSubtitle: {
    ar: 'دفتر رحلاتي في الجزائر - مسابقة الذكاء الاصطناعي 2026',
    ber: 'Tazmamt n usafet inu - IA Tour 2026',
    fr: 'Mon Carnet de Route en Algérie - IA Tour 2026',
    en: 'My Travel Journal in Algeria - AI Tour 2026',
    es: 'Mi Carnet de Ruta en Argelia - IA Tour 2026',
  },
  pdfFooter: {
    ar: 'تم إنشاؤه عبر منصة جزائر إيمرسيف - رحلة ثقافية جزائرية',
    ber: 'Yella-d sɣur Djazair Immersive',
    fr: 'Généré via la plateforme Djazair Immersive - Voyage Culturel Algérien',
    en: 'Generated via Djazair Immersive - Algerian Cultural Journey',
    es: 'Generado a través de Djazair Immersive - Viaje Cultural Argelino',
  }
};

export default function TravelJournal({ currentLanguage }: TravelJournalProps) {
  const [entries, setEntries] = useState<TravelJournalEntry[]>(() => {
    const local = localStorage.getItem('djazair_travel_journal');
    return local ? JSON.parse(local) : [
      {
        id: 'mock1',
        monumentId: 'timgad',
        notes: currentLanguage === 'ar' 
          ? 'وقفت مذهولاً أمام قوس ترايان العظيم. الحجارة تتحدث بلغة الأوراس وتيمقاد تحفة خالدة.' 
          : 'Émerveillé devant l’Arc de Trajan de Timgad. Un coucher de soleil somptueux sur les ruines romaines de l’Aurès.',
        date: '2026-06-20',
        rating: 5
      },
      {
        id: 'mock2',
        monumentId: 'casbah',
        notes: currentLanguage === 'ar'
          ? 'المشي في أزقة القصبة كالسفر عبر الزمن. الأبواب التقليدية والقصور العثمانية تروي عظمة الأجداد.'
          : 'Randonnée magique dans la Casbah d’Alger. Les maisons blanches en escalier et les odeurs de jasmin sont gravées dans ma mémoire.',
        date: '2026-06-22',
        rating: 4
      }
    ];
  });

  const [selectedMonumentId, setSelectedMonumentId] = useState('timgad');
  const [notesText, setNotesText] = useState('');
  const [starRating, setStarRating] = useState(5);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    localStorage.setItem('djazair_travel_journal', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    const handleStorageChange = () => {
      const local = localStorage.getItem('djazair_travel_journal');
      if (local) {
        setEntries(JSON.parse(local));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesText.trim()) return;

    const newEntry: TravelJournalEntry = {
      id: `entry-${Date.now()}`,
      monumentId: selectedMonumentId,
      notes: notesText,
      date: new Date().toISOString().split('T')[0],
      rating: starRating,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setNotesText('');
    setStarRating(5);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  // HTML/PDF Printer Simulator (Protocole 3)
  const handleExportPDF = () => {
    setIsExporting(true);
    
    setTimeout(() => {
      // Open print prompt of a clean travel report representation
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        const entriesHtml = entries.map((e) => {
          const mon = MONUMENTS.find((m) => m.id === e.monumentId) || MONUMENTS[0];
          return `
            <div style="border-bottom: 1px solid #ddd; padding: 20px 0; font-family: 'Inter', sans-serif;" dir="${currentLanguage === 'ar' ? 'rtl' : 'ltr'}">
              <h3 style="color: #D97706; margin: 0 0 5px 0;">${mon.name[currentLanguage]}</h3>
              <p style="color: #666; font-size: 11px; margin: 0 0 10px 0;">Date: ${e.date} | Note: ${'★'.repeat(e.rating)}${'☆'.repeat(5 - e.rating)}</p>
              <p style="color: #333; font-size: 13px; line-height: 1.6; font-style: italic;">"${e.notes}"</p>
            </div>
          `;
        }).join('');

        printWindow.document.write(`
          <html>
            <head>
              <title>${JOURNAL_DICT.pdfTitle[currentLanguage]}</title>
              <style>
                body { font-family: system-ui, sans-serif; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
                h1 { color: #0F5132; text-align: center; font-size: 28px; }
                .footer { text-align: center; margin-top: 50px; font-size: 11px; color: #777; }
              </style>
            </head>
            <body dir="${currentLanguage === 'ar' ? 'rtl' : 'ltr'}">
              <div style="text-align: center; margin-bottom: 30px;">
                <img src="${MONUMENTS[0].imageUrl}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover;" />
                <h1>${JOURNAL_DICT.pdfTitle[currentLanguage]}</h1>
                <p style="color: #777; font-size: 14px;">${JOURNAL_DICT.pdfSubtitle[currentLanguage]}</p>
              </div>
              <hr style="border: 0; border-top: 2px solid #D97706;" />
              ${entriesHtml}
              <div class="footer">
                <p>${JOURNAL_DICT.pdfFooter[currentLanguage]}</p>
              </div>
              <script>
                window.onload = function() { window.print(); }
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
      setIsExporting(false);
    }, 1200);
  };

  return (
    <div id="travel-journal-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-white">
      {/* Journal Entry Creator */}
      <div className="lg:col-span-5 p-5 bg-sleek-card rounded-2xl border border-white/10 shadow-xl">
        <h3 className="font-display font-semibold text-lg text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-sleek-accent" /> {JOURNAL_DICT.writeNote[currentLanguage]}
        </h3>

        <form onSubmit={handleAddEntry} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {JOURNAL_DICT.visitedLocation[currentLanguage]}
            </label>
            <select
              value={selectedMonumentId}
              onChange={(e) => setSelectedMonumentId(e.target.value)}
              className="w-full p-3 bg-black/40 rounded-xl border border-white/10 text-white text-xs focus:outline-none focus:border-sleek-accent transition-colors"
            >
              {MONUMENTS.map((m) => (
                <option key={m.id} value={m.id} className="bg-sleek-card">
                  {m.name[currentLanguage]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {JOURNAL_DICT.rating[currentLanguage]}
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setStarRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= starRating ? 'text-sleek-accent fill-sleek-accent' : 'text-white/20'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
              {JOURNAL_DICT.impressions[currentLanguage]}
            </label>
            <textarea
              rows={4}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder={JOURNAL_DICT.placeholderText[currentLanguage]}
              className="w-full p-3 bg-black/40 text-white placeholder-white/20 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-sleek-accent resize-none transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-sleek-accent hover:brightness-110 text-black font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4 text-black" /> {JOURNAL_DICT.saveSouvenir[currentLanguage]}
          </button>
        </form>
      </div>

      {/* Journal History & Exports */}
      <div className="lg:col-span-7 space-y-4">
        {/* Export control banner */}
        <div className="p-4 bg-sleek-inner rounded-xl border border-white/10 flex items-center justify-between">
          <div>
            <h4 className="font-display font-semibold text-sm text-white">{JOURNAL_DICT.multilingualExport[currentLanguage]}</h4>
            <p className="text-[11px] text-white/40 mt-0.5">{JOURNAL_DICT.exportDesc[currentLanguage]}</p>
          </div>
          <button
            onClick={handleExportPDF}
            disabled={entries.length === 0 || isExporting}
            className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 disabled:opacity-50 shadow-md"
          >
            {isExporting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            {currentLanguage === 'ar' ? 'تصدير PDF' : 'Exporter PDF'}
          </button>
        </div>

        {/* History entries */}
        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-850">
          <AnimatePresence initial={false}>
            {entries.length === 0 ? (
              <div className="p-12 text-center text-white/30 border border-dashed border-white/10 rounded-2xl text-xs">
                {JOURNAL_DICT.emptyJournal[currentLanguage]}
              </div>
            ) : (
              entries.map((item) => {
                const mon = MONUMENTS.find((m) => m.id === item.monumentId) || MONUMENTS[0];
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-sleek-card rounded-xl border border-white/5 relative group"
                  >
                    {/* Delete Btn */}
                    <button
                      onClick={() => handleDeleteEntry(item.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-950/20 opacity-0 group-hover:opacity-100 transition-all"
                      title="Supprimer la note"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex gap-4">
                      <img
                        src={mon.imageUrl}
                        alt={mon.name[currentLanguage]}
                        className="w-16 h-16 rounded-lg object-cover border border-white/5 shrink-0"
                        onError={(e) => {
                          const FALLBACKS: Record<string, string> = {
                            timgad: 'https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&q=80&w=400',
                            casbah: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=400',
                            tassili: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=400',
                            djemila: 'https://images.unsplash.com/photo-1608958416715-dbdf03c15610?auto=format&fit=crop&q=80&w=400',
                            tipaza: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=400',
                            hippo_regius: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&q=80&w=400'
                          };
                          const fallback = FALLBACKS[mon.id];
                          if (fallback) {
                            e.currentTarget.src = fallback;
                          }
                        }}
                      />
                      <div className="space-y-1 pr-6">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display font-bold text-white text-sm">
                            {mon.name[currentLanguage]}
                          </h4>
                          <span className="text-[10px] text-sleek-accent flex items-center gap-0.5 font-light">
                            <Tag className="w-3 h-3 text-sleek-accent" /> {mon.region[currentLanguage]}
                          </span>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className={`w-3.5 h-3.5 ${
                                sIdx < item.rating ? 'text-sleek-accent fill-sleek-accent' : 'text-white/10'
                              }`}
                            />
                          ))}
                        </div>

                        <p className="text-xs text-white/80 italic pt-1 leading-relaxed">
                          "{item.notes}"
                        </p>

                        <div className="text-[10px] text-white/40 flex items-center gap-1 pt-2 font-mono">
                          <Calendar className="w-3 h-3" /> {item.date}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

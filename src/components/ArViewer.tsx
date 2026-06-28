/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Sparkles, Volume2, VolumeX, Eye, Info, RefreshCw, Compass } from 'lucide-react';
import { Monument, ARCharacter, LanguageCode } from '../types';
import { MONUMENTS, AR_CHARACTERS } from '../data';
import ArDjemila from './ArDjemila';

interface ArViewerProps {
  currentLanguage: LanguageCode;
}

const AR_DICT = {
  exploreAR: {
    ar: 'استكشاف الواقع المعزز',
    ber: 'Wali tidet tasegmant',
    fr: 'Explorer la Réalité Augmentée',
    en: 'Explore Augmented Reality',
    es: 'Explorar la Realidad Aumentada',
    de: 'Erkunde die Augmented Reality'
  },
  livingHistory: {
    ar: 'بوابة التاريخ الحي',
    ber: 'Tiggura n umezruy yeddren',
    fr: 'Histoire Vivante',
    en: 'Living History',
    es: 'Historia Viva',
    de: 'Lebendige Geschichte'
  },
  arDesc: {
    ar: 'تصفح الآثار القديمة ثلاثية الأبعاد واستمع لقصص ملوك نوميديا والتوارق الشجعان.',
    ber: 'Wali timukan n umezruy n Dzayer d yigelliden.',
    fr: 'Découvrez des reconstitutions 3D et écoutez les récits directs des grands monarques numides et touaregs.',
    en: 'Discover 3D reconstructions and listen to stories directly from great Numidian and Tuareg monarchs.',
    es: 'Descubra reconstrucciones en 3D y escuche relatos directos de los grandes monarcas númidas y tuaregs.',
    de: 'Entdecken Sie 3D-Rekonstruktionen und hören Sie Erzählungen direkt von den großen numidischen und tuaregischen Monarchen.'
  },
  scanningGps: {
    ar: 'جاري مسح ورصد الآثار القديمة القريبة...',
    ber: 'IA la inadi ɣef timukan...',
    fr: 'Détection des vestiges archéologiques à proximité...',
    en: 'Detecting nearby archaeological ruins...',
    es: 'Detectando ruinas arqueológicas cercanas...',
    de: 'Erkennung von nahe gelegenen archäologischen Ruinen...'
  },
  monumentDetected: {
    ar: 'تم رصد موقع أثري قريب !',
    ber: 'Adeg n umezruy yettwafen !',
    fr: 'Monument détecté !',
    en: 'Monument detected!',
    es: '¡Monumento detectado!',
    de: 'Denkmal erkannt!'
  },
  exploreBtn: {
    ar: 'استكشاف المعلم',
    ber: 'Sgured',
    fr: 'Explorer',
    en: 'Explore',
    es: 'Explorar',
    de: 'Erkunden'
  },
  gpsHint: {
    ar: 'انقر على "Scan" لمحاكاة إحداثيات موقعك الجغرافي الحالي.',
    ber: 'Senteḍ Scan i wakken ad twaliḍ GPS.',
    fr: 'Cliquez sur Scan pour simuler votre position GPS.',
    en: 'Click Scan to simulate your GPS position.',
    es: 'Haga clic en Scan para simular su posición GPS.',
    de: 'Klicken Sie auf Scan, um Ihre GPS-Position zu simulieren.'
  },
  listenAgain: {
    ar: 'إعادة الاستماع',
    ber: 'Ales asellef',
    fr: 'Réécouter',
    en: 'Listen again',
    es: 'Escuchar de nuevo',
    de: 'Nochmal anhören'
  },
  unmuteVoice: {
    ar: 'تفعيل صوت الراوي',
    ber: 'Sers imesli',
    fr: 'Activer la voix',
    en: 'Unmute voice',
    es: 'Activar voz',
    de: 'Stimme aktivieren'
  },
  muteVoice: {
    ar: 'كتم صوت الراوي',
    ber: 'Kkes imesli',
    fr: 'Couper la voix',
    en: 'Mute voice',
    es: 'Silenciar voz',
    de: 'Stimme stummschalten'
  },
  arTabLabel: {
    ar: 'محاكاة الواقع المعزز (AR)',
    ber: 'Simulateur RA',
    fr: 'Simulateur AR',
    en: 'AR Simulator',
    es: 'Simulador AR',
    de: 'AR-Simulator'
  },
  realPhotoLabel: {
    ar: 'الصورة الحقيقية عالية الدقة',
    ber: 'Tawlaffet n tidet HD',
    fr: 'Photo Réelle HD',
    en: 'Real HD Photo',
    es: 'Foto Real HD',
    de: 'Echtes HD-Foto'
  },
  photoCredits: {
    ar: 'لقطة فوتوغرافية حقيقية عالية الدقة للمعلم التاريخي من الجزائر العريقة.',
    ber: 'Tawlaffet n tidet n udeg n umezruy.',
    fr: 'Cliché photographique haute fidélité du monument authentique algérien.',
    en: 'High-fidelity photograph of the authentic Algerian monument.',
    es: 'Fotografía de alta fidelidad del auténtico monumento argelino.',
    de: 'Hochauflösendes Foto des authentischen algerischen Denkmals.'
  }
};

export default function ArViewer({ currentLanguage }: ArViewerProps) {
  const [selectedMonument, setSelectedMonument] = useState<Monument>(MONUMENTS[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [imageSrc, setImageSrc] = useState(selectedMonument.imageUrl);

  useEffect(() => {
    setImageSrc(selectedMonument.imageUrl);
  }, [selectedMonument]);

  const FALLBACK_IMAGES: Record<string, string> = {
    timgad: 'https://images.unsplash.com/photo-1508849789987-4e5333c12b78?auto=format&fit=crop&q=80&w=1200',
    casbah: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=1200',
    tassili: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1200',
    djemila: 'https://images.unsplash.com/photo-1608958416715-dbdf03c15610?auto=format&fit=crop&q=80&w=1200',
    tipaza: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200',
    hippo_regius: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&q=80&w=1200'
  };
  const [nearbyFound, setNearbyFound] = useState<Monument | null>(null);
  const [showNarrator, setShowNarrator] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [viewMode, setViewMode] = useState<'ar' | 'photo'>('ar');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Get active character for narration
  const activeCharacter = AR_CHARACTERS.find(
    (c) => c.id === selectedMonument.arCharacterId
  ) || AR_CHARACTERS[0];

  // Geolocation detector simulation
  const simulateGPSScan = () => {
    setIsScanning(true);
    setNearbyFound(null);
    
    setTimeout(() => {
      // Pick a random monument other than the current selected to simulate detecting it
      const remaining = MONUMENTS.filter(m => m.id !== selectedMonument.id);
      const found = remaining[Math.floor(Math.random() * remaining.length)] || MONUMENTS[0];
      setNearbyFound(found);
      setIsScanning(false);
    }, 2000);
  };

  const selectDetectedMonument = () => {
    if (nearbyFound) {
      setSelectedMonument(nearbyFound);
      setNearbyFound(null);
    }
  };

  // 3D Wireframe/Simulation Canvas rendering
  useEffect(() => {
    if (viewMode !== 'ar') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Adapt canvas size dynamically to its parent container size
    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth || 500;
        canvas.height = parent.clientHeight || 380;
      }
    };
    
    updateCanvasSize();
    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    let animationId: number;
    let localRotationAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      localRotationAngle = (localRotationAngle + 0.005) % (Math.PI * 2);

      // Draw futuristic scanner circular interface
      ctx.strokeStyle = 'rgba(200, 122, 83, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 140, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 119, 145, 0.15)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 170, 0, Math.PI * 2);
      ctx.stroke();

      // Draw stylized wireframe monument representation depending on selected monument
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(217, 119, 6, 0.4)';

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(localRotationAngle);

      if (selectedMonument.id === 'timgad') {
        // Render Trajan's Arch (Roman Arc) in 3D wireframe
        ctx.beginPath();
        // Base Pillars
        ctx.rect(-60, 20, 25, 40);
        ctx.rect(35, 20, 25, 40);
        // Middle columns
        ctx.rect(-60, -40, 25, 60);
        ctx.rect(35, -40, 25, 60);
        // Arch curvature
        ctx.arc(0, -40, 45, Math.PI, 0, false);
        // Top cornice
        ctx.rect(-80, -50, 160, 15);
        ctx.stroke();
      } else if (selectedMonument.id === 'casbah') {
        // Render Casbah multi-level white cubic house
        ctx.beginPath();
        // Lower house cube
        ctx.rect(-50, -10, 100, 60);
        // Upper cantilevered room
        ctx.rect(-60, -50, 120, 40);
        // Traditional tiny wood supports (lines)
        ctx.moveTo(-50, -10); ctx.lineTo(-60, 10);
        ctx.moveTo(50, -10); ctx.lineTo(60, 10);
        // Narrow windows
        ctx.rect(-25, -35, 10, 15);
        ctx.rect(15, -35, 10, 15);
        ctx.stroke();
      } else if (selectedMonument.id === 'tipaza') {
        // Render Tipaza Roman Columns by the Sea
        ctx.beginPath();
        // Sea waves at the bottom (animated using localRotationAngle)
        ctx.moveTo(-100, 50);
        for (let x = -100; x <= 100; x += 10) {
          const y = 50 + Math.sin(x * 0.15 + localRotationAngle * 3) * 6;
          ctx.lineTo(x, y);
        }
        ctx.stroke();

        // 3 standing pillars
        ctx.beginPath();
        // Column 1
        ctx.rect(-50, -40, 12, 80);
        // Column 2
        ctx.rect(-10, -50, 12, 90);
        // Column 3
        ctx.rect(30, -35, 12, 75);
        
        // Corinthian capitals (simple design)
        ctx.rect(-54, -45, 20, 5);
        ctx.rect(-14, -55, 20, 5);
        ctx.rect(26, -40, 20, 5);
        ctx.stroke();
      } else if (selectedMonument.id === 'djemila') {
        // Render Djemila (Cuicul) Severan Temple
        ctx.beginPath();
        // High Grand Podium
        ctx.rect(-65, 15, 130, 45);
        // Monumental steps (lines)
        ctx.moveTo(-35, 60); ctx.lineTo(-35, 15);
        ctx.moveTo(-15, 60); ctx.lineTo(-15, 15);
        ctx.moveTo(15, 60); ctx.lineTo(15, 15);
        ctx.moveTo(35, 60); ctx.lineTo(35, 15);
        
        // Elegant Columns of Temple façade
        ctx.rect(-45, -45, 8, 60);
        ctx.rect(-15, -45, 8, 60);
        ctx.rect(15, -45, 8, 60);
        ctx.rect(45, -45, 8, 60);
        
        // Upper Pediment (triangular roof)
        ctx.rect(-55, -55, 110, 10);
        ctx.moveTo(-55, -55);
        ctx.lineTo(0, -85);
        ctx.lineTo(55, -55);
        ctx.closePath();
        ctx.stroke();
      } else if (selectedMonument.id === 'hippo_regius') {
        // Render Hippo Regius Basilica outline / Roman Forum with a Christian Cross/Dome
        ctx.beginPath();
        // Forum Base steps
        ctx.rect(-80, 45, 160, 15);
        // 4 colonnade columns
        ctx.rect(-60, -35, 12, 80);
        ctx.rect(-25, -35, 12, 80);
        ctx.rect(13, -35, 12, 80);
        ctx.rect(48, -35, 12, 80);
        // Architrave (top beam)
        ctx.rect(-70, -45, 140, 10);
        // Pediment (triangle roof)
        ctx.moveTo(-70, -45);
        ctx.lineTo(0, -85);
        ctx.lineTo(70, -45);
        ctx.closePath();
        ctx.stroke();
      } else {
        // Render Tassili n'Ajjer stone pillars & arches
        ctx.beginPath();
        ctx.moveTo(-80, 60);
        ctx.quadraticCurveTo(-40, -60, -10, -10);
        ctx.quadraticCurveTo(20, -100, 60, 60);
        ctx.quadraticCurveTo(0, 30, -80, 60);
        ctx.stroke();
      }
      ctx.restore();

      // Draw ambient sand particles floating around (Sahara simulation)
      ctx.fillStyle = 'rgba(217, 119, 6, 0.35)';
      ctx.shadowBlur = 4;
      ctx.shadowColor = 'rgba(217, 119, 6, 0.6)';
      for (let i = 0; i < 15; i++) {
        const pX = (Math.sin(localRotationAngle * 2 + i) * 110) + centerX;
        const pY = (Math.cos(localRotationAngle * 1.5 + i * 2) * 90) + centerY - 20;
        ctx.beginPath();
        ctx.arc(pX, pY, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [selectedMonument, viewMode]);

  // Read aloud narration speech of historical character
  const playNarration = () => {
    window.speechSynthesis.cancel();
    if (isMuted) return;

    const speechText = activeCharacter.narrationSpeech[currentLanguage];
    const utterance = new SpeechSynthesisUtterance(speechText);
    
    const langMap: { [key in LanguageCode]: string } = {
      ar: 'ar-DZ',
      ber: 'fr-FR',
      fr: 'fr-FR',
      en: 'en-US',
      es: 'es-ES',
      de: 'de-DE'
    };
    utterance.lang = langMap[currentLanguage] || 'fr-FR';
    utterance.rate = 0.95; // Slightly slower, majestic speaking rate

    window.speechSynthesis.speak(utterance);
  };

  // Automatically play narration when monument or language changes
  useEffect(() => {
    playNarration();
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [selectedMonument, currentLanguage]);

  if (selectedMonument.id === 'djemila') {
    return (
      <ArDjemila
        currentLanguage={currentLanguage}
        onBack={() => {
          setSelectedMonument(MONUMENTS[0]); // Reset to Timgad
        }}
      />
    );
  }

  return (
    <div id="ar-viewer-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-sleek-bg text-white" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      {/* Sidebar Controls */}
      <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sleek-accent font-display font-medium uppercase tracking-wider text-xs">
            <Compass className="w-4 h-4 animate-spin [animation-duration:5s]" />
            <span>{AR_DICT.exploreAR[currentLanguage]}</span>
          </div>

          <h2 className="text-3xl font-display font-bold text-white tracking-tight leading-none">
            {AR_DICT.livingHistory[currentLanguage]}
          </h2>

          <p className="text-sm text-gray-400">
            {AR_DICT.arDesc[currentLanguage]}
          </p>

          {/* Monument Selector List */}
          <div className="space-y-2 mt-4">
            {MONUMENTS.map((monument) => (
              <button
                key={monument.id}
                onClick={() => setSelectedMonument(monument)}
                className={`w-full p-3 rounded-xl flex items-center justify-between text-left transition-all border ${
                  selectedMonument.id === monument.id
                    ? 'bg-sleek-accent/20 border-sleek-accent text-white shadow-lg'
                    : 'bg-sleek-card/50 border-white/5 hover:border-white/20 text-white/60 hover:text-white'
                }`}
              >
                <div>
                  <h4 className="font-medium text-sm">{monument.name[currentLanguage]}</h4>
                  <span className="text-xs text-white/40 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-sleek-accent" /> {monument.region[currentLanguage]}
                  </span>
                </div>
                <Eye className={`w-4 h-4 ${selectedMonument.id === monument.id ? 'text-sleek-accent' : 'text-white/20'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* GPS Scanner Panel */}
        <div className="p-4 bg-sleek-card rounded-xl border border-white/10 mt-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/50 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-sleek-accent" /> GPS Radar (Algeria)
            </span>
            <button
              onClick={simulateGPSScan}
              disabled={isScanning}
              className="text-[10px] text-sleek-accent font-bold uppercase hover:underline flex items-center gap-1 disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} /> Scan
            </button>
          </div>

          {isScanning ? (
            <div className="text-xs text-white/40 animate-pulse py-2">
              {AR_DICT.scanningGps[currentLanguage]}
            </div>
          ) : nearbyFound ? (
            <div className="p-3 bg-sleek-accent/15 border border-sleek-accent/35 rounded-lg flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-sleek-accent">{AR_DICT.monumentDetected[currentLanguage]}</p>
                <p className="text-sm font-semibold text-white mt-0.5">{nearbyFound.name[currentLanguage]}</p>
              </div>
              <button
                onClick={selectDetectedMonument}
                className="px-3 py-1.5 bg-sleek-accent text-black rounded-lg text-xs font-bold transition-all"
              >
                {AR_DICT.exploreBtn[currentLanguage]}
              </button>
            </div>
          ) : (
            <p className="text-xs text-white/30 py-1">
              {AR_DICT.gpsHint[currentLanguage]}
            </p>
          )}
        </div>
      </div>

      {/* 3D Canvas Renders */}
      <div className="lg:col-span-8 flex flex-col gap-4 relative">
        {/* Modern Tab Bar to switch between AR Simulator and Real HD photo */}
        <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 text-xs max-w-xs w-full self-start">
          <button
            onClick={() => setViewMode('ar')}
            className={`flex-1 py-1.5 px-3 rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 ${
              viewMode === 'ar'
                ? 'bg-sleek-accent text-black font-semibold shadow-md shadow-sleek-accent/15'
                : 'text-white/60 hover:text-white bg-transparent'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{AR_DICT.arTabLabel[currentLanguage] || AR_DICT.arTabLabel['fr']}</span>
          </button>
          <button
            onClick={() => setViewMode('photo')}
            className={`flex-1 py-1.5 px-3 rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 ${
              viewMode === 'photo'
                ? 'bg-sleek-accent text-black font-semibold shadow-md shadow-sleek-accent/15'
                : 'text-white/60 hover:text-white bg-transparent'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{AR_DICT.realPhotoLabel[currentLanguage] || AR_DICT.realPhotoLabel['fr']}</span>
          </button>
        </div>

        <div ref={containerRef} className="relative w-full h-[400px] bg-sleek-inner rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            {viewMode === 'ar' ? (
              <motion.div
                key="ar-canvas-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
              >
                {/* Canvas */}
                <canvas
                  ref={canvasRef}
                  width={500}
                  height={380}
                  className="absolute top-0 left-0 w-full h-full pointer-events-none"
                />

                {/* AR Floating Badge */}
                <div className="absolute top-4 left-4 p-2 bg-white/5 border border-white/10 rounded-lg flex items-center gap-2 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-white/70">REC AR SCREEN</span>
                </div>

                {/* Background image shadow of the monument */}
                <img
                  src={imageSrc}
                  alt={selectedMonument.name[currentLanguage]}
                  className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-luminosity filter blur-sm pointer-events-none"
                  onError={() => {
                    const fallback = FALLBACK_IMAGES[selectedMonument.id];
                    if (fallback && imageSrc !== fallback) {
                      setImageSrc(fallback);
                    }
                  }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="real-photo-container"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden group bg-black"
              >
                <img
                  src={imageSrc}
                  alt={selectedMonument.name[currentLanguage]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    const fallback = FALLBACK_IMAGES[selectedMonument.id];
                    if (fallback && imageSrc !== fallback) {
                      setImageSrc(fallback);
                    }
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 pt-16 flex flex-col justify-end">
                  <span className="text-sleek-accent text-xs font-mono font-bold tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {selectedMonument.name[currentLanguage]}
                  </span>
                  <p className="text-white/90 text-sm mt-1 max-w-xl font-light shadow-sm">
                    {selectedMonument.description[currentLanguage]}
                  </p>
                  <p className="text-[10px] text-white/40 mt-2 font-mono">
                    {AR_DICT.photoCredits[currentLanguage] || AR_DICT.photoCredits['fr']}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* AR Character Narrator Layer overlay (Rendered on top in BOTH view modes so narrative is persistent) */}
          <AnimatePresence>
            {showNarrator && (
              <motion.div
                drag
                dragConstraints={containerRef}
                dragElastic={0.1}
                dragMomentum={false}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="absolute bottom-4 right-4 max-w-sm bg-sleek-card/95 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl z-20 cursor-grab active:cursor-grabbing select-none"
              >
                {/* Grab Handle */}
                <div className="flex justify-center -mt-2 mb-2 pb-1.5 border-b border-white/5">
                  <div className="w-12 h-1 bg-white/20 rounded-full" />
                </div>

                <div className="flex gap-3">
                  <img
                    src={activeCharacter.avatarUrl}
                    alt={activeCharacter.name}
                    className="w-12 h-12 rounded-full object-cover border border-sleek-accent"
                  />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm flex items-center gap-1.5">
                      {activeCharacter.name}{' '}
                      <span className="text-[10px] px-2 py-0.5 bg-sleek-accent/20 text-sleek-accent rounded-full font-light font-sans">
                        {activeCharacter.era[currentLanguage]}
                      </span>
                    </h4>
                    <p className="text-[11px] text-white/50 font-light mt-0.5">
                      {activeCharacter.title[currentLanguage]}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-white/90 italic mt-3 border-l-2 border-sleek-accent pl-2.5 py-0.5 leading-relaxed">
                  "{activeCharacter.narrationSpeech[currentLanguage]}"
                </p>

                {/* Narrator controls */}
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                  <button
                    onClick={playNarration}
                    className="text-[11px] font-bold text-sleek-accent hover:underline flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> {AR_DICT.listenAgain[currentLanguage]}
                  </button>

                  <button
                    onClick={() => {
                      const nextMute = !isMuted;
                      setIsMuted(nextMute);
                      if (nextMute) window.speechSynthesis.cancel();
                    }}
                    className="text-xs text-white/40 hover:text-white"
                  >
                    {isMuted ? AR_DICT.unmuteVoice[currentLanguage] : AR_DICT.muteVoice[currentLanguage]}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Detailed Description Panel */}
        <div className="p-5 bg-sleek-card rounded-xl border border-white/10">
          <h3 className="font-display font-semibold text-sleek-accent text-lg flex items-center gap-2">
            <Info className="w-4 h-4" /> {selectedMonument.name[currentLanguage]}
          </h3>
          <p className="text-xs text-white/70 mt-2 leading-relaxed">
            {selectedMonument.historyText[currentLanguage]}
          </p>
        </div>
      </div>
    </div>
  );
}

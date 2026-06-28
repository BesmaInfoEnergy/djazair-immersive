/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * ArDjemila.tsx
 * A high-fidelity, responsive 3D / AR component for the historic Roman site of Djemila (Cuicul).
 * Implemented using @react-three/fiber and @react-three/drei for state-of-the-art WebGL renders.
 * Features an interactive glTF/glb loader, live AR camera mode, and multilingual contextual hot-spots.
 */

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center, Stage } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import { 
  Camera, 
  MapPin, 
  Info, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Upload, 
  Sparkles, 
  HelpCircle, 
  X, 
  Compass,
  AlertCircle,
  Eye,
  BookOpen
} from 'lucide-react';
import { LanguageCode } from '../types';
import { MONUMENTS, DICTIONARY } from '../data';

// Helper to safely fetch the Djemila monument data from data.ts
const djemilaMonument = MONUMENTS.find(m => m.id === 'djemila');

interface ArDjemilaProps {
  currentLanguage: LanguageCode;
  onBack: () => void;
}

// Custom local strings for the AR interface
const LOCAL_STRINGS: { [key: string]: { [key in LanguageCode]: string } } = {
  arSceneTitle: {
    ar: 'بوابة جميلة الأثرية ثلاثية الأبعاد • كويكول',
    ber: 'Adeg n ⵊⵎⵉﻠا 3D',
    fr: 'Portail 3D de Djemila • Cuicul',
    en: 'Djemila 3D Portal • Cuicul',
    es: 'Portal 3D de Djemila • Cuicul',
    de: 'Djemila 3D-Portal • Cuicul'
  },
  arModeSim: {
    ar: 'وضع الواقع المعزز (AR)',
    ber: 'Tawaalt n RA',
    fr: 'Mode Réalité Augmentée',
    en: 'Augmented Reality (AR) Mode',
    es: 'Modo Realidad Aumentada',
    de: 'Augmented Reality (AR) Modus'
  },
  arModeDesc: {
    ar: 'قم بتفعيل الكاميرا لعرض بقايا معالم جميلة في غرفتك أو محيطك الحقيقي.',
    ber: 'Senteḍ takamra i wakken ad twaliḍ djemila deg uxxam inek.',
    fr: 'Activez votre caméra pour projeter les vestiges de Djemila dans votre environnement réel.',
    en: 'Activate your camera to project the ruins of Djemila into your real environment.',
    es: 'Active su cámara para proyectar las ruinas de Djemila en su entorno real.',
    de: 'Aktivieren Sie Ihre Kamera, um die Ruinen von Djemila in Ihre reale Umgebung zu projizieren.'
  },
  cameraPermissionBtn: {
    ar: 'تشغيل الكاميرا والمحاكاة',
    ber: 'Senteḍ Takamra',
    fr: 'Activer la Caméra',
    en: 'Activate AR Camera',
    es: 'Activar Cámara',
    de: 'Kamera aktivieren'
  },
  stopCameraBtn: {
    ar: 'إيقاف الكاميرا',
    ber: 'Sgured takamra',
    fr: 'Arrêter la Caméra',
    en: 'Stop Camera',
    es: 'Detener Cámara',
    de: 'Kamera stoppen'
  },
  gltfLoaderHeader: {
    ar: 'تحميل نموذج ثلاثي الأبعاد (glTF/GLB)',
    ber: 'Aru afaylu n 3D',
    fr: 'Cargueur de modèles glTF / GLB',
    en: 'Load glTF / GLB 3D Model',
    es: 'Cargador de modelos glTF / GLB',
    de: 'glTF / GLB 3D-Modell laden'
  },
  gltfHint: {
    ar: 'اسحب وأسقط ملف ثلاثي الأبعاد بصيغة .gltf أو .glb هنا، أو انقر للاختيار من جهازك لتجربة النموذج الخاص بك.',
    ber: 'Kkes-d tura afaylu deg ukompiuter inek.',
    fr: 'Glissez-déposez un fichier .gltf ou .glb ici, ou cliquez pour sélectionner un modèle 3D sur votre appareil.',
    en: 'Drag & drop a .gltf or .glb file here, or click to choose a 3D model from your device to load it in the AR space.',
    es: 'Arrastre y suelte un archivo .gltf o .glb aquí, o haga clic para seleccionar un modelo 3D de su dispositivo.',
    de: 'Ziehen Sie eine .gltf- oder .glb-Datei hierher oder klicken Sie, um ein 3D-Modell von Ihrem Gerät auszuwählen.'
  },
  proceduralModelUsed: {
    ar: 'يتم الآن عرض إعادة بناء معبد كويكول الافتراضي (نموذج ثلاثي أبعاد عالي الدقة)',
    ber: 'Aken tura i nwala tamsirt n Cuicul.',
    fr: 'Modèle procédural du Temple de Cuicul actif (Reconstitution 3D fidèle)',
    en: 'Procedural model of the Temple of Cuicul active (Faithful 3D Reconstitution)',
    es: 'Modelo procedimental del Templo de Cuicul activo (Reconstitución 3D fiel)',
    de: 'Prozedurales Modell des Tempels von Cuicul aktiv (Vorbildgetreue 3D-Rekonstruktion)'
  },
  customModelLoaded: {
    ar: 'تم تحميل النموذج الخاص بك بنجاح !',
    ber: 'Afaylu inek yettwager yakan !',
    fr: 'Votre modèle 3D glTF a été chargé avec succès !',
    en: 'Your custom glTF 3D model loaded successfully!',
    es: '¡Su modelo 3D glTF se ha cargado con éxito!',
    de: 'Ihr benutzerdefiniertes glTF 3D-Modell wurde erfolgreich geladen!'
  },
  errorLoadingModel: {
    ar: 'فشل تحميل الملف كنموذج ثلاثي أبعاد صالح. يرجى استخدام ملف glTF أو GLB متوافق.',
    ber: 'Yella d ugur deg ukarru n ufaɣlu.',
    fr: 'Erreur lors de la lecture du fichier 3D. Veuillez utiliser un format glTF ou GLB valide.',
    en: 'Error reading the 3D file. Please use a valid, compliant glTF or GLB file format.',
    es: 'Error al leer el archivo 3D. Utilice un formato de archivo glTF o GLB válido.',
    de: 'Fehler beim Lesen der 3D-Datei. Bitte verwenden Sie ein gültiges glTF- oder GLB-Dateiformat.'
  },
  tapHotspotPrompt: {
    ar: 'انقر على النقاط المضيئة ① ② ③ ④ لاستكشاف أسرار مدينة جميلة الرومانية الأثرية.',
    ber: 'Senteḍ dagi i wakken ad twaliḍ isalan.',
    fr: 'Cliquez sur les points chauds ① ② ③ ④ pour explorer les secrets de la cité romaine de Djemila.',
    en: 'Click on the glowing hotspots ① ② ③ ④ to explore the secrets of the ancient Roman city of Djemila.',
    es: 'Haga clic en los puntos calientes ① ② ③ ④ para explorar los secretos de la ciudad romana de Djemila.',
    de: 'Klicken Sie auf die leuchtenden Hotspots ① ② ③ ④, um die Geheimnisse der antiken Römerstadt Djemila zu erkunden.'
  },
  closeInfo: {
    ar: 'إغلاق المعلمة',
    ber: 'Medel',
    fr: 'Fermer',
    en: 'Close',
    es: 'Cerrar',
    de: 'Schließen'
  },
  listenNarration: {
    ar: 'استمع إلى الوصف الصوتي',
    ber: 'Ssel asellef',
    fr: 'Écouter l’explication',
    en: 'Listen to description',
    es: 'Escuchar explicación',
    de: 'Beschreibung anhören'
  },
  stopNarration: {
    ar: 'كتم الصوت',
    ber: 'Kkes imesli',
    fr: 'Arrêter l’audio',
    en: 'Stop audio',
    es: 'Detener audio',
    de: 'Audio stoppen'
  },
  dragRotatePrompt: {
    ar: 'اسحب لتدوير المشهد • استخدم عجلة الماوس أو اللمس للتكبير',
    ber: 'Sgured s ufus i wakken ad twaliḍ ticeqfin.',
    fr: 'Faites glisser pour faire pivoter • Utilisez la molette ou pincez pour zoomer',
    en: 'Drag to rotate • Use scroll wheel or pinch to zoom',
    es: 'Arrastre para girar • Use la rueda o pellizque para hacer zoom',
    de: 'Ziehen zum Drehen • Scrollen oder Kneifen zum Zoomen'
  },
  mobileNotice: {
    ar: 'تم تهيئة المشهد ليتوافق تمامًا مع الهواتف الذكية والأجهزة اللوحية باللمس.',
    ber: 'Adeg-agi yexdem i tilifunan.',
    fr: 'L’affichage est optimisé pour le tactile et s’adapte parfaitement aux mobiles.',
    en: 'The interactive viewport is fully optimized for touch gestures and responsive mobile screens.',
    es: 'La pantalla está optimizada para el tacto y se adapta perfectamente a los móviles.',
    de: 'Die Anzeige ist für Touch-Gesten optimiert und passt sich perfekt an Mobilgeräte an.'
  }
};

interface Hotspot {
  id: string;
  number: number;
  title: { [key in LanguageCode]: string };
  desc: { [key in LanguageCode]: string };
  coords: { x: number; y: number }; // Percentage offsets for responsive overlays
  threePosition: [number, number, number]; // Position in 3D space
}

const DJEMILA_HOTSPOTS: Hotspot[] = [
  {
    id: 'temple',
    number: 1,
    title: {
      ar: 'معبد سبتمبر سيفيروس',
      ber: 'Tamezgida Septimius',
      fr: 'Temple de Septime Sévère',
      en: 'Temple of Septimius Severus',
      es: 'Templo de Septimio Severo',
      de: 'Tempel des Septimius Severus'
    },
    desc: {
      ar: 'معبد روماني مهيب شُيّد عام ٢٢٩ م تكريماً للإمبراطور الليبي الأصل سبتمبر سيفيروس وعائلته، ويرتفع فوق منصة ضخمة تطل على الساحة القديمة.',
      ber: 'Tamezgida taqburt n Septimius Severus yellan deg udrar. ⵊⵎⵉⵍⴰ.',
      fr: 'Majestueux temple romain érigé en 229 apr. J.-C. en l’honneur de l’empereur d’origine nord-africaine Septime Sévère, dominant le forum de sa tribune surélevée.',
      en: 'A majestic Roman temple built in 229 AD in honor of the North African-born Emperor Septimius Severus, dominating the forum from its elevated platform.',
      es: 'Majestuoso templo romano construido en el año 229 d.C. en honor al emperador de origen norteafricano Septimio Severo, que domina el foro desde su tribuna elevada.',
      de: 'Ein majestätischer römischer Tempel, der 229 n. Chr. zu Ehren des in Nordafrika geborenen Kaisers Septimius Severus errichtet wurde und das Forum von seiner erhöhten Plattform aus dominiert.'
    },
    coords: { x: 45, y: 35 },
    threePosition: [0, 1.5, -2]
  },
  {
    id: 'arch',
    number: 2,
    title: {
      ar: 'قوس كاراكالا الأثري',
      ber: 'Tiggura n Caracalla',
      fr: 'Arc de Caracalla',
      en: 'Arch of Caracalla',
      es: 'Arco de Caracalla',
      de: 'Caracalla-Bogen'
    },
    desc: {
      ar: 'قوس نصر تذكاري ذو فتحة واحدة بُني عام ٢١٦ م لتكريم الإمبراطور كاراكالا، وكان يمثل مدخل المدينة الفخم وممر القوافل الرئيسي.',
      ber: 'Tiggura n Caracalla yexdem seg uɣanim aqbur.',
      fr: 'Arc de triomphe monumental construit en 216 apr. J.-C. pour honorer l’empereur Caracalla. Il marquait l’entrée majestueuse du nouveau forum de Cuicul.',
      en: 'A monumental triumphal arch built in 216 AD to honor Emperor Caracalla. It marked the majestic entrance to the new forum of Cuicul.',
      es: 'Arco de triunfo monumental construido en el año 216 d.C. para honrar al emperador Caracalla. Marcaba la entrada majestuosa al nuevo foro de Cuicul.',
      de: 'Ein monumentaler Triumphbogen, der 216 n. Chr. zu Ehren von Kaiser Caracalla erbaut wurde. Er markierte den majestätischen Eingang zum neuen Forum von Cuicul.'
    },
    coords: { x: 25, y: 55 },
    threePosition: [-3, 0.8, 1]
  },
  {
    id: 'theatre',
    number: 3,
    title: {
      ar: 'المسرح الروماني الكبير',
      ber: 'Amezgun aqbur n Cuicul',
      fr: 'Le Théâtre Romain',
      en: 'The Roman Theatre',
      es: 'El Teatro Romano',
      de: 'Das Römische Theater'
    },
    desc: {
      ar: 'مسرح منحوت بذكاء في منحدر الجبل لحماية الصوتيات، وكان يتسع لأكثر من ٣٠٠٠ متفرج من أعيان المدينة وعامتها لحضور العروض الثقافية.',
      ber: 'Adeg n umezgun yesɛan 3000 imukan n tɣuri.',
      fr: 'Construit au IIe siècle, ce théâtre est creusé directement dans le flanc de la colline, offrant une acoustique exceptionnelle et une capacité de 3 000 spectateurs.',
      en: 'Built in the 2nd century AD, this theatre was carved directly into the hillside, offering exceptional acoustics and seating for 3,000 spectators.',
      es: 'Construido en el siglo II d.C., este teatro fue tallado directamente en la ladera de la colina, ofreciendo una acústica excepcional y capacidad para 3.000 espectadores.',
      de: 'Dieses im 2. Jahrhundert n. Chr. erbaute Theater wurde direkt in den Hang gehauen und bietet eine außergewöhnliche Akustik sowie Platz für 3.000 Zuschauer.'
    },
    coords: { x: 75, y: 60 },
    threePosition: [3, 0.5, 2]
  },
  {
    id: 'baptistery',
    number: 4,
    title: {
      ar: 'المعمدانية الدائرية',
      ber: 'Adeg n ubaftis n zik',
      fr: 'Le Baptistère Circulaire',
      en: 'The Circular Baptistery',
      es: 'El Baptisterio Circular',
      de: 'Das kreisförmige Baptisterium'
    },
    desc: {
      ar: 'مبنى مسيحي مبكر دائري الشكل مغطى بقبة ومزين بأرضيات من الفسيفساء الملونة الفاخرة، يمثل التحول الثقافي والديني لكويكول عبر العصور.',
      ber: 'Axxam n lbaftis yesɛan rrusum n zik.',
      fr: 'Un chef-d’œuvre de l’art paléochrétien, ce baptistère circulaire est coiffé d’une coupole et conserve des mosaïques géométriques somptueuses.',
      en: 'A masterpiece of early Christian art, this circular baptistery is capped with a dome and preserves sumptuous geometric and floral mosaics.',
      es: 'Una obra maestra del arte paleocristiano, este baptisterio circular está coronado por una cúpula y conserva suntuosos mosaicos geométricos.',
      de: 'Dieses kreisförmige Baptisterium, ein Meisterwerk der frühchristlichen Kunst, ist mit einer Kuppel gedeckt und bewahrt prächtige geometrische Mosaike.'
    },
    coords: { x: 50, y: 78 },
    threePosition: [1, -0.2, 3]
  }
];

// --- 3D COMPONENTS FOR REACT-THREE-FIBER CANVAS ---

// 1. Procedural High-Fidelity 3D Model of the Temple of Cuicul
function ProceduralDjemilaModel() {
  const modelRef = useRef<THREE.Group>(null);

  // Auto-rotate slowly
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  const stoneColor = '#e3c29b'; // Beautiful warm Algerian limestone color

  return (
    <group ref={modelRef} position={[0, -0.8, 0]}>
      {/* 1. Temple Base Platform (Podium) */}
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[4.2, 0.8, 6.2]} />
        <meshStandardMaterial color={stoneColor} roughness={0.8} metalness={0.15} />
      </mesh>

      {/* Steps at the front of the Temple */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh 
          key={i} 
          castShadow 
          receiveShadow 
          position={[0, 0.05 + (i * 0.15), 3.1 + (i * 0.25)]}
        >
          <boxGeometry args={[4.2 - i * 0.1, 0.15, 0.3]} />
          <meshStandardMaterial color={stoneColor} roughness={0.8} />
        </mesh>
      ))}

      {/* 2. Classical Columns (Pillars) */}
      {[
        // Front Row
        [-1.8, 2.7], [-1.0, 2.7], [-0.2, 2.7], [0.6, 2.7], [1.4, 2.7], [1.8, 2.7],
        // Back Row
        [-1.8, -2.7], [1.8, -2.7],
        // Left Side
        [-1.8, 0.9], [-1.8, -0.9],
        // Right Side
        [1.8, 0.9], [1.8, -0.9],
      ].map(([x, z], index) => (
        <group key={index} position={[x, 0.8, z]}>
          {/* Main Column Cylinder */}
          <mesh castShadow receiveShadow position={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.08, 0.11, 2.4, 12]} />
            <meshStandardMaterial color={stoneColor} roughness={0.85} />
          </mesh>
          {/* Column Base */}
          <mesh castShadow position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.13, 0.14, 0.12, 12]} />
            <meshStandardMaterial color={stoneColor} roughness={0.8} />
          </mesh>
          {/* Column Capital */}
          <mesh castShadow position={[0, 2.35, 0]}>
            <cylinderGeometry args={[0.14, 0.09, 0.16, 12]} />
            <meshStandardMaterial color={stoneColor} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* 3. Inner Temple Room (Cella Sanctuary) */}
      <mesh castShadow receiveShadow position={[0, 1.9, -0.6]}>
        <boxGeometry args={[3.0, 2.2, 4.0]} />
        <meshStandardMaterial color={stoneColor} roughness={0.85} />
      </mesh>

      {/* Majestic Entrance Arch Doorway inside the platform */}
      <mesh position={[0, 1.5, 1.42]}>
        <boxGeometry args={[0.8, 1.4, 0.06]} />
        <meshStandardMaterial color="#543c2c" roughness={0.9} />
      </mesh>

      {/* 4. Roof Beam & Entablature */}
      <mesh castShadow receiveShadow position={[0, 3.4, 0]}>
        <boxGeometry args={[4.3, 0.4, 6.3]} />
        <meshStandardMaterial color={stoneColor} roughness={0.8} />
      </mesh>

      {/* 5. Front Triangular Pediment */}
      <mesh castShadow position={[0, 3.9, 2.9]} rotation={[0, 0, 0]}>
        <coneGeometry args={[2.2, 0.8, 4]} />
        <meshStandardMaterial color={stoneColor} roughness={0.8} />
      </mesh>

      {/* Side Slated Roof plates */}
      <mesh castShadow position={[-1.15, 4.1, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[2.5, 0.08, 6.2]} />
        <meshStandardMaterial color={stoneColor} roughness={0.85} />
      </mesh>
      <mesh castShadow position={[1.15, 4.1, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[2.5, 0.08, 6.2]} />
        <meshStandardMaterial color={stoneColor} roughness={0.85} />
      </mesh>
    </group>
  );
}

// 2. Custom GLTF Model Renderer component using @react-three/drei
function CustomGltfModel({ fileUrl }: { fileUrl: string }) {
  const { scene } = useGLTF(fileUrl);
  
  // Clone scene so it doesn't cache incorrectly or crash on re-render
  const clonedScene = React.useMemo(() => scene.clone(), [scene]);

  // Adjust model automatically to fit inside the viewport bounding box
  React.useEffect(() => {
    clonedScene.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [clonedScene]);

  useFrame((state) => {
    if (clonedScene) {
      clonedScene.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <Center>
      <primitive object={clonedScene} scale={1.8} />
    </Center>
  );
}

// --- MAIN DJEMILA AR SCREEN COMPONENT ---

export default function ArDjemila({ currentLanguage, onBack }: ArDjemilaProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [modelType, setModelType] = useState<'procedural' | 'gltf'>('procedural');
  const [customModelUrl, setCustomModelUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [speakingHotspot, setSpeakingHotspot] = useState<string | null>(null);
  const [fullHistoryOpen, setFullHistoryOpen] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Start back-facing camera for real-world simulated AR tracking
  const startCamera = async () => {
    setErrorMessage(null);
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(err => console.log('Camera play error:', err));
      }
      setIsCameraActive(true);
    } catch (err) {
      console.error('Camera permissions denied or unavailable:', err);
      setErrorMessage('Could not initialize AR camera background. Please check permissions.');
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
      window.speechSynthesis.cancel();
    };
  }, []);

  // Handle manual glTF file drag/drop or input upload
  const handleModelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    loadLocalGltf(file);
  };

  const loadLocalGltf = (file: File) => {
    const name = file.name.toLowerCase();
    if (!name.endsWith('.gltf') && !name.endsWith('.glb')) {
      setErrorMessage('Invalid file format. Please upload a .gltf or .glb 3D asset file.');
      return;
    }

    setIsLoadingModel(true);
    setErrorMessage(null);

    try {
      const url = URL.createObjectURL(file);
      setCustomModelUrl(url);
      setModelType('gltf');
      setIsLoadingModel(false);
    } catch (err) {
      console.error('Error creating Object URL:', err);
      setErrorMessage('Failed to read the local 3D file.');
      setIsLoadingModel(false);
    }
  };

  // Drag and drop event handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadLocalGltf(file);
    }
  };

  const resetToProcedural = () => {
    setModelType('procedural');
    setCustomModelUrl(null);
    setErrorMessage(null);
  };

  // Text to speech narrative
  const triggerSpeech = (text: string, id: string) => {
    window.speechSynthesis.cancel();
    if (speakingHotspot === id) {
      setSpeakingHotspot(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const langMap: { [key in LanguageCode]: string } = {
      ar: 'ar-DZ',
      ber: 'fr-FR',
      fr: 'fr-FR',
      en: 'en-US',
      es: 'es-ES',
      de: 'de-DE'
    };
    utterance.lang = langMap[currentLanguage] || 'fr-FR';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingHotspot(null);

    setSpeakingHotspot(id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6" id="ar-djemila-panel" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
      {/* Back button & Location Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <span className="text-xs font-semibold text-sleek-accent uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-sleek-accent" /> {djemilaMonument?.region[currentLanguage]}
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1 flex items-center gap-2">
            <span>{LOCAL_STRINGS.arSceneTitle[currentLanguage]}</span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-sleek-accent/10 text-sleek-accent border border-sleek-accent/20">
              R3F • Fiber
            </span>
          </h2>
        </div>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white/80 hover:text-white transition-all self-start sm:self-center"
        >
          ← {currentLanguage === 'ar' ? 'الرجوع إلى المعالم' : 'Back to Monuments'}
        </button>
      </div>

      {/* Main Responsive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Canvas Viewport (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative w-full h-[400px] sm:h-[520px] rounded-2xl border transition-all overflow-hidden flex items-center justify-center bg-radial from-slate-900 to-black ${
              dragOver ? 'border-sleek-accent bg-sleek-accent/15 scale-[0.99]' : 'border-white/10'
            }`}
          >
            {/* Camera Viewport for AR Overlay */}
            <video
              ref={videoRef}
              playsInline
              muted
              className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500 z-0 ${
                isCameraActive ? 'opacity-65' : 'opacity-0'
              }`}
            />

            {/* React-Three-Fiber Canvas with OrbitControls & Lighting */}
            <div className="absolute inset-0 z-10">
              <Canvas shadows camera={{ position: [0, 3, 7], fov: 45 }}>
                <ambientLight intensity={isCameraActive ? 0.8 : 0.5} />
                <directionalLight 
                  castShadow 
                  position={[10, 15, 10]} 
                  intensity={1.2} 
                  shadow-mapSize={[1024, 1024]} 
                />
                <pointLight position={[-10, 5, -10]} intensity={0.5} />

                <Suspense fallback={null}>
                  {modelType === 'procedural' ? (
                    <ProceduralDjemilaModel />
                  ) : (
                    customModelUrl && <CustomGltfModel fileUrl={customModelUrl} />
                  )}
                </Suspense>

                {/* Ground grid helper, disabled in camera AR mode to blend with your actual floor */}
                {!isCameraActive && (
                  <>
                    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.81, 0]} receiveShadow>
                      <planeGeometry args={[16, 16]} />
                      <shadowMaterial opacity={0.3} />
                    </mesh>
                    <gridHelper args={[16, 16, '#e0a96d', '#1e293b']} position={[0, -0.8, 0]} />
                  </>
                )}

                <OrbitControls 
                  enablePan={true} 
                  enableZoom={true} 
                  maxPolarAngle={Math.PI / 2} 
                  minDistance={3} 
                  maxDistance={12} 
                />
              </Canvas>
            </div>

            {/* Dynamic Interactive Hotspots Layer Overlay */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {DJEMILA_HOTSPOTS.map((hotspot) => {
                const isSelected = selectedHotspot?.id === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedHotspot(hotspot);
                    }}
                    style={{ left: `${hotspot.coords.x}%`, top: `${hotspot.coords.y}%` }}
                    className="absolute pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group"
                  >
                    <span className="absolute w-7 h-7 rounded-full bg-sleek-accent/30 animate-ping"></span>
                    <span className={`relative w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold font-mono transition-all duration-300 ${
                      isSelected 
                        ? 'bg-sleek-accent border-white text-black scale-125 shadow-lg' 
                        : 'bg-black/90 hover:bg-sleek-accent border-sleek-accent/50 text-sleek-accent hover:text-black hover:scale-115'
                    }`}>
                      {hotspot.number}
                    </span>
                    <span className="absolute bottom-7 left-1/2 transform -translate-x-1/2 bg-black/90 text-[10px] text-white px-2 py-0.5 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                      {hotspot.title[currentLanguage]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive indicator overlays */}
            <div className="absolute top-4 left-4 p-2 bg-black/70 border border-white/10 rounded-lg flex items-center gap-2 backdrop-blur-md z-20">
              <span className={`w-2.5 h-2.5 rounded-full ${isCameraActive ? 'bg-red-500 animate-pulse' : 'bg-sleek-accent'}`}></span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-white/80">
                {isCameraActive ? 'LIVE AR CAMERA ON' : '3D FIBER VIEWPORT'}
              </span>
            </div>

            {/* Drag & drop upload hint overlay */}
            {dragOver && (
              <div className="absolute inset-0 bg-sleek-accent/20 border-2 border-dashed border-sleek-accent flex flex-col items-center justify-center z-30 pointer-events-none">
                <Upload className="w-16 h-16 text-sleek-accent animate-bounce" />
                <p className="text-sm font-bold text-white uppercase tracking-wider mt-2">Drop your .gltf / .glb model here</p>
              </div>
            )}

            {/* Viewport bottom info banner */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/5 flex items-center justify-between text-[11px] text-white/50 pointer-events-none z-20">
              <span className="flex items-center gap-1.5 font-light">
                <Compass className="w-3.5 h-3.5 text-sleek-accent" />
                {LOCAL_STRINGS.dragRotatePrompt[currentLanguage]}
              </span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  resetToProcedural();
                }}
                className="pointer-events-auto text-sleek-accent font-bold hover:underline flex items-center gap-1 text-[10px] uppercase"
              >
                <RotateCcw className="w-3 h-3" /> {currentLanguage === 'ar' ? 'إعادة ضبط' : 'Reset'}
              </button>
            </div>
          </div>

          {/* Model state switch & Camera toggle bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Render Status Panel */}
            <div className="p-4 bg-sleek-card rounded-xl border border-white/10 flex items-center gap-3">
              <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${modelType === 'procedural' ? 'bg-indigo-400' : 'bg-emerald-400 animate-pulse'}`} />
              <div>
                <p className="text-[10px] text-white/40 font-mono">RENDER PIPELINE ENGINE</p>
                <p className="text-xs font-semibold text-white/90 mt-0.5 leading-relaxed">
                  {modelType === 'procedural' ? LOCAL_STRINGS.proceduralModelUsed[currentLanguage] : LOCAL_STRINGS.customModelLoaded[currentLanguage]}
                </p>
              </div>
            </div>

            {/* Live AR Camera Switcher */}
            <div className="p-4 bg-sleek-card rounded-xl border border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase">
                  <Camera className="w-3.5 h-3.5 text-sleek-accent" /> {LOCAL_STRINGS.arModeSim[currentLanguage]}
                </h4>
                <p className="text-[10px] text-white/40 mt-0.5">
                  {LOCAL_STRINGS.arModeDesc[currentLanguage]}
                </p>
              </div>
              <button
                onClick={isCameraActive ? stopCamera : startCamera}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isCameraActive 
                    ? 'bg-red-500/20 hover:bg-red-500/30 border border-red-500 text-red-200' 
                    : 'bg-sleek-accent text-black font-semibold hover:shadow-lg hover:shadow-sleek-accent/20'
                }`}
              >
                {isCameraActive ? LOCAL_STRINGS.stopCameraBtn[currentLanguage] : LOCAL_STRINGS.cameraPermissionBtn[currentLanguage]}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Historical Content & Custom Model Uploads (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Historical context from data.ts */}
          <div className="p-5 bg-sleek-card rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sleek-accent font-display text-xs font-semibold uppercase tracking-wider mb-3">
                <BookOpen className="w-4 h-4 text-sleek-accent" />
                <span>{currentLanguage === 'ar' ? 'التاريخ والنشأة الأثرية' : 'Archaeological History'}</span>
              </div>
              <h3 className="text-lg font-display font-bold text-white mb-2">
                {djemilaMonument?.name[currentLanguage]}
              </h3>
              <p className="text-xs text-white/80 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5 mb-4">
                {djemilaMonument?.description[currentLanguage]}
              </p>
              
              <AnimatePresence>
                {fullHistoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="text-xs text-white/70 leading-relaxed border-t border-white/10 pt-3 space-y-2">
                      <p>{djemilaMonument?.historyText[currentLanguage]}</p>
                      <button
                        onClick={() => djemilaMonument && triggerSpeech(djemilaMonument.historyText[currentLanguage], 'main_hist')}
                        className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded border mt-2 transition-all ${
                          speakingHotspot === 'main_hist'
                            ? 'bg-red-500/20 text-red-200 border-red-500/30'
                            : 'bg-white/5 text-sleek-accent border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {speakingHotspot === 'main_hist' ? LOCAL_STRINGS.stopNarration[currentLanguage] : LOCAL_STRINGS.listenNarration[currentLanguage]}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setFullHistoryOpen(!fullHistoryOpen)}
              className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white/90 hover:text-white transition-all text-center"
            >
              {fullHistoryOpen 
                ? (currentLanguage === 'ar' ? 'عرض أقل' : 'Collapse Details') 
                : (currentLanguage === 'ar' ? 'اقرأ قصة كويكول الكاملة' : 'Read Full History Story')
              }
            </button>
          </div>

          {/* Interactive hotspot details card */}
          <div className="p-5 bg-sleek-card rounded-2xl border border-white/10 flex-1 flex flex-col justify-between min-h-[220px]">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sleek-accent font-display text-xs font-semibold uppercase tracking-wider">
                <Info className="w-3.5 h-3.5 text-sleek-accent" />
                <span>{currentLanguage === 'ar' ? 'تفاصيل المعالم الفرعية' : 'Hotspot Explanations'}</span>
              </div>

              <AnimatePresence mode="wait">
                {selectedHotspot ? (
                  <motion.div
                    key={selectedHotspot.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-display font-bold text-white flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-5.5 h-5.5 rounded-full bg-sleek-accent/25 text-sleek-accent text-xs font-mono font-bold">
                          {selectedHotspot.number}
                        </span>
                        {selectedHotspot.title[currentLanguage]}
                      </h4>
                      <button
                        onClick={() => setSelectedHotspot(null)}
                        className="p-1 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-white/75 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                      {selectedHotspot.desc[currentLanguage]}
                    </p>

                    <button
                      onClick={() => triggerSpeech(selectedHotspot.desc[currentLanguage], selectedHotspot.id)}
                      className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all w-full mt-2 ${
                        speakingHotspot === selectedHotspot.id
                          ? 'bg-red-500/20 text-red-200 border border-red-500/40'
                          : 'bg-sleek-accent/10 border border-sleek-accent/20 text-sleek-accent hover:bg-sleek-accent/20'
                      }`}
                    >
                      {speakingHotspot === selectedHotspot.id ? (
                        <>
                          <VolumeX className="w-4 h-4 animate-pulse" /> {LOCAL_STRINGS.stopNarration[currentLanguage]}
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" /> {LOCAL_STRINGS.listenNarration[currentLanguage]}
                        </>
                      )}
                    </button>
                  </motion.div>
                ) : (
                  <div className="text-center py-8 space-y-3">
                    <HelpCircle className="w-10 h-10 text-white/20 mx-auto animate-pulse" />
                    <p className="text-xs text-white/50 leading-relaxed max-w-[220px] mx-auto">
                      {LOCAL_STRINGS.tapHotspotPrompt[currentLanguage]}
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-sleek-accent mt-0.5 flex-shrink-0" />
                <p className="text-[10px] text-white/40 leading-normal">
                  {LOCAL_STRINGS.mobileNotice[currentLanguage]}
                </p>
              </div>
            </div>
          </div>

          {/* glTF upload box */}
          <div className="p-5 bg-sleek-card rounded-2xl border border-white/10 flex flex-col">
            <h3 className="font-display font-bold text-white text-xs flex items-center gap-2 uppercase tracking-wide">
              <Upload className="w-4 h-4 text-sleek-accent" /> {LOCAL_STRINGS.gltfLoaderHeader[currentLanguage]}
            </h3>
            
            <div className="mt-3 border-2 border-dashed border-white/10 hover:border-sleek-accent/40 rounded-xl p-4 text-center cursor-pointer transition-all relative group">
              <input
                type="file"
                accept=".gltf,.glb"
                onChange={handleModelUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Upload className="w-8 h-8 text-white/20 group-hover:text-sleek-accent mx-auto mb-2 transition-all" />
              <p className="text-[11px] text-white/70 font-semibold group-hover:text-white transition-all">
                {LOCAL_STRINGS.gltfHint[currentLanguage]}
              </p>
              <p className="text-[9px] text-white/30 mt-1.5 font-mono">Supports self-contained glTF (.gltf / .glb)</p>
            </div>

            {errorMessage && (
              <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-red-300 leading-normal">{errorMessage}</p>
              </div>
            )}
          </div>

          {/* Multilingual comparative context overlay (DICTIONARY Languages) */}
          <div className="p-5 bg-sleek-card rounded-2xl border border-white/10 flex flex-col">
            <h3 className="font-display font-bold text-white text-xs flex items-center gap-2 uppercase tracking-wide mb-3">
              <Compass className="w-4 h-4 text-sleek-accent" />
              <span>
                {currentLanguage === 'ar' ? 'الدليل التاريخي متعدد اللغات' : 'Multilingual Historical Guide'}
              </span>
            </h3>
            
            <p className="text-[11px] text-white/50 leading-relaxed mb-4">
              {currentLanguage === 'ar' 
                ? 'اعرض السياق التاريخي لمدينة جميلة (كويكول) ومصطلحات التطبيق المترجمة بجميع اللغات المدعومة في القاموس:' 
                : 'View the historical context of Djemila (Cuicul) and application terms translated in all dictionary-supported languages:'
              }
            </p>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
              {([
                { code: 'ar', name: 'العربية (Arabic)', flag: '🇩🇿' },
                { code: 'ber', name: 'ⵜⴰⵎⴰⵣⵉⵖⵜ (Berber)', flag: 'ⵣ' },
                { code: 'fr', name: 'Français (French)', flag: '🇫🇷' },
                { code: 'en', name: 'English', flag: '🇬🇧' },
                { code: 'es', name: 'Español (Spanish)', flag: '🇪🇸' },
                { code: 'de', name: 'Deutsch (German)', flag: '🇩🇪' }
              ] as const).map(({ code, name, flag }) => (
                <div key={code} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5 transition-all hover:bg-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-sleek-accent flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-sleek-accent/10 text-[9px] uppercase font-mono">
                        {code}
                      </span>
                      <span>{name}</span>
                    </span>
                    <span className="text-xs">{flag}</span>
                  </div>
                  
                  <div className="space-y-1 text-[10px] text-white/80 leading-relaxed text-start" dir={code === 'ar' ? 'rtl' : 'ltr'}>
                    <p className="font-semibold text-white">
                      {DICTIONARY.appName[code]} - <span className="text-white/60 font-normal italic">{DICTIONARY.slogan[code]}</span>
                    </p>
                    <p className="text-white/70 border-t border-white/5 pt-1 mt-1">
                      {djemilaMonument?.description[code]}
                    </p>
                    <p className="text-white/50 mt-1 text-[9px]">
                      {djemilaMonument?.historyText[code]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

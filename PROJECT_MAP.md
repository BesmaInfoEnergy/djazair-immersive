# PROJECT MAP: DJAZAIR IMMERSIVE

Projet conçu dans le cadre du concours **IA Tour Algérie 2026**.

---

## 🛠 TECH_STACK

| Composant | Technologie | Version stable préconisée | Rôle / Justification |
| :--- | :--- | :--- | :--- |
| **Frontend** | React 19 / Vite | `^19.0.1` / `^6.2.3` | SPA ultra-rapide avec compilation instantanée, idéal pour l'immersion. |
| **Backend** | Node.js Express (Server-side API) | `^4.21.2` | Serveur sécurisé gérant les clés API, l'interfaçage avec les LLM et les proxies. |
| **Animations** | Motion (Framer Motion) | `^12.23.24` | Transitions fluides de pages, effets de survol, micro-animations physiques. |
| **Styles** | Tailwind CSS v4 | `^4.1.14` | Framework utilitaire haute performance pour le responsive et le design premium. |
| **Modélisation 3D** | Custom WebGL / Three.js | `^0.160.0` (simulé) | Rendu et interactions des reconstitutions 3D de monuments sur le web. |
| **Moteur IA** | `@google/genai` (Gemini) | `^2.4.0` | **Modèle principal : Gemini 3.5 Flash**. Inclus de base dans la plateforme AI Studio, ultra-rapide et gratuit, parfait pour l'assistant multilingue et le support vocal. |
| **Moteurs IA Optionnels** | Groq API (Llama 3 8B) & Hugging Face | N/A | Modèles de repli pour la génération et la reconnaissance open-source. |
| **Base de Données** | Supabase (PostgreSQL) | Client `^2.45.0` | Base de données relationnelle gratuite (jusqu'à 500 Mo) avec authentification RLS. |
| **Cartographie** | Leaflet / OpenStreetMap | `^1.9.4` (simulé / React components) | Rendu des itinéraires touristiques personnalisés sans clés payantes Google Maps. |

---

## 🌍 I18N_STRATEGY (Stratégie Multilingue)

L'application intègre nativement une gestion d'internationalisation à la volée.

### 🌐 Langues Supportées
1. **Langues Nationales & Officielles** :
   - **Arabe (العربية - ar)** : Support RTL (Right-To-Left) complet, police Amiri élégante.
   - **Tamazight (ⵜⴰⵎⴰⵣⵉⵖⵜ - ber)** : Support Tifinagh avec police adaptée.
2. **Langues Internationales (Lancement)** :
   - **Français (fr)**
   - **Anglais (en)**
   - **Espagnol (es)**
3. **Langues d'Évolution (Étendues)** :
   - Allemand (de), Italien (it), Portugais (pt), Chinois (zh), Russe (ru), Turc (tr).

### 🛠 Implémentation technique de l'I18n
- **Détection Automatique** : Analyse de la langue du navigateur (`navigator.language`) au premier chargement.
- **Translation Provider** : Dictionnaire d'i18n embarqué pour les textes de l'interface, avec commutateur à bascule fluide et support du sens d'écriture RTL dynamique pour l'arabe.
- **Traduction d'IA** : Pour l'assistant interactif (Sakin Concierge), l'IA reçoit un prompt système contenant les consignes multilingues et adapte sa langue automatiquement à la saisie de l'utilisateur.

---

## 🎨 DESIGN_SYSTEM (Identité Visuelle Premium)

Un design bilingue et culturellement riche, combinant des motifs géométriques berbères et mauresques avec un style minimaliste haut de gamme.

### 🎨 Palette de Couleurs (Oasis Méditerranéenne)
- **Oasis Green (Vert Oasis)** : `#0F5132` ou `#198754` (représentant la nature algérienne et la spiritualité).
- **Mediterranean Blue (Bleu Turquoise/Azur)** : `#007791` ou `#0ea5e9` (représentant la côte méditerranéenne).
- **Sahara Terracotta (Sable chaud & Argile)** : `#C87A53` ou `#ea580c` (représentant le grand sud et les ruines antiques).
- **Oasis Sand (Beige Sable)** : `#FBF8F3` (fond clair raffiné) ou `#F5EBE0`.
- **Cosmic Charcoal (Ardoise sombre)** : `#111827` (pour un mode sombre haut de gamme).

### ✍️ Typographies
- **Polices Latines** : `Inter` (pour l'interface et la lisibilité) et `Poppins` / `Space Grotesk` (pour les titres modernes).
- **Polices Arabes** : `Amiri` (serif élégant et littéraire) ou `Cairo` (sans-serif arabe moderne).

### ✨ Animations & Effets Immersifs
- **Transitions de Pages** : Transitions de type fondu-glissé avec `motion`.
- **Particules Sahara** : Effet de poussière dorée en arrière-plan simulant le sable du Tassili.
- **Cartes Interactives** : Survol tridimensionnel (Tilt effect) sur les monuments historiques.

---

## 🧠 AI_STRATEGY (Intelligence Artificielle)

L'IA est le coeur battant de la plateforme pour offrir un compagnon de voyage intelligent et dynamique.

### 💬 Sakin Concierge (Assistant IA)
- **Modèle principal** : `gemini-3.5-flash` sur le serveur Express. Offre d'excellentes capacités multilingues, notamment pour l'Arabe et la traduction en Tamazight.
- **Mode Vocal** : Web Speech API intégrée pour le TTS (Text-to-Speech) et le STT (Speech-to-Text) instantanés dans le navigateur sans latence ni frais d'API tiers.
- **Prompt Système (Sakin Core)** :
  ```text
  You are "Sakin", a wise, knowledgeable, and elegant Algerian travel concierge.
  Your goal is to guide visitors through Algeria's rich cultural, historical, religious, and natural heritage.
  Always reply in the user's input language (Arabic, Tamazight, French, English, Spanish, etc.).
  Keep your replies structured, highly polite, and historically accurate (mention sites like Casbah, Timgad, Djemila, Tassili, Tipaza).
  ```

---

## 🕶 AR_STRATEGY (Réalité Augmentée & 3D)

Proposer un voyage dans le temps immersif directement depuis un navigateur web, accessible à tous.

### 🏛 Reconstitution 3D Web (Three.js simulé)
- Un conteneur WebGL affiche un modèle 3D interactif des grands monuments (ex: Arc de Trajan à Timgad, Ruines de Tipaza).
- **Personnages Historiques Animés** :
  - **Massinissa** (Roi de Numidie)
  - **Tin Hinan** (Reine des Touaregs)
  - **Jugurtha** (Héros numide)
  - **La Kahina** (Reine guerrière berbère)
- Ces personnages s'animent en 3D et s'adressent à l'utilisateur sous forme de narrations audio et textuelles multilingues.

---

## 🗄 DATA_MODEL (Modèle de Données PostgreSQL)

L'architecture de la base de données relationnelle Supabase comporte les tables suivantes :

```sql
-- Table des Utilisateurs
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR UNIQUE NOT NULL,
    full_name VARCHAR,
    preferred_lang VARCHAR DEFAULT 'fr',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des Monuments Historiques
CREATE TABLE monuments (
    id SERIAL PRIMARY KEY,
    name_key VARCHAR NOT NULL, -- ex: 'timgad', 'casbah_algiers'
    region VARCHAR NOT NULL,   -- ex: 'Batna', 'Alger'
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    image_url VARCHAR,
    history_data JSONB,        -- Stockage multilingue de l'histoire du monument
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contenus de Réalité Augmentée
CREATE TABLE ar_contents (
    id SERIAL PRIMARY KEY,
    monument_id INT REFERENCES monuments(id),
    model_3d_url VARCHAR,
    character_name VARCHAR,    -- ex: 'Jugurtha', 'Tin Hinan'
    narration_speech JSONB,    -- Textes audio traduits par langue
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Itinéraires personnalisés générés par l'IA
CREATE TABLE itineraries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    title VARCHAR,
    duration_days INT,
    theme VARCHAR,
    stops JSONB,               -- Tableau d'escales géolocalisées
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Marketplace : Artisans algériens
CREATE TABLE artisans (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    wilaya VARCHAR NOT NULL,
    specialty VARCHAR,         -- ex: Poterie de Kabylie, Dinanderie de Constantine
    bio JSONB,
    avatar_url VARCHAR
);

-- Produits artisanaux
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    artisan_id INT REFERENCES artisans(id),
    title JSONB,
    description JSONB,
    price DECIMAL(10,2),
    currency VARCHAR DEFAULT 'DZD',
    image_url VARCHAR
);

-- Gamification : Quiz & Défis
CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    monument_id INT REFERENCES monuments(id),
    question JSONB,            -- Question multilingue
    options JSONB,             -- Options multilingues
    correct_option INT
);

-- Progrès des utilisateurs (badges & points)
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    points INT DEFAULT 0,
    visited_monuments JSONB DEFAULT '[]'::jsonb, -- Liste des monuments visités ou scannés
    unlocked_badges JSONB DEFAULT '[]'::jsonb,  -- Badges d'exploration débloqués
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## 🚀 DEPLOYMENT & PRODUCTION

- **Hébergement Frontend & API** : Vercel (Next.js / Vite Server-side).
- **Hébergement Base de données** : Supabase PostgreSQL.
- **Stockage Assets 3D** : Supabase Storage (fichiers `.glb`/`.gltf`).
- **Secret Management** : Gestion centralisée des clés via `process.env` (ex: `GEMINI_API_KEY`).

---

## 🔮 ORPHANS & PENDING (Évolutions futures)

- **Mode Hors-ligne intégral** : Pré-téléchargement et synchronisation d'assets 3D via Service Workers et IndexedDB pour les zones désertiques sans réseau (Tassili n'Ajjer).
- **Reconnaissance de monuments en temps réel** : Implémentation d'un modèle TensorFlow.js de vision par ordinateur pour identifier les portes de la Casbah ou l'Arc de Timgad directement via le flux caméra live de l'utilisateur.
- **Système de Réservation Direct** : Réservation directe de guides touristiques locaux et de séjours authentiques chez l'habitant.

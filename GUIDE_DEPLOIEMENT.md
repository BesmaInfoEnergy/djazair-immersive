# GUIDE DE DÉPLOIEMENT POUR PRODUCTION — DJAZAIR IMMERSIVE
## IA Tour Algérie 2026

Ce guide vous accompagne pas à pas pour héberger, déployer et résoudre les erreurs de publication (comme le blocage de sécurité GitHub) de votre application **Djazair Immersive** pour le concours.

---

## 🔒 ÉTAPE INTERMÉDIAIRE : RÉSOUDRE LE REJET DE PUSH GITHUB (SECRET SCANNING)

Si vous rencontrez l'erreur `GITHUB PUSH PROTECTION` lors de votre `git push`, c'est que GitHub a détecté une clé API en clair dans un fichier (par exemple, dans `DZairEmerssive.txt` à la ligne 50). Par sécurité, GitHub bloque automatiquement le push pour éviter que vos identifiants ne soient visibles publiquement.

Comme c'est votre tout premier commit, la commande `git reset --soft HEAD~1` renvoie une erreur car il n'y a pas encore d'historique de commits (`HEAD~1` n'existe pas).

### 🛠️ Comment résoudre ce blocage proprement en 3 étapes :

#### Option 1 : Nettoyer le commit localement (Recommandé)
Ouvrez votre terminal dans votre dossier local `C:\Users\bcbey\AndroidStudioProjects\djazair-immersive` et exécutez ces commandes :

1. **Annulez le premier commit temporairement** (sans perdre vos modifications de fichiers) :
   ```bash
   git update-ref -d HEAD
   ```
2. **Nettoyez le fichier coupable** :
   * Ouvrez le fichier `DZairEmerssive.txt`.
   * Allez à la ligne 50 (ou recherchez votre clé API) et **supprimez-la** ou remplacez-la par un texte factice comme `VOTRE_CLE_API_SECURISEE`.
   * Mettez vos clés réelles uniquement dans votre fichier local `.env` (qui est listé dans le `.gitignore` et ne sera jamais envoyé sur GitHub).
3. **Refaites le commit et poussez de nouveau** :
   ```bash
   git add .
   git commit -m "feat: version de production propre sans secrets"
   git push -u origin main
   ```

#### Option 2 : Autoriser temporairement le secret (si c'est une fausse alerte ou clé révoquée)
Si vous savez que la clé est déjà désactivée ou qu'il s'agit d'un faux positif, vous pouvez cliquer directement sur le lien secret fourni par GitHub dans votre console pour débloquer le push :
👉 **Cliquez sur le lien unique indiqué dans votre message d'erreur pour désactiver la protection pour ce secret spécifique.** (ex: le lien commençant par `https://github.com/BesmaInfoEnergy/djazair-immersive/security/secret-scanning/...`) puis relancez simplement votre `git push`.

---

## 🏛️ CHOIX DE L'ARCHITECTURE DE DÉPLOIEMENT

Comme l'application utilise une architecture **Full-Stack (Vite/React pour le client + Express pour le serveur API Gemini)**, vous avez deux options principales pour la mettre en ligne :

### OPTION A : Le Tout-en-Un (Recommandé) 🌟
*Déployer le serveur Node et le client React ensemble sur une plateforme de conteneurs comme **Render**, **Koyeb**, ou **Railway**.*
* **Avantage** : Tout fonctionne exactement comme dans votre environnement de développement actuel (AI Studio). Aucun problème de CORS, aucun décalage d'adresse IP.
* **Coût** : Gratuit ou extrêmement abordable (quelques centimes).

### OPTION B : Le Découplage (Alternative)
*Déployer la partie statique React sur **Vercel** ou **Netlify**, et le serveur Express sur un hébergeur d'API gratuit comme **Koyeb** ou **Railway**.*
* **Avantage** : Rapidité de chargement du frontend grâce aux réseaux de distribution de contenu (CDN).
* **Inconvénient** : Nécessite de mettre à jour les URL d'API dans votre code client.

---

## 🛠️ ÉTAPE 1 : PRÉPARER LE DÉPÔT GITHUB

Afin d'envoyer votre projet sur GitHub :

1. **Installez Git** sur votre ordinateur (si ce n'est pas déjà fait).
2. **Ouvrez un terminal** dans le dossier racine de votre projet.
3. **Initialisez le dépôt local** :
   ```bash
   git init
   ```
4. **Vérifiez votre fichier `.gitignore`** pour vous assurer que les dossiers lourds ne sont pas inclus :
   ```text
   node_modules
   dist
   .env
   .env.local
   ```
5. **Ajoutez tous vos fichiers** :
   ```bash
   git add .
   ```
6. **Créez votre premier commit** :
   ```bash
   git commit -m "feat: version finale de production pour IA Tour Algérie 2026"
   ```
7. **Créez un dépôt sur votre compte GitHub** :
   * Allez sur [github.com](https://github.com/) et créez un nouveau dépôt public ou privé nommé `djazair-immersive`.
8. **Liez et poussez votre code** (remplacez `VOTRE_PSEUDO` par votre nom d'utilisateur GitHub) :
   ```bash
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/djazair-immersive.git
   git push -u origin main
   ```

---

## 🚀 ÉTAPE 2 : DÉPLOIEMENT EN PRODUCTION ET SOLUTIONS ANTI-MISE EN VEILLE

### 1. SUR RENDER.COM (Avec solution pour éviter l'inactivité) 💡
Le plan gratuit de Render s'endort après 15 minutes d'inactivité, provoquant un temps d'attente d'environ 50 secondes pour le premier visiteur (comme le jury du concours). 

**Comment y remédier à 100% gratuitement ?**
Une fois votre application déployée sur Render :
1. Créez un compte gratuit sur [UptimeRobot.com](https://uptimerobot.com/) ou [Cron-Job.org](https://cron-job.org/).
2. Créez un nouveau moniteur (HTTP/HTTPS) pointant vers l'URL de votre application Render (ex: `https://djazair-immersive.onrender.com`).
3. Configurez l'intervalle de vérification (ping) à **10 minutes**.
4. **Résultat** : UptimeRobot va envoyer un ping toutes les 10 minutes à votre serveur, empêchant Render de se mettre en veille. Votre application sera **active 24h/24 et répondra instantanément au jury !**

#### Instructions de déploiement Render :
1. Créez un compte gratuit sur [Render.com](https://render.com/).
2. Cliquez sur **New +** puis sélectionnez **Web Service**.
3. Connectez votre compte GitHub et sélectionnez votre dépôt `djazair-immersive`.
4. Remplissez les paramètres de configuration suivants :
   * **Name** : `djazair-immersive`
   * **Region** : Choisissez une région proche (par exemple, *Frankfurt* ou *Paris*).
   * **Branch** : `main`
   * **Runtime** : `Node`
   * **Build Command** : 
     ```bash
     npm install && npm run build
     ```
   * **Start Command** : 
     ```bash
     npm start
     ```
   * **Instance Type** : `Free` (Gratuit)
5. **Ajoutez les Variables d'Environnement** :
   Cliquez sur l'onglet **Environment** (ou Variables d'environnement) et ajoutez :
   * `NODE_ENV` = `production`
   * `PORT` = `3000` *(Render gère automatiquement le routage)*
   * `GEMINI_API_KEY` = `VOTRE_CLE_API_GEMINI_REELLE` *(La clé secrète générée depuis Google AI Studio)*
6. Cliquez sur **Deploy Web Service**. L'URL publique vous sera fournie en haut à gauche.

---

### 2. SUR KOYEB.COM (Alternative gratuite ultra-rapide sans mise en veille agressive) 🚀
**Koyeb** est une excellente alternative à Render. Leur micro-instance gratuite de conteneur est extrêmement rapide et propose des démarrages quasi-instantanés.

#### Instructions de déploiement Koyeb :
1. Inscrivez-vous gratuitement sur [Koyeb.com](https://www.koyeb.com/).
2. Cliquez sur **Create App** > **Web Service**.
3. Sélectionnez votre dépôt GitHub `djazair-immersive`.
4. Configurez l'application :
   * **Build command** : `npm run build`
   * **Run command** : `npm start`
   * **Port** : `3000`
5. Dans l'onglet **Environment Variables**, ajoutez :
   * `NODE_ENV` = `production`
   * `GEMINI_API_KEY` = `VOTRE_CLE_API_GEMINI_REELLE`
6. Cliquez sur **Deploy**. Koyeb va déployer votre application et vous fournir une URL sécurisée `https://<votre-app>.koyeb.app` stable et performante.

---

## ⚡ ÉTAPE 3 : DÉPLOIEMENT EN PRODUCTION (OPTION B : VERCEL)

Si vous souhaitez héberger uniquement l'interface sur **Vercel** :

1. Créez un compte gratuit sur [Vercel.com](https://vercel.com/).
2. Cliquez sur **Add New** > **Project** et importez votre dépôt GitHub `djazair-immersive`.
3. Vercel détectera automatiquement un projet **Vite** :
   * **Build Command** : `npm run build`
   * **Output Directory** : `dist`
4. Ajoutez la clé API Gemini dans l'onglet **Environment Variables** s'il y a des fonctions serverless, sinon assurez-vous de configurer votre API Express sur un autre serveur et de rediriger les requêtes `/api/*` vers ce serveur externe.

*Note : Pour simplifier la structure, le modèle "Tout-en-un" (Option A sur Render ou Koyeb) reste l'approche idéale pour les applications de démonstration de concours, évitant de séparer le backend et le frontend.*

---

## 🔒 VÉRIFICATIONS DE SÉCURITÉ ET CHARTE ÉTHIQUE

Avant de soumettre votre projet au jury :
1. **Zéro Clé API en Clair** : Vérifiez qu'aucune clé API Gemini n'a été insérée directement dans les fichiers de code (par exemple, dans `src/`). Vos clés doivent résider uniquement dans le fichier caché `.env` (non envoyé sur GitHub) ou configurées dans l'onglet des variables d'environnement de votre hébergeur (Render/Vercel).
2. **Neutralité et Respect** : Notre assistant « Sakin » est paramétré de façon à promouvoir équitablement la culture de l'ensemble des wilayas, sans aucun biais régional ou de genre, garantissant une conformité parfaite avec l'Article 10 du règlement.
3. **Simulateur AR Testé** : Le simulateur de monuments (y compris le temple Severan de Djemila récemment ajouté) fonctionne de manière adaptative avec gestion du responsive pour s'ajuster parfaitement aux écrans d'ordinateurs, de tablettes et de smartphones des membres du jury.


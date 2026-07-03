# UjuzAI Kiosk Smart - Documentation & Workflow

Bienvenue dans la documentation du projet **UjuzAI Kiosk Smart**. Ce document décrit en détail le cas d'usage principal du système : **La création interactive d'un CV via un kiosque intelligent**, ainsi que les bibliothèques techniques qui interviennent à chaque étape du processus.

---

## 🎯 Cas d'Usage Principal : Création Interactive d'un CV

L'application guide l'utilisateur à travers un processus fluide en 7 phases, conçu pour être accessible (notamment via la commande vocale) et engageant (animations, feedback en temps réel).

### Le Workflow Étape par Étape

1. **Phase 1 & 2 : Interaction et Collecte d'Informations (Chat IA)**
   - L'utilisateur interagit avec une interface conversationnelle (UjuzAI).
   - L'IA pose des questions séquentielles pour recueillir les informations de base (Nom, Téléphone, Localisation, Diplôme, Profession).
   - L'utilisateur peut répondre par **voix** (reconnaissance vocale) ou par **texte**.
   - L'IA utilise la synthèse vocale (TTS) pour lire les questions à haute voix.
   - Un résumé des réponses est généré en temps réel, permettant à l'utilisateur de vérifier et corriger les informations saisies.

2. **Phase 3 : Suggestions de l'IA**
   - Basé sur les informations collectées, l'IA propose des suggestions d'amélioration ou des formulations professionnelles pour enrichir le profil de l'utilisateur.

3. **Phase 4 : Choix du Modèle (Template) et Personnalisation**
   - L'utilisateur sélectionne un modèle de CV parmi plusieurs options (ex: "professionnel").
   - Il peut également personnaliser la couleur d'accentuation de son CV.

4. **Phase 5 : Évaluation (Score du CV)**
   - L'application calcule et affiche un "score de complétude" ou de qualité du CV pour encourager l'utilisateur et valider le contenu.

5. **Phase 6 : Vérification Finale**
   - Dernière étape de révision globale des données avant la génération du document.

6. **Phase 7 : Finalisation et Exportation**
   - Le CV est généré.
   - Une animation de célébration (confettis) est déclenchée pour féliciter l'utilisateur.
   - L'utilisateur peut télécharger le CV finalisé au format PDF.

---

## 🛠 Bibliothèques et Technologies Utilisées

Le workflow s'appuie sur une stack technique moderne et performante. Voici comment chaque bibliothèque intervient dans le processus :

### 1. Cœur de l'Application et Interface
- **[Next.js (16.2.x)](https://nextjs.org/)** : Framework React utilisé pour le routage, l'architecture globale (App Router) et l'optimisation des performances.
- **[React (19.2.x)](https://react.dev/)** : Bibliothèque principale pour la construction de l'interface utilisateur.
- **[TailwindCSS (v4)](https://tailwindcss.com/)** : Framework CSS utilitaire pour le style rapide, incluant la gestion des thèmes clairs/sombres natifs.
- **[Lucide React](https://lucide.dev/)** : Bibliothèque d'icônes vectorielles (utilisée pour les icônes de micro, flèches, paramètres, etc.).
- **[@base-ui/react](https://base-ui.com/) & [shadcn](https://ui.shadcn.com/)** : Composants d'interface utilisateur accessibles et personnalisables.

### 2. Interaction Vocale et Multimédia
- **[react-speech-recognition](https://github.com/JamesBrill/react-speech-recognition)** : Gère la reconnaissance vocale (Speech-to-Text) lors des phases 1 et 2, permettant à l'utilisateur de dicter ses réponses.
- **[use-sound](https://github.com/joshwcomeau/use-sound)** : Utilisé pour les retours sonores (feedback audio) lors des interactions.

### 3. Animations et Expérience Utilisateur (UX)
- **[Framer Motion](https://www.framer.com/motion/)** : Moteur d'animation puissant utilisé pour les transitions fluides entre les phases, les apparitions en cascade des résumés, et les micro-interactions.
- **[canvas-confetti](https://github.com/catdad/canvas-confetti)** : Déclenche l'animation de confettis lors de la complétion du CV (Phase 7).
- **[react-hot-toast](https://react-hot-toast.com/)** : Système de notifications non intrusives (toasts) pour informer l'utilisateur des succès, erreurs, ou états de chargement (ex: "Enregistrement vocal en cours...").
- **[react-type-animation](https://github.com/chrisjpatty/react-type-animation)** : Pour les effets de texte tapé à la machine, renforçant l'aspect conversationnel de l'IA.

### 4. Génération et Manipulation de PDF
- **[@react-pdf/renderer](https://react-pdf.org/)** : Permet de construire et de rendre le CV final en PDF directement depuis les composants React.
- **[react-pdf](https://github.com/wojtekmaj/react-pdf)** : Utilisé pour prévisualiser le document PDF dans le navigateur.
- **[pdf-lib](https://pdf-lib.js.org/) & [pdfjs-dist](https://mozilla.github.io/pdf.js/)** : Manipulation avancée et traitement des fichiers PDF.
- **[file-saver](https://github.com/eligrey/FileSaver.js)** : Permet le téléchargement natif du fichier PDF généré sur la machine de l'utilisateur.

### 5. Utilitaires de Style
- **clsx & tailwind-merge** : Utilitaires essentiels pour la fusion conditionnelle et dynamique des classes Tailwind, particulièrement utiles lors de la création de composants réutilisables.

---
*Ce document a été généré pour refléter l'architecture et le fonctionnement actuel du projet UjuzAI Kiosk Smart.*

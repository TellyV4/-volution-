# Objectifs & Habitudes — Application Mobile (Expo / React Native)

Application de suivi d'habitudes et d'objectifs (thème sombre OLED & orange vif) prête à être compilée en `.apk` Android via **Expo EAS**.

## Comment générer le fichier `.apk` gratuitement

1. Installe **Node.js** (version LTS) sur ton ordinateur si ce n'est pas déjà fait.
2. Ouvre un terminal dans ce dossier et installe les dépendances :
   ```bash
   npm install
   ```
3. Installe l'outil EAS CLI et connecte-toi à ton compte gratuit [expo.dev](https://expo.dev) :
   ```bash
   npm install -g eas-cli
   eas login
   ```
4. Initialise la configuration EAS (accepte la création du projet si demandé) :
   ```bash
   eas build:configure
   ```
5. Lance la génération de l'APK :
   ```bash
   eas build -p android --profile preview
   ```
6. À la fin du build (quelques minutes dans le cloud), ouvre le lien ou scanne le QR code affiché par EAS sur ton téléphone Android pour télécharger et installer l'`.apk`.

## Fonctionnalités incluses
- **Aujourd'hui** : Objectif du mois épinglé (anneau animé), jauge circulaire du jour, série en cours, sélecteur de semaine (`L M M J V S D`), validation des habitudes (`Fait / pas fait`), saisie des notes (`1 à 10`) et ajout de progression sur les cibles chiffrées.
- **Évolution** : Histogramme hebdomadaire animé, grille des objectifs avec mini-graphiques SVG (courbes avec dégradé orange et barres quotidiennes vertes).
- **Mur des trophées** : Compteurs Bronze (`7j`), Argent (`30j`), Or (`100j`) et barres de progression vers les prochains badges.
- **Créer / Modifier / Supprimer un objectif** : Choix entre *Note de 1 à 10*, *Cible chiffrée* (avec unité et valeur cible) ou *Fait / pas fait*, épinglage en objectif du mois, et sauvegarde automatique sur le téléphone via `AsyncStorage`.

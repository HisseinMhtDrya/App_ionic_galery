# Application Galerie Photo

Une application mobile moderne développée avec React, Ionic et Capacitor pour gérer vos photos de manière intuitive et sécurisée.

![Bannière de l'application](https://via.placeholder.com/1200x400/4a90e2/ffffff?text=Galerie+Photo+App)

##  Fonctionnalités

- **Appareil photo intégré** - Prenez des photos directement depuis l'application
- **Galerie organisée** - Visualisez toutes vos photos en un seul endroit
- **Stockage sécurisé** - Sauvegarde locale des images
- **Gestion simplifiée** - Suppression facile des photos
- **Multi-plateforme** - Compatible iOS, Android et Web
- **Interface moderne** - Design épuré et facile à utiliser

## Technologies utilisées

- **Frontend**
  - React 19
  - TypeScript
  - Ionic 8
  - Capacitor 7

- **Plugins Capacitor**
  - @capacitor/camera
  - @capacitor/preferences
  - @capacitor/filesystem
  - @capacitor/haptics

## Installation

### Prérequis

- Node.js 18+
- npm 9+ ou yarn
- Android Studio (pour Android)
- Xcode 14+ (pour iOS)

### Étapes d'installation

1. **Cloner le dépôt**
   ```bash
   git clone [URL_DU_REPO]
   cd Application_Mobile
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Installer les dépendances globales**
   ```bash
   npm install -g @ionic/cli native-run cordova-res
   ```

4. **Installer les plugins Capacitor**
   ```bash
   npm install @capacitor/camera @capacitor/preferences @capacitor/filesystem @capacitor/haptics
   npm install @ionic/pwa-elements
   ```

##  Configuration

### Configuration des plateformes

```bash
# Ajouter les plateformes
npx cap add ios
npx cap add android

# Synchroniser les modifications
npx cap sync
```

### Variables d'environnement

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```env
VITE_APP_NAME="Galerie Photo"
VITE_APP_VERSION=1.0.0
```

## Développement

### Lancer l'application en mode développement

```bash
npm run dev
```

### Construire pour la production

```bash
npm run build
```

### Tester l'application

```bash
# Tests unitaires
npm run test.unit

# Tests E2E
npm run test.e2e
```

##  Déploiement

### Pour Android

```bash
npx cap sync android
npx cap open android
# Dans Android Studio, générez le fichier APK ou AAB
```

### Pour iOS

```bash
npx cap sync ios
npx cap open ios
# Dans Xcode, archivez et publiez sur l'App Store
```

##  Documentation de l'API

### usePhotoGallery()

Hook personnalisé pour gérer la galerie photo.

##  Contribution

Les contributions sont les bienvenues ! Voici comment procéder :

1. Forkez le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Ajout d'une fonctionnalité incroyable'`)
4. Poussez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

##  Licence

Distribué sous la licence MIT. Voir `LICENSE` pour plus d'informations.

## 👤 Auteur

**HISSEIN MHT DRYA*

-  Email: [votre.email@example.com](mailto:votre.email@example.com)
- LinkedIn: [Votre Profil LinkedIn](https://linkedin.com/in/votreprofil)
-  Site web: https://votresite.com

##  Remerciements

- [Ionic Framework](https://ionicframework.com/)
- [Capacitor](https://capacitorjs.com/)
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)# App_ionic_galery

#!/bin/bash

# Mettre à jour les dépendances
echo "🔧 Mise à jour des dépendances..."
npm install @ionic/react@latest @ionic/react-router@latest react-router@5.3.4 react-router-dom@5.3.4 @types/react-router-dom @types/node --save

# Corriger App.tsx
echo "🔧 Correction de App.tsx..."
cat > src/App.tsx << 'EOL'
import { Route, Redirect } from "react-router-dom";
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { images, home, person } from 'ionicons/icons';
import HomeScreen from './features/home/HomeScreen';
import GalleryScreen from './features/gallery/GalleryScreen';
import ProfileScreen from './features/profile/ProfileScreen';

// Import des styles Ionic
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

setupIonicReact({ mode: 'md' });

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/home" component={HomeScreen} />
          <Route exact path="/gallery" component={GalleryScreen} />
          <Route exact path="/profile" component={ProfileScreen} />
          <Route exact path="/" render={() => <Redirect to="/home" />} />
        </IonRouterOutlet>

        <IonTabBar slot="bottom" color="primary">
          <IonTabButton tab="home" href="/home">
            <IonIcon icon={home} />
            <IonLabel>Accueil</IonLabel>
          </IonTabButton>
          <IonTabButton tab="gallery" href="/gallery">
            <IonIcon icon={images} />
            <IonLabel>Galerie</IonLabel>
          </IonTabButton>
          <IonTabButton tab="profile" href="/profile">
            <IonIcon icon={person} />
            <IonLabel>Profil</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
EOL

# Corriger usePhotoGallery.ts
echo "🔧 Mise à jour de usePhotoGallery.ts..."
cat > src/hooks/usePhotoGallery.ts << 'EOL'
import { useState } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export interface UserPhoto {
  filepath: string;
  webviewPath?: string;
}

export function usePhotoGallery() {
  const [photos, setPhotos] = useState<UserPhoto[]>([]);

  const takePhoto = async () => {
    const photo = await Camera.getPhoto({
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      quality: 100,
    });

    const fileName = new Date().getTime() + '.jpeg';
    const newPhoto = {
      filepath: fileName,
      webviewPath: photo.webPath,
    };

    setPhotos([newPhoto, ...photos]);
    return newPhoto;
  };

  const deletePhoto = (filepath: string) => {
    setPhotos(photos.filter(photo => photo.filepath !== filepath));
    return Promise.resolve();
  };

  return {
    photos,
    takePhoto,
    deletePhoto
  };
}
EOL

# Mettre à jour tsconfig.json
echo "🔧 Mise à jour de la configuration TypeScript..."
cat > tsconfig.json << 'EOL'
{
  "compilerOptions": {
    "target": "es2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
EOL

# Réinstaller les dépendances et nettoyer le cache
echo "🧹 Nettoyage et réinstallation des dépendances..."
rm -rf node_modules package-lock.json
npm install

# Démarrer l'application
echo "🚀 Démarrage de l'application..."
npm run dev

echo "✅ Toutes les corrections ont été appliquées avec succès !"

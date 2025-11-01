#!/bin/bash

# Installer les dépendances manquantes
npm install --save-dev @capacitor/cli @capacitor/core @capacitor/ios @capacitor/android @capacitor/camera @capacitor/filesystem @capacitor/preferences @types/node

# Mettre à jour tsconfig.node.json
cat > tsconfig.node.json << 'NODE_TS'
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
NODE_TS

# Mettre à jour vite.config.ts
cat > vite.config.ts << 'VITE'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
VITE

# Corriger les imports dans les composants
sed -i "s/useNavigate/useHistory/g" src/features/home/HomeScreen.tsx
sed -i "s/useNavigate/useHistory/g" src/features/profile/ProfileScreen.tsx
sed -i "s/from 'react-router-dom'/from 'react-router'/g" src/features/home/HomeScreen.tsx
sed -i "s/from 'react-router-dom'/from 'react-router'/g" src/features/profile/ProfileScreen.tsx

# Mettre à jour usePhotoGallery.ts
cat > src/hooks/usePhotoGallery.ts << 'GALLERY'
import { useState, useEffect } from 'react';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';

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
    const savedFileImage = {
      filepath: fileName,
      webviewPath: photo.webPath,
    };

    const newPhotos = [savedFileImage, ...photos];
    setPhotos(newPhotos);
  };

  return {
    photos,
    takePhoto,
  };
}
GALLERY

# Réinstaller les dépendances
npm install

echo "✅ Corrections appliquées !"
echo "Lancez 'npm run dev' pour démarrer l'application."

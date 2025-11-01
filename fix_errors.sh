#!/bin/bash

# 1. Corriger les imports dans App.tsx
sed -i 's/IonRouter/IonReactRouter/g' src/App.tsx
sed -i 's/from "react-router"/from "react-router-dom"/g' src/App.tsx

# 2. Mettre à jour usePhotoGallery.ts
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

# 3. Installer les dépendances manquantes
npm install @types/react-router-dom @types/node --save-dev

# 4. Mettre à jour tsconfig.node.json
cat > tsconfig.node.json << 'EOL'
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "types": ["node"]
  },
  "include": ["vite.config.ts"]
}
EOL

echo "✅ Corrections appliquées. Lancez 'npm run dev' pour démarrer l'application."

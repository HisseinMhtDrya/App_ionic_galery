#!/bin/bash

# Mettre à jour tsconfig.node.json
cat > tsconfig.node.json << 'NODE_TS'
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
NODE_TS

# Mettre à jour usePhotoGallery.ts
cat > src/hooks/usePhotoGallery.ts << 'GALLERY'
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
  };

  const deletePhoto = (filepath: string) => {
    setPhotos(photos.filter(photo => photo.filepath !== filepath));
  };

  return {
    photos,
    takePhoto,
    deletePhoto
  };
}
GALLERY

# Remplacer IonReactRouter par IonRouter
sed -i 's/IonReactRouter/IonRouter/g' src/App.tsx

# Remplacer useNavigate par useHistory
find src -type f -name "*.tsx" -exec sed -i 's/useNavigate/useHistory/g' {} \;
find src -type f -name "*.tsx" -exec sed -i 's/from .react-router-dom./from "react-router"/g' {} \;

echo "✅ Corrections appliquées !"
echo "N'oubliez de mettre à jour les imports de react-router dans vos composants si nécessaire"

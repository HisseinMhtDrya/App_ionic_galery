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

import { useState, useEffect } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';
const PHOTO_STORAGE = 'photos';
export function usePhotoGallery() {
    const [photos, setPhotos] = useState([]);
    useEffect(() => {
        loadSaved();
    }, []);
    const loadSaved = async () => {
        try {
            const { value } = await Preferences.get({ key: PHOTO_STORAGE });
            const photosInPreferences = (value ? JSON.parse(value) : []);
            // Si nous sommes sur le web, nous devons lire chaque photo depuis le système de fichiers
            if (photosInPreferences.length > 0) {
                const loadedPhotos = [];
                for (let photo of photosInPreferences) {
                    const file = await Filesystem.readFile({
                        path: photo.filepath,
                        directory: Directory.Data,
                    });
                    // Convertir le fichier en URL utilisable par l'élément img
                    photo.webPath = `data:image/jpeg;base64,${file.data}`;
                    loadedPhotos.push(photo);
                }
                setPhotos(loadedPhotos);
            }
            else {
                setPhotos([]);
            }
        }
        catch (error) {
            console.error('Erreur lors du chargement des photos:', error);
            setPhotos([]);
        }
    };
    const takePhoto = async () => {
        try {
            const cameraPhoto = await Camera.getPhoto({
                resultType: CameraResultType.Uri,
                source: CameraSource.Camera,
                quality: 90,
                allowEditing: false,
            });
            const fileName = new Date().getTime() + '.jpeg';
            const savedFileImage = await savePicture(cameraPhoto, fileName);
            const newPhotos = [
                {
                    filepath: fileName,
                    webviewPath: cameraPhoto.webPath,
                    webPath: cameraPhoto.webPath,
                    format: 'jpeg',
                    saved: true
                },
                ...photos
            ];
            setPhotos(newPhotos);
            await Preferences.set({
                key: PHOTO_STORAGE,
                value: JSON.stringify(newPhotos.filter(p => p.saved).map(p => ({
                    filepath: p.filepath,
                    format: p.format,
                }))),
            });
            return {
                filepath: fileName,
                webviewPath: cameraPhoto.webPath,
                webPath: cameraPhoto.webPath,
                format: 'jpeg',
                saved: true
            };
        }
        catch (error) {
            console.error('Erreur lors de la prise de photo:', error);
            return undefined;
        }
    };
    const savePicture = async (photo, fileName) => {
        try {
            // Récupérer la photo, lire comme un blob, puis convertir en base64
            const response = await fetch(photo.webPath);
            const blob = await response.blob();
            const base64Data = await convertBlobToBase64(blob);
            // Écrire le fichier dans le répertoire de données
            await Filesystem.writeFile({
                path: fileName,
                data: base64Data,
                directory: Directory.Data
            });
            return {
                filepath: fileName,
                webPath: photo.webPath,
                format: 'jpeg',
                saved: true
            };
        }
        catch (error) {
            console.error('Erreur lors de la sauvegarde de la photo:', error);
            throw error;
        }
    };
    const convertBlobToBase64 = (blob) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
            // Extraire la partie base64 de la chaîne de données
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
        };
        reader.readAsDataURL(blob);
    });
    const deletePhoto = async (photo) => {
        try {
            // Supprimer le fichier du système de fichiers
            const filename = photo.filepath.substring(photo.filepath.lastIndexOf('/') + 1);
            await Filesystem.deleteFile({
                path: filename,
                directory: Directory.Data,
            });
            // Mettre à jour la liste des photos
            const newPhotos = photos.filter(p => p.filepath !== photo.filepath);
            setPhotos(newPhotos);
            // Mettre à jour le stockage
            await Preferences.set({
                key: PHOTO_STORAGE,
                value: JSON.stringify(newPhotos.filter(p => p.saved).map(p => ({
                    filepath: p.filepath,
                    format: p.format,
                }))),
            });
            return true;
        }
        catch (error) {
            console.error('Erreur lors de la suppression de la photo:', error);
            return false;
        }
    };
    return {
        photos,
        takePhoto,
        deletePhoto,
    };
}

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonButton, IonIcon, useIonLoading, useIonAlert } from '@ionic/react';
import { camera, add, trash } from 'ionicons/icons';
import { usePhotoGallery } from '../../hooks/usePhotoGallery';
import { useEffect, useState } from 'react';
import './GalleryScreen.css';
const GalleryScreen = () => {
    const { photos, takePhoto, deletePhoto } = usePhotoGallery();
    const [presentLoading, dismissLoading] = useIonLoading();
    const [presentAlert] = useIonAlert();
    const [gridPhotos, setGridPhotos] = useState([]);
    useEffect(() => {
        loadPhotos();
    }, [photos]);
    const loadPhotos = async () => {
        setGridPhotos(photos);
    };
    const handleTakePhoto = async () => {
        await presentLoading('Prise de photo...');
        try {
            await takePhoto();
        }
        catch (error) {
            console.error('Erreur lors de la prise de photo:', error);
        }
        finally {
            await dismissLoading();
        }
    };
    const confirmDelete = (photo) => {
        presentAlert({
            header: 'Supprimer la photo',
            message: 'Êtes-vous sûr de vouloir supprimer cette photo ?',
            buttons: [
                {
                    text: 'Annuler',
                    role: 'cancel'
                },
                {
                    text: 'Supprimer',
                    handler: () => handleDeletePhoto(photo)
                }
            ]
        });
    };
    const handleDeletePhoto = async (photo) => {
        await presentLoading('Suppression...');
        try {
            await deletePhoto(photo);
        }
        catch (error) {
            console.error('Erreur lors de la suppression:', error);
        }
        finally {
            await dismissLoading();
        }
    };
    return (_jsxs(IonPage, { children: [_jsx(IonHeader, { children: _jsxs(IonToolbar, { color: "primary", children: [_jsx(IonTitle, { children: "Galerie" }), _jsx(IonButton, { slot: "end", fill: "clear", onClick: handleTakePhoto, className: "camera-button", children: _jsx(IonIcon, { slot: "icon-only", icon: camera }) })] }) }), _jsx(IonContent, { className: "gallery-content", children: gridPhotos.length === 0 ? (_jsxs("div", { className: "empty-gallery", children: [_jsx(IonIcon, { icon: camera, className: "empty-icon" }), _jsx("h3", { children: "Aucune photo" }), _jsx("p", { children: "Prenez votre premi\u00E8re photo en appuyant sur l'ic\u00F4ne appareil photo" }), _jsxs(IonButton, { onClick: handleTakePhoto, children: [_jsx(IonIcon, { slot: "start", icon: add }), "Prendre une photo"] })] })) : (_jsx(IonGrid, { className: "photo-grid", children: _jsx(IonRow, { children: gridPhotos.map((photo, index) => (_jsx(IonCol, { size: "6", sizeMd: "4", sizeLg: "3", children: _jsxs("div", { className: "photo-container", children: [_jsx("img", { src: photo.webPath, alt: `Photo ${index}`, className: "gallery-photo" }), _jsx("div", { className: "photo-overlay", children: _jsx(IonButton, { fill: "clear", color: "light", onClick: () => confirmDelete(photo), className: "delete-button", children: _jsx(IonIcon, { icon: trash }) }) })] }) }, index))) }) })) })] }));
};
export default GalleryScreen;

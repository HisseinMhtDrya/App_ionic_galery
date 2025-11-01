import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab2.css';
import { useState } from 'react';
import { usePhotoGallery } from '../hooks/usePhotoGallery';
import { camera, trash } from 'ionicons/icons';
import { IonFab, IonFabButton, IonIcon, IonGrid, IonRow, IonCol, IonImg, IonActionSheet, } from '@ionic/react';
const Tab2 = () => {
    const [photoToDelete, setPhotoToDelete] = useState();
    const { photos, takePhoto, deletePhoto } = usePhotoGallery();
    return (_jsxs(IonPage, { children: [_jsx(IonHeader, { children: _jsx(IonToolbar, { children: _jsx(IonTitle, { children: "Hdmi Gallery" }) }) }), _jsxs(IonContent, { fullscreen: true, children: [_jsx(IonGrid, { children: _jsx(IonRow, { children: photos.map((photo, index) => (_jsxs(IonCol, { size: "6", children: [_jsx(IonImg, { onClick: () => setPhotoToDelete(photo), src: photo.webviewPath }), _jsx(IonActionSheet, { isOpen: !!photoToDelete, buttons: [
                                            {
                                                text: "Delete",
                                                role: "destructive",
                                                icon: trash,
                                                handler: () => {
                                                    if (photoToDelete) {
                                                        deletePhoto(photoToDelete);
                                                        setPhotoToDelete(undefined);
                                                    }
                                                },
                                            },
                                            {
                                                text: "Cancel",
                                                icon: "close",
                                                role: "cancel",
                                            },
                                        ], onDidDismiss: () => setPhotoToDelete(undefined) })] }, photo.filepath))) }) }), _jsx(IonFab, { vertical: "bottom", horizontal: "center", slot: "fixed", children: _jsx(IonFabButton, { onClick: () => takePhoto(), children: _jsx(IonIcon, { icon: camera }) }) })] })] }));
};
export default Tab2;

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonAvatar, IonItem, IonLabel, IonIcon, IonList, IonButton, useIonAlert, useIonLoading } from '@ionic/react';
import { logOut, settings, camera, person, calendar } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { usePhotoGallery } from '../../hooks/usePhotoGallery';
import { useState, useEffect } from 'react';
import './ProfileScreen.css';
const ProfileScreen = () => {
    const [presentAlert] = useIonAlert();
    const [presentLoading, dismissLoading] = useIonLoading();
    const [profilePhoto, setProfilePhoto] = useState('');
    const { takePhoto } = usePhotoGallery();
    const history = useHistory();
    // Données du profil (à remplacer par des données réelles)
    const [profile, setProfile] = useState({
        name: 'HISSEIN MHT DRYA',
        email: 'hissein.drya@example.com',
        memberSince: 'Novembre 2023',
        photosTaken: 0,
    });
    useEffect(() => {
        // Charger les données du profil
        loadProfileData();
    }, []);
    const loadProfileData = async () => {
        // Ici, vous pourriez charger les données du profil depuis une API
        // Pour l'instant, nous utilisons des données statiques
        setProfile({
            ...profile,
            photosTaken: 42, // Exemple de compteur de photos
        });
    };
    const handleUpdatePhoto = async () => {
        try {
            await presentLoading('Chargement de l\'appareil photo...');
            const photo = await takePhoto();
            if (photo) {
                setProfilePhoto(photo.webPath || '');
            }
        }
        catch (error) {
            console.error('Erreur lors de la prise de photo de profil:', error);
        }
        finally {
            await dismissLoading();
        }
    };
    const handleLogout = () => {
        presentAlert({
            header: 'Déconnexion',
            message: 'Êtes-vous sûr de vouloir vous déconnecter ?',
            buttons: [
                {
                    text: 'Annuler',
                    role: 'cancel'
                },
                {
                    text: 'Déconnexion',
                    handler: () => {
                        // Ici, vous pourriez ajouter la logique de déconnexion
                        history.push('/login'); // Rediriger vers l'écran de connexion
                    }
                }
            ]
        });
    };
    return (_jsxs(IonPage, { children: [_jsx(IonHeader, { children: _jsxs(IonToolbar, { color: "primary", children: [_jsx(IonTitle, { children: "Profil" }), _jsx(IonButton, { slot: "end", fill: "clear", onClick: () => history.push('/settings'), className: "settings-button", children: _jsx(IonIcon, { slot: "icon-only", icon: settings }) })] }) }), _jsxs(IonContent, { className: "profile-content", children: [_jsxs("div", { className: "profile-header", children: [_jsxs("div", { className: "avatar-container", children: [_jsx(IonAvatar, { className: "profile-avatar", children: profilePhoto ? (_jsx("img", { src: profilePhoto, alt: "Photo de profil" })) : (_jsx(IonIcon, { icon: person, className: "default-avatar" })) }), _jsx(IonButton, { fill: "clear", className: "camera-button", onClick: handleUpdatePhoto, children: _jsx(IonIcon, { icon: camera }) })] }), _jsx("h2", { className: "profile-name", children: profile.name }), _jsx("p", { className: "profile-email", children: profile.email }), _jsx("div", { className: "stats-container", children: _jsxs("div", { className: "stat-item", children: [_jsx("div", { className: "stat-value", children: profile.photosTaken }), _jsx("div", { className: "stat-label", children: "Photos" })] }) })] }), _jsxs(IonList, { className: "profile-actions", lines: "none", children: [_jsxs(IonItem, { button: true, detail: false, className: "action-item", onClick: () => history.push('/profile/edit'), children: [_jsx(IonIcon, { icon: person, slot: "start", className: "action-icon" }), _jsx(IonLabel, { children: "Modifier le profil" })] }), _jsxs(IonItem, { button: true, detail: false, className: "action-item", onClick: () => history.push('/settings'), children: [_jsx(IonIcon, { icon: settings, slot: "start", className: "action-icon" }), _jsx(IonLabel, { children: "Param\u00E8tres" })] }), _jsxs(IonItem, { button: true, detail: false, className: "action-item", onClick: handleLogout, children: [_jsx(IonIcon, { icon: logOut, slot: "start", className: "action-icon logout-icon" }), _jsx(IonLabel, { children: "D\u00E9connexion" })] })] }), _jsxs("div", { className: "profile-footer", children: [_jsxs("p", { className: "member-since", children: [_jsx(IonIcon, { icon: calendar, className: "footer-icon" }), "Membre depuis ", profile.memberSince] }), _jsx("p", { className: "app-version", children: "MediaSphere v1.0.0" })] })] })] }));
};
export default ProfileScreen;

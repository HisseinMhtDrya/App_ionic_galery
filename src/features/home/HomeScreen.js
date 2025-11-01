import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonIcon, IonGrid, IonRow, IonCol } from '@ionic/react';
import { images, person } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import './HomeScreen.css';
const HomeScreen = () => {
    const history = useHistory();
    return (_jsxs(IonPage, { children: [_jsx(IonHeader, { children: _jsx(IonToolbar, { color: "primary", children: _jsx(IonTitle, { children: "MediaSphere" }) }) }), _jsxs(IonContent, { className: "home-content", children: [_jsxs("div", { className: "welcome-section", children: [_jsx("h1", { children: "Bienvenue sur MediaSphere" }), _jsx("p", { children: "G\u00E9rez et partagez vos moments pr\u00E9f\u00E9r\u00E9s" })] }), _jsx(IonGrid, { children: _jsx(IonRow, { className: "ion-justify-content-center", children: _jsxs(IonCol, { size: "12", sizeMd: "8", sizeLg: "6", children: [_jsxs(IonCard, { className: "action-card", button: true, onClick: () => history.push('/gallery'), children: [_jsxs(IonCardHeader, { children: [_jsxs(IonCardTitle, { children: [_jsx(IonIcon, { icon: images, className: "card-icon" }), "Galerie"] }), _jsx(IonCardSubtitle, { children: "Parcourez vos photos" })] }), _jsx(IonCardContent, { children: "Visualisez et g\u00E9rez votre collection de photos" })] }), _jsxs(IonCard, { className: "action-card", button: true, onClick: () => history.push('/profile'), children: [_jsxs(IonCardHeader, { children: [_jsxs(IonCardTitle, { children: [_jsx(IonIcon, { icon: person, className: "card-icon" }), "Profil"] }), _jsx(IonCardSubtitle, { children: "G\u00E9rez votre compte" })] }), _jsx(IonCardContent, { children: "Personnalisez votre profil et vos param\u00E8tres" })] })] }) }) })] })] }));
};
export default HomeScreen;

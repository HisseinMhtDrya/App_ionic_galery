import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonButton, IonIcon } from '@ionic/react';
import { notifications } from 'ionicons/icons';
import './Tab1.css';
const Tab1 = () => {
    return (_jsxs(IonPage, { children: [_jsx(IonHeader, { children: _jsxs(IonToolbar, { color: "primary", children: [_jsx(IonTitle, { children: "Mon Application" }), _jsx(IonButton, { fill: "clear", slot: "end", children: _jsx(IonIcon, { slot: "icon-only", icon: notifications }) })] }) }), _jsxs(IonContent, { className: "ion-padding", children: [_jsxs(IonCard, { children: [_jsxs(IonCardHeader, { children: [_jsx(IonCardTitle, { children: "Bienvenue" }), _jsx(IonCardSubtitle, { children: "D\u00E9couvrez notre application" })] }), _jsxs(IonCardContent, { children: [_jsx("p", { children: "Bienvenue dans votre application de gestion de contenu. Commencez par explorer les diff\u00E9rentes fonctionnalit\u00E9s disponibles." }), _jsx(IonButton, { expand: "block", className: "ion-margin-top", routerLink: "/tab2", children: "Voir la galerie" })] })] }), _jsxs(IonCard, { children: [_jsx(IonCardHeader, { children: _jsx(IonCardTitle, { children: "Fonctionnalit\u00E9s" }) }), _jsx(IonCardContent, { children: _jsxs("ul", { className: "ion-no-margin", children: [_jsx("li", { children: "Galerie d'images" }), _jsx("li", { children: "Gestion des contacts" }), _jsx("li", { children: "Interface moderne et r\u00E9active" })] }) })] })] })] }));
};
export default Tab1;

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { images, camera, person } from 'ionicons/icons';
import HomeScreen from './features/home/HomeScreen';
import GalleryScreen from './features/gallery/GalleryScreen';
import ProfileScreen from './features/profile/ProfileScreen';
/* Core CSS requis */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
/* CSS utilitaire */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
/* Thème sombre */
import '@ionic/react/css/palettes/dark.system.css';
/* Variables de thème personnalisées */
import './theme/variables.css';
setupIonicReact({
    mode: 'md'
});
const App = () => (_jsx(IonApp, { children: _jsx(IonReactRouter, { children: _jsxs(IonTabs, { children: [_jsxs(IonRouterOutlet, { children: [_jsx(Route, { exact: true, path: "/home", children: _jsx(HomeScreen, {}) }), _jsx(Route, { exact: true, path: "/gallery", children: _jsx(GalleryScreen, {}) }), _jsx(Route, { path: "/profile", children: _jsx(ProfileScreen, {}) }), _jsx(Route, { exact: true, path: "/", children: _jsx(Redirect, { to: "/home" }) })] }), _jsxs(IonTabBar, { slot: "bottom", color: "primary", children: [_jsxs(IonTabButton, { tab: "home", href: "/home", children: [_jsx(IonIcon, { icon: camera }), _jsx(IonLabel, { children: "Accueil" })] }), _jsxs(IonTabButton, { tab: "gallery", href: "/gallery", children: [_jsx(IonIcon, { icon: images }), _jsx(IonLabel, { children: "Galerie" })] }), _jsxs(IonTabButton, { tab: "profile", href: "/profile", children: [_jsx(IonIcon, { icon: person }), _jsx(IonLabel, { children: "Profil" })] })] })] }) }) }));
export default App;

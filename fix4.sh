#!/bin/bash

# 1. Mettre à jour App.tsx pour utiliser IonReactRouter au lieu de IonRouter
cat > src/App.tsx << 'APP_TSX'
import { Route, Redirect } from "react-router-dom";
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { images, home, person } from 'ionicons/icons';
{{ ... }}
const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/home" component={HomeScreen} />
          <Route exact path="/gallery" component={GalleryScreen} />
          <Route exact path="/profile" component={ProfileScreen} />
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>
        {{ ... }}
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
APP_TSX

# 2. Mettre à jour GalleryScreen pour corriger le type d'erreur
grep -q "deletePhoto(photo, index)" src/features/gallery/GalleryScreen.tsx && \
sed -i 's/deletePhoto(photo, index)/deletePhoto(photo.filepath)/g' src/features/gallery/GalleryScreen.tsx

# 3. Mettre à jour HomeScreen pour utiliser useHistory correctement
find src -name "HomeScreen.tsx" -exec sed -i 's/const history = useHistory();/const history = useHistory();/g' {} \;
find src -name "HomeScreen.tsx" -exec sed -i 's/history(/history.push(/g' {} \;

# 4. Mettre à jour ProfileScreen pour utiliser useHistory
cat > src/features/profile/ProfileScreen.tsx << 'PROFILE_TSX'
{{ ... }}
import { useHistory } from 'react-router-dom';
{{ ... }}
const ProfileScreen: React.FC = () => {
  const history = useHistory();
  
  const handleLogout = () => {
    // Logique de déconnexion
    history.push('/login');
  };
  
  // Vérification de la photo de profil
  const profilePhoto = user?.photoURL ? { webviewPath: user.photoURL } : null;
  
  return (
    {{ ... }}
    {profilePhoto && (
      <IonImg 
        src={profilePhoto.webviewPath} 
        style={{ width: '100px', height: '100px', borderRadius: '50%' }}
      />
    )}
    {{ ... }}
  );
};

export default ProfileScreen;
PROFILE_TSX

# 5. Installer les types manquants pour Node.js
npm install --save-dev @types/node

echo "✅ Toutes les corrections ont été appliquées !"

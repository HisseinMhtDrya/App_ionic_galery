import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonFab,
  IonFabButton,
  IonIcon
} from '@ionic/react';
import { camera as cameraIcon } from 'ionicons/icons';
import { useHistory } from 'react-router';
import './HomeScreen.css';

const HomeScreen: React.FC = () => {
  const navigate = useHistory();

  const navigateToCamera = () => {
    navigate('/gallery');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Accueil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="welcome-container">
          <h1>Bienvenue sur MediaSphere</h1>
          <p>L'application de gestion de photos tout-en-un</p>
          
          {/* Bouton de caméra centré */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '60vh'
          }}>
            <IonFab vertical="center" horizontal="center">
              <IonFabButton onClick={navigateToCamera}>
                <IonIcon icon={cameraIcon} />
              </IonFabButton>
            </IonFab>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default HomeScreen;

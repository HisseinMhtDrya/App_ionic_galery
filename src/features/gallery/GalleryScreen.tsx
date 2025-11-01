import { useState, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonGrid,
  IonRow,
  IonCol,
  IonImg,
  IonIcon,
  IonButton,
  useIonAlert,
  useIonLoading
} from '@ionic/react';
import { camera, trash } from 'ionicons/icons';
import { usePhotoGallery, UserPhoto } from '../../hooks/usePhotoGallery';
import './GalleryScreen.css';

const GalleryScreen: React.FC = () => {
  const { photos, takePhoto, deletePhoto } = usePhotoGallery();
  const [gridPhotos, setGridPhotos] = useState<UserPhoto[]>([]);
  const [presentAlert] = useIonAlert();
  const [presentLoading, dismissLoading] = useIonLoading();

  useEffect(() => {
    loadPhotos();
  }, [photos]);

  const loadPhotos = async () => {
    try {
      setGridPhotos(photos);
    } catch (error) {
      console.error('Erreur lors du chargement des photos:', error);
    }
  };

  const handleTakePhoto = async () => {
    try {
      await presentLoading({
        message: 'Prise de photo...',
      });
      await takePhoto();
    } catch (error) {
      console.error('Erreur lors de la prise de photo:', error);
    } finally {
      await dismissLoading();
    }
  };

  const handleDeletePhoto = (photo: UserPhoto, index: number) => {
    presentAlert({
      header: 'Supprimer la photo',
      message: 'Êtes-vous sûr de vouloir supprimer cette photo ?',
      buttons: [
        {
          text: 'Annuler',
          role: 'cancel',
        },
        {
          text: 'Supprimer',
          role: 'confirm',
          handler: async () => {
            try {
              await presentLoading({
                message: 'Suppression...',
              });
              await deletePhoto(photo.filepath);
              // Mise à jour de la liste des photos après suppression
              const updatedPhotos = [...gridPhotos];
              updatedPhotos.splice(index, 1);
              setGridPhotos(updatedPhotos);
            } catch (error) {
              console.error('Erreur lors de la suppression de la photo:', error);
            } finally {
              await dismissLoading();
            }
          },
        },
      ],
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Galerie</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {/* Bouton de prise de photo centré */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '20px 0',
          padding: '20px 0',
          backgroundColor: 'var(--ion-background-color)'
        }}>
          <IonButton 
            onClick={handleTakePhoto}
            color="primary"
            style={{
              '--background': 'var(--ion-color-primary)',
              '--background-hover': 'var(--ion-color-primary-shade)',
              '--color': 'white',
              '--padding-start': '24px',
              '--padding-end': '24px',
              '--border-radius': '50%',
              'width': '60px',
              'height': '60px',
              '--padding-top': '0',
              '--padding-bottom': '0'
            }}
          >
            <IonIcon icon={camera} style={{ fontSize: '24px' }} />
          </IonButton>
        </div>

        {/* Grille de photos */}
        <IonGrid>
          <IonRow>
            {gridPhotos.map((photo, index) => (
              <IonCol size="6" key={index}>
                <IonImg 
                  src={photo.webviewPath} 
                  style={{
                    aspectRatio: '1',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleDeletePhoto(photo, index)}
                />
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default GalleryScreen;

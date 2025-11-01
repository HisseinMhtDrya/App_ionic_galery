import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardHeader, 
  IonCardSubtitle, 
  IonCardTitle, 
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';
import { mailOutline, callOutline, locationOutline, sendOutline } from 'ionicons/icons';
import './Tab3.css';

const Tab3: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi du formulaire
    console.log('Formulaire soumis');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Contact</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Contactez-nous</IonCardTitle>
            <IonCardSubtitle>Nous sommes à votre écoute</IonCardSubtitle>
          </IonCardHeader>
          
          <IonCardContent>
            <form onSubmit={handleSubmit}>
              <IonItem className="ion-margin-bottom">
                <IonLabel position="floating">Nom complet</IonLabel>
                <IonInput type="text" required />
              </IonItem>
              
              <IonItem className="ion-margin-bottom">
                <IonLabel position="floating">Email</IonLabel>
                <IonInput type="email" required />
              </IonItem>
              
              <IonItem className="ion-margin-bottom">
                <IonLabel position="floating">Sujet</IonLabel>
                <IonInput type="text" required />
              </IonItem>
              
              <IonItem className="ion-margin-bottom">
                <IonLabel position="floating">Message</IonLabel>
                <IonTextarea rows={5} required></IonTextarea>
              </IonItem>
              
              <IonButton 
                type="submit" 
                expand="block" 
                className="ion-margin-top"
              >
                <IonIcon slot="start" icon={sendOutline} />
                Envoyer le message
              </IonButton>
            </form>
          </IonCardContent>
        </IonCard>
        
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Nos coordonnées</IonCardTitle>
          </IonCardHeader>
          
          <IonCardContent>
            <IonGrid>
              <IonRow className="ion-align-items-center ion-margin-bottom">
                <IonCol size="2">
                  <IonIcon icon={mailOutline} size="large" color="primary" />
                </IonCol>
                <IonCol>
                  <h3>Email</h3>
                  <p>contact@monapplication.com</p>
                </IonCol>
              </IonRow>
              
              <IonRow className="ion-align-items-center ion-margin-bottom">
                <IonCol size="2">
                  <IonIcon icon={callOutline} size="large" color="primary" />
                </IonCol>
                <IonCol>
                  <h3>Téléphone</h3>
                  <p>+33 1 23 45 67 89</p>
                </IonCol>
              </IonRow>
              
              <IonRow className="ion-align-items-center">
                <IonCol size="2">
                  <IonIcon icon={locationOutline} size="large" color="primary" />
                </IonCol>
                <IonCol>
                  <h3>Adresse</h3>
                  <p>123 Rue Exemple<br />75000 Paris, France</p>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;

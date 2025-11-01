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

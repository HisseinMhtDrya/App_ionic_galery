import { Route, Redirect } from "react-router-dom";
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonReactRouterOutlet,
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
        <IonReactRouterOutlet>
          <Route exact path="/home" component={HomeScreen} />
          <Route exact path="/gallery" component={GalleryScreen} />
          <Route exact path="/profile" component={ProfileScreen} />
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonReactRouterOutlet>
        {{ ... }}
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;

import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import Favorites from './pages/Favorites';
import { book, star } from 'ionicons/icons';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

import '@ionic/react/css/palettes/dark.always.css';
/* import '@ionic/react/css/palettes/dark.class.css'; */
/* import '@ionic/react/css/palettes/dark.system.css'; */

/* Theme variables */
import './theme/variables.css';
import './theme/custom.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route path="/" exact component={Home} />
          <Route path="/detalle/:id" exact component={BookDetail} />
          <Route path="/favoritos" exact component={Favorites} />
          <Redirect exact from="/home" to="/" />
        </IonRouterOutlet>
        <IonTabBar slot="bottom" style={{ '--background': '#1e1e1e', '--border': '1px solid #333' }}>
          <IonTabButton tab="home" href="/" style={{ '--color': '#888', '--color-selected': '#4f46e5' }}>
            <IonIcon icon={book} />
            <IonLabel>Buscar</IonLabel>
          </IonTabButton>
          <IonTabButton tab="favoritos" href="/favoritos" style={{ '--color': '#888', '--color-selected': '#4f46e5' }}>
            <IonIcon icon={star} />
            <IonLabel>Favoritos</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;

#!/bin/bash

# 1. Installer les dépendances manquantes
echo "🔧 Installation des dépendances manquantes..."
npm install @ionic/pwa-elements@latest @ionic/react@latest

# 2. Mettre à jour main.tsx
echo "🔧 Mise à jour de main.tsx..."
cat > src/main.tsx << 'EOL'
import { createRoot } from 'react-dom/client';
import App from './App';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

// Appelez l'élément loader après l'importation
defineCustomElements(window);

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
EOL

# 3. Mettre à jour App.tsx pour utiliser le bon thème
echo "🔧 Mise à jour du thème dans App.tsx..."
sed -i 's/@ionic\/react\/css\/palettes\/dark\.system\.css/@ionic\/react\/css\/normalize\.css/g' src/App.tsx

# 4. Redémarrer le serveur
echo "🔄 Redémarrage du serveur..."
npm run dev

echo "✅ Toutes les corrections ont été appliquées !"

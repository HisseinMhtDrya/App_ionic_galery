#!/bin/bash

# Nettoyer les anciens fichiers
rm -rf node_modules package-lock.json

# Créer package.json
cat > package.json << 'PKGJSON'
{
  "name": "mediasphere",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@ionic/react": "7.2.0",
    "@ionic/react-router": "7.2.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "react-router": "5.3.4",
    "react-router-dom": "5.3.4",
    "ionicons": "7.2.2"
  },
  "devDependencies": {
    "@types/react": "18.2.0",
    "@types/react-dom": "18.2.0",
    "@types/react-router-dom": "5.3.3",
    "typescript": "5.3.3",
    "vite": "^5.0.8",
    "@vitejs/plugin-react": "^4.2.1"
  }
}
PKGJSON

# Créer tsconfig.json
cat > tsconfig.json << 'TSCONFIG'
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
TSCONFIG

# Rendre le script exécutable
chmod +x fix.sh

# Installer les dépendances
npm install --legacy-peer-deps

# Corriger les imports
find src -type f -name "*.tsx" -exec sed -i 's/useNavigate/useHistory/g' {} \;
find src -type f -name "*.tsx" -exec sed -i 's/from "react-router-dom"/from "react-router-dom"/g' {} \;

echo "✅ Configuration terminée !"
echo "Lancez 'npm run dev' pour démarrer l'application."

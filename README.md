# Panorama 360° - Documentation Complète

Application mobile React Native pour créer, gérer et exporter des photos/vidéos panoramiques 360° pour une utilisation sur des sites de location immobilière.

## 📋 Vue d'ensemble du Projet

### Architecture
```
panorama-360/
├── src/
│   ├── components/          # Composants réutilisables
│   ├── screens/
│   │   ├── auth/           # Écrans d'authentification
│   │   └── main/           # Écrans principaux
│   ├── navigation/          # Configuration navigation
│   ├── store/              # État global (Zustand)
│   ├── constants/          # Constantes et thème
│   ├── types/              # Définitions TypeScript
│   ├── services/           # Services API
│   ├── utils/              # Utilitaires
│   ├── App.tsx             # Composant principal
│   └── index.ts            # Point d'entrée
├── package.json
├── tsconfig.json
├── babel.config.js
└── react-native.config.js
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js >= 18.0.0
- npm ou yarn
- React Native CLI

### Installation des dépendances
```bash
npm install
# ou
yarn install
```

### Lancer l'application

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Development mode
```bash
npm start
```

## 📱 Structure des Écrans

### Authentification
- **LoginScreen**: Connexion avec email/password
- **SignUpScreen**: Création de compte

### Application Principale
- **HomeScreen**: Bibliothèque des panoramas
- **CaptureScreen**: Capture panoramique 360°
- **PreviewScreen**: Aperçu du panorama capturé
- **ViewerScreen**: Visualisation interactive 360°
- **ShareScreen**: Partage et export
- **ProfileScreen**: Profil utilisateur
- **SettingsScreen**: Paramètres de l'application

## 🎨 Système de Design

### Couleurs
```typescript
Primary:    #3B82F6 (Bleu)
Secondary:  #10B981 (Vert)
Accent:     #8B5CF6 (Violet)
Danger:     #EF4444 (Rouge)
Text:       #1F2937 (Gris foncé)
Background: #F9FAFB (Gris clair)
```

### Composants Disponibles
- `Button`: Bouton réutilisable avec 3 variantes (primary, secondary, danger)
- `Input`: Champ texte avec validation
- `PanoramaCard`: Carte pour afficher un panorama
- `Loading`: Indicateur de chargement

## 🔐 Authentification

### État Global (Zustand)
- `useAuthStore`: Gestion de l'authentification et utilisateur
- `usePanoramaStore`: Gestion des panoramas
- `useSettingsStore`: Gestion des paramètres

## 🛣️ Navigation

### Hiérarchie de Navigation
```
RootNavigator
├── AuthStack
│   ├── Login
│   └── SignUp
└── MainStack
    ├── HomeStack
    │   ├── Home
    │   ├── Viewer
    │   └── Share
    ├── CaptureStack
    │   ├── Capture
    │   └── Preview
    └── ProfileStack
        ├── Profile
        └── Settings
```

## 💾 État Global

### useAuthStore
```typescript
{
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email, password) => Promise<void>;
  signup: (email, password, name) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user) => void;
}
```

### usePanoramaStore
```typescript
{
  panoramas: Panorama[];
  selectedPanorama: Panorama | null;
  loading: boolean;
  error: string | null;
  fetchPanoramas: () => Promise<void>;
  fetchPanorama: (id) => Promise<void>;
  createPanorama: (panorama) => Promise<void>;
  deletePanorama: (id) => Promise<void>;
  updatePanorama: (id, updates) => Promise<void>;
}
```

## 📝 Implémentation des Fonctionnalités (TODO)

### Phase 1 - MVP (4-6 semaines)
- [ ] API d'authentification
- [ ] Intégration caméra (react-native-camera)
- [ ] Capture panoramique basique
- [ ] Génération miniatures
- [ ] Visualisation 360° interactive
- [ ] Export image JPG
- [ ] Partage par lien
- [ ] Persistance locale (AsyncStorage)

### Phase 2 - Fonctionnalités (4-6 semaines)
- [ ] Édition panorama (recadrage, luminosité)
- [ ] Export multiple formats (PNG, WebP)
- [ ] QR Code intégré
- [ ] Recherche et filtres
- [ ] Organisation (dossiers/collections)
- [ ] Métadonnées (GPS, date, caméra)

### Phase 3 - Premium (4-6 semaines)
- [ ] Vidéo 360°
- [ ] Export 8K
- [ ] Watermark personnalisé
- [ ] API pour intégrations
- [ ] Analytics et statistiques
- [ ] Synchronisation cloud

## 🔌 Intégrations Requises

### Caméra
```bash
npm install @react-native-camera/camera
```

### QR Code
```bash
npm install react-native-qrcode-svg
```

### Partage
```bash
npm install react-native-share
```

### Système de Fichiers
```bash
npm install react-native-fs
```

## 📚 Ressources Utiles

### Documentation Officielle
- [React Native](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand](https://zustand-demo.vercel.app/)

### Librairies Clés
- `react-native-camera`: Accès à la caméra
- `react-native-reanimated`: Animations performantes
- `react-native-gesture-handler`: Gestion des gestes
- `react-native-svg`: Support SVG
- `axios`: Requêtes HTTP

## 🧪 Testing

### Exécuter les tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Type checking
```bash
npm run type-check
```

## 🐛 Debugging

### React Native Debugger
1. Installer [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
2. Lancer l'app et ouvrir le debugger

### Console Logs
```typescript
import { console } from 'react-native';
console.log('Debug message');
```

## 📦 Build Production

### iOS
```bash
npx react-native build-ios
```

### Android
```bash
npx react-native build-android
```

## 🤝 Contribuer

1. Créer une branche feature (`git checkout -b feature/amazing-feature`)
2. Commit les changements (`git commit -m 'Add amazing feature'`)
3. Push vers la branche (`git push origin feature/amazing-feature`)
4. Ouvrir une Pull Request

## 📄 Licence

MIT

## 📧 Contact

Pour des questions ou support, veuillez contacter: support@panorama360.app

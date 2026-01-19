# 🧪 Guide de Test - Panorama 360°

## 🚀 Démarrer l'App

### 1. Installation

```bash
# Installer les dépendances
npm install

# Ou si vous utilisez Expo
expo install
```

### 2. Lancer l'App

```bash
# Option 1: Lancer avec npm
npm start

# Option 2: Lancer avec expo
expo start

# Option 3: Lancer sur Android
npm run android
# ou
expo start --android

# Option 4: Lancer sur iOS
npm run ios
# ou
expo start --ios

# Option 5: Lancer sur web
npm run web
# ou
expo start --web
```

### 3. Accéder à l'App

- **Web:** `http://localhost:19006` (si disponible)
- **Android:** Scanner le QR code avec Expo Go
- **iOS:** Scanner le QR code avec Expo Go

---

## ✅ Checklist de Test

### Test 1: Démarrage et Chargement Initiale

- [ ] L'app démarre sans erreur
- [ ] HomeScreen s'affiche
- [ ] Le titre "Mes Panoramas" est visible
- [ ] Les 2 panoramas de test s'affichent
- [ ] Pas de banneau d'erreur

### Test 2: Navigation

- [ ] Peut cliquer sur un panorama → Viewer screen s'ouvre
- [ ] Peut retour au HomeScreen avec le bouton retour
- [ ] Peut cliquer sur "+" → Capture screen s'ouvre
- [ ] Peut retour au HomeScreen
- [ ] Peut cliquer sur profil → Profile screen s'ouvre

### Test 3: Recherche

- [ ] Taper "Salon" → Filtre le premier panorama
- [ ] Taper "Chambre" → Filtre le second panorama
- [ ] Taper "Inexistant" → Affiche "Aucun panorama"
- [ ] Effacer la recherche → Affiche les 2 panoramas

### Test 4: Partage et QR Code

- [ ] Cliquer sur un panorama
- [ ] Cliquer sur le bouton "Share" (📤)
- [ ] ShareScreen s'ouvre avec:
  - [ ] Titre "Partager"
  - [ ] Lien de partage visible
  - [ ] Code QR visible
  - [ ] Options de téléchargement
- [ ] Copier le lien → Message "Copié!"
- [ ] Partager → Ouvre le menu de partage système

### Test 5: Gestion des Erreurs

#### Test 5a: Simulation d'Erreur
```typescript
// Dans src/store/index.ts, modifier fetchPanoramas:
throw new Error('Erreur de test');
```

- [ ] Banneau d'erreur s'affiche en rouge
- [ ] Message d'erreur est visible
- [ ] Bouton fermer (✕) fonctionne
- [ ] L'erreur disparaît après fermeture

#### Test 5b: Vérifier les Messages
- [ ] Messages en français clairs
- [ ] Icône d'avertissement (⚠️) visible
- [ ] Texte lisible sur fond rouge clair

### Test 6: États de Chargement

#### Test 6a: Vérifier le Loading
```typescript
// Ajouter un délai dans fetchPanoramas:
await new Promise(resolve => setTimeout(resolve, 3000));
```

- [ ] HomeScreen affiche le loading spinner
- [ ] Après 3 secondes, les panoramas s'affichent
- [ ] Pas d'erreur pendant le chargement

#### Test 6b: Vérifier le Spinner
- [ ] Le composant `<Loading />` s'affiche correctement
- [ ] Animation fluide
- [ ] Centrée à l'écran

### Test 7: Responsive Design

- [ ] L'app s'affiche correctement sur différentes tailles d'écran
- [ ] Pas de texte coupé
- [ ] Boutons accessibles
- [ ] Banneau d'erreur adaptable

### Test 8: Performance

- [ ] L'app démarre en moins de 5 secondes
- [ ] Pas de lag lors du scroll
- [ ] Navigation fluide entre écrans
- [ ] Pas de memory leaks (vérifier dans DevTools)

---

## 🔍 Debugging Avancé

### Activer React Native Debugger

```bash
# Installer React Native Debugger
# https://github.com/jhen0409/react-native-debugger

# Lancer le debugger
npm start

# Appuyer sur 'D' pour ouvrir le debugger
# Le debugger va se connecter automatiquement
```

### Console Logs Utiles

```typescript
// Dans HomeScreen.tsx
useEffect(() => {
  console.log('HomeScreen mounted', {
    panoramas: panoramas.length,
    loading,
    error,
  });
}, [panoramas, loading, error]);

// Dans le store
fetchPanoramas: async () => {
  console.log('Fetching panoramas...');
  set({ loading: true, error: null });
  try {
    // ...
    console.log('Panoramas fetched:', panoramas.length);
  } catch (error) {
    console.error('Error fetching panoramas:', error);
  }
}
```

### Network Inspector

1. Ouvrir le React Native Debugger
2. Aller dans l'onglet "Network"
3. Faire une action dans l'app
4. Voir les requêtes réseau effectuées

### Redux Debugger

Si vous utilisez Redux (non utilisé actuellement, Zustand à la place):
- Aller dans l'onglet "Redux"
- Voir les changements d'état en temps réel

---

## 📊 Cas de Test Spécifiques

### Cas 1: Aucun Panorama

**Étapes:**
1. Supprimer les données mock du store
2. `panoramas: []`
3. Lancer l'app

**Résultat attendu:**
- [ ] Message "Aucun panorama créé"
- [ ] Bouton "Créer mon premier panorama"
- [ ] Pas d'erreur

### Cas 2: Erreur Réseau

**Étapes:**
1. Désactiver internet
2. Relancer l'app
3. Tenter de charger les panoramas

**Résultat attendu:**
- [ ] Banneau d'erreur affiché
- [ ] Message clair sur la connexion
- [ ] Bouton de retry (à implémenter)

### Cas 3: Données Très Longues

**Étapes:**
1. Ajouter un panorama avec un titre très long
2. Lancer l'app

**Résultat attendu:**
- [ ] Pas de crash
- [ ] Texte tronqué correctement (avec "...")
- [ ] Layout préservé

### Cas 4: Navigation Rapide

**Étapes:**
1. Cliquer rapidement sur plusieurs panoramas
2. Revenir rapidement au home

**Résultat attendu:**
- [ ] Pas de crash
- [ ] État correct dans chaque écran
- [ ] Pas de données mélangées

---

## 🚀 Simulation du Backend

Pour tester comme si le backend était actif:

### Option 1: Utiliser les Données Mock (Actuel)

Les données mock sont déjà implémentées. L'app se comporte comme si le backend retournait ces données.

### Option 2: Démarrer un Backend Local

Voir `BACKEND_EXAMPLE.js` pour lancer un serveur local:

```bash
# Installer les dépendances
npm install express bcrypt jsonwebtoken cors

# Créer un fichier server.js avec le contenu de BACKEND_EXAMPLE.js
cp BACKEND_EXAMPLE.js server.js

# Démarrer le serveur
node server.js

# Mettre à jour l'URL dans l'app
export API_URL=http://localhost:5000

# Relancer l'app
npm start
```

### Option 3: Utiliser Postman

Tester l'API avec Postman avant de l'intégrer:

```bash
# Importer les endpoints dans Postman
# POST http://localhost:5000/api/auth/signup
# POST http://localhost:5000/api/auth/login
# GET http://localhost:5000/api/panoramas
# POST http://localhost:5000/api/panoramas
```

---

## 📱 Test sur Appareils Réels

### Android

1. Installer Expo Go sur Android
2. Lancer `npm start` ou `expo start`
3. Scanner le QR code avec Expo Go
4. L'app s'ouvrira sur votre appareil

### iOS

1. Installer Expo Go sur iOS
2. Lancer `npm start` ou `expo start`
3. Scanner le QR code avec Camera app (iOS 11+) ou Expo Go
4. L'app s'ouvrira sur votre appareil

---

## ✅ Checklist Avant Production

- [ ] Tous les tests passent
- [ ] Pas d'erreurs en console
- [ ] Pas de memory leaks
- [ ] Performance acceptable
- [ ] Gestion d'erreur robuste
- [ ] Backend API créé et testé
- [ ] Services intégrés au backend
- [ ] Authentification fonctionnelle
- [ ] Caméra intégrée et testée
- [ ] Permissions demandées correctement
- [ ] App signée (Android et iOS)
- [ ] Build optimisée pour production

---

## 🐛 Résolution de Problèmes Courants

### Problème: L'app ne démarre pas

**Solutions:**
1. Vérifier que les dépendances sont installées: `npm install`
2. Nettoyer le cache: `npm start -- --reset-cache`
3. Vérifier les erreurs de TypeScript: `npm run type-check`
4. Vérifier les erreurs de linting: `npm run lint`

### Problème: Les panoramas ne s'affichent pas

**Solutions:**
1. Vérifier le store: Ajouter des logs dans `fetchPanoramas`
2. Vérifier le composant: Ajouter des logs dans `useEffect`
3. Vérifier les permissions (si caméra)
4. Vérifier la connexion réseau (si backend)

### Problème: Le banneau d'erreur ne s'affiche pas

**Solutions:**
1. Vérifier que vous lisez l'état `error`: `const error = usePanoramaStore((state) => state.error);`
2. Vérifier que vous affichez le banneau: `{error && <View>...}`
3. Vérifier les styles: Vérifier `styles.errorBanner`

### Problème: La navigation ne fonctionne pas

**Solutions:**
1. Vérifier que le navigator est configuré dans `RootNavigator.tsx`
2. Vérifier que les écrans sont enregistrés
3. Vérifier les paramètres de navigation: `route.params`

---

## 📞 Support et Resources

- **Docs React Native:** https://reactnative.dev/
- **Docs React Navigation:** https://reactnavigation.org/
- **Docs Expo:** https://docs.expo.dev/
- **Docs Zustand:** https://zustand-demo.vercel.app/
- **Debugging Guide:** Voir `DEBUGGING_GUIDE.md`

---

## 📊 Rapportage des Bugs

Quand vous trouvez un bug:

1. **Reproduire** le bug de manière fiable
2. **Noter** les étapes exactes
3. **Capturer** les logs en console
4. **Vérifier** sur quelle version de React Native
5. **Créer** un rapport avec:
   - Description du problème
   - Étapes pour reproduire
   - Résultat attendu vs. actuel
   - Logs d'erreur
   - Screenshots/videos

---

**Prêt à tester?** 🚀 Lancez l'app avec `npm start` et commencez par le Test 1!

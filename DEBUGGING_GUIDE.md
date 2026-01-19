# 🔧 Guide de Débogage - Problèmes Après Scan QR

## 🚨 Symptômes

Vous voyez des erreurs après avoir scanné un code QR ou essayé de naviguer vers les écrans de partage/visualisation:

```
⚠️ Impossible de charger les panoramas. Vérifiez votre connexion.
```

## 🔍 Causes Principales

### 1. **Backend API Non Implémenté**
Le projet contient des **TODO** dans les services API.

**Fichiers affectés:**
- `src/services/api.ts` - Configuration axios vide
- `src/services/panoramaService.ts` - Fonctions non implémentées
- `src/services/authService.ts` - Fonctions non implémentées

### 2. **Store Zustand Retourne des Données Vides**
Les stores n'appellent pas d'API réelle:

```typescript
// ❌ AVANT - Retourne une liste vide
fetchPanoramas: async () => {
  set({ loading: true });
  try {
    set({ panoramas: [], loading: false }); // ← Vide!
  } catch (error) {
    set({ error: 'Failed to fetch panoramas', loading: false });
  }
}
```

### 3. **Pas de Gestion d'Erreur Visuelle**
Les écrans ne montraient pas les messages d'erreur aux utilisateurs.

---

## ✅ Solutions Implémentées

### 1. **Mock Data Temporaires**
Les stores fournissent maintenant des données de test:

```typescript
// ✅ APRÈS - Retourne des données mock
panoramas: [
  {
    id: '1',
    title: 'Salon moderne',
    description: 'Beau salon lumineux',
    thumbnail: 'data:image/svg+xml;base64,...',
    url: 'https://example.com/panorama/1',
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'user1',
    shareLink: 'https://pano360.app/view/1',
  },
  // ...
]
```

### 2. **Gestion d'Erreur Améliorée**
- ✅ Messages d'erreur clairs en français
- ✅ Banneau d'erreur dans HomeScreen
- ✅ Fonction `clearError()` pour fermer les erreurs
- ✅ Composant `ErrorMessage` réutilisable

### 3. **Écrans Mis à Jour**
- ✅ `HomeScreen.tsx` - Affiche les erreurs avec banneau
- ✅ `ShareScreen.tsx` - Gère les erreurs de partage
- ✅ `ViewerScreen.tsx` - Affiche les erreurs de chargement
- ✅ Composant `ErrorMessage.tsx` - Réutilisable

---

## 🚀 Prochaines Étapes

### Phase 1: Créer le Backend (OBLIGATOIRE)

Vous DEVEZ créer une API backend avec:

```typescript
// API Endpoints Requises
GET    /api/panoramas           - Lister tous les panoramas
GET    /api/panoramas/:id       - Récupérer un panorama
POST   /api/panoramas           - Créer un panorama
PUT    /api/panoramas/:id       - Modifier un panorama
DELETE /api/panoramas/:id       - Supprimer un panorama
POST   /api/auth/login          - Se connecter
POST   /api/auth/signup         - S'inscrire
POST   /api/panoramas/:id/share - Générer lien de partage
```

**Technologies recommandées:**
- Node.js + Express
- MongoDB ou PostgreSQL
- JWT pour l'authentification
- AWS S3 ou Cloudinary pour les images

### Phase 2: Implémenter les Services

Mettez à jour `src/services/panoramaService.ts`:

```typescript
import { api } from './api';
import { Panorama } from '@types/index';

export const panoramaService = {
  getPanoramas: async (page: number = 1) => {
    try {
      const response = await api.get(`/panoramas?page=${page}`);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors du chargement des panoramas'
      );
    }
  },

  getPanorama: async (id: string) => {
    try {
      const response = await api.get(`/panoramas/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        'Impossible de charger ce panorama'
      );
    }
  },

  createPanorama: async (formData: FormData) => {
    try {
      const response = await api.post('/panoramas', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la création du panorama'
      );
    }
  },

  updatePanorama: async (id: string, data: Partial<Panorama>) => {
    try {
      const response = await api.put(`/panoramas/${id}`, data);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la mise à jour'
      );
    }
  },

  deletePanorama: async (id: string) => {
    try {
      await api.delete(`/panoramas/${id}`);
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la suppression'
      );
    }
  },

  generateShareLink: async (id: string) => {
    try {
      const response = await api.post(`/panoramas/${id}/share`);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la génération du lien'
      );
    }
  },
};
```

### Phase 3: Mettre à Jour les Stores

Mettez à jour `src/store/index.ts`:

```typescript
import { panoramaService } from '@services/panoramaService';

export const usePanoramaStore = create<PanoramaState>((set) => ({
  // ...
  fetchPanoramas: async () => {
    set({ loading: true, error: null });
    try {
      const panoramas = await panoramaService.getPanoramas();
      set({ panoramas, loading: false });
    } catch (error: any) {
      set({ 
        error: error.message,
        loading: false 
      });
    }
  },
  // ... autres méthodes
}));
```

### Phase 4: Configurer l'API

Mettez à jour `src/services/api.ts`:

```typescript
import axios from 'axios';
import { useAuthStore } from '@store/index';

const API_URL = process.env.API_URL || 'https://votre-api.com';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Gestion des erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré, se reconnecter
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
```

---

## 🧪 Test Local Temporaire

Pour tester l'app SANS backend:

1. ✅ Les données mock sont déjà actives dans le store
2. ✅ Les écrans affichent les panoramas fictifs
3. ✅ La gestion d'erreur fonctionne

**Comment passer au vrai backend:**
1. Créer l'API
2. Remplacer les TODO dans `src/services/`
3. Mettre à jour `src/services/api.ts` avec l'URL réelle
4. Tester avec Postman avant
5. L'app passera automatiquement au backend réel

---

## 📱 Tester Après Implémentation

```bash
# 1. Mettre à jour l'URL API
export API_URL=https://votre-backend.com

# 2. Relancer l'app
npm start

# 3. Vérifier les logs
# - Devrait charger les panoramas de l'API
# - Plus de données mock
# - Erreurs authentiques de l'API visibles
```

---

## 🐛 Déboguer les Erreurs

### Dans React Native Debugger

1. Ouvrir le DevTools
2. Aller dans l'onglet Console
3. Chercher les logs d'erreur
4. Vérifier l'onglet Network pour les appels API

### Ajouter des Logs

```typescript
// Dans les stores/services
console.log('Fetching panoramas...', { error });
console.error('API Error:', error.response?.data);

// Dans les écrans
console.warn('ShareScreen Error:', error);
```

### Erreurs Communes

| Erreur | Cause | Solution |
|--------|-------|----------|
| `401 Unauthorized` | Token invalide/expiré | Implémenter refresh token |
| `404 Not Found` | Endpoint inexistant | Vérifier URL API |
| `500 Server Error` | Bug du backend | Vérifier logs du serveur |
| `ECONNREFUSED` | API non accessible | Vérifier backend lancé |
| `timeout` | API trop lente | Augmenter timeout |

---

## ✨ Résumé des Changements

### Fichiers Modifiés
- ✅ `src/store/index.ts` - Amélioration gestion erreurs + mock data
- ✅ `src/screens/main/HomeScreen.tsx` - Affichage erreurs
- ✅ `src/screens/main/ShareScreen.tsx` - Gestion erreurs

### Fichiers Créés
- ✅ `src/components/ErrorMessage.tsx` - Composant d'erreur réutilisable

### À Faire
- 🔄 Créer backend API
- 🔄 Implémenter `src/services/panoramaService.ts`
- 🔄 Implémenter `src/services/authService.ts`
- 🔄 Configurer `src/services/api.ts`
- 🔄 Implémenter `src/screens/main/CaptureScreen.tsx`
- 🔄 Ajouter intégration caméra
- 🔄 Tests

---

## 📞 Besoin d'Aide?

Pour debugger rapidement:

1. Vérifier les logs du navigateur/console
2. Examiner les réponses API dans Network tab
3. S'assurer que le backend est démarré
4. Vérifier les tokens d'authentification
5. Consulter la documentation React Native officielle

**Prochaine étape:** Créer votre API backend et mettre à jour les services! 🚀

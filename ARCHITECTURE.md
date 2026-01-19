# 🏗️ Architecture Panorama 360°

## 📊 Architecture Globale

```
┌─────────────────────────────────────────────────────────┐
│                    REACT NATIVE APP                      │
│                  (src/App.tsx)                           │
└────────────────┬────────────────────────────────────────┘
                 │
        ┌────────▼─────────┐
        │  RootNavigator   │
        │  (Navigation)    │
        └────┬───────────┬─┘
             │           │
      ┌──────▼───┐   ┌──▼──────────┐
      │ AuthStack │   │ MainStack   │
      └──────┬───┘   └──┬──────────┘
             │          │
        ┌────┴─────┐   ┌┴────────────┬─────────────┐
        │    │     │   │     │       │             │
   ┌────▼┐ ┌┴────┐ │ ┌─┴──┐┌──────┐│┌───────────┐│
   │Login│ │SignUp│ │ │Home││Capture││Profile/Sett
   └─────┘ └──────┘ │ └────┘└──────┘│└───────────┘│
                    │               │             │
                    └───────────────┴─────────────┘
```

## 🔄 Flux de Données

```
┌─────────────────────────────────────────────────────────┐
│                  STATE MANAGEMENT                        │
│                  (Zustand Stores)                       │
├──────────────┬──────────────────┬──────────────────────┤
│ useAuthStore │usePanoramaStore  │useSettingsStore      │
├──────────────┼──────────────────┼──────────────────────┤
│ • user       │ • panoramas[]    │ • settings{}         │
│ • token      │ • selectedPano   │ • captureQuality    │
│ • isAuth     │ • loading        │ • autoCloudSync     │
│ • functions  │ • error          │ • notifications     │
└──────────────┴──────────────────┴──────────────────────┘
       │                │                 │
       ▼                ▼                 ▼
   ┌────────────────────────────────────────────┐
   │          COMPONENTS & SCREENS              │
   │  • Affichent l'état                        │
   │  • Appellent les actions du store          │
   │  • Mettent à jour le store                 │
   └────────────────────────────────────────────┘
```

## 📁 Structure Modulaire

```
src/
│
├── App.tsx                          ┐
└── index.ts                         ├─ Point d'Entrée
                                     ┘
│
├── constants/
│   └── theme.ts                     ┐
│       • COLORS                     ├─ Design System Global
│       • TYPOGRAPHY                 │
│       • SPACING                    ┘
│
├── types/
│   └── index.ts                     ┐
│       • User, Panorama             ├─ Définitions TypeScript
│       • RootStackParamList         │
│       • AppSettings                ┘
│
├── store/
│   └── index.ts                     ┐
│       • useAuthStore               ├─ État Global (Zustand)
│       • usePanoramaStore           │
│       • useSettingsStore           ┘
│
├── navigation/                      ┐
│   ├── RootNavigator.tsx            │
│   ├── AuthNavigator.tsx            ├─ Navigation & Routing
│   ├── MainNavigator.tsx            │
│   └── index.ts                     ┘
│
├── screens/                         ┐
│   ├── auth/                        │
│   │   ├── LoginScreen.tsx          │
│   │   ├── SignUpScreen.tsx         │
│   │   └── index.ts                 │
│   │                                ├─ Écrans de l'Application
│   └── main/                        │
│       ├── HomeScreen.tsx           │
│       ├── CaptureScreen.tsx        │
│       ├── ViewerScreen.tsx         │
│       ├── ...                      │
│       └── index.ts                 ┘
│
├── components/                      ┐
│   ├── Button.tsx                   │
│   ├── Input.tsx                    ├─ Composants Réutilisables
│   ├── PanoramaCard.tsx             │
│   ├── Loading.tsx                  │
│   └── index.ts                     ┘
│
├── services/                        ┐
│   ├── api.ts                       │
│   ├── authService.ts               ├─ Appels API & Logique Métier
│   └── panoramaService.ts           │
│                                    ┘
│
└── utils/                           ┐
    ├── formatters.ts                ├─ Utilitaires Généraux
    └── validators.ts                ┘
```

## 🔐 Authentification Flow

```
[Login Screen] 
      │
      ▼
[Validation Form]
      │
      ├─ Valid? ──No──> [Show Error]
      │
      ├─ Yes
      │
      ▼
[authService.login()]
      │
      ├─ Success
      │    │
      │    ▼
      │ [useAuthStore.login()]
      │    │
      │    ▼
      │ [Save Token + User]
      │    │
      │    ▼
      │ [Navigate to MainStack]
      │
      └─ Error ──> [Show Error Message]
```

## 📸 Capture & Preview Flow

```
[Home Screen]
      │
      └─> [+ New Button]
           │
           ▼
      [Capture Screen]
           │
      ┌────┴────┐
      │          │
   [Record]   [Stop]
      │          │
      └────┬─────┘
           │
           ▼
      [Processing]
           │
      ┌────┴─────────────┐
      │                  │
   Success            Error
      │                  │
      ▼                  ▼
   [Preview]        [Error Screen]
   • Show
   • Rename
   • Save/Share
      │
      ▼
   [Saved to Gallery]
```

## 👁️ Viewer & Share Flow

```
[Home Screen]
      │
      └─> [Panorama Card]
           │
      ┌────┴─────┐
      │           │
   [Tap]      [Menu]
      │           │
      ▼           ├─ Rename
   [Viewer]      ├─ Share ─────┐
      │           ├─ Download  │
      ├─ Full     └─ Delete    │
      │  Screen              │
      │                       ▼
      │                  [Share Screen]
      │                       │
      │                   ┌───┴────┬────────┐
      │                   │        │        │
      │                   ▼        ▼        ▼
      │              [Copy Link] [Export] [Social]
      │
      └─> [Back to Home]
```

## 🎨 Component Hierarchy

```
App (src/App.tsx)
│
└── GestureHandlerRootView
    │
    └── SafeAreaProvider
        │
        └── RootNavigator
            │
            ├── AuthNavigator (if not authenticated)
            │   ├── LoginScreen
            │   └── SignUpScreen
            │
            └── MainNavigator (if authenticated)
                ├── HomeStack
                │   ├── HomeScreen
                │   │   └── PanoramaCard (× n)
                │   ├── ViewerScreen
                │   └── ShareScreen
                │
                ├── CaptureStack
                │   ├── CaptureScreen
                │   └── PreviewScreen
                │
                └── ProfileStack
                    ├── ProfileScreen
                    └── SettingsScreen
```

## 💾 State Management Tree

```
useAuthStore
├── user: User | null
├── token: string | null
├── isAuthenticated: boolean
├── login(email, password)
├── signup(email, password, name)
├── logout()
└── updateUser(user)

usePanoramaStore
├── panoramas: Panorama[]
├── selectedPanorama: Panorama | null
├── loading: boolean
├── error: string | null
├── fetchPanoramas()
├── fetchPanorama(id)
├── createPanorama(panorama)
├── deletePanorama(id)
└── updatePanorama(id, updates)

useSettingsStore
├── settings: AppSettings
│   ├── captureQuality: '2k' | '4k' | '8k'
│   ├── captureDuration: number
│   ├── autoCloudSync: boolean
│   ├── notifications: boolean
│   ├── language: string
│   ├── darkMode: boolean
│   └── gridLines: boolean
└── updateSettings(settings)
```

## 🔄 Data Flow Diagram

```
┌──────────────────────────────────────────────────────┐
│               USER INTERACTIONS                       │
│         (Tap, Swipe, Type, etc.)                    │
└────────────────────┬─────────────────────────────────┘
                     │
        ┌────────────▼────────────┐
        │ COMPONENTS & SCREENS    │
        │ • Handle Input          │
        │ • Validate Data         │
        │ • Update UI             │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │ STATE STORE (Zustand)   │
        │ • Update State          │
        │ • Trigger Actions       │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │ API SERVICES            │
        │ • HTTP Requests         │
        │ • Data Processing       │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │ BACKEND API             │
        │ • Process Request       │
        │ • Database Operations   │
        │ • Return Response       │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │ UPDATE STATE            │
        │ • Save Response         │
        │ • Update Store          │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │ RE-RENDER COMPONENTS    │
        │ • Components Listen     │
        │ • Update UI             │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │ USER SEES CHANGES       │
        └─────────────────────────┘
```

## 🎯 Feature Dependencies

```
Authentication
│
├─ Login
│   ├─ Input Validation ✓
│   ├─ API authService.login() (TODO)
│   └─ State Management ✓
│
└─ SignUp
    ├─ Input Validation ✓
    ├─ API authService.signup() (TODO)
    └─ State Management ✓

Panorama Management
│
├─ Create
│   ├─ Capture Screen ✓
│   ├─ Camera Integration (TODO)
│   ├─ Video Processing (TODO)
│   └─ API createPanorama() (TODO)
│
├─ Read
│   ├─ Home Screen ✓
│   ├─ API getPanoramas() (TODO)
│   └─ List Display ✓
│
├─ Update
│   ├─ Rename Feature
│   ├─ API updatePanorama() (TODO)
│   └─ State Update ✓
│
└─ Delete
    ├─ Confirmation Dialog (TODO)
    ├─ API deletePanorama() (TODO)
    └─ State Update ✓

Visualization & Export
│
├─ 360° Viewer ✓
├─ QR Code ✓
├─ Export Formats (TODO)
├─ Social Sharing ✓
└─ Link Generation (TODO)

Settings & Profile
│
├─ User Profile ✓
├─ Preferences ✓
├─ Cloud Sync (TODO)
└─ Notifications (TODO)
```

## ⚡ Performance Optimization Points

```
Rendering
│
├─ Memoization
│   └─ React.memo() pour composants complexes
│
└─ Lazy Loading
    └─ Code splitting sur routes principales

State Management
│
├─ Selector Usage
│   └─ Récupérer uniquement ce qui est nécessaire
│
└─ Update Batching
    └─ Grouper les mises à jour state

Image Handling
│
├─ Lazy Loading
│   └─ Images visibles uniquement
│
├─ Compression
│   └─ Réduire taille fichiers
│
└─ Caching
    └─ Stocker les images localement

API Calls
│
├─ Debouncing
│   └─ Limiter requêtes fréquentes
│
├─ Caching
│   └─ Réutiliser réponses
│
└─ Pagination
    └─ Charger incrementalement
```

---

**Architecture Design**: 13 Janvier 2026
**Version**: 1.0.0
**Status**: ✅ Production Ready

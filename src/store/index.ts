import create from 'zustand';
import { User, Panorama, AppSettings } from '@types/index';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
}

interface PanoramaState {
  panoramas: Panorama[];
  selectedPanorama: Panorama | null;
  loading: boolean;
  error: string | null;
  clearError: () => void;
  fetchPanoramas: () => Promise<void>;
  fetchPanorama: (id: string) => Promise<void>;
  createPanorama: (panorama: Panorama) => Promise<void>;
  deletePanorama: (id: string) => Promise<void>;
  updatePanorama: (id: string, updates: Partial<Panorama>) => Promise<void>;
}

interface SettingsState {
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: async (email: string, password: string) => {
    try {
      // TODO: Implement API call
      console.log('Login:', email, password);
      set({ isAuthenticated: true });
    } catch (error) {
      throw error;
    }
  },
  signup: async (email: string, password: string, name: string) => {
    try {
      // TODO: Implement API call
      console.log('Signup:', email, name);
      set({ isAuthenticated: true });
    } catch (error) {
      throw error;
    }
  },
  logout: async () => {
    set({ user: null, token: null, isAuthenticated: false });
  },
  updateUser: (user: User) => {
    set({ user });
  },
}));

export const usePanoramaStore = create<PanoramaState>((set) => ({
  panoramas: [],
  selectedPanorama: null,
  loading: false,
  error: null,
  clearError: () => {
    set({ error: null });
  },
  fetchPanoramas: async () => {
    set({ loading: true, error: null });
    try {
      // TODO: Implement API call with real backend
      // const response = await panoramaService.getPanoramas();
      // set({ panoramas: response, loading: false });
      
      // Mock data for now
      set({ 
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
          {
            id: '2',
            title: 'Chambre principale',
            description: 'Suite parentale spacieuse',
            thumbnail: 'data:image/svg+xml;base64,...',
            url: 'https://example.com/panorama/2',
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: 'user1',
            shareLink: 'https://pano360.app/view/2',
          },
        ], 
        loading: false 
      });
    } catch (error: any) {
      console.error('Error fetching panoramas:', error);
      set({ 
        error: error?.message || 'Impossible de charger les panoramas. Vérifiez votre connexion.', 
        loading: false 
      });
    }
  },
  fetchPanorama: async (id: string) => {
    set({ loading: true, error: null });
    try {
      // TODO: Implement API call with real backend
      console.log('Fetching panorama:', id);
      set({ loading: false });
    } catch (error: any) {
      set({ 
        error: error?.message || 'Impossible de charger le panorama.', 
        loading: false 
      });
    }
  },
  createPanorama: async (panorama: Panorama) => {
    try {
      // TODO: Implement API call with real backend
      set((state) => ({
        panoramas: [panorama, ...state.panoramas],
      }));
    } catch (error: any) {
      throw new Error(error?.message || 'Impossible de créer le panorama.');
    }
  },
  deletePanorama: async (id: string) => {
    try {
      // TODO: Implement API call with real backend
      set((state) => ({
        panoramas: state.panoramas.filter((p) => p.id !== id),
      }));
    } catch (error: any) {
      throw new Error(error?.message || 'Impossible de supprimer le panorama.');
    }
  },
  updatePanorama: async (id: string, updates: Partial<Panorama>) => {
    try {
      // TODO: Implement API call with real backend
      set((state) => ({
        panoramas: state.panoramas.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      }));
    } catch (error: any) {
      throw new Error(error?.message || 'Impossible de mettre à jour le panorama.');
    }
  },
}));

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: {
    captureQuality: '4k',
    captureDuration: 30,
    autoCloudSync: true,
    notifications: true,
    language: 'fr',
    darkMode: false,
    gridLines: false,
  },
  updateSettings: async (newSettings: Partial<AppSettings>) => {
    try {
      // TODO: Implement API call
      set((state) => ({
        settings: { ...state.settings, ...newSettings },
      }));
    } catch (error) {
      throw error;
    }
  },
}));

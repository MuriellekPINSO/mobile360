export type RootStackParamList = {
  Auth: undefined;
  AuthStack: undefined;
  MainStack: undefined;
  Login: undefined;
  SignUp: undefined;
  Home: undefined;
  Capture: undefined;
  Preview: { panoramaId: string };
  Viewer: { panoramaId: string };
  Share: { panoramaId: string };
  Export: { panoramaId: string };
  Profile: undefined;
  Settings: undefined;
  EditProfile: undefined;
};

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  location?: string;
  subscription: 'free' | 'premium';
  totalPanoramas: number;
  totalViews: number;
  storageUsed: number;
  storageLimitGB: number;
}

export interface Panorama {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  panoramaUrl: string;
  createdAt: Date;
  updatedAt: Date;
  duration: number;
  format: 'image' | 'video' | 'html';
  quality: '2k' | '4k' | '8k';
  views: number;
  shareLink?: string;
  isPublic: boolean;
  tags: string[];
}

export interface CaptureSession {
  id: string;
  startTime: Date;
  duration: number;
  frameCount: number;
  quality: '2k' | '4k' | '8k';
  status: 'recording' | 'paused' | 'processing' | 'completed';
}

export interface ShareSettings {
  shareLink: string;
  expiresIn: number;
  allowDownload: boolean;
  allowShare: boolean;
  password?: string;
  viewCount: number;
}

export interface AppSettings {
  captureQuality: '2k' | '4k' | '8k';
  captureDuration: number;
  autoCloudSync: boolean;
  notifications: boolean;
  language: string;
  darkMode: boolean;
  gridLines: boolean;
}

// Wallpaper and background management utility for Painel NM

export interface WallpaperConfig {
  url: string;
  name: string;
  opacity: number; // 0.1 to 1.0
  blur: number; // 0 to 10px
  brightness: number; // 0.2 to 1.5
  overlayColor: string;
}

// Default high-contrast dark industrial gym background (matching user reference)
export const DEFAULT_WALLPAPER_URL = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=85';

export const DEFAULT_WALLPAPER_CONFIG: WallpaperConfig = {
  url: DEFAULT_WALLPAPER_URL,
  name: 'Academia Industrial NM (Padrão)',
  opacity: 0.35,
  blur: 0,
  brightness: 0.7,
  overlayColor: '#0a0a0c'
};

export const PRESET_WALLPAPERS: { id: string; name: string; url: string; preview: string }[] = [
  {
    id: 'industrial_default',
    name: 'Academia Industrial NM (Padrão Oficial)',
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=85',
    preview: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=300&q=70'
  },
  {
    id: 'iron_gym',
    name: 'Iron Gym Dark & Halteres',
    url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1920&q=85',
    preview: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=70'
  },
  {
    id: 'crossfit_box',
    name: 'Centro de Treinamento e Barras',
    url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1920&q=85',
    preview: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=300&q=70'
  },
  {
    id: 'luxury_gold',
    name: 'Luxury Fitness & Atmosfera Gold',
    url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1920&q=85',
    preview: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=300&q=70'
  }
];

const STORAGE_KEY = 'nm_wallpaper_config_v1';

export function getSavedWallpaper(): WallpaperConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...DEFAULT_WALLPAPER_CONFIG, ...parsed };
    }
  } catch (e) {
    console.warn('Failed to load saved wallpaper', e);
  }
  return DEFAULT_WALLPAPER_CONFIG;
}

export function saveWallpaper(config: WallpaperConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save wallpaper to localStorage', e);
  }
}

export function resetWallpaperToDefault(): WallpaperConfig {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WALLPAPER_CONFIG));
  } catch (e) {
    console.error('Failed to reset wallpaper', e);
  }
  return DEFAULT_WALLPAPER_CONFIG;
}

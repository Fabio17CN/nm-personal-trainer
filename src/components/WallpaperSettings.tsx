import React, { useState, useRef } from 'react';
import { 
  Image as ImageIcon, 
  Upload, 
  RotateCcw, 
  Sparkles, 
  Check, 
  Eye, 
  Sliders, 
  Trash2,
  Layers,
  AlertCircle
} from 'lucide-react';
import { 
  WallpaperConfig, 
  DEFAULT_WALLPAPER_CONFIG, 
  PRESET_WALLPAPERS, 
  saveWallpaper, 
  resetWallpaperToDefault 
} from '../utils/wallpaper';

interface WallpaperSettingsProps {
  currentWallpaper: WallpaperConfig;
  onWallpaperChange: (newWallpaper: WallpaperConfig) => void;
}

export const WallpaperSettings: React.FC<WallpaperSettingsProps> = ({
  currentWallpaper,
  onWallpaperChange
}) => {
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showFeedback = (msg: string) => {
    setSaveFeedback(msg);
    setTimeout(() => setSaveFeedback(null), 3000);
  };

  // Handle local image file upload (PNG/JPG/WEBP)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (PNG, JPG ou WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result as string;
      if (base64Url) {
        const updated: WallpaperConfig = {
          ...currentWallpaper,
          url: base64Url,
          name: `Foto Personalizada (${file.name.slice(0, 20)})`
        };
        saveWallpaper(updated);
        onWallpaperChange(updated);
        showFeedback('Papel de parede personalizado carregado e salvo automaticamente!');
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle URL input
  const handleApplyUrl = () => {
    if (!customUrlInput.trim()) return;
    const updated: WallpaperConfig = {
      ...currentWallpaper,
      url: customUrlInput.trim(),
      name: 'Imagem via Link'
    };
    saveWallpaper(updated);
    onWallpaperChange(updated);
    setCustomUrlInput('');
    showFeedback('Novo papel de parede salvo com sucesso!');
  };

  // Select Preset
  const handleSelectPreset = (preset: typeof PRESET_WALLPAPERS[0]) => {
    const updated: WallpaperConfig = {
      ...currentWallpaper,
      url: preset.url,
      name: preset.name
    };
    saveWallpaper(updated);
    onWallpaperChange(updated);
    showFeedback(`Tema "${preset.name}" aplicado e salvo!`);
  };

  // Restore Default Background
  const handleRestoreDefault = () => {
    const defaultConf = resetWallpaperToDefault();
    onWallpaperChange(defaultConf);
    showFeedback('Papel de parede padrão restaurado e salvo automaticamente!');
  };

  // Update slider adjustments
  const handleSliderChange = (field: keyof WallpaperConfig, value: number) => {
    const updated = {
      ...currentWallpaper,
      [field]: value
    };
    saveWallpaper(updated);
    onWallpaperChange(updated);
  };

  const isDefault = currentWallpaper.url === DEFAULT_WALLPAPER_CONFIG.url;

  return (
    <div className="nm-card-glow rounded-3xl p-5 sm:p-6 space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-100 font-brand">
                Papel de Parede & Plano de Fundo
              </h3>
              <p className="text-xs text-zinc-400">
                Personalize o fundo do sistema ou restaure a imagem padrão a qualquer momento
              </p>
            </div>
          </div>
        </div>

        {/* Restore Default Button */}
        <button
          onClick={handleRestoreDefault}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            isDefault 
              ? 'bg-zinc-800/80 text-zinc-400 border border-zinc-700/60 hover:bg-zinc-800' 
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 shadow-md shadow-amber-500/10'
          }`}
          title="Restaura a imagem de fundo oficial da academia industrial"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
          <span>Restaurar Imagem Padrão</span>
        </button>
      </div>

      {/* Real-time Save Feedback alert */}
      {saveFeedback && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center gap-2 animate-in fade-in duration-200">
          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{saveFeedback}</span>
        </div>
      )}

      {/* Current Wallpaper Preview & Status */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative h-36 sm:h-40 rounded-2xl overflow-hidden border border-amber-500/30 shadow-lg bg-zinc-950 group">
          <img 
            src={currentWallpaper.url} 
            alt="Papel de parede atual" 
            className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
            style={{
              opacity: Math.max(0.4, currentWallpaper.opacity * 1.5),
              filter: `blur(${currentWallpaper.blur}px) brightness(${currentWallpaper.brightness})`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 p-3 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-center">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-zinc-950/80 border border-amber-500/40 text-amber-400 backdrop-blur-sm">
                {isDefault ? 'Padrão Oficial NM' : 'Personalizado'}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            </div>

            <div>
              <p className="text-xs font-bold text-zinc-100 truncate font-brand drop-shadow">
                {currentWallpaper.name}
              </p>
              <p className="text-[10px] text-zinc-300 drop-shadow">
                Salvo automaticamente no seu dispositivo
              </p>
            </div>
          </div>
        </div>

        {/* Upload & Change Controls */}
        <div className="md:col-span-7 space-y-3">
          <p className="text-xs font-semibold text-zinc-300">
            Como deseja alterar o fundo?
          </p>

          <div className="flex flex-wrap gap-2.5">
            {/* Hidden File Input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              className="hidden" 
            />

            {/* Upload Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-md shadow-amber-500/20 hover:scale-105 active:scale-95 transition flex items-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4 text-zinc-950 stroke-[2.5]" />
              <span>Enviar Imagem do Dispositivo</span>
            </button>

            {/* Restore button quick */}
            {!isDefault && (
              <button
                onClick={handleRestoreDefault}
                className="px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 border border-zinc-700 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Voltar ao Padrão</span>
              </button>
            )}
          </div>

          {/* URL Input */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="url"
              placeholder="Ou cole o link de uma imagem (https://...)"
              value={customUrlInput}
              onChange={(e) => setCustomUrlInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyUrl()}
              className="flex-1 px-3 py-2 rounded-xl bg-zinc-900/90 border border-zinc-700/80 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
            />
            <button
              onClick={handleApplyUrl}
              disabled={!customUrlInput.trim()}
              className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-amber-400 text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed border border-amber-500/30"
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>

      {/* Preset Wallpapers Gallery */}
      <div className="space-y-2 pt-2 border-t border-zinc-800/80">
        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
          Temas & Galerias Prontas
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESET_WALLPAPERS.map((preset) => {
            const isSelected = currentWallpaper.url === preset.url;
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className={`relative rounded-2xl overflow-hidden border p-1 text-left transition cursor-pointer group flex flex-col ${
                  isSelected 
                    ? 'border-amber-400 ring-2 ring-amber-400/30 bg-amber-500/10' 
                    : 'border-zinc-800 hover:border-amber-500/40 bg-zinc-900/80'
                }`}
              >
                <div className="h-20 w-full rounded-xl overflow-hidden relative">
                  <img 
                    src={preset.preview} 
                    alt={preset.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center shadow-md">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </div>
                <div className="p-1.5">
                  <p className={`text-[11px] font-bold line-clamp-1 ${isSelected ? 'text-amber-300' : 'text-zinc-200'}`}>
                    {preset.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fine-tune Display Sliders (Opacity, Blur, Brightness) */}
      <div className="space-y-3 pt-2 border-t border-zinc-800/80">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>Ajustes de Visibilidade & Legibilidade</span>
          </span>
          <span className="text-[10px] text-zinc-500">
            Ajusta a intensidade para manter os cards perfeitamente legíveis
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Opacidade */}
          <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-300 font-medium">Opacidade</span>
              <span className="text-amber-400 font-bold font-mono">
                {Math.round(currentWallpaper.opacity * 100)}%
              </span>
            </div>
            <input 
              type="range" 
              min="0.10" 
              max="0.80" 
              step="0.05"
              value={currentWallpaper.opacity}
              onChange={(e) => handleSliderChange('opacity', parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-1.5 bg-zinc-700 rounded-lg"
            />
          </div>

          {/* Desfoque / Blur */}
          <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-300 font-medium">Desfoque (Blur)</span>
              <span className="text-amber-400 font-bold font-mono">
                {currentWallpaper.blur}px
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="8" 
              step="1"
              value={currentWallpaper.blur}
              onChange={(e) => handleSliderChange('blur', parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-1.5 bg-zinc-700 rounded-lg"
            />
          </div>

          {/* Brilho */}
          <div className="p-3 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-300 font-medium">Brilho</span>
              <span className="text-amber-400 font-bold font-mono">
                {Math.round(currentWallpaper.brightness * 100)}%
              </span>
            </div>
            <input 
              type="range" 
              min="0.3" 
              max="1.2" 
              step="0.05"
              value={currentWallpaper.brightness}
              onChange={(e) => handleSliderChange('brightness', parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-1.5 bg-zinc-700 rounded-lg"
            />
          </div>
        </div>
      </div>

    </div>
  );
};

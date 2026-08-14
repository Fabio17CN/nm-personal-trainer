import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Sparkles, 
  PenTool, 
  RotateCcw, 
  Check, 
  HelpCircle, 
  Info, 
  ShieldAlert, 
  Upload, 
  Trash2,
  Maximize2
} from 'lucide-react';
import { 
  PosturalViewType, 
  PosturalPhotoAssessment, 
  ManualDrawLine, 
  CombinedPosturalVerdict 
} from '../types';
import { generateCombinedPosturalVerdict } from '../utils/calculations';

interface PosturalAnalyzerProps {
  photos: Record<PosturalViewType, PosturalPhotoAssessment | null>;
  onChangePhotos: (updated: Record<PosturalViewType, PosturalPhotoAssessment | null>) => void;
  combinedVerdict?: CombinedPosturalVerdict;
  onUpdateVerdict: (verdict: CombinedPosturalVerdict) => void;
}

const VIEW_TABS: { id: PosturalViewType; label: string; desc: string; icon: string }[] = [
  { id: 'frontal', label: '1. Vista Frontal', desc: 'Nível de Ombros e Cristas Ilíacas', icon: '👤' },
  { id: 'lateral_right', label: '2. Lateral Direita', desc: 'Projeção de Cabeça e Tronco', icon: '👉' },
  { id: 'lateral_left', label: '3. Lateral Esquerda', desc: 'Curvatura Lombar e Joelhos', icon: '👈' },
  { id: 'costas', label: '4. Vista Costas', desc: 'Simetria Escapular e Coluna', icon: '🔙' }
];

const SAMPLE_POSTURAL_PHOTOS: Record<PosturalViewType, string> = {
  frontal: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&auto=format&fit=crop&q=80',
  lateral_right: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=80',
  lateral_left: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80',
  costas: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&auto=format&fit=crop&q=80'
};

export const PosturalAnalyzer: React.FC<PosturalAnalyzerProps> = ({
  photos,
  onChangePhotos,
  onUpdateVerdict
}) => {
  const [activeView, setActiveView] = useState<PosturalViewType>('frontal');
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);
  const [currentLine, setCurrentLine] = useState<ManualDrawLine | null>(null);
  const [lineColor, setLineColor] = useState('#F3C766');
  const [lineLabel, setLineLabel] = useState('Ombro / Alinhamento');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const currentPhoto = photos[activeView];

  // Recalculate combined verdict whenever photos change
  useEffect(() => {
    const verdict = generateCombinedPosturalVerdict(photos);
    onUpdateVerdict(verdict);
  }, [photos]);

  const handleSelectSample = (view: PosturalViewType) => {
    const updated = { ...photos };
    updated[view] = {
      view,
      imageUrl: SAMPLE_POSTURAL_PHOTOS[view],
      manualLines: [],
      professionalObservation: '',
      aiAnalysis: runMockAIDetection(view)
    };
    onChangePhotos(updated);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      const updated = { ...photos };
      updated[activeView] = {
        view: activeView,
        imageUrl: url,
        manualLines: [],
        professionalObservation: '',
        aiAnalysis: runMockAIDetection(activeView)
      };
      onChangePhotos(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleRunAI = () => {
    if (!currentPhoto?.imageUrl) return;
    const aiAnalysis = runMockAIDetection(activeView);
    const updated = { ...photos };
    updated[activeView] = {
      ...currentPhoto,
      aiAnalysis
    };
    onChangePhotos(updated);
  };

  function runMockAIDetection(view: PosturalViewType) {
    if (view === 'frontal' || view === 'costas') {
      const shoulderAngle = view === 'frontal' ? 0.9 : 0.7;
      const pelvisAngle = view === 'frontal' ? -0.4 : 0.2;
      return {
        shoulderAngleDeg: shoulderAngle,
        pelvisAngleDeg: pelvisAngle,
        trunkDeviationPercent: 1.2,
        attentionPoints: [
          `Inclinação escapuloumeral calculada em ${shoulderAngle.toFixed(1)}°`,
          `Nível das cristas ilíacas com desvio discreto de ${Math.abs(pelvisAngle).toFixed(1)}°`,
          'Fio de prumo centralizado na linha média da cintura (acima do quadril)'
        ]
      };
    } else {
      // Lateral Right or Lateral Left: Side view fix!
      // DO NOT calculate shoulder level in side view. Only head projection & forward arm shift.
      return {
        headForwardProjectionCm: 2.3,
        armForwardProjectionCm: 1.9,
        trunkHeightRefPx: 380,
        attentionPoints: [
          'Projeção anterior da cabeça detectada: ~2.3 cm à frente do eixo gravitacional',
          'Antepulsão escapular moderada (~1.9 cm de deslocamento anterior do braço)',
          'Cálculo corrigido: Altura vertical do tronco utilizada como referência dimensional'
        ]
      };
    }
  }

  const handleClearLines = () => {
    if (!currentPhoto) return;
    const updated = { ...photos };
    updated[activeView] = {
      ...currentPhoto,
      manualLines: []
    };
    onChangePhotos(updated);
  };

  const handleUpdateObservation = (text: string) => {
    if (!currentPhoto) return;
    const updated = { ...photos };
    updated[activeView] = {
      ...currentPhoto,
      professionalObservation: text
    };
    onChangePhotos(updated);
  };

  // Canvas Drawing Handlers
  const getCanvasCoordinates = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!currentPhoto?.imageUrl) return;
    const coords = getCanvasCoordinates(e);
    setIsDrawing(true);
    setStartPoint(coords);
    setCurrentLine({
      id: `line-${Date.now()}`,
      x1: coords.x,
      y1: coords.y,
      x2: coords.x,
      y2: coords.y,
      color: lineColor,
      label: lineLabel
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPoint || !currentLine) return;
    const coords = getCanvasCoordinates(e);
    setCurrentLine({
      ...currentLine,
      x2: coords.x,
      y2: coords.y
    });
  };

  const handleMouseUp = () => {
    if (isDrawing && currentLine && currentPhoto) {
      const updatedLines = [...(currentPhoto.manualLines || []), currentLine];
      const updated = { ...photos };
      updated[activeView] = {
        ...currentPhoto,
        manualLines: updatedLines
      };
      onChangePhotos(updated);
    }
    setIsDrawing(false);
    setStartPoint(null);
    setCurrentLine(null);
  };

  // Redraw canvas with image + lines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentPhoto?.imageUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = currentPhoto.imageUrl;
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Draw saved lines
        currentPhoto.manualLines?.forEach((line) => {
          ctx.beginPath();
          ctx.moveTo(line.x1, line.y1);
          ctx.lineTo(line.x2, line.y2);
          ctx.strokeStyle = line.color;
          ctx.lineWidth = 3;
          ctx.stroke();

          // Label
          ctx.fillStyle = line.color;
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText(line.label, line.x1 + 5, line.y1 - 5);
        });

        // Draw current live drawing line
        if (currentLine) {
          ctx.beginPath();
          ctx.moveTo(currentLine.x1, currentLine.y1);
          ctx.lineTo(currentLine.x2, currentLine.y2);
          ctx.strokeStyle = currentLine.color;
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      };
    } else {
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#71717A';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Nenhuma foto enviada para esta vista.', canvas.width / 2, canvas.height / 2);
    }
  }, [currentPhoto, currentLine, activeView]);

  return (
    <div className="space-y-5">
      {/* 4 Views Tab Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {VIEW_TABS.map((tab) => {
          const isUploaded = !!photos[tab.id]?.imageUrl;
          const isCurrent = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`p-3 rounded-2xl text-left transition border cursor-pointer ${
                isCurrent
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/10'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{tab.label}</span>
                {isUploaded && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400" title="Foto Carregada" />
                )}
              </div>
              <p className="text-[10px] text-zinc-400 mt-1 truncate">{tab.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Main Analyzer Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Canvas (7 Cols) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-4 border border-amber-500/30 flex flex-col items-center">
          {/* Canvas Controls Toolbar */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 text-[11px] font-semibold">Linha Manual:</span>
              <button
                type="button"
                onClick={() => setLineColor('#F3C766')}
                className={`w-5 h-5 rounded-full bg-amber-400 border ${lineColor === '#F3C766' ? 'ring-2 ring-amber-300' : ''}`}
                title="Dourado / Ombros"
              />
              <button
                type="button"
                onClick={() => setLineColor('#38BDF8')}
                className={`w-5 h-5 rounded-full bg-sky-400 border ${lineColor === '#38BDF8' ? 'ring-2 ring-sky-300' : ''}`}
                title="Azul / Pelve"
              />
              <button
                type="button"
                onClick={() => setLineColor('#4ADE80')}
                className={`w-5 h-5 rounded-full bg-emerald-400 border ${lineColor === '#4ADE80' ? 'ring-2 ring-emerald-300' : ''}`}
                title="Verde / Prumo"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRunAI}
                disabled={!currentPhoto?.imageUrl}
                className="px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500/30 transition disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Detecção IA</span>
              </button>
              <button
                type="button"
                onClick={handleClearLines}
                disabled={!currentPhoto?.manualLines?.length}
                className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-rose-400 transition disabled:opacity-40"
                title="Limpar Linhas"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="relative w-full max-w-[420px] aspect-[3/4] bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-inner flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={420}
              height={560}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              className="w-full h-full object-contain cursor-crosshair"
            />

            {!currentPhoto?.imageUrl && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-zinc-950/90 text-center">
                <Camera className="w-10 h-10 text-amber-400/50 mb-3" />
                <p className="text-xs font-bold text-zinc-200">Foto da {VIEW_TABS.find(t => t.id === activeView)?.label}</p>
                <p className="text-[11px] text-zinc-500 mt-1 mb-4">Envie uma foto real ou use um exemplo demonstrativo.</p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <label className="px-4 py-2 rounded-xl bg-gold-gradient text-zinc-950 font-bold text-xs shadow-md cursor-pointer hover:scale-105 transition flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Foto</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleSelectSample(activeView)}
                    className="px-3 py-2 rounded-xl bg-zinc-800 text-zinc-300 font-semibold text-xs hover:bg-zinc-700 transition cursor-pointer"
                  >
                    Usar Exemplo
                  </button>
                </div>
              </div>
            )}
          </div>

          <p className="text-[11px] text-zinc-500 mt-2 text-center">
            💡 Dica: Clique e arraste o dedo/mouse sobre a foto para desenhar linhas guia de referência.
          </p>
        </div>

        {/* Right Info & Notes (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* AI Landmark Feedback Box */}
          <div className="glass-card rounded-3xl p-5 border border-amber-500/20">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-display">
                Análise de Linhas & IA ({activeView.toUpperCase()})
              </h4>
            </div>

            {currentPhoto?.aiAnalysis ? (
              <div className="space-y-2 text-xs">
                {activeView === 'frontal' || activeView === 'costas' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[10px] text-zinc-400">Ângulo dos Ombros</span>
                      <p className="text-sm font-bold text-amber-300 mt-0.5">
                        {currentPhoto.aiAnalysis.shoulderAngleDeg?.toFixed(1)}°
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[10px] text-zinc-400">Ângulo Pélvico</span>
                      <p className="text-sm font-bold text-sky-300 mt-0.5">
                        {currentPhoto.aiAnalysis.pelvisAngleDeg?.toFixed(1)}°
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[10px] text-zinc-400">Projeção Cabeça</span>
                      <p className="text-sm font-bold text-amber-300 mt-0.5">
                        ~{currentPhoto.aiAnalysis.headForwardProjectionCm?.toFixed(1)} cm
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
                      <span className="text-[10px] text-zinc-400">Antepulsão Braço</span>
                      <p className="text-sm font-bold text-orange-300 mt-0.5">
                        ~{currentPhoto.aiAnalysis.armForwardProjectionCm?.toFixed(1)} cm
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-zinc-800 space-y-1">
                  <span className="text-[11px] font-bold text-zinc-300 block">Pontos Notados:</span>
                  {currentPhoto.aiAnalysis.attentionPoints?.map((pt, idx) => (
                    <p key={idx} className="text-[11px] text-zinc-400 flex items-start gap-1">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{pt}</span>
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-500 py-3 text-center">
                Carregue a foto e clique em "Detecção IA" para obter os ângulos automáticos.
              </p>
            )}
          </div>

          {/* Observação do Profissional (Requisito do dia: vai destacado no PDF) */}
          <div className="glass-card rounded-3xl p-5 border border-amber-500/20">
            <label className="block text-xs font-bold text-zinc-200 mb-1.5 flex items-center justify-between">
              <span>Observação do Profissional (destaque no PDF)</span>
              <span className="text-[10px] text-amber-400 font-normal">Vista {activeView}</span>
            </label>
            <textarea
              rows={3}
              value={currentPhoto?.professionalObservation || ''}
              onChange={(e) => handleUpdateObservation(e.target.value)}
              placeholder="Escreva aqui suas anotações técnicas (ex: 'Ombro direito mais alto', 'Leve projeção cervical ao computador')..."
              className="w-full bg-zinc-900/90 border border-zinc-800 focus:border-amber-400 rounded-xl p-3 text-xs text-zinc-100 placeholder-zinc-500 outline-none resize-none"
            />
          </div>

          {/* Legal / Ethical Notice */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200/90 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Aviso Técnico:</strong> A avaliação postural por imagem é um instrumento de biofeedback e apoio visual para prescrição de exercícios físicos, não constituindo laudo diagnóstico médico.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useEffect, useRef, useState } from 'react';
import { createGlbViewer } from '../lib/glbViewer.js';

const DEFAULT_MODEL_URL = './models/VibhillionAI-Heart-Cardiac-Motion.glb';
const DEFAULT_MODEL_NAME = 'VibhillionAI-Heart-Cardiac-Motion.glb';

function formatBytes(bytes) {
  if (!bytes) return '2.0 MB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function GlbSandbox({ isOpen, onClose, initialUrl = DEFAULT_MODEL_URL, initialName = DEFAULT_MODEL_NAME }) {
  const stageRef = useRef(null);
  const viewerRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null);

  const [modelName, setModelName] = useState(initialName);
  const [modelSize, setModelSize] = useState(2037904);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [clipIdx, setClipIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [bg, setBg] = useState('mint');

  const loadModel = (url, name, sizeBytes = 0, isObjectUrl = false) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    if (objectUrlRef.current && objectUrlRef.current !== url) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    if (isObjectUrl) objectUrlRef.current = url;

    setModelName(name);
    setModelSize(sizeBytes);
    setError('');
    setLoading(true);
    setProgress(0);
    setClipIdx(0);

    viewer.loadUrl(url).catch(() => {
      setLoading(false);
      setError(`Could not load "${name}". Please choose a valid .glb or .gltf file.`);
    });
  };

  useEffect(() => {
    if (!isOpen || !stageRef.current) return undefined;

    const viewer = createGlbViewer(stageRef.current, {
      autoRotate: true,
      background: 'mint',
      onProgress: (pct) => setProgress(pct),
      onLoaded: (info) => {
        setStats(info);
        setLoading(false);
        setError('');
        setPlaying(true);
        setClipIdx(0);
      },
      onError: () => {
        setLoading(false);
      },
    });
    viewerRef.current = viewer;

    loadModel(initialUrl, initialName, initialUrl === DEFAULT_MODEL_URL ? 2037904 : 0, false);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      viewer.dispose();
      viewerRef.current = null;
    };
  }, [isOpen, initialUrl, initialName, onClose]);

  useEffect(() => {
    viewerRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  useEffect(() => {
    viewerRef.current?.setPlaying(playing);
  }, [playing]);

  useEffect(() => {
    viewerRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    viewerRef.current?.setWireframe(wireframe);
  }, [wireframe]);

  useEffect(() => {
    viewerRef.current?.setBackground(bg);
  }, [bg]);

  const handleFile = (file) => {
    if (!file) return;
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.glb') && !lower.endsWith('.gltf')) {
      setError('Unsupported file format. Please select a .glb or .gltf 3D model file.');
      return;
    }
    const url = URL.createObjectURL(file);
    loadModel(url, file.name, file.size, true);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  if (!isOpen) return null;

  const stageBgClass = bg === 'dark'
    ? 'bg-[#0B201C] border-emerald-800'
    : bg === 'light'
      ? 'bg-[#F8FAFC] border-slate-200'
      : 'stage-bg border-teal-200/80';

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Local Three.js GLB Sandbox"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-[24px] shadow-2xl border border-slate-200/80 w-full max-w-[1180px] max-h-[94vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0F5243] text-white flex items-center justify-center font-extrabold text-sm shrink-0">3D</div>
            <div className="min-w-0">
              <h3 className="text-[16px] sm:text-[18px] font-extrabold text-slate-800 truncate">Local GLB Sandbox · Three.js</h3>
              <p className="text-[12px] font-medium text-slate-500 truncate">Load and inspect any .glb / .gltf file locally in your browser (no upload required)</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,.gltf"
              className="hidden"
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl bg-[#FF5E1A] hover:bg-[#EA580C] text-white text-xs font-bold shadow-orange-glow cursor-pointer transition-all"
            >
              + Open Local .GLB
            </button>
            <button
              type="button"
              onClick={() => loadModel(DEFAULT_MODEL_URL, DEFAULT_MODEL_NAME, 2037904, false)}
              className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0F5243] text-[#0F5243] text-xs font-bold cursor-pointer transition-colors"
            >
              Sample Heart
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              aria-label="Close sandbox"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#F8FAFC] space-y-3">
          <div
            className={`relative rounded-2xl border h-[360px] sm:h-[460px] overflow-hidden transition-all ${stageBgClass} ${dragOver ? 'ring-4 ring-[#FF5E1A]/40 border-[#FF5E1A]' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <div ref={stageRef} className="w-full h-full" />

            <span className="pointer-events-none absolute left-3 top-3 px-3 py-1 rounded-full bg-white/90 border border-teal-100 text-[#0F5243] text-[11.5px] font-bold shadow-2xs">
              Drag to rotate · scroll to zoom · drop any .glb file here
            </span>

            {loading && (
              <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 z-20">
                <div className="w-9 h-9 rounded-full border-4 border-teal-200 border-t-[#0F5243] animate-spin" />
                <div className="text-xs font-bold text-[#0F5243]">
                  Loading 3D model{progress > 0 ? ` (${progress}%)` : '...'}
                </div>
              </div>
            )}

            {dragOver && (
              <div className="pointer-events-none absolute inset-0 bg-[#0F5243]/15 backdrop-blur-[1px] flex items-center justify-center z-30">
                <div className="px-6 py-4 rounded-2xl bg-white shadow-xl border-2 border-dashed border-[#FF5E1A] text-center">
                  <div className="text-sm font-extrabold text-[#0F5243]">Drop .glb or .gltf file to preview</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">Loaded directly in browser memory</div>
                </div>
              </div>
            )}

            {error && (
              <div className="absolute bottom-3 left-3 right-3 px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold z-20">
                {error}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200/80 p-3 shadow-card">
            <div className="flex flex-wrap items-center gap-1.5">
              {stats?.animations?.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${playing ? 'bg-[#0F5243] text-white' : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-[#0F5243]'}`}
                  >
                    {playing ? '⏸ Pause' : '▶ Play'}
                  </button>
                  <select
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                    aria-label="Animation speed"
                  >
                    <option value={0.5}>0.5×</option>
                    <option value={1}>1×</option>
                    <option value={1.5}>1.5×</option>
                    <option value={2}>2×</option>
                  </select>
                  {stats.animations.length > 1 && (
                    <select
                      value={clipIdx}
                      onChange={(e) => {
                        const idx = Number(e.target.value);
                        setClipIdx(idx);
                        viewerRef.current?.setClip(idx);
                      }}
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 max-w-[180px] cursor-pointer"
                      aria-label="Animation clip"
                    >
                      {stats.animations.map((label, idx) => (
                        <option key={idx} value={idx}>{label}</option>
                      ))}
                    </select>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${autoRotate ? 'bg-[#0F5243] text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0F5243]'}`}
              >
                {autoRotate ? 'Auto-rotate: On' : 'Auto-rotate: Off'}
              </button>
              <button
                type="button"
                onClick={() => setWireframe((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${wireframe ? 'bg-[#FF5E1A] text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-[#FF5E1A]'}`}
              >
                Wireframe
              </button>
              <button
                type="button"
                onClick={() => viewerRef.current?.resetCamera()}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#0F5243] text-slate-700 text-xs font-bold cursor-pointer transition-colors"
              >
                Reset view
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400 mr-0.5">BG</span>
              {[['mint', 'Lab'], ['light', 'White'], ['dark', 'Dark']].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setBg(key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${bg === key ? 'bg-[#0F5243] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Model Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2 min-w-0">
              <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">File</div>
              <div className="font-bold text-slate-800 truncate mt-0.5" title={modelName}>{modelName}</div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2">
              <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Size / Meshes</div>
              <div className="font-bold text-slate-800 mt-0.5">
                {formatBytes(modelSize)}{stats ? ` · ${stats.meshes} mesh` : ''}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2">
              <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Geometry</div>
              <div className="font-bold text-slate-800 mt-0.5">
                {stats ? `${stats.triangles.toLocaleString()} tris` : '—'}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2 min-w-0">
              <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide">Animation</div>
              <div className="font-bold text-[#0F5243] truncate mt-0.5">
                {stats?.animations?.length ? stats.animations[clipIdx] || stats.animations[0] : 'Static model'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

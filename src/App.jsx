import { useCallback, useEffect, useRef, useState } from 'react';
import bodyMarkup from './legacy/body.html?raw';
import { initPortalApp } from './legacy/app.js';
import { init3DEngine } from './legacy/engine3d.js';
import { createGlbViewer } from './lib/glbViewer.js';
import GlbSandbox from './components/GlbSandbox.jsx';

const HEART_GLB_URL = './models/VibhillionAI-Heart-Cardiac-Motion.glb';

function App() {
  const mountRef = useRef(null);
  const heartViewerRef = useRef(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);

  const handleCloseSandbox = useCallback(() => {
    setSandboxOpen(false);
  }, []);

  useEffect(() => {
    const mountNode = mountRef.current;
    if (!mountNode) return undefined;

    let cancelled = false;
    let heartLoaded = false;
    let heartPlaying = true;
    let heartAutoRotate = true;

    const ACTIVE_CLS = 'px-3 py-1.5 rounded-xl bg-[#0F5243] text-white text-[11.5px] font-bold cursor-pointer transition-all';
    const NORM_CLS = 'px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#0F5243] text-slate-700 text-[11.5px] font-bold cursor-pointer transition-all';
    const ORANGE_CLS = 'px-3 py-1.5 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-[11.5px] font-bold cursor-pointer shadow-xs transition-all';

    const renderHeartControls = () => {
      const partsBar = document.getElementById('pfParts');
      if (!partsBar) return;
      partsBar.innerHTML = '';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = heartPlaying ? ACTIVE_CLS : NORM_CLS;
      playBtn.textContent = heartPlaying ? 'Pause heartbeat' : 'Play heartbeat';
      playBtn.onclick = () => {
        heartPlaying = !heartPlaying;
        heartViewerRef.current?.setPlaying(heartPlaying);
        playBtn.className = heartPlaying ? ACTIVE_CLS : NORM_CLS;
        playBtn.textContent = heartPlaying ? 'Pause heartbeat' : 'Play heartbeat';
      };

      const spinBtn = document.createElement('button');
      spinBtn.type = 'button';
      spinBtn.className = heartAutoRotate ? ACTIVE_CLS : NORM_CLS;
      spinBtn.textContent = heartAutoRotate ? 'Pause spin' : 'Auto spin';
      spinBtn.onclick = () => {
        heartAutoRotate = !heartAutoRotate;
        heartViewerRef.current?.setAutoRotate(heartAutoRotate);
        spinBtn.className = heartAutoRotate ? ACTIVE_CLS : NORM_CLS;
        spinBtn.textContent = heartAutoRotate ? 'Pause spin' : 'Auto spin';
      };

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = NORM_CLS;
      resetBtn.textContent = 'Reset view';
      resetBtn.onclick = () => heartViewerRef.current?.resetCamera();

      const sandboxBtn = document.createElement('button');
      sandboxBtn.type = 'button';
      sandboxBtn.className = ORANGE_CLS;
      sandboxBtn.textContent = 'Open GLB Sandbox';
      sandboxBtn.onclick = () => setSandboxOpen(true);

      partsBar.append(playBtn, spinBtn, resetBtn, sandboxBtn);
    };

    const mountPfHeartGlb = () => {
      const stage = document.getElementById('pfHeartGlbStage');
      const fallback = document.getElementById('pfFallback');
      const infoName = document.getElementById('pfInfoName');
      const infoDesc = document.getElementById('pfInfoDesc');
      if (!stage) return;

      stage.classList.remove('hidden');
      if (infoName) infoName.textContent = '3D Human Heart · Cardiac Motion (72 BPM)';
      if (infoDesc) infoDesc.textContent = 'Drag to rotate, scroll to zoom, or open the local GLB Sandbox to load any .glb file.';
      renderHeartControls();

      if (!heartViewerRef.current) {
        const viewer = createGlbViewer(stage, {
          autoRotate: heartAutoRotate,
          background: 'mint',
          onLoaded: () => {
            if (cancelled) return;
            heartLoaded = true;
            if (fallback) fallback.style.display = 'none';
          },
          onError: (err) => {
            if (cancelled) return;
            console.warn('Heart GLB failed to load, falling back to built-in 3D cell:', err);
            stage.classList.add('hidden');
            if (window.VSL3D) {
              window.VSL3D.mount({
                stage: document.getElementById('pfStageWrap'),
                fallback,
                infoName,
                infoDesc,
                partsBar: document.getElementById('pfParts'),
                key: 'bio',
                preset: null,
                compact: false,
              });
            }
          },
        });
        heartViewerRef.current = viewer;
        viewer.loadUrl(HEART_GLB_URL).catch(() => {});
      } else {
        if (heartLoaded && fallback) fallback.style.display = 'none';
        heartViewerRef.current.setPlaying(heartPlaying);
        heartViewerRef.current.setAutoRotate(heartAutoRotate);
        heartViewerRef.current.resize();
      }
    };

    const hidePfHeartGlb = () => {
      const stage = document.getElementById('pfHeartGlbStage');
      if (stage) stage.classList.add('hidden');
      heartViewerRef.current?.setPlaying(false);
    };

    window.openGlbSandbox = () => setSandboxOpen(true);
    window.mountPfHeartGlb = mountPfHeartGlb;
    window.hidePfHeartGlb = hidePfHeartGlb;

    mountNode.innerHTML = bodyMarkup;
    initPortalApp();
    init3DEngine(() => cancelled);

    return () => {
      cancelled = true;
      window.__vslCleanup?.();
      window.VSL3D?.destroy?.();
      if (heartViewerRef.current) {
        heartViewerRef.current.dispose();
        heartViewerRef.current = null;
      }
      delete window.openGlbSandbox;
      delete window.mountPfHeartGlb;
      delete window.hidePfHeartGlb;
      mountNode.replaceChildren();
    };
  }, []);

  return (
    <>
      <div ref={mountRef} />
      <GlbSandbox isOpen={sandboxOpen} onClose={handleCloseSandbox} />
    </>
  );
}

export default App;

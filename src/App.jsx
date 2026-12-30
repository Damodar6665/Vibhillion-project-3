import { useCallback, useEffect, useRef, useState } from 'react';
import bodyMarkup from './legacy/body.html?raw';
import { initPortalApp } from './legacy/app.js';
import { init3DEngine } from './legacy/engine3d.js';
import { createGlbViewer } from './lib/glbViewer.js';
import GlbSandbox from './components/GlbSandbox.jsx';
import ScienceGuidePage from './components/ScienceGuidePage.jsx';
import SchoolBrandingGuidePage from './components/SchoolBrandingGuidePage.jsx';

const HEART_GLB_URL = './models/VibhillionAI-Heart-Cardiac-Motion.glb';

function App() {
  const mountRef = useRef(null);
  const heartViewerRef = useRef(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(() => window.location.hash === '#how-it-works');
  const [brandingGuideOpen, setBrandingGuideOpen] = useState(() => window.location.hash === '#school-branding-guide');

  const handleCloseSandbox = useCallback(() => {
    setSandboxOpen(false);
  }, []);

  const handleBackFromGuide = useCallback(() => {
    setGuideOpen(false);
    setBrandingGuideOpen(false);
    if (window.location.hash === '#how-it-works' || window.location.hash === '#school-branding-guide') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
    setTimeout(() => {
      window.mountActive3DView?.();
    }, 50);
  }, []);

  const handleOpenDemoFromGuide = useCallback(() => {
    setGuideOpen(false);
    setBrandingGuideOpen(false);
    if (window.location.hash === '#how-it-works' || window.location.hash === '#school-branding-guide') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setTimeout(() => {
      window.openPortalDemo?.('Home');
    }, 30);
  }, []);

  const handleOpenSetupFromGuide = useCallback(() => {
    setBrandingGuideOpen(false);
    if (window.location.hash === '#school-branding-guide') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setTimeout(() => {
      window.openPortalDemo?.('Settings');
    }, 30);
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

      partsBar.append(playBtn, spinBtn, resetBtn);
    };

    const mountPfHeartGlb = () => {
      const stage = document.getElementById('pfHeartGlbStage');
      const fallback = document.getElementById('pfFallback');
      const infoName = document.getElementById('pfInfoName');
      const infoDesc = document.getElementById('pfInfoDesc');
      if (!stage) return;

      stage.classList.remove('hidden');
      if (infoName) infoName.textContent = '3D Human Heart · Cardiac Motion (72 BPM)';
      if (infoDesc) infoDesc.textContent = 'Drag to rotate and scroll or pinch to zoom.';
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
    window.openScienceGuidePage = () => {
      setBrandingGuideOpen(false);
      setGuideOpen(true);
      if (window.location.hash !== '#how-it-works') {
        window.history.pushState(null, '', '#how-it-works');
      }
      window.scrollTo(0, 0);
    };
    window.openSchoolBrandingGuidePage = () => {
      setGuideOpen(false);
      setBrandingGuideOpen(true);
      if (window.location.hash !== '#school-branding-guide') {
        window.history.pushState(null, '', '#school-branding-guide');
      }
      window.scrollTo(0, 0);
    };
    window.mountPfHeartGlb = mountPfHeartGlb;
    window.hidePfHeartGlb = hidePfHeartGlb;

    const onGuideHashChange = () => {
      setGuideOpen(window.location.hash === '#how-it-works');
      setBrandingGuideOpen(window.location.hash === '#school-branding-guide');
    };
    window.addEventListener('hashchange', onGuideHashChange);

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
      window.removeEventListener('hashchange', onGuideHashChange);
      delete window.openGlbSandbox;
      delete window.openScienceGuidePage;
      delete window.openSchoolBrandingGuidePage;
      delete window.mountPfHeartGlb;
      delete window.hidePfHeartGlb;
      mountNode.replaceChildren();
    };
  }, []);

  const anyGuideOpen = guideOpen || brandingGuideOpen;

  return (
    <>
      <div ref={mountRef} className={anyGuideOpen ? 'hidden' : ''} />
      <ScienceGuidePage
        isOpen={guideOpen}
        onBack={handleBackFromGuide}
        onOpenDemo={handleOpenDemoFromGuide}
      />
      <SchoolBrandingGuidePage
        isOpen={brandingGuideOpen}
        onBack={handleBackFromGuide}
        onOpenDemo={handleOpenDemoFromGuide}
        onOpenSetup={handleOpenSetupFromGuide}
      />
      <GlbSandbox isOpen={sandboxOpen} onClose={handleCloseSandbox} />
    </>
  );
}

export default App;

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const BG_STYLES = {
  mint: null, // transparent so stage-bg CSS gradient shows through
  light: 0xf8fafc,
  dark: 0x0b201c,
};

function disposeObjectTree(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (!mat) return;
        for (const key of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) {
          if (mat[key] && typeof mat[key].dispose === 'function') {
            mat[key].dispose();
          }
        }
        mat.dispose();
      });
    }
  });
}

function collectModelStats(root, animations) {
  let meshes = 0;
  let triangles = 0;
  let vertices = 0;
  root.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      meshes += 1;
      const pos = obj.geometry.attributes?.position;
      if (pos) vertices += pos.count;
      if (obj.geometry.index) {
        triangles += Math.round(obj.geometry.index.count / 3);
      } else if (pos) {
        triangles += Math.round(pos.count / 3);
      }
    }
  });
  return {
    meshes,
    vertices,
    triangles,
    animations: animations.map((clip, i) => clip.name || `Animation ${i + 1}`),
  };
}

export function createGlbViewer(container, options = {}) {
  const {
    autoRotate = true,
    background = 'mint',
    onLoaded = null,
    onError = null,
    onProgress = null,
  } = options;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.cursor = 'grab';
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const applyBackground = (mode) => {
    const color = BG_STYLES[mode];
    if (color === null || color === undefined) {
      scene.background = null;
      renderer.setClearColor(0x000000, 0);
    } else {
      scene.background = new THREE.Color(color);
      renderer.setClearColor(color, 1);
    }
  };
  applyBackground(background);

  // Studio lighting balanced for anatomical / science GLB models
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8fd2c0, 0.9));
  const keyLight = new THREE.DirectionalLight(0xfff5ec, 1.4);
  keyLight.position.set(4, 6, 6);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xcffafe, 0.7);
  fillLight.position.set(-5, 2, -3);
  scene.add(fillLight);
  const rimLight = new THREE.DirectionalLight(0xffb48f, 0.55);
  rimLight.position.set(0, -4, -6);
  scene.add(rimLight);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 500);
  camera.position.set(0, 0.25, 3.6);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.autoRotate = Boolean(autoRotate);
  controls.autoRotateSpeed = 1.4;
  controls.minDistance = 0.8;
  controls.maxDistance = 12;

  const loader = new GLTFLoader();
  let modelRoot = null;
  let mixer = null;
  let clips = [];
  let activeAction = null;
  let isPlaying = true;
  let speed = 1;
  let isWireframe = false;
  let loadToken = 0;
  let disposed = false;
  let rafId = null;

  let defaultCamPos = new THREE.Vector3(0, 0.25, 3.6);
  let defaultTarget = new THREE.Vector3(0, 0, 0);

  const fitModel = (obj) => {
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.2 / maxDim;

    obj.scale.setScalar(scale);
    obj.position.sub(center.multiplyScalar(scale));

    const fittedBox = new THREE.Box3().setFromObject(obj);
    const fittedSize = fittedBox.getSize(new THREE.Vector3());
    const sphereRadius = Math.max(fittedSize.x, fittedSize.y, fittedSize.z) * 0.5;
    const fovRad = (camera.fov * Math.PI) / 180;
    const dist = Math.max(2.0, (sphereRadius / Math.sin(fovRad / 2)) * 1.18);

    defaultTarget.set(0, 0, 0);
    defaultCamPos.set(0, fittedSize.y * 0.08, dist);
    controls.target.copy(defaultTarget);
    camera.position.copy(defaultCamPos);
    controls.minDistance = Math.max(0.5, dist * 0.35);
    controls.maxDistance = dist * 4.0;
    controls.update();
  };

  const resize = () => {
    if (disposed) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  const applyWireframe = (on) => {
    isWireframe = Boolean(on);
    if (!modelRoot) return;
    modelRoot.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if ('wireframe' in m) m.wireframe = isWireframe;
        });
      }
    });
  };

  const playClipIndex = (index) => {
    if (!mixer || !clips.length) return;
    const idx = Math.max(0, Math.min(index, clips.length - 1));
    const clip = clips[idx];
    if (activeAction) activeAction.stop();
    activeAction = mixer.clipAction(clip);
    activeAction.reset();
    activeAction.setEffectiveTimeScale(speed);
    activeAction.paused = !isPlaying;
    activeAction.play();
  };

  const loadUrl = (url) => {
    const token = ++loadToken;
    return new Promise((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          if (disposed || token !== loadToken) {
            disposeObjectTree(gltf.scene);
            resolve(null);
            return;
          }
          if (mixer) {
            mixer.stopAllAction();
            mixer = null;
          }
          if (modelRoot) {
            scene.remove(modelRoot);
            disposeObjectTree(modelRoot);
            modelRoot = null;
          }
          activeAction = null;
          modelRoot = gltf.scene;
          clips = gltf.animations || [];

          fitModel(modelRoot);
          scene.add(modelRoot);
          if (isWireframe) applyWireframe(true);

          if (clips.length > 0) {
            mixer = new THREE.AnimationMixer(modelRoot);
            playClipIndex(0);
          }

          resize();
          const stats = collectModelStats(modelRoot, clips);
          if (onLoaded) onLoaded(stats);
          resolve(stats);
        },
        (evt) => {
          if (disposed || token !== loadToken) return;
          if (onProgress && evt && evt.total) {
            onProgress(Math.round((evt.loaded / evt.total) * 100));
          }
        },
        (err) => {
          if (disposed || token !== loadToken) return;
          if (onError) onError(err);
          reject(err);
        }
      );
    });
  };

  const clock = new THREE.Clock();
  const animate = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (mixer && isPlaying) mixer.update(dt);
    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  return {
    loadUrl,
    resize,
    resetCamera() {
      camera.position.copy(defaultCamPos);
      controls.target.copy(defaultTarget);
      controls.update();
    },
    setAutoRotate(on) {
      controls.autoRotate = Boolean(on);
    },
    setPlaying(on) {
      isPlaying = Boolean(on);
      if (activeAction) activeAction.paused = !isPlaying;
    },
    setSpeed(val) {
      speed = Number(val) || 1;
      if (activeAction) activeAction.setEffectiveTimeScale(speed);
    },
    setClip(idx) {
      playClipIndex(idx);
    },
    setWireframe: applyWireframe,
    setBackground: applyBackground,
    dispose() {
      disposed = true;
      loadToken += 1;
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      if (mixer) mixer.stopAllAction();
      if (modelRoot) {
        scene.remove(modelRoot);
        disposeObjectTree(modelRoot);
      }
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement) {
        renderer.domElement.remove();
      }
    },
  };
}

import * as THREE from 'three';

export async function init3DEngine(isCancelled = () => false) {
  if (window.VSL3D || isCancelled()) return;
  try {

      /* Shared helpers & color harmony (#0F5243 emerald, #1AA6A0 teal, #FF5E1A orange, #12304F slate) */
      const V = (x, y, z) => new THREE.Vector3(x, y, z);
      const makeCutPlane = () => new THREE.Plane(new THREE.Vector3(0, 0, -1), 100);
      const makeMat = (cut, c, x = {}) => new THREE.MeshStandardMaterial(Object.assign({
        color: c, roughness: 0.42, metalness: 0.06, clippingPlanes: [cut], side: THREE.DoubleSide
      }, x));
      const glow = (ms, on, c) => ms.forEach(m => {
        m.material.emissive.setHex(on ? (c || 0xff925c) : 0);
        m.material.emissiveIntensity = on ? 0.58 : 0;
      });

      const addLights = (scene) => {
        scene.add(new THREE.HemisphereLight(0xffffff, 0x9fd8c8, 1.1));
        const key = new THREE.DirectionalLight(0xfff4ea, 1.45);
        key.position.set(4, 5, 6);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xff5e1a, 0.45);
        rim.position.set(-5, -2, -4);
        scene.add(rim);
      };

      /* ---------- Model Builders (exact 5 models from Vibhi Smart Lab folder) ---------- */
      function buildBio(cut) {
        const M = (c, x) => makeMat(cut, c, x);
        const g = new THREE.Group(), parts = {};
        const reg = (id, name, desc, ms) => { parts[id] = { name, desc, ms }; ms.forEach(m => g.add(m)); };
        reg('membrane', 'Cell membrane', 'Thin flexible boundary. It controls what enters and leaves the cell.',
          [new THREE.Mesh(new THREE.SphereGeometry(2.4, 56, 40), M(0x1aa6a0, { transparent: true, opacity: 0.24, depthWrite: false, roughness: 0.2 }))]);
        const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.85, 44, 30), M(0x0f5243));
        nuc.position.set(0.35, 0.25, 0);
        const nl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 28, 20), M(0xff5e1a));
        nl.position.set(0.55, 0.4, 0.55);
        reg('nucleus', 'Nucleus', 'Control centre. Holds the DNA and directs all cell activities.', [nuc, nl]);
        const mi = [[-1.35,0.9,0.5,0.6],[1.5,-0.6,0.6,-0.5],[-0.4,-1.3,0.7,1],[1.3,1.05,-0.5,-1.1],[-1.2,-0.2,-1.1,0.4]].map(([x,y,z,r]) => {
          const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.5, 8, 16), M(0xff5e1a, { roughness: 0.34 }));
          m.position.set(x, y, z); m.rotation.set(r, r * 0.7, r * 1.3); return m;
        });
        reg('mito', 'Mitochondria', 'Powerhouse of the cell. Releases energy (ATP) from food.', mi);
        const er = [0,1,2,3].map(i => {
          const t = new THREE.Mesh(new THREE.TorusGeometry(1.15 + i * 0.06, 0.07, 12, 56, Math.PI * 1.5), M(0x45c4b8));
          t.position.copy(nuc.position); t.rotation.set(0.6 + i * 0.35, i * 0.5, i * 0.9); return t;
        });
        reg('er', 'Endoplasmic reticulum', 'Folded membranes that make and carry proteins.', er);
        const go = [0,1,2,3].map(i => {
          const d = new THREE.Mesh(new THREE.TorusGeometry(0.36 - i * 0.02, 0.07, 10, 32), M(0xffa96b));
          d.position.set(-1, -0.9 + i * 0.17, 0.9); d.rotation.x = Math.PI / 2 + 0.25; return d;
        });
        reg('golgi', 'Golgi body', 'Packs and sends out proteins, like the cell post office.', go);
        const va = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 20), M(0xcdeee6, { transparent: true, opacity: 0.85, roughness: 0.15 }));
        va.position.set(1.15, 0.9, 0.9);
        reg('vacuole', 'Vacuole', 'Storage bag for water, food and waste.', [va]);
        const ly = [[0.2,-1.55,-0.2],[-1.7,0.2,0.6],[0.4,1.6,-0.9]].map(p => {
          const l = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), M(0x12304f));
          l.position.set(...p); return l;
        });
        reg('lyso', 'Lysosomes', 'Small bags of enzymes that digest waste and old parts.', ly);
        const rm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6), M(0x0b2b26), 80);
        const o = new THREE.Object3D();
        for (let i = 0; i < 80; i++) {
          const u = ((i * 0.618) % 1) * 2 - 1, th = i * 2.399, r = 1.9 * Math.cbrt(((i * 0.37) % 1) * 0.85 + 0.15) + 0.2, s = Math.sqrt(1 - u * u);
          o.position.set(r * s * Math.cos(th), r * u, r * s * Math.sin(th)); o.updateMatrix(); rm.setMatrixAt(i, o.matrix);
        }
        g.add(rm);
        return { group: g, dist: 6.9, rx: 0.15, ry: 0.35, parts, name: 'Animal cell · Biology', desc: 'Tap a part below to highlight it, or cut the cell open.' };
      }

      function buildChem(cut) {
        const M = (c, x) => makeMat(cut, c, x);
        const g = new THREE.Group(), mg = new THREE.Group(); g.add(mg);
        const AT = { O: { c: 0xff5e1a, r: 0.54 }, H: { c: 0xffffff, r: 0.31 }, C: { c: 0x12304f, r: 0.52 } };
        const MOL = {
          water: { n: 'Water (H₂O)', d: 'Bent shape, bond angle 104.5°. Orange is oxygen, white is hydrogen.', atoms: [['O',0,0.45,0],['H',1.186,-0.47,0],['H',-1.186,-0.47,0]], bonds: [[0,1,1],[0,2,1]] },
          methane: { n: 'Methane (CH₄)', d: 'Tetrahedral shape, bond angle 109.5°. Dark blue is carbon, white is hydrogen.', atoms: [['C',0,0,0],['H',0.9,0.9,0.9],['H',0.9,-0.9,-0.9],['H',-0.9,0.9,-0.9],['H',-0.9,-0.9,0.9]], bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]] },
          co2: { n: 'Carbon dioxide (CO₂)', d: 'Linear shape, bond angle 180°. Double bonds connect carbon and oxygen.', atoms: [['O',-1.7,0,0],['C',0,0,0],['O',1.7,0,0]], bonds: [[0,1,2],[1,2,2]] }
        };
        const bm = M(0xb9d8cf, { roughness: 0.38 });
        const bond = (a, b, r) => {
          const d = b.clone().sub(a), len = d.length();
          const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 16), bm);
          m.position.copy(a).add(b).multiplyScalar(0.5);
          m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
          return m;
        };
        const draw = (molName, space) => {
          while (mg.children.length) mg.remove(mg.children[0]);
          const m = MOL[molName] || MOL.water;
          const pos = m.atoms.map(a => V(a[1], a[2], a[3]));
          m.atoms.forEach((a, i) => {
            const t = AT[a[0]];
            const s = new THREE.Mesh(new THREE.SphereGeometry(t.r * (space ? 1.85 : 1), 32, 24), M(t.c, { roughness: 0.28 }));
            s.position.copy(pos[i]); mg.add(s);
          });
          if (!space) m.bonds.forEach(([i, j, o]) => {
            if (o === 1) mg.add(bond(pos[i], pos[j], 0.1));
            else [-0.14, 0.14].forEach(off => mg.add(bond(pos[i].clone().add(V(0, 0, off)), pos[j].clone().add(V(0, 0, off)), 0.065)));
          });
          return m;
        };
        draw('water', false);
        return { group: g, draw, dist: 6.2, rx: 0.2, ry: 0.4, name: 'Water (H₂O)', desc: 'Pick a molecule or switch to space-fill view.' };
      }

      function buildPhys(cut) {
        const M = (c, x) => makeMat(cut, c, x);
        const g = new THREE.Group(), s = 0.45, v = 10, gr = 9.8, x0 = -2.4, gy = -1.2;
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), M(0xd5efe7, { roughness: 0.9 }));
        floor.rotation.x = -Math.PI / 2; floor.position.y = gy - 0.01; g.add(floor);
        const grid = new THREE.GridHelper(9, 18, 0x0f5243, 0xb5ddd2);
        grid.position.y = gy; g.add(grid);
        const base = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 14), M(0x12304f));
        base.position.set(x0, gy + 0.05, 0); g.add(base);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 16), M(0x12304f));
        g.add(barrel);
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 16), M(0xff5e1a));
        ball.position.set(x0, gy + 0.14, 0); g.add(ball);
        const COL = { 30: 0x1aa6a0, 45: 0xff5e1a, 60: 0x12304f };
        let shots = [], act = null;
        const plotTrail = (deg, instant = false) => {
          const th = deg * Math.PI / 180, T = 2 * v * Math.sin(th) / gr, R = v * v * Math.sin(2 * th) / gr, H = v * v * Math.pow(Math.sin(th), 2) / (2 * gr);
          const pos = new Float32Array(600), geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: COL[deg], size: instant ? 0.11 : 0.09, sizeAttenuation: true }));
          pts.frustumCulled = false; g.add(pts); shots.push(pts);
          barrel.rotation.z = -(Math.PI / 2 - th);
          barrel.position.set(x0 + Math.cos(th) * 0.3, gy + 0.05 + Math.sin(th) * 0.3, 0);
          ball.material.color.setHex(COL[deg]);
          if (instant) {
            const count = 90;
            for (let i = 0; i < count; i++) {
              const t = (i / (count - 1)) * T;
              const x = x0 + v * Math.cos(th) * t * s;
              const y = Math.max(gy + 0.14, gy + 0.14 + (v * Math.sin(th) * t - 0.5 * gr * t * t) * s);
              pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = 0;
            }
            geo.setDrawRange(0, count); geo.attributes.position.needsUpdate = true;
            const tm = T * 0.45;
            ball.position.set(x0 + v * Math.cos(th) * tm * s, gy + 0.14 + (v * Math.sin(th) * tm - 0.5 * gr * tm * tm) * s, 0);
            act = null;
          } else {
            geo.setDrawRange(0, 0);
            act = { th, T, t: 0, n: 0, pos, geo };
          }
          return { R, H, T };
        };
        const clear = () => { shots.forEach(p => { g.remove(p); p.geometry.dispose(); }); shots = []; act = null; ball.position.set(x0, gy + 0.14, 0); };
        const tick = (dt) => {
          if (!act) return;
          act.t = Math.min(act.T, act.t + dt * 0.85);
          const t = act.t, x = x0 + v * Math.cos(act.th) * t * s, y = Math.max(gy + 0.14, gy + 0.14 + (v * Math.sin(act.th) * t - 0.5 * gr * t * t) * s);
          ball.position.set(x, y, 0);
          if (act.n < 199) {
            act.pos[act.n * 3] = x; act.pos[act.n * 3 + 1] = y; act.pos[act.n * 3 + 2] = 0;
            act.n++; act.geo.setDrawRange(0, act.n); act.geo.attributes.position.needsUpdate = true;
          }
          if (act.t >= act.T) act = null;
        };
        return { group: g, dist: 7.8, wide: true, rx: 0.32, ry: -0.22, auto: false, plotTrail, clear, tick, name: 'Projectile motion · Physics', desc: 'Pick a launch angle. Trails stay so you can compare.' };
      }

      function buildGeo(cut) {
        const M = (c, x) => makeMat(cut, c, x);
        const g = new THREE.Group(), tilt = new THREE.Group(), sp = new THREE.Group(), R = 2, D2R = Math.PI / 180;
        g.add(tilt); tilt.add(sp); tilt.rotation.z = -0.41;
        sp.add(new THREE.Mesh(new THREE.SphereGeometry(R, 56, 40), M(0x2aa89c, { roughness: 0.5 })));
        const lm = new THREE.LineBasicMaterial({ color: 0xdff5ec, transparent: true, opacity: 0.55 });
        [-60,-30,30,60].forEach(la => {
          const p = [], r = R * 1.004 * Math.cos(la * D2R), y = R * 1.004 * Math.sin(la * D2R);
          for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2; p.push(V(r * Math.cos(t), y, r * Math.sin(t))); }
          sp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), lm));
        });
        for (let lo = 0; lo < 180; lo += 30) {
          const p = [];
          for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2; p.push(V(R * 1.004 * Math.cos(t), R * 1.004 * Math.sin(t), 0).applyAxisAngle(V(0, 1, 0), lo * D2R)); }
          sp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), lm));
        }
        const ring = (r, y, col, rx, ry) => {
          const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 12, 80), M(col));
          m.position.y = y; m.rotation.x = rx; m.rotation.y = ry; sp.add(m); return m;
        };
        const eq = ring(R * 1.006, 0, 0xff5e1a, Math.PI / 2, 0);
        const ca = ring(R * 1.006 * Math.cos(23.5 * D2R), R * Math.sin(23.5 * D2R), 0x12304f, Math.PI / 2, 0);
        const cp = ring(R * 1.006 * Math.cos(23.5 * D2R), -R * Math.sin(23.5 * D2R), 0xffe3cc, Math.PI / 2, 0);
        const pm = ring(R * 1.006, 0, 0xffffff, 0, Math.PI / 2);
        const la = 20 * D2R, lo = 78 * D2R;
        const ind = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), M(0xff5e1a));
        ind.position.set(R * 1.03 * Math.cos(la) * Math.sin(lo), R * 1.03 * Math.sin(la), R * 1.03 * Math.cos(la) * Math.cos(lo));
        sp.add(ind);
        tilt.add(new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 5.4, 12), M(0x12304f)));
        const INF = {
          eq: { n: 'Equator, 0° latitude', d: 'Divides Earth into the Northern and Southern Hemispheres.', ms: [eq] },
          ca: { n: 'Tropic of Cancer, 23.5°N', d: 'Northernmost line where the Sun can be overhead. Passes through 8 Indian states.', ms: [ca] },
          cp: { n: 'Tropic of Capricorn, 23.5°S', d: 'Southernmost line where the Sun can be overhead, around 22 December.', ms: [cp] },
          pm: { n: 'Prime meridian, 0° longitude', d: 'Passes through Greenwich, London. Divides East and West.', ms: [pm] },
          in: { n: 'India', d: 'Lies between 8°4′N–37°6′N and 68°7′E–97°25′E.', ms: [ind] }
        };
        return { group: g, tilt, spin: sp, INF, dist: 6.9, rx: 0.15, ry: -0.9, name: 'Globe · Geography', desc: 'Tap a line or India below to highlight it.' };
      }

      function buildMath(cut) {
        const M = (c, x) => makeMat(cut, c, x);
        const g = new THREE.Group(), holder = new THREE.Group(); g.add(holder);
        const SH = {
          cube: { n: 'Cube', t: 'Volume = a³. Surface area = 6a². 6 faces, 12 edges, 8 vertices.', geo: () => new THREE.BoxGeometry(2, 2, 2) },
          cyl:  { n: 'Cylinder', t: 'Volume = πr²h. Curved area = 2πrh. 2 flat faces, 1 curved face.', geo: () => new THREE.CylinderGeometry(1, 1, 2.2, 44) },
          cone: { n: 'Cone', t: 'Volume = ⅓πr²h. Curved area = πrl. 1 flat face, 1 curved face, 1 vertex.', geo: () => new THREE.ConeGeometry(1.15, 2.45, 44) },
          sph:  { n: 'Sphere', t: 'Volume = 4⁄3πr³. Surface area = 4πr². 1 curved face, no edges.', geo: () => new THREE.SphereGeometry(1.3, 44, 30) },
          pyr:  { n: 'Square pyramid', t: 'Volume = ⅓ × base area × height. 5 faces, 8 edges, 5 vertices.', geo: () => { const x = new THREE.ConeGeometry(1.55, 2.45, 4); x.rotateY(Math.PI / 4); return x; } }
        };
        const draw = (id, wire) => {
          while (holder.children.length) holder.remove(holder.children[0]);
          const s = SH[id] || SH.cube, geo = s.geo();
          holder.add(new THREE.Mesh(geo, M(0x0f7f6a, { roughness: 0.38, wireframe: wire, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
          if (!wire && id !== 'sph' && id !== 'cyl' && id !== 'cone') {
            holder.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0b2b26 })));
          }
          holder.rotation.set(0.38, 0.55, 0);
          return s;
        };
        draw('cube', false);
        return { group: g, draw, dist: 6.2, rx: 0.1, ry: 0.1, name: 'Solids · Math Lab', desc: 'Pick a solid shape or switch to wireframe.' };
      }

      /* ---------- 1) Render 15 crisp real 3D PNG preview images once using one offscreen renderer ---------- */
      function generateSnapshots() {
        try {
          const W = 280, H = 220;
          const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
          r.setPixelRatio(1);
          r.setSize(W, H, false);
          r.localClippingEnabled = true;
          const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 100);
          const snap = (scene, group, rx, ry, dist) => {
            group.rotation.set(rx, ry, 0);
            cam.position.set(0, 0.25, dist);
            cam.lookAt(0, 0, 0);
            r.render(scene, cam);
            return r.domElement.toDataURL('image/png');
          };

          // Biology (3 views)
          {
            const sc = new THREE.Scene(), cut = makeCutPlane(); addLights(sc);
            const b = buildBio(cut); sc.add(b.group);
            const img0 = snap(sc, b.group, 0.18, 0.4, 6.9);
            cut.constant = 0;
            const img1 = snap(sc, b.group, 0.12, -0.35, 6.5);
            glow(b.parts.mito.ms, true, 0xff5e1a);
            glow(b.parts.nucleus.ms, true, 0x1aa6a0);
            const img2 = snap(sc, b.group, 0.35, 0.9, 5.4);
            window.SNAPSHOTS.bio = [img0, img1, img2];
          }
          // Chemistry (3 molecules)
          {
            const sc = new THREE.Scene(), cut = makeCutPlane(); addLights(sc);
            const c = buildChem(cut); sc.add(c.group);
            c.draw('water', false);
            const img0 = snap(sc, c.group, 0.18, 0.42, 5.0);
            c.draw('methane', false);
            const img1 = snap(sc, c.group, 0.32, 0.65, 5.2);
            c.draw('co2', true);
            const img2 = snap(sc, c.group, 0.18, 0.42, 6.4);
            window.SNAPSHOTS.chem = [img0, img1, img2];
          }
          // Physics (3 projectile views)
          {
            const sc = new THREE.Scene(), cut = makeCutPlane(); addLights(sc);
            const p = buildPhys(cut); sc.add(p.group);
            p.plotTrail(45, true);
            const img0 = snap(sc, p.group, 0.25, -0.25, 7.6);
            p.clear(); p.plotTrail(30, true); p.plotTrail(60, true);
            const img1 = snap(sc, p.group, 0.25, -0.25, 7.8);
            p.plotTrail(45, true);
            const img2 = snap(sc, p.group, 0.62, -0.5, 8.2);
            window.SNAPSHOTS.phys = [img0, img1, img2];
          }
          // Math Lab (3 solids)
          {
            const sc = new THREE.Scene(), cut = makeCutPlane(); addLights(sc);
            const m = buildMath(cut); sc.add(m.group);
            m.draw('cube', false);
            const img0 = snap(sc, m.group, 0.1, 0.1, 5.3);
            m.draw('cone', false);
            const img1 = snap(sc, m.group, 0.1, 0.2, 5.7);
            m.draw('pyr', true);
            const img2 = snap(sc, m.group, 0.1, 0.4, 5.7);
            window.SNAPSHOTS.math = [img0, img1, img2];
          }
          // Geography (3 globe views)
          {
            const sc = new THREE.Scene(), cut = makeCutPlane(); addLights(sc);
            const geo = buildGeo(cut); sc.add(geo.group);
            const img0 = snap(sc, geo.group, 0.12, -0.5, 6.9);
            geo.spin.rotation.y = -78 * Math.PI / 180;
            geo.INF.in.ms[0].scale.setScalar(2.1);
            glow(geo.INF.ca.ms, true, 0x12304f);
            const img1 = snap(sc, geo.group, 0.2, 0.0, 6.4);
            glow(geo.INF.ca.ms, false);
            geo.INF.in.ms[0].scale.setScalar(1);
            geo.tilt.rotation.z = 0;
            const img2 = snap(sc, geo.group, 0.55, 0.3, 6.9);
            window.SNAPSHOTS.geo = [img0, img1, img2];
          }

          r.dispose();
          if (r.forceContextLoss) r.forceContextLoss();
          window.hydrateSnapshotSlots();
        } catch (err) {
          console.warn('3D snapshot skip:', err);
        }
      }

      /* ---------- 2) Single reusable live interactive WebGL viewer ---------- */
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.localClippingEnabled = true;

      const scene = new THREE.Scene();
      addLights(scene);
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      const root = new THREE.Group();
      scene.add(root);
      const cut = makeCutPlane();

      let cur = null, curStage = null, curFallback = null, auto = true, dist = 7.2, fit = 1, ro = null, firstFrame = true;
      let sbBtn = null;

      const resize = () => {
        if (!curStage) return;
        const w = curStage.clientWidth, h = curStage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        fit = cur && cur.wide ? Math.max(1, 1.35 / camera.aspect) : 1;
      };

      const stopSpin = () => { auto = false; if (sbBtn) sbBtn.textContent = 'Auto spin'; };

      /* Pointer drag & pinch zoom */
      let lx = 0, ly = 0, pinch = 0;
      const pts = new Map(), el = renderer.domElement;
      el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); lx = e.clientX; ly = e.clientY; stopSpin(); });
      el.addEventListener('pointermove', e => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size === 2) {
          const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (pinch) dist = Math.min(11, Math.max(3.8, dist * pinch / d));
          pinch = d; return;
        }
        root.rotation.y += (e.clientX - lx) * 0.008;
        root.rotation.x = Math.max(-1.3, Math.min(1.3, root.rotation.x + (e.clientY - ly) * 0.008));
        lx = e.clientX; ly = e.clientY;
      });
      const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      el.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(11, Math.max(3.8, dist + e.deltaY * 0.005)); }, { passive: false });

      const addCtrlBtn = (bar, label, cls, fn) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.className = cls || 'px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#FF5E1A] text-slate-700 text-[11.5px] font-bold cursor-pointer transition-all';
        b.onclick = () => fn(b);
        bar.appendChild(b);
        return b;
      };
      const ORANGE_CLS = 'px-3 py-1.5 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-[11.5px] font-bold cursor-pointer shadow-xs transition-all';
      const ACTIVE_CLS = 'px-3 py-1.5 rounded-xl bg-[#0F5243] text-white text-[11.5px] font-bold cursor-pointer transition-all';
      const NORM_CLS = 'px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#0F5243] text-slate-700 text-[11.5px] font-bold cursor-pointer transition-all';

      function mount({ stage, fallback, infoName, infoDesc, partsBar, key, preset, compact }) {
        if (!stage) return;
        curStage = stage; curFallback = fallback;
        if (el.parentElement !== stage) stage.prepend(el);
        if (ro) ro.disconnect();
        ro = new ResizeObserver(resize);
        ro.observe(stage);

        if (cur) root.remove(cur.group);
        cut.constant = 100;
        const say = (n, d) => { if (infoName) infoName.textContent = n; if (infoDesc) infoDesc.textContent = d; };
        if (partsBar) partsBar.innerHTML = '';

        if (key === 'bio') {
          cur = buildBio(cut);
          root.add(cur.group); root.rotation.set(cur.rx, cur.ry, 0); dist = compact ? 6.6 : 7.0; auto = true;
          if (preset === 'cut') cut.constant = 0;
          if (preset === 'close') { glow(cur.parts.mito.ms, true, 0xff5e1a); glow(cur.parts.nucleus.ms, true, 0x1aa6a0); dist = 5.6; }
          say(cur.name, cur.desc);
          if (partsBar) {
            let sel = null, isCut = preset === 'cut';
            const labels = { nucleus: 'Nucleus', mito: 'Mitochondria', er: 'ER', golgi: 'Golgi', vacuole: 'Vacuole', lyso: 'Lysosomes', membrane: 'Membrane' };
            const btns = {};
            Object.entries(labels).forEach(([id, lbl]) => {
              btns[id] = addCtrlBtn(partsBar, lbl, NORM_CLS, () => {
                sel = sel === id ? null : id;
                Object.entries(cur.parts).forEach(([k, p]) => { glow(p.ms, k === sel); if (btns[k]) btns[k].className = k === sel ? ACTIVE_CLS : NORM_CLS; });
                say(sel ? cur.parts[sel].name : cur.name, sel ? cur.parts[sel].desc : cur.desc);
              });
            });
            const cb = addCtrlBtn(partsBar, isCut ? 'Close cell' : 'Cut open', ORANGE_CLS, () => {
              isCut = !isCut; cut.constant = isCut ? 0 : 100; cb.textContent = isCut ? 'Close cell' : 'Cut open';
            });
          }
        } else if (key === 'chem') {
          cur = buildChem(cut);
          root.add(cur.group); root.rotation.set(cur.rx, cur.ry, 0); dist = compact ? 5.6 : 6.4; auto = true;
          let mol = preset === 'methane' ? 'methane' : (preset === 'co2_space' ? 'co2' : 'water');
          let space = preset === 'co2_space';
          const info = cur.draw(mol, space);
          say(info.n, info.d);
          if (partsBar) {
            const btns = {};
            [['water', 'Water (H₂O)'], ['methane', 'Methane (CH₄)'], ['co2', 'CO₂']].forEach(([id, lbl]) => {
              btns[id] = addCtrlBtn(partsBar, lbl, id === mol ? ACTIVE_CLS : NORM_CLS, () => {
                mol = id; Object.entries(btns).forEach(([k, b]) => b.className = k === mol ? ACTIVE_CLS : NORM_CLS);
                const inf = cur.draw(mol, space); say(inf.n, inf.d);
              });
            });
            const sf = addCtrlBtn(partsBar, space ? 'Ball & stick' : 'Space-fill view', ORANGE_CLS, () => {
              space = !space; sf.textContent = space ? 'Ball & stick' : 'Space-fill view';
              const inf = cur.draw(mol, space); say(inf.n, inf.d);
            });
          }
        } else if (key === 'phys') {
          cur = buildPhys(cut);
          root.add(cur.group); root.rotation.set(cur.rx, cur.ry, 0); dist = compact ? 7.6 : 7.8; auto = false;
          if (preset === 'compare') { cur.plotTrail(30, true); cur.plotTrail(60, true); say('30° vs 60° Trajectories', 'Complementary launch angles land at the exact same range.'); }
          else if (preset === 'overhead') { root.rotation.set(0.62, -0.45, 0); cur.plotTrail(30, true); cur.plotTrail(45, true); cur.plotTrail(60, true); say('Range & Height Comparison', '45° gives maximum horizontal range.'); }
          else { const r = cur.plotTrail(45, Boolean(compact)); say('Projectile launched at 45°', `Range ${r.R.toFixed(1)} m, max height ${r.H.toFixed(1)} m, time ${r.T.toFixed(1)} s.`); }
          if (partsBar) {
            const btns = {};
            const activeDeg = (preset === 'compare' || preset === 'overhead') ? null : 45;
            [30, 45, 60].forEach(deg => {
              btns[deg] = addCtrlBtn(partsBar, `${deg}°`, deg === activeDeg ? ACTIVE_CLS : NORM_CLS, () => {
                Object.entries(btns).forEach(([k, b]) => b.className = +k === deg ? ACTIVE_CLS : NORM_CLS);
                const r = cur.plotTrail(deg, false);
                say(`Projectile launched at ${deg}°`, `Range ${r.R.toFixed(1)} m, max height ${r.H.toFixed(1)} m, time ${r.T.toFixed(1)} s. ${deg === 45 ? '45° gives the longest range.' : '30° and 60° land at the same spot.'}`);
              });
            });
            addCtrlBtn(partsBar, 'Clear trails', ORANGE_CLS, () => cur.clear());
          }
        } else if (key === 'geo') {
          cur = buildGeo(cut);
          root.add(cur.group); root.rotation.set(cur.rx, cur.ry, 0); dist = compact ? 6.4 : 6.9; auto = true;
          if (preset === 'india') { auto = false; cur.spin.rotation.y = -78 * Math.PI / 180; cur.INF.in.ms[0].scale.setScalar(2.1); glow(cur.INF.ca.ms, true, 0x12304f); say(cur.INF.in.n, cur.INF.in.d); }
          else if (preset === 'meridian') { cur.tilt.rotation.z = 0; glow(cur.INF.pm.ms, true, 0xffffff); say(cur.INF.pm.n, cur.INF.pm.d); }
          else { say(cur.name, cur.desc); }
          if (partsBar) {
            let sel = null, tiltOn = preset !== 'meridian';
            const btns = {};
            [['eq', 'Equator'], ['ca', 'Tropic of Cancer'], ['cp', 'Tropic of Capricorn'], ['pm', 'Prime meridian'], ['in', 'India']].forEach(([id, lbl]) => {
              btns[id] = addCtrlBtn(partsBar, lbl, NORM_CLS, () => {
                sel = sel === id ? null : id;
                Object.entries(cur.INF).forEach(([k, i]) => {
                  const baseHex = k === 'eq' || k === 'in' ? 0xff5e1a : (k === 'ca' ? 0x12304f : (k === 'pm' ? 0xffffff : 0xffe3cc));
                  glow(i.ms, k === sel, baseHex);
                  if (k === 'in') i.ms[0].scale.setScalar(k === sel ? 2.2 : 1);
                  if (btns[k]) btns[k].className = k === sel ? ACTIVE_CLS : NORM_CLS;
                });
                if (sel === 'in') { stopSpin(); cur.spin.rotation.y = -78 * Math.PI / 180; }
                say(sel ? cur.INF[sel].n : cur.name, sel ? cur.INF[sel].d : cur.desc);
              });
            });
            const tb = addCtrlBtn(partsBar, tiltOn ? 'Remove tilt' : 'Show 23.5° tilt', ORANGE_CLS, () => {
              tiltOn = !tiltOn; cur.tilt.rotation.z = tiltOn ? -0.41 : 0; tb.textContent = tiltOn ? 'Remove tilt' : 'Show 23.5° tilt';
            });
          }
        } else {
          cur = buildMath(cut);
          root.add(cur.group); root.rotation.set(cur.rx, cur.ry, 0); dist = compact ? 5.6 : 6.2; auto = true;
          let id = preset === 'cone' ? 'cone' : (preset === 'pyr_wire' ? 'pyr' : 'cube');
          let wire = preset === 'pyr_wire';
          const sh = cur.draw(id, wire);
          say(sh.n, sh.t);
          if (partsBar) {
            const btns = {};
            [['cube', 'Cube'], ['cyl', 'Cylinder'], ['cone', 'Cone'], ['sph', 'Sphere'], ['pyr', 'Pyramid']].forEach(([k, lbl]) => {
              btns[k] = addCtrlBtn(partsBar, lbl, k === id ? ACTIVE_CLS : NORM_CLS, () => {
                id = k; Object.entries(btns).forEach(([x, b]) => b.className = x === id ? ACTIVE_CLS : NORM_CLS);
                const s = cur.draw(id, wire); say(s.n, s.t);
              });
            });
            const wb = addCtrlBtn(partsBar, wire ? 'Solid' : 'Wireframe', ORANGE_CLS, () => {
              wire = !wire; wb.textContent = wire ? 'Solid' : 'Wireframe';
              const s = cur.draw(id, wire); say(s.n, s.t);
            });
          }
        }

        if (partsBar) {
          sbBtn = addCtrlBtn(partsBar, auto ? 'Pause spin' : 'Auto spin', NORM_CLS, () => {
            auto = !auto; sbBtn.textContent = auto ? 'Pause spin' : 'Auto spin';
          });
        }
        firstFrame = true;
        resize();
      }

      let rafId = null, disposed = false;
      function destroy() {
        disposed = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
        renderer.dispose();
        if (el.parentElement) el.remove();
        if (window.VSL3D && window.VSL3D.destroy === destroy) {
          delete window.VSL3D;
        }
      }
      window.VSL3D = { mount, resize, destroy };

      const clock = new THREE.Clock();
      const loop = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(loop);
        const dt = Math.min(clock.getDelta(), 0.05);
        if (cur && curStage) {
          if (auto) (cur.spin || cur.group).rotation.y += dt * 0.28;
          if (cur.tick) cur.tick(dt);
          camera.position.z += (dist * fit - camera.position.z) * 0.14;
          renderer.render(scene, camera);
          if (firstFrame) {
            firstFrame = false;
            if (curFallback) curFallback.style.display = 'none';
          }
        }
      };
      loop();

      /* Generate all 15 3D card snapshot images & mount the live Hero 3D viewer! */
      generateSnapshots();
      window.mountActive3DView();
    } catch (err) {
      console.warn('Interactive 3D unavailable, showing animated SVG fallbacks:', err);
    }
}

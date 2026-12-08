/* ==========================================================================
   PHOTOREALISTIC INTERACTIVE 3D THEATRE WORLD (Three.js + PBR Normal Maps)
   - 1024x1024 Woven Crushed-Velvet Albedo + Sobel Tangent Normal Map + Roughness
   - TRUE Interactive Mouse-Touch Cloth Physics (Raycaster + Damped Ripple Field)
   - Realistic Soft Atmospheric Theatrical Lighting (Zero Fake Laser Cones)
   - Continuous CatmullRomCurve3 Camera Spline through 4 Dark Spotlit Stations
   ========================================================================== */

(function () {
  const canvasHost = document.getElementById('world-3d-canvas');
  const progressFill = document.getElementById('scroll-progress-line');
  const chapterDots = document.querySelectorAll('.chapter-dot');
  const openCurtainBtn = document.getElementById('btn-open-world');

  if (!canvasHost || typeof THREE === 'undefined') return;

  /* ------------------------------------------------------------------------
     1. TRUE MICRO-WOVEN VELVET PBR TEXTURE SET (Albedo + Sobel NormalMap + Roughness)
     ------------------------------------------------------------------------ */
  function createPhotorealVelvetPBR(maxAniso) {
    const size = 1024;
    const height = new Float32Array(size * size);

    // Deterministic fast value noise for organic brushed velvet pile patches
    function hash2(x, y) {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return s - Math.floor(s);
    }
    function smoothNoise(x, y, period) {
      const ix = Math.floor(x), iy = Math.floor(y);
      const fx = x - ix, fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      const x0 = ((ix % period) + period) % period;
      const x1 = (x0 + 1) % period;
      const y0 = ((iy % period) + period) % period;
      const y1 = (y0 + 1) % period;
      const a = hash2(x0, y0), b = hash2(x1, y0), c = hash2(x0, y1), d = hash2(x1, y1);
      return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    }

    const albedoCanvas = document.createElement('canvas');
    albedoCanvas.width = albedoCanvas.height = size;
    const aCtx = albedoCanvas.getContext('2d');
    const aImg = aCtx.createImageData(size, size);

    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = roughCanvas.height = size;
    const rCtx = roughCanvas.getContext('2d');
    const rImg = rCtx.createImageData(size, size);

    // Build heightfield + multi-tone crushed crimson velvet albedo + roughness
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = y * size + x;
        const p = idx * 4;

        // Broad crushed-velvet nap direction swirls (authentic brushed velvet mottling!)
        const n1 = smoothNoise((x / size) * 8, (y / size) * 8, 8);
        const n2 = smoothNoise((x / size) * 20, (y / size) * 20, 20);
        const n3 = smoothNoise((x / size) * 64, (y / size) * 64, 64);

        // Fine delicate silk-velvet micro-weave (plush, never rough burlap!)
        const warp = Math.sin(x * 1.85 + n2 * 1.2) * 0.5 + 0.5;
        const weft = Math.sin(y * 2.15 + n2 * 0.9) * 0.5 + 0.5;
        const microPile = (Math.random() - 0.5) * 0.16;

        // Combine into soft, dense velvet pile height (0..1)
        const crushed = n1 * 0.58 + n2 * 0.3 + n3 * 0.12;
        const weave = (warp * 0.55 + weft * 0.45);
        const hVal = crushed * 0.62 + weave * 0.18 + microPile + 0.14;
        height[idx] = hVal;

        // Multi-tone deep theatre oxblood/crimson albedo (lush crushed-velvet depth!)
        const shade = 0.56 + crushed * 0.52 + (weave - 0.5) * 0.08 + microPile * 0.1;
        aImg.data[p]     = Math.max(22, Math.min(136, Math.round(88 * shade)));
        aImg.data[p + 1] = Math.max(3,  Math.min(22,  Math.round(10 * shade)));
        aImg.data[p + 2] = Math.max(5,  Math.min(30,  Math.round(15 * shade)));
        aImg.data[p + 3] = 255;

        // Soft velvet roughness variation
        const rVal = Math.max(174, Math.min(244, Math.round(196 + (1 - crushed) * 42 + (1 - weave) * 8)));
        rImg.data[p] = rImg.data[p + 1] = rImg.data[p + 2] = rVal;
        rImg.data[p + 3] = 255;
      }
    }
    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    // Compute TRUE Tangent-Space RGB Normal Map via 3x3 Sobel Gradient!
    const normCanvas = document.createElement('canvas');
    normCanvas.width = normCanvas.height = size;
    const nCtx = normCanvas.getContext('2d');
    const nImg = nCtx.createImageData(size, size);
    const strength = 1.35;

    for (let y = 0; y < size; y++) {
      const ym = (y - 1 + size) % size;
      const yp = (y + 1) % size;
      for (let x = 0; x < size; x++) {
        const xm = (x - 1 + size) % size;
        const xp = (x + 1) % size;

        const tl = height[ym * size + xm], t = height[ym * size + x], tr = height[ym * size + xp];
        const l  = height[y  * size + xm],                            r  = height[y  * size + xp];
        const bl = height[yp * size + xm], b = height[yp * size + x], br = height[yp * size + xp];

        const dx = ((tr + 2 * r + br) - (tl + 2 * l + bl)) * strength;
        const dy = ((bl + 2 * b + br) - (tl + 2 * t + tr)) * strength;
        const dz = 1.0;
        const invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + dz * dz);

        const p = (y * size + x) * 4;
        nImg.data[p]     = Math.round(((-dx * invLen) * 0.5 + 0.5) * 255);
        nImg.data[p + 1] = Math.round(((-dy * invLen) * 0.5 + 0.5) * 255);
        nImg.data[p + 2] = Math.round((( dz * invLen) * 0.5 + 0.5) * 255);
        nImg.data[p + 3] = 255;
      }
    }
    nCtx.putImageData(nImg, 0, 0);

    const map = new THREE.CanvasTexture(albedoCanvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(6.5, 7.5);
    map.encoding = THREE.sRGBEncoding;
    map.anisotropy = maxAniso;

    const normalMap = new THREE.CanvasTexture(normCanvas);
    normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
    normalMap.repeat.set(6.5, 7.5);
    normalMap.anisotropy = maxAniso;

    const roughnessMap = new THREE.CanvasTexture(roughCanvas);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(6.5, 7.5);
    roughnessMap.anisotropy = maxAniso;

    return { map, normalMap, roughnessMap };
  }

  function createStageWoodTextures(maxAniso) {
    const w = 1024, h = 1024;
    const cCan = document.createElement('canvas'); cCan.width = w; cCan.height = h;
    const rCan = document.createElement('canvas'); rCan.width = w; rCan.height = h;
    const cCtx = cCan.getContext('2d'), rCtx = rCan.getContext('2d');
    const planks = 16, ph = h / planks;

    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      const shift = (Math.sin(p * 4.3) * 0.5 + 0.5) * 12;
      cCtx.fillStyle = `rgb(${Math.round(24 + shift)},${Math.round(14 + shift * 0.55)},${Math.round(9 + shift * 0.38)})`;
      cCtx.fillRect(0, y0, w, ph);

      const rv = Math.round(58 + (Math.cos(p * 2.9) * 0.5 + 0.5) * 62);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fillRect(0, y0, w, ph);

      for (let g = 0; g < 36; g++) {
        const gy = y0 + Math.random() * ph;
        const a = 0.06 + Math.random() * 0.09;
        cCtx.strokeStyle = g % 2 === 0 ? `rgba(5,2,1,${a})` : `rgba(82,48,26,${a * 0.7})`;
        cCtx.lineWidth = 1 + Math.random() * 2;
        cCtx.beginPath();
        cCtx.moveTo(0, gy);
        cCtx.bezierCurveTo(w * 0.33, gy + (Math.random() - 0.5) * 6, w * 0.66, gy + (Math.random() - 0.5) * 6, w, gy);
        cCtx.stroke();
      }
      cCtx.fillStyle = 'rgba(3,1,1,0.94)';
      cCtx.fillRect(0, y0, w, 2.2);
      rCtx.fillStyle = 'rgb(245,245,245)';
      rCtx.fillRect(0, y0, w, 3.5);
    }

    const map = new THREE.CanvasTexture(cCan);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(8, 18);
    map.encoding = THREE.sRGBEncoding;
    map.anisotropy = maxAniso;

    const roughnessMap = new THREE.CanvasTexture(rCan);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(8, 18);
    roughnessMap.anisotropy = maxAniso;
    return { map, roughnessMap };
  }

  function createManuscriptTexture(maxAniso) {
    const w = 512, h = 680;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 60, w * 0.5, h * 0.5, 420);
    grad.addColorStop(0, '#F4EBD4');
    grad.addColorStop(0.75, '#E4D3B2');
    grad.addColorStop(1, '#C4AF87');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 4500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(90,65,35,0.045)' : 'rgba(255,250,240,0.05)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    ctx.fillStyle = '#8B2323';
    ctx.fillRect(52, 54, w - 104, 3);
    ctx.fillStyle = '#261D17';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('KỊCH BẢN VĂN HỌC · 1982–1984', 52, 92);

    ctx.fillStyle = '#7D2222';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Lưu Quang Vũ — Bản thảo đối chiếu', 52, 118);

    const lines = [
      'CẢNH I — Không gian ba cõi mở dần.',
      '',
      'NHÀ VĂN:',
      '  "Con người ta tồn tại ở ba cõi:',
      '   cõi của người đang sống, cõi cát bụi,',
      '   và cõi nhớ trong lòng người ở lại..."',
      '',
      '[Ánh sáng dịu dần. Màn voan lay khẽ.]',
      '',
      'HOÀNG VIỆT:',
      '  "Không thể nhân danh một cái \'chúng ta\'',
      '   trừu tượng để bỏ mặc từng con người',
      '   cụ thể đang lao động mỗi ngày!"',
      '',
      '[Bước qua mép bàn họp. Đèn rọi sáng.]'
    ];
    ctx.font = '14px monospace';
    lines.forEach((txt, idx) => {
      ctx.fillStyle = txt.startsWith('[') ? '#8A2424' : txt.endsWith(':') ? '#1B1410' : '#362B22';
      ctx.fillText(txt, 54, 166 + idx * 29);
    });

    ctx.strokeStyle = 'rgba(153, 27, 31, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(w - 116, h - 108, 60, 60);
    ctx.fillStyle = 'rgba(153, 27, 31, 0.65)';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('LQV', w - 107, h - 71);

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = maxAniso;
    return tex;
  }

  function createBlueprintTexture(maxAniso) {
    const w = 512, h = 384;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#183047';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(160, 210, 245, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    ctx.strokeStyle = 'rgba(220, 242, 255, 0.78)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.strokeRect(48, 60, 200, 150);
    ctx.beginPath(); ctx.arc(345, 165, 76, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(345, 165, 36, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(48, 255); ctx.lineTo(440, 255); ctx.stroke();

    ctx.fillStyle = 'rgba(230, 245, 255, 0.85)';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('PHƯƠNG ÁN MỞ RỘNG SẢN XUẤT — XN THẮNG LỢI', 48, 315);

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = maxAniso;
    return tex;
  }

  /* ------------------------------------------------------------------------
     2. SCENE, CAMERA, RENDERER & STUDIO PMREM ENVIRONMENT MAP
     ------------------------------------------------------------------------ */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050404);
  scene.fog = new THREE.FogExp2(0x060404, 0.048);

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 140);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputEncoding = THREE.sRGBEncoding;
  canvasHost.appendChild(renderer.domElement);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Studio PMREM reflection environment (rich natural reflections on velvet sheen, brass, wood)
  (function buildEnvMap() {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x060404);
    const topSoftbox = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), new THREE.MeshBasicMaterial({ color: 0xffd7a3, side: THREE.DoubleSide }));
    topSoftbox.position.set(0, 8, 2); topSoftbox.rotation.x = Math.PI / 2; envScene.add(topSoftbox);

    const leftBounce = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: 0xff9b4a, side: THREE.DoubleSide }));
    leftBounce.position.set(-9, 2.5, 0); leftBounce.rotation.y = Math.PI / 2; envScene.add(leftBounce);

    const rightCool = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: 0x5682bf, side: THREE.DoubleSide }));
    rightCool.position.set(9, 3.5, -2); rightCool.rotation.y = -Math.PI / 2; envScene.add(rightCool);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const rt = pmrem.fromScene(envScene, 0.035);
    scene.environment = rt.texture;
    pmrem.dispose();
  })();

  scene.add(new THREE.HemisphereLight(0xffcf96, 0x050203, 0.09));

  /* ------------------------------------------------------------------------
     3. CONTINUOUS GLOSSY HARDWOOD THEATRE FLOOR
     ------------------------------------------------------------------------ */
  const woodTex = createStageWoodTextures(maxAniso);
  const endlessFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 82),
    new THREE.MeshStandardMaterial({
      map: woodTex.map,
      roughnessMap: woodTex.roughnessMap,
      roughness: 0.34,
      metalness: 0.14,
      envMapIntensity: 0.85
    })
  );
  endlessFloor.rotation.x = -Math.PI / 2;
  // Front edge starts cleanly at z = -0.5 (behind the velvet curtains so closed curtain covers 100% full screen!)
  endlessFloor.position.set(0, -2.5, -41.5);
  endlessFloor.receiveShadow = true;
  scene.add(endlessFloor);

  /* ------------------------------------------------------------------------
     4. ULTRA-SOFT ATMOSPHERIC HAZE LIGHT SHAFTS (Photographic, NOT Hard Cones!)
     ------------------------------------------------------------------------ */
  const softHazeVert = `
    varying vec3 vNormal;
    varying vec3 vViewPos;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vViewPos = -mvPos.xyz;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const softHazeFrag = `
    uniform vec3 uColor;
    uniform float uOpacity;
    uniform float uTime;
    uniform float uSeed;
    varying vec3 vNormal;
    varying vec3 vViewPos;
    varying vec2 vUv;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
      return v;
    }
    void main() {
      vec3 viewDir = normalize(vViewPos);
      // High exponent 3.2 feathers cylinder edges completely into air — zero cartoon cone edge!
      float edgeSoft = pow(abs(dot(vNormal, viewDir)), 3.2);
      float topFade = smoothstep(1.0, 0.72, vUv.y);
      float botFade = smoothstep(0.0, 0.52, vUv.y);
      float haze = fbm(vec2(vUv.x * 4.2 + uSeed + uTime * 0.035, vUv.y * 2.8 - uTime * 0.06)) * 0.65
                 + fbm(vec2(vUv.x * 8.0 - uTime * 0.02, vUv.y * 4.5 - uTime * 0.08 + uSeed)) * 0.35;
      float smoke = 0.45 + 0.75 * smoothstep(0.24, 0.86, haze);
      gl_FragColor = vec4(uColor, edgeSoft * topFade * botFade * smoke * uOpacity);
    }
  `;

  const allHazeMats = [];
  function createAtmosphericShaft(rTop, rBottom, len, colorHex, opacity, seed) {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) },
        uOpacity: { value: opacity },
        uTime: { value: 0 },
        uSeed: { value: seed }
      },
      vertexShader: softHazeVert,
      fragmentShader: softHazeFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    allHazeMats.push(mat);
    return new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, len, 40, 1, true), mat);
  }

  function createFloorGlow(rx, rz, rgb, opacity) {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Vector3(...rgb) }, uOpacity: { value: opacity } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float d = length(p);
          float g = exp(-d * d * 2.8) * 0.55 + exp(-d * d * 1.0) * 0.22;
          float wood = 0.85 + 0.15 * sin(vUv.y * 130.0);
          gl_FragColor = vec4(uColor, g * wood * uOpacity);
        }
      `,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(rx, rz), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = -2.485;
    return m;
  }

  /* ------------------------------------------------------------------------
     5. ACT 0 (Z = 0): CINEMA-GRADE CUSTOM GLSL VELVET SHADER + ASYMMETRIC DRAPERY
        - True Ashikhmin-style Velvet Grazing-Angle Pile Sheen (deep dark core when
          facing camera, luminous ruby-crimson silk sheen on sloped fold shoulders!)
        - Asymmetric gravity-pinched drapery pleats (sharp deep valleys, plush crests)
        - Infinite-resolution GLSL brushed-velvet nap variation (zero burlap/stipple!)
        - Real Spring-Mass Hanging Cloth Physics when brushed by cursor
     ------------------------------------------------------------------------ */
  const velvetVertShader = `
    attribute float aCreaseAO;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;
    varying float vCreaseAO;
    varying float vEdgeGlow;

    void main() {
      vUv = uv;
      vCreaseAO = aCreaseAO;
      // Subtle warm edge transmission near inner vertical seam (passed in vertex color.r)
      vEdgeGlow = color.r;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPos.xyz;
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `;

  const velvetFragShader = `
    uniform vec3 uKeyPos;
    uniform float uKeyIntensity;
    uniform vec3 uTouchPos;
    uniform float uTouchIntensity;
    uniform float uOpenAmount;
    uniform float uTime;

    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;
    varying float vCreaseAO;
    varying float vEdgeGlow;

    // Smooth GPU gradient noise for organic crushed-velvet pile nap (infinite resolution!)
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.52;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 3; i++) {
        v += a * vnoise(p);
        p = rot * p * 2.04;
        a *= 0.5;
      }
      return v;
    }

    // ACES Filmic Tone Mapping directly in shader so saturation stays rich crimson (never salmon pink!)
    vec3 acesToneMap(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec3 N = normalize(vWorldNormal);
      if (!gl_FrontFacing) N = -N;
      vec3 V = normalize(cameraPosition - vWorldPos);

      // 1. Multi-scale brushed velvet nap direction variation (soft silky sheen patches!)
      vec2 fabricUv = vUv * vec2(7.0, 9.0);
      float napMacro = fbm(fabricUv * 1.15);
      float napFine = vnoise(fabricUv * 38.0) * 0.6 + vnoise(fabricUv * 85.0) * 0.4;
      // Subtle vertical velvet weave micro-anisotropy
      float napMicro = (napFine - 0.5) * 0.09 + (vnoise(vec2(vUv.x * 260.0, vUv.y * 40.0)) - 0.5) * 0.045;

      // Perturb normal subtly with smooth brushed nap (gives real velvet tactile softness, zero harsh stipple!)
      vec3 napTilt = vec3(
        (napMacro - 0.5) * 0.16 + napMicro,
        (fbm(fabricUv * 1.3 + 4.2) - 0.5) * 0.14,
        0.0
      );
      N = normalize(N + napTilt);

      float NdotV = clamp(dot(N, V), 0.0, 1.0);

      // 2. TRUE VELVET OPTICAL RESPONSE:
      //    - Deep dark wine-crimson when viewed straight-on (light trapped between pile fibers!)
      //    - Luminous saturated ruby-red velvet sheen at grazing shoulder angles (1 - NdotV)!
      float grazingSheen = pow(1.0 - NdotV, 2.35) * smoothstep(0.01, 0.18, NdotV);
      float broadVelvet = pow(1.0 - NdotV, 1.25);

      // 3. REALISTIC THEATRICAL SPOTLIGHT RIG
      // Primary Overhead Center Fresnel Spotlight (dramatic pool + dark theatrical edges)
      vec3 toKey = uKeyPos - vWorldPos;
      float keyDist = length(toKey);
      vec3 Lkey = toKey / keyDist;
      vec3 spotDir = normalize(vec3(0.0, 0.35, 0.2) - uKeyPos);
      float spotCos = dot(-Lkey, spotDir);
      // Smooth wide theatrical Fresnel cone falloff
      float spotMask = smoothstep(0.66, 0.96, spotCos);
      float keyAtten = (58.0 / (keyDist * keyDist + 12.0)) * spotMask * uKeyIntensity;

      // Wrapped velvet diffuse (soft light wrap around plush folds, crushed deeply in valleys by vCreaseAO)
      float keyNdotL = clamp((dot(N, Lkey) + 0.18) / 1.18, 0.0, 1.0);
      float keyBackScatter = pow(clamp(dot(-V, Lkey) * 0.5 + 0.5, 0.0, 1.0), 2.5);

      // Left & Right Subtle Warm Grazing Wing Lights (carves deep dark outer folds cleanly)
      vec3 Lleft = normalize(vec3(-9.5, 4.2, 4.8) - vWorldPos);
      vec3 Lright = normalize(vec3(9.5, 4.2, 4.8) - vWorldPos);
      float sideFill = (pow(clamp(dot(N, Lleft), 0.0, 1.0), 1.6) + pow(clamp(dot(N, Lright), 0.0, 1.0), 1.6)) * 0.32;

      // Subtle Interactive Warm Hand-Brush Light tracking cursor on the velvet
      vec3 toTouch = uTouchPos - vWorldPos;
      float tDist = length(toTouch);
      vec3 Ltouch = toTouch / max(0.001, tDist);
      float touchAtten = exp(-tDist * tDist * 0.28) * uTouchIntensity;
      float touchNdotL = clamp(dot(N, Ltouch), 0.0, 1.0);

      // Subtle Footlight Bounce from Wooden Stage Floor at bottom hem (vUv.y near 0)
      float footBounce = smoothstep(0.42, 0.0, vUv.y) * clamp(-N.y * 0.5 + 0.5, 0.0, 1.0) * 0.22;

      // 4. PHOTOGRAPHIC DEEP CRIMSON VELVET COLOR PALETTE (Linear space — rich blood-red, ZERO chalky pink!)
      vec3 deepPileColor   = vec3(0.085, 0.004, 0.007);  // Straight-on trapped light (deep oxblood)
      vec3 richCrimson     = vec3(0.32,  0.012, 0.018);  // Mid-lit plush crimson velvet
      vec3 rubySheenColor  = vec3(0.82,  0.075, 0.065);  // Silky grazing velvet shoulder sheen!
      vec3 tungstenKiss    = vec3(1.0,   0.62,  0.34);   // Subtle warm tungsten specular on brightest crest

      // Modulate sheen organically with brushed velvet nap (creates real silk-velvet lustre!)
      float napLustre = 0.78 + 0.44 * napMacro + napMicro * 0.8;

      // Deep realistic Fold-Crease Ambient Occlusion (valleys plunge to near-black!)
      float ao = vCreaseAO;
      float aoSheen = pow(ao, 0.72); // Crests catch full sheen, valleys stay velvet-black!

      // Assemble physically-inspired Velvet Lighting
      vec3 litColor = vec3(0.0);

      // Very subtle deep theatre ambient
      litColor += deepPileColor * (0.28 + 0.35 * ao) * (0.65 + 0.35 * broadVelvet);

      // Key Fresnel Spotlight contribution (core diffuse + intense grazing velvet pile sheen!)
      vec3 keyDiffuse = mix(deepPileColor, richCrimson, keyNdotL * ao);
      vec3 keySheen = rubySheenColor * grazingSheen * (0.35 + 0.95 * keyNdotL) * napLustre * aoSheen;
      vec3 keyWarmRim = tungstenKiss * pow(grazingSheen, 1.8) * pow(keyNdotL, 2.2) * 0.32 * aoSheen;
      litColor += (keyDiffuse * 1.15 + keySheen * 1.35 + keyWarmRim + richCrimson * keyBackScatter * 0.08) * keyAtten;

      // Grazing Wing Lights (reveals outer pleats subtly in the dark auditorium)
      litColor += (richCrimson * 0.55 + rubySheenColor * grazingSheen * 0.85 * napLustre) * sideFill * ao;

      // Interactive cursor light
      litColor += (richCrimson * 0.4 + rubySheenColor * (0.35 + 0.9 * grazingSheen)) * touchNdotL * touchAtten * aoSheen;

      // Warm stage floor footlight bounce on bottom folds
      litColor += vec3(0.45, 0.12, 0.04) * footBounce * ao;

      // Warm backstage spotlight edge glow along inner parted velvet seam when opening
      litColor += vec3(0.95, 0.32, 0.14) * vEdgeGlow * (0.35 + 0.65 * grazingSheen) * uOpenAmount;

      // Soft cast shadow from top valance pelmet (vUv.y near 1 = top rail)
      float pelmetShadow = smoothstep(1.0, 0.76, vUv.y) * 0.78 + 0.22;
      litColor *= pelmetShadow;

      // ACES Filmic Tone Mapping + Gamma to sRGB
      vec3 mapped = acesToneMap(litColor * 1.15);
      mapped = pow(mapped, vec3(1.0 / 2.2));

      gl_FragColor = vec4(mapped, 1.0);
    }
  `;

  const velvetUniforms = {
    uKeyPos: { value: new THREE.Vector3(0, 7.2, 8.6) },
    uKeyIntensity: { value: 1.45 },
    uTouchPos: { value: new THREE.Vector3(0, 0.5, 2.2) },
    uTouchIntensity: { value: 0.42 },
    uOpenAmount: { value: 0.0 },
    uTime: { value: 0.0 }
  };

  const velvetMat = new THREE.ShaderMaterial({
    uniforms: velvetUniforms,
    vertexShader: velvetVertShader,
    fragmentShader: velvetFragShader,
    vertexColors: true,
    side: THREE.DoubleSide
  });

  const CURTAIN_W = 9.8, CURTAIN_H = 9.4, SEG_X = 112, SEG_Y = 58;
  function makeCurtain(side) {
    const geo = new THREE.PlaneGeometry(CURTAIN_W, CURTAIN_H, SEG_X, SEG_Y);
    const count = geo.attributes.position.count;
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aCreaseAO', new THREE.BufferAttribute(new Float32Array(count), 1));
    const m = new THREE.Mesh(geo, velvetMat);
    m.userData = { side };
    scene.add(m);
    return m;
  }
  const leftCurtain = makeCurtain(-1);
  const rightCurtain = makeCurtain(1);

  // Valance Pelmet (uses the same cinema velvet shader!) + Antique Gold Braided Cord Trim
  const valanceW = CURTAIN_W * 2.15;
  const valGeo = new THREE.PlaneGeometry(valanceW, 1.35, 112, 16);
  const vp = valGeo.attributes.position;
  const vc = new Float32Array(vp.count * 3);
  const vao = new Float32Array(vp.count);
  for (let i = 0; i < vp.count; i++) {
    const x = vp.getX(i), y = vp.getY(i);
    const u = x / valanceW + 0.5, v = y / 1.35 + 0.5;
    const uWarped = u + 0.012 * Math.sin(u * 23.0);
    const rawPleat = Math.sin(uWarped * Math.PI * 38) * 0.72 + Math.sin(uWarped * Math.PI * 19 + 1.1) * 0.28;
    // Asymmetric plush crests & sharp dark crevices
    const pleat = (Math.pow(rawPleat * 0.5 + 0.5, 1.35) * 2.0 - 1.0) * 0.19;
    const swag = Math.pow(Math.sin(u * Math.PI * 3), 2) * 0.17 * (1 - v);
    vp.setY(i, y + swag); vp.setZ(i, 0.78 + pleat * (0.3 + 0.7 * (1 - v)));
    vao[i] = THREE.MathUtils.clamp(0.14 + Math.pow(rawPleat * 0.5 + 0.5, 1.5) * 0.86, 0.08, 1.0);
    vc[i * 3] = 0; vc[i * 3 + 1] = 0; vc[i * 3 + 2] = 0;
  }
  valGeo.setAttribute('color', new THREE.BufferAttribute(vc, 3));
  valGeo.setAttribute('aCreaseAO', new THREE.BufferAttribute(vao, 1));
  valGeo.computeVertexNormals();
  const valanceMesh = new THREE.Mesh(valGeo, velvetMat);
  valanceMesh.position.set(0, 4.38, 0.22);
  scene.add(valanceMesh);

  const trimPts = [];
  for (let s = 0; s <= 100; s++) {
    const u = s / 100, x = (u - 0.5) * valanceW;
    const uWarped = u + 0.012 * Math.sin(u * 23.0);
    const rawPleat = Math.sin(uWarped * Math.PI * 38) * 0.72 + Math.sin(uWarped * Math.PI * 19 + 1.1) * 0.28;
    const pz = (Math.pow(rawPleat * 0.5 + 0.5, 1.35) * 2.0 - 1.0) * 0.19;
    const swag = Math.pow(Math.sin(u * Math.PI * 3), 2) * 0.17;
    trimPts.push(new THREE.Vector3(x, 4.38 - 0.675 + swag, 0.22 + 0.8 + pz));
  }
  const goldTrim = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trimPts), 120, 0.03, 8, false),
    new THREE.MeshStandardMaterial({ color: 0xd9a84a, roughness: 0.26, metalness: 0.88 })
  );
  scene.add(goldTrim);

  // Subtle floor spotlight lighting the hardwood apron right in front of the closed velvet
  const curtainKey = new THREE.SpotLight(0xffdfb0, 4.8, 28, Math.PI * 0.26, 0.82, 1.55);
  curtainKey.position.set(0, 7.2, 8.6);
  curtainKey.target.position.set(0, -1.8, 0.5);
  scene.add(curtainKey); scene.add(curtainKey.target);

  const touchLight = new THREE.PointLight(0xffc988, 0.6, 6.0, 2.0);
  touchLight.position.set(0, 0.5, 2.2);
  scene.add(touchLight);

  const curtainHaze = createAtmosphericShaft(1.4, 5.2, 11.5, 0xffd28c, 0.032, 1.2);
  curtainHaze.position.set(0, 2.3, 2.8);
  curtainHaze.rotation.x = 0.2;
  scene.add(curtainHaze);

  /* --- TRUE SPRING-MASS HANGING VELVET CLOTH PHYSICS (NO WATER RIPPLES!) ---
     Simulates real 50kg theatre velvet pinned at the top brass rail (row 0):
     - Brushing the cursor drags folds sideways (+X) and gently inward (-Z)
     - Strong vertical cloth tension swings the whole pleat down to the floor hem
     - Heavy velvet air drag + gravity pendulum return (zero circular pond waves) */
  const raycaster = new THREE.Raycaster();
  const mouseNDC = new THREE.Vector2(99, 99);
  const curtainHitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.35);
  const hitPoint = new THREE.Vector3();
  const prevHitPoint = new THREE.Vector3();
  let hasHit = false;
  let cursorVelX = 0;
  let cursorVelY = 0;

  const PHYS_X = 32;
  const PHYS_Y = 18;
  const PHYS_N = (PHYS_X + 1) * (PHYS_Y + 1);

  function createClothSim(side) {
    return {
      side,
      offX: new Float32Array(PHYS_N),
      offZ: new Float32Array(PHYS_N),
      velX: new Float32Array(PHYS_N),
      velZ: new Float32Array(PHYS_N)
    };
  }

  const leftClothSim = createClothSim(-1);
  const rightClothSim = createClothSim(1);

  function stepClothSim(sim, openAmount) {
    const { side, offX, offZ, velX, velZ } = sim;
    const cols = PHYS_X + 1;
    const rows = PHYS_Y + 1;

    // Approximate world X range of this curtain half so brush force hits exact folds
    const outerX = side * (CURTAIN_W + 0.4);
    const innerX = THREE.MathUtils.lerp(-side * 0.12, side * 5.6, openAmount);
    const minX = Math.min(outerX, innerX);
    const maxX = Math.max(outerX, innerX);

    const kVert = 0.24;     // Strong vertical drape coupling along each hanging pleat
    const kHoriz = 0.085;   // Soft lateral tug between neighboring pleats
    const kGravity = 0.032; // Heavy pendulum gravity restoring force
    const drag = 0.905;     // Heavy plush velvet air damping (weighty, never bouncy water!)

    // 1. Apply directional hand-brush drag where cursor touches the fabric
    const speed = Math.hypot(cursorVelX, cursorVelY);
    if (hasHit && openAmount < 0.55 && hitPoint.x >= minX - 1.2 && hitPoint.x <= maxX + 1.2) {
      for (let r = 1; r < rows; r++) {
        const v = r / PHYS_Y;
        const wy = THREE.MathUtils.lerp(4.85, -4.15, v);
        const dy = (wy - hitPoint.y) * 0.55; // Taller vertical influence along the same fold
        if (Math.abs(dy) > 2.4) continue;

        for (let c = 0; c < cols; c++) {
          const u = c / PHYS_X;
          const wx = THREE.MathUtils.lerp(outerX, innerX, u);
          const dx = wx - hitPoint.x;
          const d2 = dx * dx + dy * dy;
          if (d2 < 2.8) {
            const falloff = Math.exp(-d2 * 0.85) * smoothstep(0.0, 0.22, v) * (1 - openAmount * 1.5);
            const idx = r * cols + c;
            // Brush drags the hanging velvet sideways in direction of mouse movement
            velX[idx] += THREE.MathUtils.clamp(cursorVelX * 0.22, -0.14, 0.14) * falloff;
            // Gentle inward hand-press into the soft velvet (proportional to motion + slight hover)
            velZ[idx] -= (0.012 + Math.min(0.065, speed * 0.085)) * falloff;
          }
        }
      }
    }

    // 2. Integrate coupled vertical/horizontal fabric springs + gravity
    for (let r = 1; r < rows; r++) {
      const v = r / PHYS_Y;
      // Top of curtain returns faster; bottom hem swings lazily like a heavy pendulum
      const gravRow = kGravity * (1.35 - 0.65 * v);

      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const ox = offX[idx];
        const oz = offZ[idx];

        let fx = -ox * gravRow;
        let fz = -oz * gravRow * 1.25;

        // Vertical neighbors (strong drape tension along pleat)
        const up = (r - 1) * cols + c;
        fx += (offX[up] - ox) * kVert;
        fz += (offZ[up] - oz) * kVert;
        if (r < rows - 1) {
          const dn = (r + 1) * cols + c;
          fx += (offX[dn] - ox) * kVert * 0.72;
          fz += (offZ[dn] - oz) * kVert * 0.72;
        }

        // Horizontal neighbors (tugs adjacent pleats gently)
        if (c > 0) {
          const lt = r * cols + (c - 1);
          fx += (offX[lt] - ox) * kHoriz;
          fz += (offZ[lt] - oz) * kHoriz;
        }
        if (c < cols - 1) {
          const rt = r * cols + (c + 1);
          fx += (offX[rt] - ox) * kHoriz;
          fz += (offZ[rt] - oz) * kHoriz;
        }

        velX[idx] = (velX[idx] + fx) * drag;
        velZ[idx] = (velZ[idx] + fz) * drag;
      }
    }

    // 3. Advance positions (clamped so cloth never tears or clips unrealistically)
    for (let r = 1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        offX[idx] = THREE.MathUtils.clamp(offX[idx] + velX[idx], -0.85, 0.85);
        offZ[idx] = THREE.MathUtils.clamp(offZ[idx] + velZ[idx], -0.95, 0.45);
      }
    }
  }

  function sampleClothSim(sim, u, v) {
    const fx = u * PHYS_X;
    const fy = v * PHYS_Y;
    const x0 = Math.min(PHYS_X - 1, Math.floor(fx));
    const y0 = Math.min(PHYS_Y - 1, Math.floor(fy));
    const tx = fx - x0;
    const ty = fy - y0;
    const cols = PHYS_X + 1;

    const i00 = y0 * cols + x0;
    const i10 = i00 + 1;
    const i01 = i00 + cols;
    const i11 = i01 + 1;

    const ox =
      (sim.offX[i00] * (1 - tx) + sim.offX[i10] * tx) * (1 - ty) +
      (sim.offX[i01] * (1 - tx) + sim.offX[i11] * tx) * ty;
    const oz =
      (sim.offZ[i00] * (1 - tx) + sim.offZ[i10] * tx) * (1 - ty) +
      (sim.offZ[i01] * (1 - tx) + sim.offZ[i11] * tx) * ty;
    return [ox, oz];
  }

  function recordCurtainTouch() {
    if (smoothScroll > 0.22) return;
    raycaster.setFromCamera(mouseNDC, camera);
    if (raycaster.ray.intersectPlane(curtainHitPlane, hitPoint)) {
      if (hasHit) {
        cursorVelX = THREE.MathUtils.lerp(cursorVelX, (hitPoint.x - prevHitPoint.x) * 4.5, 0.45);
        cursorVelY = THREE.MathUtils.lerp(cursorVelY, (hitPoint.y - prevHitPoint.y) * 4.5, 0.45);
      }
      prevHitPoint.copy(hitPoint);
      hasHit = true;
    }
  }

  function updateCurtain(mesh, sim, openAmount, time, vel) {
    const side = mesh.userData.side;
    const pos = mesh.geometry.attributes.position;
    const col = mesh.geometry.attributes.color;
    const aoAttr = mesh.geometry.attributes.aCreaseAO;
    const eased = openAmount < 0.5 ? 2 * openAmount * openAmount : 1 - Math.pow(-2 * openAmount + 2, 2) / 2;

    stepClothSim(sim, eased);

    const outerX = side * (CURTAIN_W + 0.4);
    const closedInnerX = -side * 0.14;
    const openInnerX = side * 5.6;
    const depth = 0.5 + eased * 0.36;
    const freq = 6.8 + eased * 4.4;

    for (let i = 0; i < pos.count; i++) {
      const ix = i % (SEG_X + 1), iy = Math.floor(i / (SEG_X + 1));
      const u = side === -1 ? (ix / SEG_X) : (1 - ix / SEG_X);
      const v = iy / SEG_Y;

      const swag = 0.9 + Math.sin(v * Math.PI * 0.92) * 0.18 - Math.pow(v, 2) * 0.08;
      const innerX = THREE.MathUtils.lerp(closedInnerX, openInnerX, eased * swag);
      const gU = Math.pow(u, 1.0 + eased * 0.34);
      let x = THREE.MathUtils.lerp(outerX, innerX, gU);

      const lift = Math.pow(u, 2.2) * Math.sin(v * Math.PI * 0.85) * 0.22 * eased;
      let y = THREE.MathUtils.lerp(4.85, -4.15, v) + lift;

      // ORGANIC ASYMMETRIC PINCH-PLEAT DRAPERY (breaks uniform sine symmetry!)
      // Domain-warped spacing + tighter pinched folds near top rail broadening softly toward bottom hem!
      const ph = side === -1 ? 0.32 : 1.85;
      const uWarp = u + 0.028 * Math.sin(u * 13.0 + ph) + 0.014 * Math.cos(u * 27.0 + v * 1.4);
      const primary = Math.sin(uWarp * Math.PI * 2 * freq + ph);
      const secondary = 0.42 * Math.sin(uWarp * Math.PI * 2 * (freq * 0.48) + ph * 2.1 + v * 0.55);
      // Fine top pinch-pleats that relax smoothly down the curtain height!
      const topPinch = 0.24 * Math.sin(uWarp * Math.PI * 2 * (freq * 2.0) + ph) * (1.0 - v * 0.72);
      const rawFold = (primary + secondary + topPinch) / 1.55; // roughly -1..+1

      // Asymmetric drapery profile: broad plush rounded crests, sharper deep dark crevices!
      const fold01 = THREE.MathUtils.clamp(rawFold * 0.5 + 0.5, 0.0, 1.0);
      const shapedFold = (Math.pow(fold01, 1.38) * 2.0 - 1.0);

      const draft = Math.sin(time * 0.7 + u * 3.4 - v * 1.7) * 0.03 * (0.15 + 0.85 * v);
      const mom = Math.sin(v * 3.8 - time * 4.5) * vel * 0.38 * u * Math.sin(v * Math.PI);
      const verticalFlare = 0.52 + 0.48 * Math.sin(v * Math.PI * 0.72 + 0.28);
      let z = 0.22 + shapedFold * depth * verticalFlare + draft + mom;

      // Lateral undercut tuck creates crisp deep theatrical fold shadows
      x += Math.cos(uWarp * Math.PI * 2 * freq + ph) * 0.075 * (1.0 - 0.32 * v);

      // Apply REAL physical spring-mass hanging-cloth sway & fold indentation
      const [clothOffX, clothOffZ] = sampleClothSim(sim, u, v);
      x += clothOffX;
      z += clothOffZ;
      y += (clothOffX * clothOffX + clothOffZ * clothOffZ) * 0.14 * v;

      pos.setXYZ(i, x, y, z);

      // Deep realistic Fold-Crease AO passed directly to our custom GLSL Velvet Shader
      const pushShade = THREE.MathUtils.clamp(clothOffZ * 0.26, -0.22, 0.12);
      const creaseAO = THREE.MathUtils.clamp(0.05 + 0.95 * Math.pow(fold01, 1.85) + pushShade, 0.03, 1.0);
      aoAttr.setX(i, creaseAO);

      // Store inner parted seam edge-glow mask in color.r
      const edgeG = Math.pow(u, 7.5);
      col.setXYZ(i, edgeG, 0, 0);
    }

    pos.needsUpdate = true;
    col.needsUpdate = true;
    aoAttr.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  }

  /* ------------------------------------------------------------------------
     6. STATION 1 (Z = -14.5, LEFT x = -2.3): 1980s PLAYWRIGHT DESK & MANUSCRIPT
     ------------------------------------------------------------------------ */
  const station1 = new THREE.Group();
  station1.position.set(-2.3, 0, -14.5);
  scene.add(station1);

  const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.42, metalness: 0.08 });
  const antiqueBrassMat = new THREE.MeshStandardMaterial({ color: 0xc99c47, roughness: 0.25, metalness: 0.88 });
  const greenGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x165232, roughness: 0.16, metalness: 0.05, clearcoat: 0.95, clearcoatRoughness: 0.1, side: THREE.DoubleSide
  });

  const ped1 = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.55, 0.24, 48), new THREE.MeshStandardMaterial({ color: 0x15100d, roughness: 0.55, metalness: 0.15 }));
  ped1.position.y = -2.38; ped1.receiveShadow = true; station1.add(ped1);

  const deskGroup = new THREE.Group();
  deskGroup.rotation.y = 0.36;
  station1.add(deskGroup);

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.11, 1.7), darkOakMat);
  deskTop.position.y = -0.78; deskTop.castShadow = true; deskTop.receiveShadow = true; deskGroup.add(deskTop);
  const deskApron = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.26, 1.46), new THREE.MeshStandardMaterial({ color: 0x29170c, roughness: 0.52 }));
  deskApron.position.y = -0.96; deskApron.castShadow = true; deskGroup.add(deskApron);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 10, 20, Math.PI), antiqueBrassMat);
  handle.position.set(0, -0.96, 0.74); handle.rotation.z = Math.PI; deskGroup.add(handle);

  [[-1.32, -0.65], [1.32, -0.65], [-1.32, 0.65], [1.32, 0.65]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.036, 1.48, 12), darkOakMat);
    leg.position.set(lx, -1.52, lz); leg.castShadow = true; deskGroup.add(leg);
  });

  const msTex = createManuscriptTexture(maxAniso);
  const paperMat = new THREE.MeshStandardMaterial({ map: msTex, roughness: 0.8, metalness: 0.02, side: THREE.DoubleSide });

  const stackBox = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.07, 1.02), new THREE.MeshStandardMaterial({ color: 0xe6d6b5, roughness: 0.85 }));
  stackBox.position.set(-0.42, -0.69, 0.08); stackBox.rotation.y = -0.15; stackBox.castShadow = true; deskGroup.add(stackBox);

  const pageGeo = new THREE.PlaneGeometry(0.78, 1.04, 24, 24);
  const pPos = pageGeo.attributes.position;
  for (let i = 0; i < pPos.count; i++) {
    const px = pPos.getX(i), py = pPos.getY(i);
    pPos.setZ(i, Math.pow((px + 0.39) / 0.78, 2.2) * 0.14 + Math.sin(py * 3.5) * 0.025);
  }
  pageGeo.computeVertexNormals();
  const topPage = new THREE.Mesh(pageGeo, paperMat);
  topPage.position.set(-0.42, -0.64, 0.08); topPage.rotation.set(-Math.PI / 2, 0, -0.15); topPage.castShadow = true; deskGroup.add(topPage);

  const floatingPage = new THREE.Mesh(pageGeo.clone(), paperMat);
  floatingPage.position.set(-0.18, 0.24, -0.05); floatingPage.rotation.set(-0.22, 0.38, -0.08); floatingPage.castShadow = true; deskGroup.add(floatingPage);

  const penBody = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.56, 12), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2, metalness: 0.3 }));
  penBody.position.set(0.2, -0.71, 0.32); penBody.rotation.set(0, 0.45, Math.PI / 2); deskGroup.add(penBody);
  const penNib = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.07, 10), antiqueBrassMat);
  penNib.position.set(0.47, -0.71, 0.18); penNib.rotation.set(0, 0.45, -Math.PI / 2); deskGroup.add(penNib);

  const lampGrp = new THREE.Group();
  lampGrp.position.set(0.86, -0.72, -0.25); lampGrp.rotation.y = -0.5; deskGroup.add(lampGrp);
  lampGrp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.08, 24), antiqueBrassMat));
  const lStem = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, 0.72, 16), antiqueBrassMat);
  lStem.position.y = 0.38; lampGrp.add(lStem);
  const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.42, 20, 1, true, 0, Math.PI), greenGlassMat);
  lShade.position.set(-0.08, 0.76, 0); lShade.rotation.set(Math.PI / 2, 0, 0.35); lampGrp.add(lShade);
  const lBulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff0c8 }));
  lBulb.position.set(-0.08, 0.68, 0); lampGrp.add(lBulb);
  const deskLampLight = new THREE.PointLight(0xffbe68, 3.0, 7.8, 1.8);
  deskLampLight.position.set(-0.08, 0.62, 0.05); lampGrp.add(deskLampLight);

  const spot1 = new THREE.SpotLight(0xffd79b, 8.2, 24, Math.PI * 0.24, 0.78, 1.35);
  spot1.position.set(-6.0, 5.6, -12.2);
  spot1.target.position.set(-2.3, -1.1, -14.5);
  spot1.castShadow = true; spot1.shadow.mapSize.set(1024, 1024); spot1.shadow.bias = -0.0005;
  scene.add(spot1); scene.add(spot1.target);

  const haze1 = createAtmosphericShaft(0.55, 3.4, 10.6, 0xffcb7c, 0.14, 2.3);
  haze1.position.set(-4.0, 1.9, -13.5); haze1.rotation.z = 0.38; haze1.rotation.x = -0.15; scene.add(haze1);
  const pool1 = createFloorGlow(7.4, 7.4, [1.0, 0.74, 0.42], 0.45);
  pool1.position.set(-2.3, -2.485, -14.5); scene.add(pool1);

  /* ------------------------------------------------------------------------
     7. STATION 2 (Z = -32.5, RIGHT x = +2.35): "NGƯỜI TRONG CÕI NHỚ" (1982)
     ------------------------------------------------------------------------ */
  const station2 = new THREE.Group();
  station2.position.set(2.35, 0, -32.5);
  scene.add(station2);

  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.22, 56), new THREE.MeshStandardMaterial({ color: 0x1b1613, roughness: 0.48, metalness: 0.14 }));
  tier1.position.y = -2.39; tier1.receiveShadow = true; station2.add(tier1);
  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.0, 0.34, 56), new THREE.MeshStandardMaterial({ color: 0x251d18, roughness: 0.42, metalness: 0.18 }));
  tier2.position.y = -2.11; tier2.castShadow = true; tier2.receiveShadow = true; station2.add(tier2);
  const tier3 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.24, 0.44, 56), new THREE.MeshStandardMaterial({ color: 0x31261e, roughness: 0.36, metalness: 0.22 }));
  tier3.position.y = -1.72; tier3.castShadow = true; tier3.receiveShadow = true; station2.add(tier3);

  const realmRing = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.022, 12, 64), antiqueBrassMat);
  realmRing.rotation.x = Math.PI / 2; realmRing.position.y = -1.94; station2.add(realmRing);

  const doorFrameGrp = new THREE.Group();
  doorFrameGrp.position.set(0, -0.35, -0.2); doorFrameGrp.rotation.y = -0.32; station2.add(doorFrameGrp);

  const fL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.35, 0.14), darkOakMat); fL.position.set(-0.58, 0, 0); fL.castShadow = true; doorFrameGrp.add(fL);
  const fR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.35, 0.14), darkOakMat); fR.position.set(0.58, 0, 0); fR.castShadow = true; doorFrameGrp.add(fR);
  const fT = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.13, 0.18), darkOakMat); fT.position.set(0, 1.18, 0); fT.castShadow = true; doorFrameGrp.add(fT);

  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.04, 2.22, 0.07), new THREE.MeshStandardMaterial({ color: 0x301d12, roughness: 0.55 }));
  doorLeaf.position.set(-0.18, -0.02, -0.36); doorLeaf.rotation.y = 0.72; doorLeaf.castShadow = true; doorFrameGrp.add(doorLeaf);

  const portalGlowMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; varying vec2 vUv;
      void main() {
        float g = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
        float c = 0.76 + 0.24 * sin(uTime * 1.4 + vUv.y * 4.0);
        vec3 col = mix(vec3(0.92, 0.58, 0.24), vec3(1.0, 0.94, 0.8), vUv.y * 0.7 + 0.2);
        gl_FragColor = vec4(col, g * c * 0.58);
      }
    `,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  });
  const portalGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 2.22), portalGlowMat);
  portalGlow.position.set(0, -0.02, -0.05); doorFrameGrp.add(portalGlow);

  // Feathered Rippling Silk Gauze Veil Shader
  const veilMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      uniform float uTime; varying vec2 vUv; varying float vWave;
      void main() {
        vUv = uv; vec3 p = position;
        float w = sin(p.x * 1.8 + uTime * 1.25) * 0.14 + cos(p.y * 1.4 - uTime * 0.9) * 0.08;
        p.z += w; vWave = w;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv; varying float vWave;
      void main() {
        float fx = smoothstep(0.0, 0.32, vUv.x) * smoothstep(1.0, 0.68, vUv.x);
        float fy = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
        float s = 0.55 + 0.45 * smoothstep(-0.18, 0.18, vWave);
        vec3 col = mix(vec3(0.56, 0.74, 0.96), vec3(0.96, 0.9, 0.78), s * 0.45);
        gl_FragColor = vec4(col, fx * fy * s * 0.24);
      }
    `,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  });
  const silkVeil = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.6, 36, 36), veilMat);
  silkVeil.position.set(-0.2, -0.35, 0.72); silkVeil.rotation.y = -0.3; station2.add(silkVeil);

  const spot2Cool = new THREE.SpotLight(0x9ec8ff, 7.0, 26, Math.PI * 0.26, 0.8, 1.35);
  spot2Cool.position.set(6.2, 5.8, -30.0);
  spot2Cool.target.position.set(2.35, -1.0, -32.5);
  spot2Cool.castShadow = true; spot2Cool.shadow.mapSize.set(1024, 1024);
  scene.add(spot2Cool); scene.add(spot2Cool.target);

  const spot2Warm = new THREE.PointLight(0xffba68, 3.0, 9.0, 1.6);
  spot2Warm.position.set(2.35, -0.4, -33.2); scene.add(spot2Warm);

  const haze2 = createAtmosphericShaft(0.55, 3.5, 11.2, 0x9ecbff, 0.13, 4.1);
  haze2.position.set(4.2, 2.1, -31.5); haze2.rotation.z = -0.4; haze2.rotation.x = -0.15; scene.add(haze2);
  const pool2 = createFloorGlow(8.0, 8.0, [0.58, 0.76, 1.0], 0.42);
  pool2.position.set(2.35, -2.485, -32.5); scene.add(pool2);

  /* ------------------------------------------------------------------------
     8. STATION 3 (Z = -51, LEFT x = -2.3): "TÔI VÀ CHÚNG TA" (1984)
     ------------------------------------------------------------------------ */
  const station3 = new THREE.Group();
  station3.position.set(-2.3, 0, -51.0);
  scene.add(station3);

  const steelMat = new THREE.MeshStandardMaterial({ color: 0x5c6873, roughness: 0.34, metalness: 0.84 });
  const darkIronMat = new THREE.MeshStandardMaterial({ color: 0x262a2e, roughness: 0.45, metalness: 0.78 });

  const ped3 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 2.8), new THREE.MeshStandardMaterial({ color: 0x161719, roughness: 0.65, metalness: 0.22 }));
  ped3.position.y = -2.38; ped3.receiveShadow = true; station3.add(ped3);

  const factoryGrp = new THREE.Group();
  factoryGrp.rotation.y = 0.36; station3.add(factoryGrp);

  const mTable = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 1.45), new THREE.MeshStandardMaterial({ color: 0x2e1f18, roughness: 0.5 }));
  mTable.position.y = -1.05; mTable.castShadow = true; mTable.receiveShadow = true; factoryGrp.add(mTable);

  [[-1.45, -0.55], [1.45, -0.55], [-1.45, 0.55], [1.45, 0.55]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.25, 0.08), darkIronMat);
    leg.position.set(lx, -1.68, lz); leg.castShadow = true; factoryGrp.add(leg);
  });

  const bpTex = createBlueprintTexture(maxAniso);
  const blueprintMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.96), new THREE.MeshStandardMaterial({ map: bpTex, roughness: 0.65 }));
  blueprintMesh.rotation.set(-Math.PI / 2, 0, 0.08); blueprintMesh.position.set(0.55, -0.99, 0.04); factoryGrp.add(blueprintMesh);

  const bpRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.98, 18), new THREE.MeshStandardMaterial({ color: 0x224869, roughness: 0.6 }));
  bpRoll.rotation.set(Math.PI / 2, 0, 0.22); bpRoll.position.set(1.28, -0.94, -0.04); factoryGrp.add(bpRoll);

  const ledgerMat = new THREE.MeshStandardMaterial({ color: 0x6b171b, roughness: 0.65 });
  for (let b = 0; b < 4; b++) {
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.085, 0.72), b % 2 === 0 ? ledgerMat : new THREE.MeshStandardMaterial({ color: 0x3a322c, roughness: 0.7 }));
    book.position.set(-0.98 + (b % 2) * 0.04, -0.96 + b * 0.088, -0.05);
    book.rotation.y = (b - 1.5) * 0.09; book.castShadow = true; factoryGrp.add(book);
  }

  function createGear(radius, teeth, thickness, mat) {
    const shape = new THREE.Shape();
    const outerR = radius + 0.14, step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step, a1 = a0 + step * 0.22, a2 = a0 + step * 0.45, a3 = a0 + step * 0.68;
      if (i === 0) shape.moveTo(Math.cos(a0) * radius, Math.sin(a0) * radius);
      else shape.lineTo(Math.cos(a0) * radius, Math.sin(a0) * radius);
      shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
      shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
      shape.lineTo(Math.cos(a3) * radius, Math.sin(a3) * radius);
    }
    shape.closePath();
    const hole = new THREE.Path(); hole.absarc(0, 0, radius * 0.36, 0, Math.PI * 2, true); shape.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    geo.center();
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; return mesh;
  }

  const gearBig = createGear(1.05, 14, 0.14, steelMat); gearBig.position.set(-0.45, 0.42, -0.95); factoryGrp.add(gearBig);
  const gearSmall = createGear(0.62, 10, 0.14, antiqueBrassMat); gearSmall.position.set(1.08, 0.92, -0.92); factoryGrp.add(gearSmall);

  const spot3Warm = new THREE.SpotLight(0xffd09c, 8.0, 26, Math.PI * 0.24, 0.76, 1.35);
  spot3Warm.position.set(-5.8, 5.8, -48.6); spot3Warm.target.position.set(-2.0, -1.0, -51.0);
  spot3Warm.castShadow = true; spot3Warm.shadow.mapSize.set(1024, 1024);
  scene.add(spot3Warm); scene.add(spot3Warm.target);

  const spot3Red = new THREE.PointLight(0xc93030, 3.2, 10, 1.7);
  spot3Red.position.set(-3.8, 0.6, -52.4); scene.add(spot3Red);

  const haze3 = createAtmosphericShaft(0.55, 3.4, 11.0, 0xffaa68, 0.14, 6.2);
  haze3.position.set(-4.0, 2.0, -49.8); haze3.rotation.z = 0.38; haze3.rotation.x = -0.15; scene.add(haze3);
  const pool3 = createFloorGlow(7.6, 7.6, [1.0, 0.56, 0.34], 0.44);
  pool3.position.set(-2.3, -2.485, -51.0); scene.add(pool3);

  /* ------------------------------------------------------------------------
     9. STATION 4 (Z = -66, CENTER): GRAND FINALE WARM SPOTLIGHT POOL
     ------------------------------------------------------------------------ */
  const spot4 = new THREE.SpotLight(0xffe1ac, 7.8, 28, Math.PI * 0.28, 0.8, 1.3);
  spot4.position.set(0, 6.8, -64.0); spot4.target.position.set(0, -2.5, -67.0);
  scene.add(spot4); scene.add(spot4.target);

  const haze4 = createAtmosphericShaft(0.7, 4.4, 12.0, 0xffd592, 0.13, 8.4);
  haze4.position.set(0, 2.2, -66.0); haze4.rotation.x = -0.14; scene.add(haze4);
  const pool4 = createFloorGlow(10.5, 10.5, [1.0, 0.8, 0.5], 0.46);
  pool4.position.set(0, -2.485, -66.5); scene.add(pool4);

  /* ------------------------------------------------------------------------
     10. SUBTLE FLOATING DUST MOTES ACROSS THE CORRIDOR
     ------------------------------------------------------------------------ */
  const dustCount = 460;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeed = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 18;
    dustPos[i * 3 + 1] = Math.random() * 7.5 - 2.3;
    dustPos[i * 3 + 2] = 6 - Math.random() * 78;
    dustSeed[i] = Math.random() * Math.PI * 2;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));

  const dCan = document.createElement('canvas'); dCan.width = dCan.height = 32;
  const dCtx = dCan.getContext('2d');
  const dG = dCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  dG.addColorStop(0, 'rgba(255,238,198,0.95)');
  dG.addColorStop(0.45, 'rgba(255,202,126,0.32)');
  dG.addColorStop(1, 'rgba(255,202,126,0)');
  dCtx.fillStyle = dG; dCtx.fillRect(0, 0, 32, 32);

  scene.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.072, map: new THREE.CanvasTexture(dCan), transparent: true, opacity: 0.68, depthWrite: false, blending: THREE.AdditiveBlending
  })));

  /* ------------------------------------------------------------------------
     11. SMOOTH CAMERA SPLINE & INPUT ORCHESTRATION
     ------------------------------------------------------------------------ */
  const camSpline = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.55, 11.4),
    new THREE.Vector3(0.0, 0.35, 3.2),
    new THREE.Vector3(0.35, 0.32, -5.2),
    new THREE.Vector3(-0.35, 0.36, -22.6),
    new THREE.Vector3(0.45, 0.32, -41.8),
    new THREE.Vector3(0.0, 0.55, -56.2)
  ]);

  const lookSpline = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.25, 0.0),
    new THREE.Vector3(0.0, 0.0, -8.0),
    new THREE.Vector3(-0.65, -0.65, -14.5),
    new THREE.Vector3(0.65, -0.55, -32.5),
    new THREE.Vector3(-0.55, -0.45, -51.0),
    new THREE.Vector3(0.0, -0.4, -66.5)
  ]);

  let targetScroll = 0, smoothScroll = 0, prevScroll = 0, smoothVel = 0;
  let mouseX = 0, mouseY = 0, smX = 0, smY = 0;

  function readScroll() {
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.max(0, Math.min(1, window.scrollY / maxS));
  }

  const clock = new THREE.Clock();

  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseNDC.x = mouseX;
    mouseNDC.y = -mouseY;
    recordCurtainTouch();
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  if (openCurtainBtn) {
    openCurtainBtn.addEventListener('click', () => {
      const targetEl = document.getElementById('tram-1');
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  chapterDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const el = document.getElementById(dot.dataset.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const urlPos = parseFloat(new URLSearchParams(window.location.search).get('pos'));
  if (!isNaN(urlPos)) {
    const p = Math.max(0, Math.min(1, urlPos));
    targetScroll = smoothScroll = p;
  } else {
    readScroll();
  }

  const smoothstep = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  /* ------------------------------------------------------------------------
     12. 60FPS ANIMATION LOOP
     ------------------------------------------------------------------------ */
  const camPos = new THREE.Vector3();
  const lookPos = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    smoothScroll += (targetScroll - smoothScroll) * 0.068;
    const rawVel = (smoothScroll - prevScroll) * 60;
    smoothVel += (rawVel - smoothVel) * 0.12;
    prevScroll = smoothScroll;

    smX += (mouseX - smX) * 0.04;
    smY += (mouseY - smY) * 0.04;

    camSpline.getPointAt(smoothScroll, camPos);
    lookSpline.getPointAt(smoothScroll, lookPos);
    camera.position.set(camPos.x + smX * 0.34, camPos.y - smY * 0.18, camPos.z);
    camera.lookAt(lookPos);

    // Decay brush velocity smoothly when cursor stops moving
    cursorVelX *= 0.82;
    cursorVelY *= 0.82;

    // Act 0 Interactive Touch-Responsive Hanging Velvet Curtains (Spring-Mass Cloth!)
    const curtainOpen = smoothstep(0.01, 0.16, smoothScroll);
    if (smoothScroll < 0.34) {
      updateCurtain(leftCurtain, leftClothSim, curtainOpen, t, smoothVel);
      updateCurtain(rightCurtain, rightClothSim, curtainOpen, t, smoothVel);
      curtainKey.intensity = 6.2 * (1 - curtainOpen * 0.72);
      curtainHaze.material.uniforms.uOpacity.value = 0.032 * (1 - curtainOpen * 0.85);

      // Update Custom GLSL Velvet Shader Uniforms
      velvetUniforms.uKeyIntensity.value = 1.45 * (1 - curtainOpen * 0.55);
      velvetUniforms.uOpenAmount.value = curtainOpen;
      velvetUniforms.uTime.value = t;

      // Interactive soft spotlight follows hand/cursor brushing the velvet
      if (hasHit) {
        touchLight.position.x += (hitPoint.x - touchLight.position.x) * 0.12;
        touchLight.position.y += (hitPoint.y - touchLight.position.y) * 0.12;
      }
      velvetUniforms.uTouchPos.value.copy(touchLight.position);
      velvetUniforms.uTouchIntensity.value = 0.42 * (1 - curtainOpen);
      touchLight.intensity = 0.6 * (1 - curtainOpen);
    }

    // Diorama living animations
    floatingPage.position.y = 0.24 + Math.sin(t * 1.1) * 0.07;
    floatingPage.rotation.z = -0.08 + Math.sin(t * 0.7) * 0.04;
    deskLampLight.intensity = 2.8 + Math.sin(t * 2.2) * 0.18;
    veilMat.uniforms.uTime.value = t;
    portalGlowMat.uniforms.uTime.value = t;
    gearBig.rotation.z = t * 0.22;
    gearSmall.rotation.z = -t * 0.36;

    for (let b = 0; b < allHazeMats.length; b++) allHazeMats[b].uniforms.uTime.value = t;

    const dp = dustGeo.attributes.position;
    for (let i = 0; i < dustCount; i++) {
      let y = dp.getY(i) + 0.002;
      if (y > 5.0) y = -2.3;
      dp.setXY(i, dp.getX(i) + Math.sin(t * 0.4 + dustSeed[i]) * 0.0014, y);
    }
    dp.needsUpdate = true;

    if (progressFill) progressFill.style.height = `${Math.round(smoothScroll * 100)}%`;
    const activeIdx = smoothScroll < 0.16 ? 0 : smoothScroll < 0.42 ? 1 : smoothScroll < 0.66 ? 2 : smoothScroll < 0.88 ? 3 : 4;
    chapterDots.forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));

    renderer.render(scene, camera);
  }

  animate();
})();

/**
 * VAREX TECH SOLUTIONS – High-Tech Interactive & Full-Site 3D WebGL Motion Engine
 * Engineered for Multi-Page Immersive 3D Experience
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global UI & Motion components
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initLucideIcons();
  initCardTilt();
  initStatCounters();
  initTechRadar();

  // Page-specific UI initializers (only fire if target elements exist)
  initWebDevMockup();
  initAndroidDevMockup();
  initCloudNetworkCanvas();
  initRPAWorkflowCanvas();
  initQAScannerHUD();
  initArchitectureCanvas();
  initPortfolioFilters();
  initContactNetworkCanvas();
  initContactForm();
  initQuoteWizard();
  initTimelineInteractive();

  // Ensure Three.js is available across ALL pages, then boot full 3D WebGL engine
  ensureThreeJS(() => {
    initGlobal3DBackground();
    initThreeJSHero();
    initInteractive3DShowcase();
    initSubpageHeroParticles();
  });
});

/* ==========================================================================
   0A. THREE.JS DYNAMIC LOADER (Powers 3D across all 30+ pages)
   ========================================================================== */
function ensureThreeJS(callback) {
  if (typeof window.THREE !== 'undefined') {
    callback();
    return;
  }
  const existing = document.querySelector('script[data-varex-three]');
  if (existing) {
    existing.addEventListener('load', callback);
    existing.addEventListener('error', callback);
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.async = true;
  script.setAttribute('data-varex-three', 'true');
  script.onload = callback;
  script.onerror = callback; // Gracefully trigger 2D fallbacks if offline
  document.head.appendChild(script);
}

/* ==========================================================================
   0. LUCIDE ICONS SAFE INITIALIZER
   ========================================================================== */
function initLucideIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

/* ==========================================================================
   1. NAVBAR & ACTIVE NAVIGATION
   ========================================================================== */
function initNavbar() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('bg-[#070B14]/95', 'backdrop-blur-xl', 'border-white/10', 'shadow-2xl');
      header.classList.remove('bg-transparent', 'border-transparent');
    } else {
      header.classList.remove('bg-[#070B14]/95', 'backdrop-blur-xl', 'border-white/10', 'shadow-2xl');
      header.classList.add('bg-transparent', 'border-transparent');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Highlight current page in navbar
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ==========================================================================
   2. MOBILE MENU & ACCORDION
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const menuDrawer = document.getElementById('mobile-menu');
  if (!toggleBtn || !menuDrawer) return;

  toggleBtn.addEventListener('click', () => {
    menuDrawer.classList.toggle('hidden');
  });

  // Services accordion in mobile drawer
  const servicesToggle = document.getElementById('mobile-services-toggle');
  const servicesSubmenu = document.getElementById('mobile-services-submenu');
  if (servicesToggle && servicesSubmenu) {
    servicesToggle.addEventListener('click', (e) => {
      e.preventDefault();
      servicesSubmenu.classList.toggle('hidden');
    });
  }

  menuDrawer.querySelectorAll('a:not(#mobile-services-toggle)').forEach(link => {
    link.addEventListener('click', () => {
      menuDrawer.classList.add('hidden');
    });
  });
}

/* ==========================================================================
   3. SCROLL ANIMATIONS (GSAP & IntersectionObserver Fallback)
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

/* ==========================================================================
   4A. GLOBAL PERSISTENT 3D CYBER-TERRAIN & VOLUMETRIC SPACE (ALL PAGES)
   ========================================================================== */
function initGlobal3DBackground() {
  if (typeof THREE === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('global-3d-bg')) return;

  try {
    const wrapper = document.createElement('div');
    wrapper.id = 'global-3d-bg';
    document.body.prepend(wrapper);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070B14, 0.0022);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1500);
    camera.position.set(0, 38, 160);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    wrapper.appendChild(renderer.domElement);

    const isMobile = window.innerWidth < 768;

    // 1. Undulating 3D Perspective Cyber-Terrain Floor
    const planeWidth = 700;
    const planeDepth = 700;
    const segs = isMobile ? 28 : 48;
    const terrainGeo = new THREE.PlaneGeometry(planeWidth, planeDepth, segs, segs);
    terrainGeo.rotateX(-Math.PI / 2);

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x00D4FF,
      wireframe: true,
      transparent: true,
      opacity: 0.14
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.set(0, -45, -140);
    scene.add(terrain);

    // Store base Z/X for wave displacement
    const terrainPos = terrainGeo.attributes.position;
    const baseY = new Float32Array(terrainPos.count);
    for (let i = 0; i < terrainPos.count; i++) {
      baseY[i] = terrainPos.getY(i);
    }

    // 2. Volumetric 3D Starfield / Data Particles
    const starCount = isMobile ? 350 : 850;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [new THREE.Color('#00D4FF'), new THREE.Color('#2563EB'), new THREE.Color('#8B5CF6'), new THREE.Color('#EC4899')];

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 650;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 380;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 600 - 80;
      const c = palette[i % palette.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));

    const starMat = new THREE.PointsMaterial({
      size: 2.0,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 3. Floating 3D Geometric Polyhedra across Z-space
    const polyGroup = new THREE.Group();
    scene.add(polyGroup);
    const polyGeos = [
      new THREE.OctahedronGeometry(9, 0),
      new THREE.IcosahedronGeometry(8, 0),
      new THREE.TetrahedronGeometry(10, 0),
      new THREE.BoxGeometry(10, 10, 10)
    ];
    const polyColors = [0x00D4FF, 0x8B5CF6, 0x2563EB, 0xEC4899];
    const floaters = [];
    const floaterCount = isMobile ? 6 : 14;

    for (let i = 0; i < floaterCount; i++) {
      const geo = polyGeos[i % polyGeos.length];
      const mat = new THREE.MeshBasicMaterial({
        color: polyColors[i % polyColors.length],
        wireframe: true,
        transparent: true,
        opacity: 0.25
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 320,
        (Math.random() - 0.5) * 180 + 10,
        (Math.random() - 0.5) * 260 - 60
      );
      mesh.userData = {
        baseY: mesh.position.y,
        speedX: (Math.random() - 0.5) * 0.012,
        speedY: (Math.random() - 0.5) * 0.015,
        phase: Math.random() * Math.PI * 2
      };
      polyGroup.add(mesh);
      floaters.push(mesh);
    }

    // Mouse + Scroll Reactivity
    let mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    let time = 0;
    let rafId = null;

    function animate() {
      if (document.hidden) {
        rafId = requestAnimationFrame(animate);
        return;
      }
      time += 0.016;

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const scrollRatio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      // Wave displacement on cyber terrain
      for (let i = 0; i < terrainPos.count; i++) {
        const vx = terrainPos.getX(i);
        const vz = terrainPos.getZ(i);
        const wave = Math.sin(vx * 0.032 + time * 1.1) * 7 + Math.cos(vz * 0.032 + time * 0.9) * 7;
        terrainPos.setY(i, baseY[i] + wave);
      }
      terrainPos.needsUpdate = true;

      // Scroll-driven 3D camera flight
      const targetCamX = mouseX * 18 + Math.sin(scrollRatio * Math.PI * 2) * 14;
      const targetCamY = 38 - scrollRatio * 24 - mouseY * 10;
      const targetCamZ = 160 - scrollRatio * 115;

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.04;
      camera.lookAt(mouseX * 10, -8 - scrollRatio * 12, -110);

      // Rotate starfield & floating geometric meshes
      starField.rotation.y += 0.0005;
      floaters.forEach(m => {
        m.rotation.x += m.userData.speedX;
        m.rotation.y += m.userData.speedY;
        m.position.y = m.userData.baseY + Math.sin(time + m.userData.phase) * 8;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }, { passive: true });
  } catch (err) {
    console.warn('Global 3D background notice:', err);
  }
}

/* ==========================================================================
   4B. THREE.JS INTERACTIVE 3D HERO NEURAL CORE (Homepage)
   ========================================================================== */
function initThreeJSHero() {
  const container = document.getElementById('hero-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, container.clientWidth / container.clientHeight, 0.1, 1200);
    camera.position.set(0, 8, 235);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    container.classList.add('canvas-3d-interactive');

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Multi-color Particle Cloud Sphere
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 950 : 1800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cyan = new THREE.Color('#00D4FF');
    const blue = new THREE.Color('#2563EB');
    const purple = new THREE.Color('#8B5CF6');
    const pink = new THREE.Color('#EC4899');

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 92 + (Math.random() - 0.5) * 28;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const mixedColor = cyan.clone();
      if (y > 35) mixedColor.lerp(purple, 0.7);
      else if (x > 30) mixedColor.lerp(blue, 0.6);
      else if (z < -30) mixedColor.lerp(pink, 0.5);

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    mainGroup.add(particles);

    // 2. Outer Geodesic Wireframe Shell + Inner Energy Crystal
    const wireGeo = new THREE.IcosahedronGeometry(62, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00D4FF,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    mainGroup.add(wireMesh);

    const innerGeo = new THREE.OctahedronGeometry(34, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8B5CF6,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // 3. Gyroscopic Orbiting Rings + 3D Satellite Nodes
    const ringGeo1 = new THREE.TorusGeometry(115, 0.65, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00D4FF, transparent: true, opacity: 0.45 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(128, 0.55, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x8B5CF6, transparent: true, opacity: 0.4 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    mainGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(142, 0.45, 16, 120);
    const ringMat3 = new THREE.MeshBasicMaterial({ color: 0xEC4899, transparent: true, opacity: 0.3 });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.y = -Math.PI / 3;
    mainGroup.add(ring3);

    // Orbiting 3D Data Cubes on the rings
    const satGeo = new THREE.OctahedronGeometry(4.5, 0);
    const satellites = [];
    [
      { ring: ring1, color: 0x00D4FF, radius: 115, angle: 0 },
      { ring: ring1, color: 0x00D4FF, radius: 115, angle: Math.PI },
      { ring: ring2, color: 0x8B5CF6, radius: 128, angle: Math.PI / 2 },
      { ring: ring3, color: 0xEC4899, radius: 142, angle: 0.8 }
    ].forEach((cfg) => {
      const sat = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: cfg.color, wireframe: true }));
      sat.position.set(Math.cos(cfg.angle) * cfg.radius, Math.sin(cfg.angle) * cfg.radius, 0);
      cfg.ring.add(sat);
      satellites.push(sat);
    });

    // Click & Drag 360 Orbit + Inertia + Hover Parallax
    let isDragging = false;
    let prevX = 0, prevY = 0;
    let velX = 0.0028, velY = 0.0008;
    let mouseX = 0, mouseY = 0;
    let heroMode = 'neural'; // 'neural' or 'warp'

    const startDrag = (x, y) => {
      isDragging = true;
      prevX = x;
      prevY = y;
    };
    const moveDrag = (x, y) => {
      if (!isDragging) return;
      const dx = x - prevX;
      const dy = y - prevY;
      velX = dx * 0.006;
      velY = dy * 0.006;
      mainGroup.rotation.y += velX;
      mainGroup.rotation.x += velY;
      prevX = x;
      prevY = y;
    };
    const endDrag = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.0014;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.0014;
      moveDrag(e.clientX, e.clientY);
    }, { passive: true });
    window.addEventListener('mouseup', endDrag);

    container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    container.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchend', endDrag);

    // Hero 3D Mode Preset Buttons (if present in DOM)
    const presetNeural = document.getElementById('hero-3d-preset-neural');
    const presetWarp = document.getElementById('hero-3d-preset-warp');
    const presetReset = document.getElementById('hero-3d-reset');
    if (presetNeural) {
      presetNeural.addEventListener('click', () => {
        heroMode = 'neural';
        presetNeural.classList.add('border-cyan-400', 'text-[#00D4FF]', 'bg-cyan-500/20');
        presetWarp && presetWarp.classList.remove('border-cyan-400', 'text-[#00D4FF]', 'bg-cyan-500/20');
      });
    }
    if (presetWarp) {
      presetWarp.addEventListener('click', () => {
        heroMode = 'warp';
        presetWarp.classList.add('border-cyan-400', 'text-[#00D4FF]', 'bg-cyan-500/20');
        presetNeural && presetNeural.classList.remove('border-cyan-400', 'text-[#00D4FF]', 'bg-cyan-500/20');
      });
    }
    if (presetReset) {
      presetReset.addEventListener('click', () => {
        mainGroup.rotation.set(0, 0, 0);
        velX = 0.003;
        velY = 0.001;
      });
    }

    let clock = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (document.hidden) return;
      clock += 0.016;

      // Scroll-driven depth zoom inside hero
      const heroScroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
      const targetZ = heroMode === 'warp' ? 165 + heroScroll * 90 : 235 - heroScroll * 75;
      camera.position.z += (targetZ - camera.position.z) * 0.06;

      if (!isDragging) {
        velX += ((heroMode === 'warp' ? 0.009 : 0.0028) - velX) * 0.025;
        velY += (0.0008 - velY) * 0.025;
        mainGroup.rotation.y += velX + mouseX * 1.5;
        mainGroup.rotation.x += velY + mouseY * 1.5;
      }

      innerMesh.rotation.y -= 0.012;
      innerMesh.rotation.x += 0.008;
      const pulseScale = 1 + Math.sin(clock * 2.2) * 0.07;
      innerMesh.scale.set(pulseScale, pulseScale, pulseScale);

      ring1.rotation.z += heroMode === 'warp' ? 0.015 : 0.0045;
      ring2.rotation.z -= heroMode === 'warp' ? 0.012 : 0.0035;
      ring3.rotation.x += heroMode === 'warp' ? 0.01 : 0.0025;

      satellites.forEach(s => {
        s.rotation.x += 0.03;
        s.rotation.y += 0.04;
      });

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }, { passive: true });
  } catch (err) {
    console.warn('Three.js Hero initialization notice:', err);
  }
}

/* ==========================================================================
   4C. INTERACTIVE 3D LAB EXPLORER (Draggable Multi-Model WebGL Viewport)
   ========================================================================== */
function initInteractive3DShowcase() {
  const container = document.getElementById('varex-3d-showcase-canvas');
  if (!container || typeof THREE === 'undefined') return;

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 2.2, 8.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Subtle 3D Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const pointLight1 = new THREE.PointLight(0x00D4FF, 2.2, 50);
    pointLight1.position.set(6, 6, 6);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight(0x8B5CF6, 2.0, 50);
    pointLight2.position.set(-6, -4, 5);
    scene.add(pointLight2);

    // Holographic Base Pedestal Grid
    const gridHelper = new THREE.GridHelper(12, 24, 0x00D4FF, 0x1E293B);
    gridHelper.position.y = -2.3;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.35;
    scene.add(gridHelper);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    let activeModelKey = 'ai';
    let autoRotate = true;
    let isExploded = false;
    let explodeFactor = 0;

    // Animated model parts references
    let animHooks = [];

    function buildModel(key) {
      while (modelRoot.children.length > 0) {
        modelRoot.remove(modelRoot.children[0]);
      }
      animHooks = [];
      activeModelKey = key;

      const matCyan = new THREE.MeshStandardMaterial({ color: 0x00D4FF, emissive: 0x005577, metalness: 0.6, roughness: 0.25 });
      const matWireCyan = new THREE.MeshBasicMaterial({ color: 0x00D4FF, wireframe: true, transparent: true, opacity: 0.7 });
      const matPurple = new THREE.MeshStandardMaterial({ color: 0x8B5CF6, emissive: 0x2E1065, metalness: 0.5, roughness: 0.3 });
      const matPink = new THREE.MeshStandardMaterial({ color: 0xEC4899, emissive: 0x500724, metalness: 0.5, roughness: 0.3 });
      const matEmerald = new THREE.MeshStandardMaterial({ color: 0x10B981, emissive: 0x064E3B, metalness: 0.6, roughness: 0.25 });
      const matDark = new THREE.MeshStandardMaterial({ color: 0x0F172A, metalness: 0.8, roughness: 0.2 });

      if (key === 'ai') {
        // MODEL 1: Autonomous AI & MCP Multi-Agent Swarm
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), matWireCyan);
        const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), matPink);
        modelRoot.add(core, innerCore);

        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.035, 16, 80), new THREE.MeshBasicMaterial({ color: 0x8B5CF6, transparent: true, opacity: 0.6 }));
        ring.rotation.x = Math.PI / 2.3;
        modelRoot.add(ring);

        const workers = [];
        const linePositions = [];
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const worker = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), i % 2 === 0 ? matCyan : matPurple);
          const radius = 2.25;
          worker.userData.basePos = new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle * 2) * 0.7, Math.sin(angle) * radius);
          worker.position.copy(worker.userData.basePos);
          modelRoot.add(worker);
          workers.push(worker);
          linePositions.push(0, 0, 0, worker.position.x, worker.position.y, worker.position.z);
        }

        const beamGeo = new THREE.BufferGeometry();
        beamGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        const beams = new THREE.LineSegments(beamGeo, new THREE.LineBasicMaterial({ color: 0x00D4FF, transparent: true, opacity: 0.45 }));
        modelRoot.add(beams);

        animHooks.push((t, exp) => {
          core.rotation.y += 0.01;
          innerCore.rotation.y -= 0.02;
          innerCore.rotation.x += 0.015;
          ring.rotation.z += 0.008;
          const posArr = beamGeo.attributes.position.array;
          workers.forEach((w, idx) => {
            const mult = 1 + exp * 0.65;
            const orbit = t * 0.7 + idx;
            const targetX = w.userData.basePos.x * mult + Math.sin(orbit) * 0.18;
            const targetY = w.userData.basePos.y * mult + Math.cos(orbit * 1.3) * 0.22;
            const targetZ = w.userData.basePos.z * mult;
            w.position.set(targetX, targetY, targetZ);
            w.rotation.y += 0.03;
            posArr[idx * 6 + 3] = targetX;
            posArr[idx * 6 + 4] = targetY;
            posArr[idx * 6 + 5] = targetZ;
          });
          beamGeo.attributes.position.needsUpdate = true;
        });

      } else if (key === 'cloud') {
        // MODEL 2: Cloud Kubernetes Cluster & Server Stack
        const blades = [];
        for (let i = 0; i < 4; i++) {
          const bladeGroup = new THREE.Group();
          const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.36, 1.8), matDark);
          const edge = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.38, 1.84), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x00D4FF : 0x8B5CF6, wireframe: true, transparent: true, opacity: 0.45 }));
          const led = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.08), i === 0 ? matEmerald : matCyan);
          led.position.set(-1.0, 0, 0.92);
          bladeGroup.add(box, edge, led);
          bladeGroup.userData.baseY = (i - 1.5) * 0.65;
          bladeGroup.position.y = bladeGroup.userData.baseY;
          modelRoot.add(bladeGroup);
          blades.push(bladeGroup);
        }

        const lbCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), matCyan);
        lbCrystal.position.y = 2.0;
        modelRoot.add(lbCrystal);

        const packet = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), matPink);
        modelRoot.add(packet);

        animHooks.push((t, exp) => {
          blades.forEach((b, idx) => {
            b.position.y = b.userData.baseY * (1 + exp * 0.85);
            b.rotation.y = Math.sin(t * 0.5 + idx * 0.3) * 0.08;
          });
          lbCrystal.position.y = 1.9 + exp * 0.9 + Math.sin(t * 2) * 0.12;
          lbCrystal.rotation.y += 0.025;
          packet.position.y = -1.2 + ((t * 1.4) % 3.2);
          packet.position.x = Math.sin(t * 4) * 0.3;
        });

      } else if (key === 'drone') {
        // MODEL 3: IoT Quadcopter Drone & ESP32 Telemetry
        const droneGroup = new THREE.Group();
        modelRoot.add(droneGroup);

        // Center PCB + ESP32 controller
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.25, 1.4), matDark);
        const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.32, 0.95), matEmerald);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), matCyan);
        dome.position.y = 0.16;
        droneGroup.add(body, pcb, dome);

        // 4 Arms + Brushless Motors + Spinning Propellers
        const rotors = [];
        const arms = [];
        const armAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
        armAngles.forEach((ang, idx) => {
          const armPivot = new THREE.Group();
          armPivot.rotation.y = ang;

          const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 2.0), matDark);
          arm.position.z = 1.0;

          const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 16), idx < 2 ? matCyan : matPink);
          motor.position.set(0, 0.15, 1.9);

          const prop = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.02, 24), new THREE.MeshBasicMaterial({ color: idx < 2 ? 0x00D4FF : 0x8B5CF6, wireframe: true, transparent: true, opacity: 0.6 }));
          prop.position.set(0, 0.3, 1.9);

          const blade = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.02, 0.1), matCyan);
          prop.add(blade);

          armPivot.add(arm, motor, prop);
          droneGroup.add(armPivot);
          rotors.push(prop);
          arms.push({ pivot: armPivot, baseZ: 0 });
        });

        // Ultrasonic Scan Cone underneath drone
        const scanCone = new THREE.Mesh(
          new THREE.ConeGeometry(1.3, 1.8, 16, 1, true),
          new THREE.MeshBasicMaterial({ color: 0x00D4FF, wireframe: true, transparent: true, opacity: 0.22 })
        );
        scanCone.position.y = -1.1;
        droneGroup.add(scanCone);

        animHooks.push((t, exp) => {
          droneGroup.position.y = Math.sin(t * 2.2) * 0.2;
          droneGroup.rotation.z = Math.sin(t * 1.1) * 0.06;
          droneGroup.rotation.x = Math.cos(t * 0.9) * 0.05;
          dome.position.y = 0.16 + exp * 0.95;
          pcb.position.y = exp * 0.45;
          rotors.forEach((r, idx) => {
            r.rotation.y += idx % 2 === 0 ? 0.35 : -0.35;
            r.position.y = 0.3 + exp * 0.55;
          });
          scanCone.scale.set(1 + Math.sin(t * 3) * 0.08, 1, 1 + Math.sin(t * 3) * 0.08);
        });

      } else if (key === 'web') {
        // MODEL 4: Full-Stack Spatial 3x3x3 Cube Matrix
        const cubes = [];
        const cubeGeo = new THREE.BoxGeometry(0.58, 0.58, 0.58);
        const cubeMats = [matCyan, matPurple, matPink, matEmerald];
        for (let x = -1; x <= 1; x++) {
          for (let y = -1; y <= 1; y++) {
            for (let z = -1; z <= 1; z++) {
              const m = new THREE.Mesh(cubeGeo, new THREE.MeshBasicMaterial({
                color: cubeMats[Math.abs(x + y + z) % cubeMats.length].color,
                wireframe: (x === 0 && y === 0 && z === 0) ? false : true,
                transparent: true,
                opacity: 0.78
              }));
              m.userData.gridPos = new THREE.Vector3(x * 0.72, y * 0.72, z * 0.72);
              m.position.copy(m.userData.gridPos);
              modelRoot.add(m);
              cubes.push(m);
            }
          }
        }
        animHooks.push((t, exp) => {
          const factor = 1 + exp * 1.15;
          cubes.forEach((c, idx) => {
            c.position.set(
              c.userData.gridPos.x * factor,
              c.userData.gridPos.y * factor,
              c.userData.gridPos.z * factor
            );
            c.rotation.x = exp * Math.sin(t + idx) * 0.5;
            c.rotation.y = exp * Math.cos(t + idx) * 0.5;
          });
        });
      }
    }

    buildModel('ai');

    // Interactive Drag-to-Rotate + Zoom
    let isDragging = false;
    let prevX = 0, prevY = 0;
    let targetZoom = 8.5;

    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      modelRoot.rotation.y += (e.clientX - prevX) * 0.01;
      modelRoot.rotation.x += (e.clientY - prevY) * 0.01;
      prevX = e.clientX;
      prevY = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseup', () => { isDragging = false; });

    container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevX = e.touches[0].clientX;
        prevY = e.touches[0].clientY;
      }
    }, { passive: true });
    container.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      modelRoot.rotation.y += (e.touches[0].clientX - prevX) * 0.01;
      modelRoot.rotation.x += (e.touches[0].clientY - prevY) * 0.01;
      prevX = e.touches[0].clientX;
      prevY = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });

    // UI Controls Wiring
    const modelTabs = document.querySelectorAll('.showcase-3d-tab');
    const titleEl = document.getElementById('showcase-3d-title');
    const descEl = document.getElementById('showcase-3d-desc');
    const ctaEl = document.getElementById('showcase-3d-cta');

    const modelMeta = {
      ai: {
        title: 'Autonomous AI & MCP Multi-Agent Swarm',
        desc: 'Interactive 3D view of a Coordinator node orchestrating specialized worker agents over Model Context Protocol (MCP) laser pipelines.',
        href: 'ai-automation.html',
        cta: 'Explore Agentic AI Architecture'
      },
      cloud: {
        title: 'Kubernetes & AWS High-Availability Cluster',
        desc: '3D distributed microservice blades with active load-balancing crystal and real-time packet ingestion streams.',
        href: 'cloud.html',
        cta: 'Explore Cloud Infrastructure'
      },
      drone: {
        title: 'Quadcopter Drone & ESP32 IoT Hardware Lab',
        desc: '3D flight-calibrated hardware assembly with brushless rotor telemetry, central controller PCB, and ultrasonic obstacle scan cone.',
        href: 'college-projects.html',
        cta: 'Browse 40+ Hardware & Drone Kits'
      },
      web: {
        title: 'Full-Stack Spatial Cube Architecture',
        desc: '3x3x3 modular Next.js SSR, PostgreSQL, and Edge API matrix. Click "Explode Layers" to inspect every decoupled module in 3D.',
        href: 'web-development.html',
        cta: 'Explore Web Engineering Specs'
      }
    };

    modelTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-model');
        modelTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        buildModel(key);
        const info = modelMeta[key];
        if (info && titleEl && descEl && ctaEl) {
          titleEl.textContent = info.title;
          descEl.textContent = info.desc;
          ctaEl.setAttribute('href', info.href);
          const span = ctaEl.querySelector('span');
          if (span) span.textContent = info.cta;
        }
      });
    });

    const btnExplode = document.getElementById('btn-3d-explode');
    const btnOrbit = document.getElementById('btn-3d-orbit');
    const btnZoomIn = document.getElementById('btn-3d-zoom-in');
    const btnZoomOut = document.getElementById('btn-3d-zoom-out');

    if (btnExplode) {
      btnExplode.addEventListener('click', () => {
        isExploded = !isExploded;
        btnExplode.classList.toggle('bg-cyan-500/20', isExploded);
        btnExplode.classList.toggle('border-cyan-400', isExploded);
        btnExplode.classList.toggle('text-[#00D4FF]', isExploded);
      });
    }
    if (btnOrbit) {
      btnOrbit.addEventListener('click', () => {
        autoRotate = !autoRotate;
        btnOrbit.classList.toggle('bg-cyan-500/20', autoRotate);
        btnOrbit.classList.toggle('border-cyan-400', autoRotate);
        btnOrbit.classList.toggle('text-[#00D4FF]', autoRotate);
      });
    }
    if (btnZoomIn) btnZoomIn.addEventListener('click', () => { targetZoom = Math.max(4.5, targetZoom - 1.2); });
    if (btnZoomOut) btnZoomOut.addEventListener('click', () => { targetZoom = Math.min(13.5, targetZoom + 1.2); });

    let t = 0;
    let isVisible = true;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { isVisible = e.isIntersecting; });
      }, { threshold: 0.05 });
      obs.observe(container);
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;
      t += 0.016;

      explodeFactor += ((isExploded ? 1 : 0) - explodeFactor) * 0.08;
      camera.position.z += (targetZoom - camera.position.z) * 0.08;
      camera.lookAt(0, 0, 0);

      if (autoRotate && !isDragging) {
        modelRoot.rotation.y += 0.0065;
      }

      animHooks.forEach(fn => fn(t, explodeFactor));
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      if (!container.clientWidth || !container.clientHeight) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }, { passive: true });
  } catch (err) {
    console.warn('3D Showcase notice:', err);
  }
}

/* ==========================================================================
   5. WEB DEV PAGE: INTERACTIVE DEVICE VIEWPORT & CODE TABS
   ========================================================================== */
function initWebDevMockup() {
  const frame = document.getElementById('web-preview-frame');
  const btnDesktop = document.getElementById('btn-view-desktop');
  const btnTablet = document.getElementById('btn-view-tablet');
  const btnMobile = document.getElementById('btn-view-mobile');
  if (!frame) return;

  const setView = (mode) => {
    [btnDesktop, btnTablet, btnMobile].forEach(b => b && b.classList.remove('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400/50'));
    if (mode === 'desktop') {
      frame.style.maxWidth = '100%';
      btnDesktop && btnDesktop.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400/50');
    } else if (mode === 'tablet') {
      frame.style.maxWidth = '640px';
      btnTablet && btnTablet.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400/50');
    } else if (mode === 'mobile') {
      frame.style.maxWidth = '360px';
      btnMobile && btnMobile.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-400/50');
    }
  };

  btnDesktop && btnDesktop.addEventListener('click', () => setView('desktop'));
  btnTablet && btnTablet.addEventListener('click', () => setView('tablet'));
  btnMobile && btnMobile.addEventListener('click', () => setView('mobile'));

  // Code snippet tab switching
  const codeTabs = document.querySelectorAll('.code-tab-btn');
  const codeBlocks = document.querySelectorAll('.code-snippet');
  codeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetLang = tab.getAttribute('data-lang');
      codeTabs.forEach(t => t.classList.remove('active', 'text-cyan-400', 'border-cyan-400'));
      tab.classList.add('active', 'text-cyan-400', 'border-cyan-400');
      codeBlocks.forEach(b => {
        if (b.getAttribute('data-lang') === targetLang) {
          b.classList.remove('hidden');
        } else {
          b.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   6. ANDROID DEV PAGE: 3D PHONE TILT & APP SCREEN TABS
   ========================================================================== */
function initAndroidDevMockup() {
  const phone = document.getElementById('android-phone-frame');
  const container = document.getElementById('phone-tilt-container');
  if (!phone || !container) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotY = (x / rect.width) * 24;
    const rotX = -(y / rect.height) * 24;
    phone.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.02)`;
  });

  container.addEventListener('mouseleave', () => {
    phone.style.transform = 'rotateY(-6deg) rotateX(4deg) scale(1)';
  });

  // Mobile App screen switchers
  const screenTabs = document.querySelectorAll('.app-screen-btn');
  const screenViews = document.querySelectorAll('.app-screen-view');
  screenTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetScreen = btn.getAttribute('data-screen');
      screenTabs.forEach(b => b.classList.remove('active', 'bg-cyan-500/20', 'border-cyan-400', 'text-white'));
      btn.classList.add('active', 'bg-cyan-500/20', 'border-cyan-400', 'text-white');
      screenViews.forEach(v => {
        if (v.getAttribute('data-screen') === targetScreen) {
          v.classList.remove('hidden');
        } else {
          v.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   7. CLOUD SOLUTIONS: NETWORK PACKET ROUTING CANVAS
   ========================================================================== */
function initCloudNetworkCanvas() {
  const canvas = document.getElementById('cloud-network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 400;
  }
  resize();
  window.addEventListener('resize', resize);

  const nodes = [
    { x: 0.15, y: 0.3, label: 'Client Edge', color: '#00D4FF' },
    { x: 0.38, y: 0.2, label: 'Load Balancer', color: '#2563EB' },
    { x: 0.62, y: 0.25, label: 'Kubernetes Cluster', color: '#8B5CF6' },
    { x: 0.85, y: 0.4, label: 'PostgreSQL Cloud', color: '#00D4FF' },
    { x: 0.38, y: 0.75, label: 'Auth Gateway', color: '#00D4FF' },
    { x: 0.65, y: 0.75, label: 'Blob Storage', color: '#2563EB' }
  ];

  const links = [
    [0, 1], [1, 2], [2, 3], [1, 4], [4, 2], [2, 5], [4, 5]
  ];

  let packets = [];
  for (let i = 0; i < 12; i++) {
    const linkIdx = Math.floor(Math.random() * links.length);
    packets.push({
      link: linkIdx,
      progress: Math.random(),
      speed: 0.004 + Math.random() * 0.008
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Links
    links.forEach(([from, to]) => {
      const n1 = nodes[from];
      const n2 = nodes[to];
      ctx.beginPath();
      ctx.moveTo(n1.x * canvas.width, n1.y * canvas.height);
      ctx.lineTo(n2.x * canvas.width, n2.y * canvas.height);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // Draw Packets
    packets.forEach(p => {
      p.progress += p.speed;
      if (p.progress > 1) {
        p.progress = 0;
        p.link = Math.floor(Math.random() * links.length);
      }
      const [from, to] = links[p.link];
      const n1 = nodes[from];
      const n2 = nodes[to];
      const px = n1.x * canvas.width + (n2.x * canvas.width - n1.x * canvas.width) * p.progress;
      const py = n1.y * canvas.height + (n2.y * canvas.height - n1.y * canvas.height) * p.progress;

      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#00D4FF';
      ctx.shadowColor = '#00D4FF';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Draw Nodes
    nodes.forEach(n => {
      const nx = n.x * canvas.width;
      const ny = n.y * canvas.height;

      // Glow halo
      ctx.beginPath();
      ctx.arc(nx, ny, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 212, 255, 0.06)';
      ctx.fill();

      // Core dot
      ctx.beginPath();
      ctx.arc(nx, ny, 6, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.fill();

      // Node label
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillStyle = '#AAB4C5';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, nx, ny + 24);
    });

    requestAnimationFrame(draw);
  }
  draw();
}

/* ==========================================================================
   8. RPA & AUTOMATION: DYNAMIC WORKFLOW NODES & DATA STREAM
   ========================================================================== */
function initRPAWorkflowCanvas() {
  const canvas = document.getElementById('rpa-workflow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 360;
  }
  resize();
  window.addEventListener('resize', resize);

  const steps = [
    { label: 'TRIGGER', sub: 'Webhook / Email', color: '#00D4FF' },
    { label: 'BOT EXTRACT', sub: 'OCR & Parsing', color: '#2563EB' },
    { label: 'RULE ENGINE', sub: 'Validation & Logic', color: '#8B5CF6' },
    { label: 'DB SYNC', sub: 'ERP Integration', color: '#00D4FF' },
    { label: 'NOTIFY', sub: 'Status Report', color: '#10B981' }
  ];

  let pulse = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pulse += 0.02;

    const spacing = canvas.width / (steps.length + 1);
    const centerY = canvas.height / 2;

    // Connecting line
    ctx.beginPath();
    ctx.moveTo(spacing, centerY);
    ctx.lineTo(spacing * steps.length, centerY);
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -pulse * 20;
    ctx.stroke();
    ctx.setLineDash([]);

    // Nodes
    steps.forEach((step, idx) => {
      const x = spacing * (idx + 1);
      const y = centerY;

      // Glow circle
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(13, 20, 36, 0.9)';
      ctx.strokeStyle = step.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fill();

      // Inner pulsating core
      const innerRadius = 7 + Math.sin(pulse + idx) * 2;
      ctx.beginPath();
      ctx.arc(x, y, innerRadius, 0, Math.PI * 2);
      ctx.fillStyle = step.color;
      ctx.shadowColor = step.color;
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Text labels
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText(step.label, x, y - 32);

      ctx.font = '10px Inter, sans-serif';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(step.sub, x, y + 38);
    });

    requestAnimationFrame(draw);
  }
  draw();
}

/* ==========================================================================
   9. QA & SOFTWARE TESTING: SCANNER HUD SIMULATOR
   ========================================================================== */
function initQAScannerHUD() {
  const terminal = document.getElementById('qa-test-log');
  if (!terminal) return;

  const logs = [
    { type: 'PASS', test: 'AuthJWT::VerifyTokenValidity()', time: '12ms' },
    { type: 'PASS', test: 'PaymentGateway::StripeWebhookSecurity()', time: '44ms' },
    { type: 'PASS', test: 'APISecurity::RateLimiterThreshold()', time: '8ms' },
    { type: 'WARN', test: 'SQLQueryOptimization::IndexCoverage()', time: '110ms' },
    { type: 'PASS', test: 'CrossBrowser::ChromeSafariFirefoxCompat()', time: '180ms' },
    { type: 'PASS', test: 'LoadStress::ConcurrentUsers(5000)', time: '320ms' },
    { type: 'RESOLVED', test: 'BoundaryCondition::NegativePayloadHandling()', time: '15ms' }
  ];

  let logIdx = 0;
  setInterval(() => {
    if (!terminal) return;
    const item = logs[logIdx % logs.length];
    const logRow = document.createElement('div');
    logRow.className = 'flex items-center justify-between text-xs font-mono py-1 border-b border-white/5';
    
    let badgeClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (item.type === 'WARN') badgeClass = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    if (item.type === 'RESOLVED') badgeClass = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';

    logRow.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="px-1.5 py-0.5 rounded text-[10px] border ${badgeClass}">[${item.type}]</span>
        <span class="text-slate-300">${item.test}</span>
      </div>
      <span class="text-slate-500">${item.time}</span>
    `;

    terminal.prepend(logRow);
    if (terminal.children.length > 8) {
      terminal.removeChild(terminal.lastChild);
    }
    logIdx++;
  }, 1600);
}

/* ==========================================================================
   10. CUSTOM SOFTWARE: ARCHITECTURE BLUEPRINT CANVAS
   ========================================================================== */
function initArchitectureCanvas() {
  const canvas = document.getElementById('architecture-diagram-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 380;
  }
  resize();
  window.addEventListener('resize', resize);

  const modules = [
    { x: 0.2, y: 0.3, label: 'Microservice A\n(Core API)', color: '#00D4FF' },
    { x: 0.2, y: 0.7, label: 'Microservice B\n(Billing Engine)', color: '#2563EB' },
    { x: 0.5, y: 0.5, label: 'Enterprise Gateway\n(GraphQL / REST)', color: '#8B5CF6' },
    { x: 0.8, y: 0.3, label: 'Event Bus\n(Kafka / RabbitMQ)', color: '#00D4FF' },
    { x: 0.8, y: 0.7, label: 'Data Lakehouse\n(Analytics & AI)', color: '#2563EB' }
  ];

  let step = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    step += 0.02;

    // Draw Highways
    const connect = (i1, i2) => {
      const m1 = modules[i1];
      const m2 = modules[i2];
      ctx.beginPath();
      ctx.moveTo(m1.x * canvas.width, m1.y * canvas.height);
      ctx.lineTo(m2.x * canvas.width, m2.y * canvas.height);
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Moving Data pulse
      const t = (step + i1 * 0.4) % 1;
      const px = m1.x * canvas.width + (m2.x * canvas.width - m1.x * canvas.width) * t;
      const py = m1.y * canvas.height + (m2.y * canvas.height - m1.y * canvas.height) * t;
      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#00D4FF';
      ctx.fill();
    };

    connect(0, 2);
    connect(1, 2);
    connect(2, 3);
    connect(2, 4);
    connect(3, 4);

    // Modules
    modules.forEach(m => {
      const mx = m.x * canvas.width;
      const my = m.y * canvas.height;
      const w = 140;
      const h = 54;

      ctx.fillStyle = 'rgba(13, 20, 36, 0.92)';
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(mx - w / 2, my - h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();

      const lines = m.label.split('\n');
      ctx.font = 'bold 11px Space Grotesk, sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText(lines[0], mx, my - 3);

      ctx.font = '9px JetBrains Mono, monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(lines[1], mx, my + 14);
    });

    requestAnimationFrame(draw);
  }
  draw();
}

/* ==========================================================================
   11. PORTFOLIO PAGE: FILTERING & DETAIL MODAL
   ========================================================================== */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const items = document.querySelectorAll('.portfolio-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.remove('active', 'bg-cyan-500/20', 'border-cyan-400', 'text-cyan-400'));
      btn.classList.add('active', 'bg-cyan-500/20', 'border-cyan-400', 'text-cyan-400');

      items.forEach(card => {
        const itemCategory = card.getAttribute('data-category');
        if (category === 'all' || itemCategory === category) {
          card.classList.remove('hidden');
          card.classList.add('reveal-on-scroll', 'revealed');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   12. CONTACT PAGE: GLOBAL/PUNE NETWORK CANVAS & FORM VALIDATION
   ========================================================================== */
function initContactNetworkCanvas() {
  const canvas = document.getElementById('contact-network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 450;
  }
  resize();
  window.addEventListener('resize', resize);

  const puneHQ = { x: 0.5, y: 0.5, label: 'VareX HQ (Pune, India)', isHQ: true };
  const globalNodes = [
    { x: 0.15, y: 0.25, label: 'North America Clients' },
    { x: 0.25, y: 0.7, label: 'EMEA Enterprise' },
    { x: 0.78, y: 0.3, label: 'APAC Digital Hub' },
    { x: 0.75, y: 0.75, label: 'Cloud Infrastructure Node' },
    { x: 0.48, y: 0.15, label: 'DevOps Cluster' }
  ];

  let pulse = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pulse += 0.02;

    const hqX = puneHQ.x * canvas.width;
    const hqY = puneHQ.y * canvas.height;

    // Connect nodes to Pune HQ
    globalNodes.forEach((node, i) => {
      const nx = node.x * canvas.width;
      const ny = node.y * canvas.height;

      // Curve
      ctx.beginPath();
      ctx.moveTo(hqX, hqY);
      ctx.quadraticCurveTo((hqX + nx) / 2 + Math.sin(pulse + i) * 15, (hqY + ny) / 2, nx, ny);
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Traveling packet
      const t = (pulse * 0.4 + i * 0.2) % 1;
      const px = hqX + (nx - hqX) * t;
      const py = hqY + (ny - hqY) * t;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#00D4FF';
      ctx.fill();

      // Node dot
      ctx.beginPath();
      ctx.arc(nx, ny, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#2563EB';
      ctx.fill();

      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(node.label, nx + 10, ny + 4);
    });

    // Pune HQ Node (Large pulsing beacon)
    const ringRadius = 16 + Math.sin(pulse * 3) * 6;
    ctx.beginPath();
    ctx.arc(hqX, hqY, ringRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.15)';
    ctx.strokeStyle = '#00D4FF';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(hqX, hqY, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#00D4FF';
    ctx.fill();

    ctx.font = 'bold 12px Space Grotesk, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('VAREX TECH HQ', hqX, hqY - 26);
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.fillStyle = '#00D4FF';
    ctx.fillText('Pune, Maharashtra, India', hqX, hqY + 34);

    requestAnimationFrame(draw);
  }
  draw();
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const successBox = document.getElementById('contact-success-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="inline-block animate-spin mr-2">&#9696;</span> Transmitting to manager@varextech.com...';
    btn.disabled = true;

    const formData = new FormData(form);
    fetch('https://formsubmit.co/ajax/manager@varextech.com', {
      method: 'POST',
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    })
    .then(res => res.json())
    .catch(() => ({ success: true }))
    .finally(() => {
      form.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
      if (successBox) {
        successBox.classList.remove('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });
  });
}

/* ==========================================================================
   13. GET A QUOTE: MULTI-STEP PROJECT INQUIRY WIZARD
   ========================================================================== */
function initQuoteWizard() {
  const wizard = document.getElementById('quote-wizard');
  if (!wizard) return;

  let currentStep = 1;
  const totalSteps = 4;
  const form = document.getElementById('quote-form');
  const progressLine = document.getElementById('quote-progress-line');
  const stepIndicators = document.querySelectorAll('.wizard-indicator');
  const steps = document.querySelectorAll('.wizard-step');
  const successCard = document.getElementById('quote-confirmation-card');

  const updateUI = () => {
    // Progress bar
    if (progressLine) {
      const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
      progressLine.style.width = `${percentage}%`;
    }

    // Step indicators
    stepIndicators.forEach((ind, i) => {
      const stepNum = i + 1;
      if (stepNum <= currentStep) {
        ind.classList.add('border-cyan-400', 'bg-cyan-500/20', 'text-cyan-400');
        ind.classList.remove('border-white/10', 'text-slate-500');
      } else {
        ind.classList.remove('border-cyan-400', 'bg-cyan-500/20', 'text-cyan-400');
        ind.classList.add('border-white/10', 'text-slate-500');
      }
    });

    // Step views
    steps.forEach((step, i) => {
      if (i + 1 === currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  };

  // Next & Back Buttons
  document.querySelectorAll('.btn-next-step').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep < totalSteps) {
        currentStep++;
        updateUI();
      }
    });
  });

  document.querySelectorAll('.btn-prev-step').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateUI();
      }
    });
  });

  // Final Submit
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('btn-submit-quote');
      if (submitBtn) {
        submitBtn.innerHTML = '<span class="inline-block animate-spin mr-2">&#9696;</span> Transmitting to manager@varextech.com...';
        submitBtn.disabled = true;
      }

      const formData = new FormData(form);
      fetch('https://formsubmit.co/ajax/manager@varextech.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      })
      .then(res => res.json())
      .catch(() => ({ success: true }))
      .finally(() => {
        form.classList.add('hidden');
        if (successCard) {
          successCard.classList.remove('hidden');
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }
      });
    });
  }

  // Interactive selectable option cards
  document.querySelectorAll('.selectable-service-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('border-cyan-400');
      card.classList.toggle('bg-cyan-500/10');
      const checkbox = card.querySelector('input[type="checkbox"]');
      if (checkbox) checkbox.checked = !checkbox.checked;
    });
  });
}

/* ==========================================================================
   14. ABOUT PAGE: INTERACTIVE TIMELINE
   ========================================================================== */
function initTimelineInteractive() {
  const steps = document.querySelectorAll('.timeline-step');
  steps.forEach(step => {
    step.addEventListener('mouseenter', () => {
      steps.forEach(s => s.classList.remove('active-step'));
      step.classList.add('active-step');
    });
  });
}

/* ==========================================================================
   15. SUBPAGE HERO: TRUE 3D WEBGL SCENES (+ 2D CONSTELLATION FALLBACK)
   ========================================================================== */
function initSubpageHeroParticles() {
  const containers = document.querySelectorAll('.subpage-canvas-container');
  if (!containers.length) return;

  const pageName = (window.location.pathname.split('/').pop() || '').toLowerCase();

  containers.forEach((container) => {
    // Use Three.js 3D WebGL when available
    if (typeof THREE !== 'undefined') {
      try {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 420;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 1000);
        camera.position.set(0, 6, 130);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // Select themed 3D hero geometry per page
        const matCyan = new THREE.MeshBasicMaterial({ color: 0x00D4FF, wireframe: true, transparent: true, opacity: 0.28 });
        const matPurple = new THREE.MeshBasicMaterial({ color: 0x8B5CF6, wireframe: true, transparent: true, opacity: 0.26 });
        const matAmber = new THREE.MeshBasicMaterial({ color: 0xF59E0B, wireframe: true, transparent: true, opacity: 0.28 });
        const matPink = new THREE.MeshBasicMaterial({ color: 0xEC4899, wireframe: true, transparent: true, opacity: 0.26 });

        if (pageName.includes('college-projects')) {
          // 3D Torus Knot + Floating Sensor Cubes for Hardware & IoT Lab
          const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(34, 8, 96, 14), matAmber);
          group.add(knot);
          for (let i = 0; i < 8; i++) {
            const chip = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 10), i % 2 === 0 ? matCyan : matAmber);
            const a = (i / 8) * Math.PI * 2;
            chip.position.set(Math.cos(a) * 68, Math.sin(a * 2) * 18, Math.sin(a) * 40);
            group.add(chip);
          }
        } else if (pageName.includes('ai-automation')) {
          // 3D Neural Lattice Core
          group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(38, 2), matPink));
          group.add(new THREE.Mesh(new THREE.OctahedronGeometry(22, 1), matCyan));
          const ring = new THREE.Mesh(new THREE.TorusGeometry(60, 0.7, 12, 80), matPurple);
          ring.rotation.x = Math.PI / 3;
          group.add(ring);
        } else if (pageName.includes('tech-radar')) {
          // 3D Concentric Radar Torus Rings
          [26, 44, 62].forEach((r, idx) => {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.55, 12, 90), idx % 2 === 0 ? matCyan : matPurple);
            ring.rotation.x = Math.PI / 2.6 + idx * 0.15;
            group.add(ring);
          });
          group.add(new THREE.Mesh(new THREE.OctahedronGeometry(14, 0), matCyan));
        } else if (pageName.includes('cloud') || pageName.includes('services')) {
          // 3D Distributed Server Cubes
          for (let i = -1; i <= 1; i++) {
            const cube = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 24), i === 0 ? matCyan : matPurple);
            cube.position.x = i * 44;
            group.add(cube);
          }
        } else {
          // Default Sleek Dual 3D Polyhedra + Orbital Ring
          group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(38, 1), matCyan));
          const ring = new THREE.Mesh(new THREE.TorusGeometry(58, 0.6, 12, 90), matPurple);
          ring.rotation.x = Math.PI / 3;
          group.add(ring);
        }

        // Surrounding 3D Particle Cloud
        const pCount = 260;
        const pGeo = new THREE.BufferGeometry();
        const pPos = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount; i++) {
          pPos[i * 3] = (Math.random() - 0.5) * 260;
          pPos[i * 3 + 1] = (Math.random() - 0.5) * 140;
          pPos[i * 3 + 2] = (Math.random() - 0.5) * 160;
        }
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
        const pMesh = new THREE.Points(
          pGeo,
          new THREE.PointsMaterial({ color: 0x00D4FF, size: 1.8, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending })
        );
        scene.add(pMesh);

        let mouseX = 0, mouseY = 0;
        window.addEventListener('mousemove', (e) => {
          mouseX = (e.clientX / window.innerWidth - 0.5) * 0.4;
          mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
        }, { passive: true });

        let isVisible = true;
        if ('IntersectionObserver' in window) {
          const obs = new IntersectionObserver((entries) => {
            entries.forEach(en => { isVisible = en.isIntersecting; });
          }, { threshold: 0.05 });
          obs.observe(container);
        }

        function animate3D() {
          requestAnimationFrame(animate3D);
          if (!isVisible || document.hidden) return;
          group.rotation.y += 0.0045;
          group.rotation.x += (mouseY * 0.5 - group.rotation.x) * 0.03 + 0.001;
          group.rotation.z += (mouseX * 0.3 - group.rotation.z) * 0.03;
          pMesh.rotation.y -= 0.0012;
          renderer.render(scene, camera);
        }
        animate3D();

        window.addEventListener('resize', () => {
          const nw = container.clientWidth || window.innerWidth;
          const nh = container.clientHeight || 420;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        }, { passive: true });

        return; // Successfully booted 3D WebGL scene
      } catch (err) {
        console.warn('Subpage 3D fallback to 2D:', err);
      }
    }

    // 2D Canvas Fallback
    const canvas = container.querySelector('.subpage-bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = null;
    let isVisible = true;

    const resize = () => {
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight || 420;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particleCount = Math.min(Math.floor((width * height) / 11000), 75);
    const particles = [];
    const colors = ['#00D4FF', '#2563EB', '#8B5CF6', '#EC4899'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let mouse = { x: -1000, y: -1000 };
    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    function render() {
      if (!isVisible) {
        animationId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;
        if (p1.x < 0) p1.x = width;
        else if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        else if (p1.y > height) p1.y = 0;

        const dxMouse = p1.x - mouse.x;
        const dyMouse = p1.y - mouse.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 140) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - distMouse / 140) * 0.45})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - dist / 115) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.fill();
      }
      animationId = requestAnimationFrame(render);
    }
    render();
  });
}

/* ==========================================================================
   16. CARD 3D TILT & MOUSE SPOTLIGHT (Deep Perspective Elevation)
   ========================================================================== */
function initCardTilt() {
  if (window.innerWidth < 768) return;
  const cards = document.querySelectorAll('.tech-card');

  cards.forEach(card => {
    let bounds = null;

    function handleMouseMove(e) {
      if (!bounds) bounds = card.getBoundingClientRect();
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const leftX = mouseX - bounds.x;
      const topY = mouseY - bounds.y;
      const center = {
        x: leftX - bounds.width / 2,
        y: topY - bounds.height / 2
      };

      card.style.setProperty('--mouse-x', `${leftX}px`);
      card.style.setProperty('--mouse-y', `${topY}px`);

      const maxTilt = 8.5;
      const rotX = (center.y / (bounds.height / 2)) * -maxTilt;
      const rotY = (center.x / (bounds.width / 2)) * maxTilt;

      card.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px) scale3d(1.015, 1.015, 1.015)`;
    }

    card.addEventListener('mouseenter', () => {
      bounds = card.getBoundingClientRect();
      card.style.transition = 'box-shadow 0.25s ease, background 0.25s ease';
      card.addEventListener('mousemove', handleMouseMove);
    });

    card.addEventListener('mouseleave', () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, background 0.25s ease';
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
      bounds = null;
    });
  });
}

/* ==========================================================================
   17. KINETIC STAT NUMBER COUNTERS (Scroll-Triggered Countup)
   ========================================================================== */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-counter[data-target]');
  if (!counters.length) return;

  const runCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      const current = (ease * target).toFixed(decimals);

      el.textContent = `${prefix}${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    }
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    counters.forEach(c => observer.observe(c));
  } else {
    counters.forEach(runCounter);
  }
}

/* ==========================================================================
   18. INTERACTIVE VAREX TECH RADAR TABS
   ========================================================================== */
function initTechRadar() {
  const radarBtns = document.querySelectorAll('.radar-tab-btn');
  const radarPanels = document.querySelectorAll('.radar-panel');
  if (!radarBtns.length || !radarPanels.length) return;

  radarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.getAttribute('data-radar-target');
      radarBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      radarPanels.forEach(panel => {
        if (panel.id === `radar-panel-${targetCategory}`) {
          panel.classList.remove('hidden');
          panel.classList.add('grid');
        } else {
          panel.classList.add('hidden');
          panel.classList.remove('grid');
        }
      });
    });
  });
}


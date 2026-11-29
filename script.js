/**
 * VAREX TECH SOLUTIONS – High-Tech Interactive & 3D Motion Engine
 * Engineered for Multi-Page Premium Experience (DigiTech Robotics standard)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global components
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initLucideIcons();
  initSubpageHeroParticles();
  initCardTilt();
  initStatCounters();
  initTechRadar();

  // Page-specific initializers (only fire if target elements exist)
  initThreeJSHero();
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
});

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
   4. THREE.JS 3D HERO SPHERE (Homepage)
   ========================================================================== */
function initThreeJSHero() {
  const container = document.getElementById('hero-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Particle Cloud
    const particleCount = 1400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cyan = new THREE.Color('#00D4FF');
    const blue = new THREE.Color('#2563EB');
    const purple = new THREE.Color('#8B5CF6');

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 90 + (Math.random() - 0.5) * 20;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const mixedColor = cyan.clone();
      if (y > 30) mixedColor.lerp(purple, 0.6);
      else if (x > 0) mixedColor.lerp(blue, 0.5);

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    mainGroup.add(particles);

    // 2. Wireframe Core
    const wireGeo = new THREE.IcosahedronGeometry(55, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00D4FF,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    mainGroup.add(wireMesh);

    // 3. Orbiting Rings
    const ringGeo = new THREE.TorusGeometry(110, 0.5, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x2563EB,
      transparent: true,
      opacity: 0.4
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    mainGroup.add(ring2);

    // Mouse Tracking Parallax
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX - windowHalfX) * 0.0008;
      mouseY = (e.clientY - windowHalfY) * 0.0008;
    }, { passive: true });

    function animate() {
      requestAnimationFrame(animate);
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      mainGroup.rotation.y += 0.003;
      mainGroup.rotation.x += 0.001;

      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;

      mainGroup.rotation.y += targetX * 0.3;
      mainGroup.rotation.x += targetY * 0.3;

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
  } catch (err) {
    console.warn('Three.js initialization notice:', err);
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
   15. SUBPAGE HERO INTERACTIVE PARTICLE CONSTELLATION & SCANNER
   ========================================================================== */
function initSubpageHeroParticles() {
  const canvases = document.querySelectorAll('.subpage-bg-canvas');
  if (!canvases.length) return;

  canvases.forEach(canvas => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = null;
    let isVisible = true;

    const resize = () => {
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 420;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Dynamic responsive particle count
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

    // Mouse Tracking Parallax Connection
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

        // Kinetic movement
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0) p1.x = width;
        else if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        else if (p1.y > height) p1.y = 0;

        // Reactive mouse connector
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

        // Inter-particle glowing lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.25;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.shadowColor = p1.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(render);
    }
    render();

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const wasVisible = isVisible;
          isVisible = entry.isIntersecting;
          if (isVisible && !wasVisible && !animationId) {
            render();
          }
        });
      }, { threshold: 0.05 });
      observer.observe(canvas);
    }
  });
}

/* ==========================================================================
   16. CARD 3D TILT & MOUSE SPOTLIGHT (DigiTech Standard Interaction)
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

      const maxTilt = 5;
      const rotX = (center.y / (bounds.height / 2)) * -maxTilt;
      const rotY = (center.x / (bounds.width / 2)) * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    }

    card.addEventListener('mouseenter', () => {
      bounds = card.getBoundingClientRect();
      card.style.transition = 'box-shadow 0.25s ease, background 0.25s ease';
      card.addEventListener('mousemove', handleMouseMove);
    });

    card.addEventListener('mouseleave', () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, background 0.25s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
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


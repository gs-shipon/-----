/**
 * DIGITAL UNIVERSE PORTFOLIO
 * Vanilla JavaScript — All systems handcrafted
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // ========== UTILITIES ==========
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

  function debounce(fn, ms) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }

  // ========== BOOT SEQUENCE ==========
  const BOOT_LINES = [
    'INITIALIZING SYSTEM...',
    'LOADING PORTFOLIO CORE...',
    'SCANNING DEVELOPER DATA...',
    'ESTABLISHING SECURE CONNECTION...',
    'LOADING CREATIVE MODULES...',
    'VERIFYING ACCESS...',
    'ACCESS GRANTED',
  ];

  async function runBootSequence() {
    const preloader = $('#preloader');
    const bootLog = $('#boot-log');
    const bootProgress = $('#boot-progress');
    const bootPercent = $('#boot-percent');
    const energyPulse = $('#energy-pulse');

    if (!preloader || prefersReducedMotion) {
      preloader?.classList.add('hidden');
      preloader?.setAttribute('aria-busy', 'false');
      document.body.classList.add('loaded');
      return;
    }

    let progress = 0;
    const step = 100 / BOOT_LINES.length;

    for (let i = 0; i < BOOT_LINES.length; i++) {
      await typeBootLine(bootLog, BOOT_LINES[i], i === BOOT_LINES.length - 1);
      progress += step;
      bootProgress.style.width = `${progress}%`;
      bootPercent.textContent = `${Math.round(progress)}%`;
      await delay(400 + Math.random() * 300);
    }

    await delay(500);
    energyPulse.classList.remove('hidden');
    energyPulse.classList.add('active');

    await delay(800);
    preloader.classList.add('hidden');
    preloader.setAttribute('aria-busy', 'false');
    document.body.classList.add('loaded');
    showAchievement('Universe Online — Welcome, Explorer');
  }

  function typeBootLine(container, text, isFinal) {
    return new Promise((resolve) => {
      const line = document.createElement('div');
      line.className = `boot-line${isFinal ? ' glitch' : ''}`;
      line.textContent = '> ';
      container.appendChild(line);

      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          line.textContent = '> ' + text.slice(0, i + 1);
          i++;
        } else {
          clearInterval(interval);
          if (isFinal) line.style.color = '#00f0ff';
          resolve();
        }
      }, 30);
    });
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // ========== STARFIELD CANVAS ==========
  class Starfield {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.stars = [];
      this.layers = 3;
      this.mouse = { x: 0.5, y: 0.5 };
      this.running = false;
      this.resize();
      this.initStars();
      window.addEventListener('resize', debounce(() => this.resize(), 200));
      if (!isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
          this.mouse.x = e.clientX / window.innerWidth;
          this.mouse.y = e.clientY / window.innerHeight;
        });
      }
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width * devicePixelRatio;
      this.canvas.height = this.height * devicePixelRatio;
      this.canvas.style.width = this.width + 'px';
      this.canvas.style.height = this.height + 'px';
      this.ctx.scale(devicePixelRatio, devicePixelRatio);
      this.initStars();
    }

    initStars() {
      const count = window.innerWidth < 768 ? 120 : 250;
      this.stars = [];
      for (let l = 0; l < this.layers; l++) {
        const layerStars = Math.floor(count / this.layers);
        for (let i = 0; i < layerStars; i++) {
          this.stars.push({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            z: l + 1,
            size: (l + 1) * 0.4 + Math.random() * 0.8,
            opacity: 0.2 + Math.random() * 0.6,
            twinkle: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.animate();
    }

    animate() {
      if (!this.running) return;
      this.ctx.clearRect(0, 0, this.width, this.height);

      const parallaxX = (this.mouse.x - 0.5) * 30;
      const parallaxY = (this.mouse.y - 0.5) * 30;

      for (const star of this.stars) {
        const px = star.x + parallaxX * star.z * 0.3;
        const py = star.y + parallaxY * star.z * 0.3;
        const twinkle = Math.sin(Date.now() * 0.002 + star.twinkle) * 0.3 + 0.7;

        this.ctx.beginPath();
        this.ctx.arc(px, py, star.size, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
        this.ctx.fill();
      }

      requestAnimationFrame(() => this.animate());
    }

    stop() {
      this.running = false;
    }
  }

  // ========== PARTICLE SYSTEM ==========
  class ParticleSystem {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.mouse = { x: -1000, y: -1000 };
      this.running = false;
      this.maxParticles = window.innerWidth < 768 ? 30 : 60;
      this.resize();
      window.addEventListener('resize', debounce(() => this.resize(), 200));
      if (!isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
          this.mouse.x = e.clientX;
          this.mouse.y = e.clientY;
        });
      }
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width * devicePixelRatio;
      this.canvas.height = this.height * devicePixelRatio;
      this.canvas.style.width = this.width + 'px';
      this.canvas.style.height = this.height + 'px';
      this.ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      this.maxParticles = window.innerWidth < 768 ? 30 : 60;
    }

    spawn() {
      if (this.particles.length >= this.maxParticles) return;
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: 1,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? '#00f0ff' : '#ff00aa',
      });
    }

    start() {
      if (this.running || prefersReducedMotion) return;
      this.running = true;
      this.loop();
    }

    loop() {
      if (!this.running) return;
      this.ctx.clearRect(0, 0, this.width, this.height);

      if (Math.random() < 0.1) this.spawn();

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > 0) {
          p.vx -= (dx / dist) * 0.02;
          p.vy -= (dy / dist) * 0.02;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.002;

        if (p.life <= 0 || p.x < 0 || p.x > this.width || p.y < 0 || p.y > this.height) {
          this.particles.splice(i, 1);
          continue;
        }

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.life * 0.6;
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  // ========== CUSTOM CURSOR ==========
  class CustomCursor {
    constructor() {
      if (isTouchDevice || prefersReducedMotion) return;

      this.el = $('#cursor');
      if (!this.el) return;

      this.ring = this.el.querySelector('.cursor-ring');
      this.dot = this.el.querySelector('.cursor-dot');
      this.trail = this.el.querySelector('.cursor-trail');

      this.pos = { x: 0, y: 0 };
      this.target = { x: 0, y: 0 };
      this.trailPos = { x: 0, y: 0 };

      document.body.classList.add('custom-cursor');

      window.addEventListener('mousemove', (e) => {
        this.target.x = e.clientX;
        this.target.y = e.clientY;
      });

      window.addEventListener('mousedown', () => this.el.classList.add('cursor-click'));
      window.addEventListener('mouseup', () => this.el.classList.remove('cursor-click'));

      document.addEventListener('mouseover', (e) => {
        const t = e.target.closest('a, button, .magnetic, .portal-card, .dna-node, .planet, .service-cube');
        this.el.classList.toggle('cursor-hover', !!t);
      });

      this.animate();
      this.watchSections();
    }

    animate() {
      this.pos.x = lerp(this.pos.x, this.target.x, 0.2);
      this.pos.y = lerp(this.pos.y, this.target.y, 0.2);
      this.trailPos.x = lerp(this.trailPos.x, this.target.x, 0.08);
      this.trailPos.y = lerp(this.trailPos.y, this.target.y, 0.08);

      this.dot.style.left = this.pos.x + 'px';
      this.dot.style.top = this.pos.y + 'px';
      this.ring.style.left = this.pos.x + 'px';
      this.ring.style.top = this.pos.y + 'px';
      this.trail.style.left = this.trailPos.x + 'px';
      this.trail.style.top = this.trailPos.y + 'px';

      requestAnimationFrame(() => this.animate());
    }

    watchSections() {
      const sections = $$('[data-section]');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.el.dataset.section = entry.target.dataset.section;
            }
          });
        },
        { threshold: 0.3 }
      );
      sections.forEach((s) => observer.observe(s));
    }
  }

  // ========== MAGNETIC ELEMENTS ==========
  function initMagnetic() {
    if (isTouchDevice) return;

    $$('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  // ========== ROLE ROTATOR ==========
  const ROLES = [
    'FRONTEND DEVELOPER',
    'UI ENGINEER',
    'CREATIVE CODER',
    'INTERACTION DESIGNER',
    'DIGITAL ARCHITECT',
  ];

  function initRoleRotator() {
    const el = $('#role-text');
    if (!el || prefersReducedMotion) return;

    let index = 0;
    setInterval(() => {
      el.classList.add('out');
      setTimeout(() => {
        index = (index + 1) % ROLES.length;
        el.textContent = ROLES[index];
        el.classList.remove('out');
      }, 500);
    }, 3000);
  }

  // ========== HERO PARALLAX ==========
  function initHeroParallax() {
    if (isTouchDevice || prefersReducedMotion) return;

    const station = $('[data-parallax]');
    if (!station) return;

    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      station.style.transform = `perspective(1200px) rotateY(${x * 0.05}deg) rotateX(${-y * 0.05}deg)`;
    });
  }

  // ========== DNA PANELS ==========
  const DNA_DATA = {
    journey: {
      title: 'THE JOURNEY',
      text: 'From curiosity-driven experiments to production-grade interfaces — every line of code is a step deeper into the digital cosmos. Six years of relentless exploration and growth.',
    },
    mission: {
      title: 'THE MISSION',
      text: 'To craft experiences that transcend the screen — where technology meets artistry, and users feel like they are exploring, not browsing.',
    },
    experience: {
      title: 'EXPERIENCE',
      text: 'Senior UI Engineer with expertise across SaaS, e-commerce, and creative agencies. Led design systems, mentored teams, and shipped award-nominated products.',
    },
    goals: {
      title: 'GOALS',
      text: 'Push the boundaries of what is possible in the browser. Master WebGPU, advance accessibility, and build tools that empower other creators.',
    },
    vision: {
      title: 'VISION',
      text: 'A future where the web is a living universe — immersive, inclusive, and impossibly beautiful. I am building that future, one interface at a time.',
    },
  };

  function initDNA() {
    const panel = $('#dna-panel');
    const title = $('#dna-panel-title');
    const text = $('#dna-panel-text');

    $$('.dna-node').forEach((node) => {
      node.addEventListener('click', () => {
        const key = node.dataset.node;
        const data = DNA_DATA[key];
        if (!data) return;

        $$('.dna-node').forEach((n) => n.classList.remove('active'));
        node.classList.add('active');

        title.textContent = data.title;
        text.textContent = data.text;
        panel.classList.add('visible');

        if (window.innerWidth < 1024) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    // Auto-select first on desktop
    if (window.innerWidth >= 1024) {
      $('.dna-node')?.click();
    }
  }

  // ========== SCROLL ANIMATIONS ==========
  function initScrollAnimations() {
    const sections = $$('.section');
    const milestones = $$('[data-milestone]');
    const portals = $$('[data-portal]:not([data-secret])');
    const statsSection = $('#stats');

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    sections.forEach((s) => sectionObserver.observe(s));

    const milestoneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            spawnBurst(entry.target.querySelector('.milestone-checkpoint'));
          }
        });
      },
      { threshold: 0.5 }
    );
    milestones.forEach((m) => milestoneObserver.observe(m));

    const portalObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('portal-active'), i * 100);
          }
        });
      },
      { threshold: 0.2 }
    );
    portals.forEach((p) => portalObserver.observe(p));

    if (statsSection) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            animateStats();
            statsObserver.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      statsObserver.observe(statsSection);
    }
  }

  function spawnBurst(el) {
    if (!el || prefersReducedMotion) return;
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = '';
  }

  // ========== STATS COUNTERS ==========
  let statsAnimated = false;
  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    $$('.stat-item').forEach((item) => {
      item.classList.add('animated');
      const target = parseInt(item.dataset.stat, 10);
      const suffix = item.querySelector('.stat-ring')?.dataset.suffix || '';
      const valueEl = item.querySelector('.stat-value');
      const duration = 2000;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        valueEl.textContent = suffix ? current + suffix : current;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }

  // ========== PORTAL DISTORTION ==========
  function initPortals() {
    $$('.portal-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * 100;
        const my = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', mx + '%');
        card.style.setProperty('--my', my + '%');
      });
    });
  }

  // ========== CONTACT FORM ==========
  const AI_HINTS = [
    'Tip: Be specific about your project goals for faster response.',
    'AI suggests: Include timeline and budget range if applicable.',
    'Pro tip: Mention your favorite color scheme or brand guidelines.',
  ];

  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    const messageField = $('#message');
    const typingHint = $('#typing-hint');

    messageField?.addEventListener('focus', () => {
      typingHint.classList.remove('hidden');
      typingHint.textContent = AI_HINTS[Math.floor(Math.random() * AI_HINTS.length)];
    });

    $$('.form-input').forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;
      $$('.form-input', form).forEach((input) => {
        if (!validateField(input)) valid = false;
      });
      if (!valid) return;

      const btn = form.querySelector('.btn-transmit');
      const btnText = btn.querySelector('.btn-transmit-text');
      const btnLoading = btn.querySelector('.btn-transmit-loading');
      const status = $('#form-status');

      btn.classList.add('transmitting');
      btnText.classList.add('hidden');
      btnLoading.classList.remove('hidden');
      btn.disabled = true;

      await delay(2500);

      btn.classList.remove('transmitting');
      btnText.classList.remove('hidden');
      btnLoading.classList.add('hidden');
      btn.disabled = false;

      status.textContent = '✓ TRANSMISSION SUCCESSFUL — Signal received across the cosmos';
      status.className = 'mt-4 font-mono text-sm text-center text-green-400';
      status.classList.remove('hidden');
      form.reset();
      showAchievement('Message Transmitted');
    });
  }

  function validateField(input) {
    const feedback = input.parentElement.querySelector('.field-feedback');
    let valid = true;
    let msg = '';

    if (!input.value.trim()) {
      valid = false;
      msg = 'FIELD REQUIRED';
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      valid = false;
      msg = 'INVALID SIGNAL FORMAT';
    }

    input.classList.toggle('valid', valid && input.value.trim());
    input.classList.toggle('invalid', !valid);
    feedback.textContent = msg;
    feedback.className = 'field-feedback ' + (valid ? 'success' : 'error');
    if (valid && input.value.trim()) feedback.textContent = '✓ VERIFIED';

    return valid;
  }

  // ========== NAVIGATION ==========
  function initNav() {
    const nav = $('#main-nav');
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');

    window.addEventListener('scroll', () => {
      nav?.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    toggle?.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      menu.classList.toggle('hidden', !open);
    });

    $$('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        menu?.classList.remove('open');
        menu?.classList.add('hidden');
        toggle?.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ========== HUD CLOCK ==========
  function initHUDClock() {
    const el = $('#hud-time');
    if (!el) return;
    function tick() {
      el.textContent = new Date().toTimeString().slice(0, 8);
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ========== ACHIEVEMENTS & AI MESSAGES ==========
  function showAchievement(text) {
    const toast = $('#achievement');
    if (!toast) return;
    toast.textContent = `◈ ${text}`;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  function showAIMessage(text) {
    const el = $('#ai-message');
    if (!el) return;
    el.textContent = `AI: ${text}`;
    el.classList.remove('hidden');
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 5000);
  }

  const AI_MESSAGES = [
    'The cosmos appreciates your curiosity.',
    'Did you know? This portfolio has zero framework dependencies.',
    'Scanning for creative collaborators...',
    'Your presence has been logged in the neural network.',
    'Warning: Excessive awesomeness detected.',
  ];

  function initRandomAI() {
    setInterval(() => {
      if (Math.random() < 0.15 && document.body.classList.contains('loaded')) {
        showAIMessage(AI_MESSAGES[Math.floor(Math.random() * AI_MESSAGES.length)]);
      }
    }, 45000);
  }

  // ========== KONAMI CODE ==========
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
  let konamiIndex = 0;

  function initKonami() {
    document.addEventListener('keydown', (e) => {
      if (e.code === KONAMI[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === KONAMI.length) {
          activateDevMode();
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    });

    $('#close-dev-mode')?.addEventListener('click', () => {
      $('#dev-mode')?.classList.add('hidden');
      matrixRunning = false;
    });
  }

  let matrixRunning = false;
  function activateDevMode() {
    const overlay = $('#dev-mode');
    overlay?.classList.remove('hidden');
    showAchievement('Developer Mode Unlocked');
    initMatrix();
    revealHiddenPortal();
  }

  function revealHiddenPortal() {
    const portal = $('.hidden-portal');
    if (portal) {
      portal.classList.add('revealed');
      portal.removeAttribute('aria-hidden');
      portal.tabIndex = 0;
    }
  }

  function initMatrix() {
    if (matrixRunning || prefersReducedMotion) return;
    matrixRunning = true;
    const canvas = $('#matrix-canvas');
    const ctx = canvas.getContext('2d');
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01';
    let columns;
    let drops;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / 14);
      drops = Array(columns).fill(1);
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      if (!matrixRunning) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0f0';
      ctx.font = '14px monospace';

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * 14, drops[i] * 14);
        if (drops[i] * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ========== CONSOLE EASTER EGG ==========
  function initConsoleEasterEgg() {
    console.log(
      '%c DIGITAL UNIVERSE %c\n%c You found the developer console. Respect. \n%c Try the Konami code for secrets... ',
      'background: #00f0ff; color: #050810; font-size: 20px; font-weight: bold; padding: 8px;',
      '',
      'color: #ff00aa; font-size: 12px;',
      'color: rgba(255,255,255,0.5); font-size: 10px;'
    );
  }

  // ========== SECRET KEYBOARD SHORTCUTS ==========
  function initSecretKeys() {
    let clickCount = 0;
    $('.avatar-core')?.addEventListener('click', () => {
      clickCount++;
      if (clickCount === 5) {
        showAchievement('Hologram Sync Complete');
        clickCount = 0;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '?' && e.shiftKey) {
        showAIMessage('Keyboard shortcuts: Konami code activates Developer Mode. Click avatar 5x for sync.');
      }
    });
  }

  // ========== LAZY INIT CANVASES ==========
  function initUniverse() {
    const starCanvas = $('#starfield');
    const particleCanvas = $('#particles');

    const starfield = starCanvas ? new Starfield(starCanvas) : null;
    const particles = particleCanvas ? new ParticleSystem(particleCanvas) : null;

    const startCanvases = () => {
      starfield?.start();
      particles?.start();
    };

    if (document.body.classList.contains('loaded')) {
      startCanvases();
    } else {
      const observer = new MutationObserver(() => {
        if (document.body.classList.contains('loaded')) {
          startCanvases();
          observer.disconnect();
        }
      });
      observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    // Pause when tab hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        starfield?.stop();
      } else if (document.body.classList.contains('loaded')) {
        starfield?.start();
      }
    });
  }

  // ========== INIT ==========
  async function init() {
    initConsoleEasterEgg();
    initHUDClock();
    initNav();
    initUniverse();

    await runBootSequence();

    new CustomCursor();
    initMagnetic();
    initRoleRotator();
    initHeroParallax();
    initDNA();
    initScrollAnimations();
    initPortals();
    initContactForm();
    initKonami();
    initRandomAI();
    initSecretKeys();

    // Mark hero visible immediately
    $('#hero')?.classList.add('visible');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

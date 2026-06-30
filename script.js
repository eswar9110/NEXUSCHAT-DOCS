/* =========================================================
   NEXUSCHAT — PRESENTATION WEBSITE
   script.js
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- AOS INIT ---------- */
  if (window.AOS) {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  /* ---------- CURSOR GLOW ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  window.addEventListener('mousemove', (e) => {
    if (!cursorGlow) return;
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });

  /* ---------- SCROLL PROGRESS BAR + NAVBAR STATE ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 40);
    updateActiveSlide();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- SLIDES / DOT NAV / KEYBOARD NAV ---------- */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsNav = document.getElementById('dotsNav');
  const slideNumEl = document.getElementById('slideNum');
  const slideTotalEl = document.getElementById('slideTotal');
  const navLinkEls = Array.from(document.querySelectorAll('.nav-links a'));

  if (slideTotalEl) slideTotalEl.textContent = String(slides.length).padStart(2, '0');

  // build dot nav
  slides.forEach((s, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot-link';
    dot.dataset.index = i;
    dot.dataset.label = s.dataset.title || ('Slide ' + (i + 1));
    dot.addEventListener('click', () => {
      s.scrollIntoView({ behavior: 'smooth' });
    });
    dotsNav && dotsNav.appendChild(dot);
  });
  const dotEls = dotsNav ? Array.from(dotsNav.children) : [];

  let currentIndex = 0;
  function updateActiveSlide() {
    const mid = window.scrollY + window.innerHeight * 0.4;
    let idx = 0;
    slides.forEach((s, i) => {
      if (s.offsetTop <= mid) idx = i;
    });
    if (idx !== currentIndex) currentIndex = idx;
    dotEls.forEach((d, i) => d.classList.toggle('active', i === idx));
    if (slideNumEl) slideNumEl.textContent = String(idx + 1).padStart(2, '0');

    // sync nav links active state by matching section id
    const activeId = slides[idx] ? slides[idx].id : '';
    navLinkEls.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
    });
  }

  // keyboard navigation
  const kbdHint = document.getElementById('kbdHint');
  let hintHidden = false;
  window.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'PageDown'].includes(e.key)) {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'Escape') {
      closeModal();
    }
  });

  function goToSlide(i) {
    if (i < 0 || i >= slides.length) return;
    slides[i].scrollIntoView({ behavior: 'smooth' });
    if (!hintHidden && kbdHint) { kbdHint.classList.add('hide'); hintHidden = true; }
  }

  window.addEventListener('scroll', () => {
    if (!hintHidden && window.scrollY > 80 && kbdHint) {
      kbdHint.classList.add('hide');
      hintHidden = true;
    }
  }, { passive: true });

  /* ---------- SCROLL CUE / NAV CTA ---------- */
  document.getElementById('scrollCue')?.addEventListener('click', () => goToSlide(1));
  document.getElementById('navCta')?.addEventListener('click', () => {
    document.getElementById('who')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.goto)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- MOBILE NAV BURGER ---------- */
  const navBurger = document.getElementById('navBurger');
  const navLinksWrap = document.getElementById('navLinks');
  navBurger?.addEventListener('click', () => {
    navLinksWrap.style.display = navLinksWrap.style.display === 'flex' ? 'none' : 'flex';
    navLinksWrap.style.cssText += 'flex-direction:column;position:fixed;top:64px;right:24px;background:rgba(10,10,18,0.95);padding:20px;border-radius:14px;border:1px solid rgba(255,255,255,0.08);';
  });

  /* ---------- THEME TOGGLE ---------- */
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
    themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    showToast(isLight ? 'Dark mode enabled' : 'Light mode enabled');
  });

  /* ---------- FULLSCREEN TOGGLE ---------- */
  document.getElementById('fullscreenToggle')?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => showToast('Fullscreen not available'));
    } else {
      document.exitFullscreen?.();
    }
  });

  /* ---------- TOAST HELPER ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- DEMO MODAL ---------- */
  const demoModal = document.getElementById('demoModal');
  function openModal() { demoModal?.classList.add('show'); }
  function closeModal() { demoModal?.classList.remove('show'); }
  document.getElementById('watchDemoBtn')?.addEventListener('click', openModal);
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  demoModal?.addEventListener('click', (e) => { if (e.target === demoModal) closeModal(); });

  /* ---------- DOWNLOAD PROPOSAL (placeholder) ---------- */
  function handleProposalDownload() {
    showToast('Proposal request received — our team will follow up by email.');
  }
  document.getElementById('downloadProposalBtn')?.addEventListener('click', handleProposalDownload);
  document.getElementById('downloadProposalBtn2')?.addEventListener('click', handleProposalDownload);
  document.getElementById('ctaScheduleBtn')?.addEventListener('click', () => showToast('Thanks! We will reach out to schedule your walkthrough.'));

  /* ---------- BUTTON RIPPLE EFFECT ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- HERO STAT COUNTERS ---------- */
  const statEls = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  statEls.forEach(el => statObserver.observe(el));

  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimal || '0', 10);
    const duration = 1800;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = formatNumber(value, decimals) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = formatNumber(target, decimals) + suffix;
    }
    requestAnimationFrame(frame);
  }

  function formatNumber(num, decimals) {
    if (decimals > 0) {
      return (num / 100).toFixed(decimals);
    }
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return Math.round(num).toLocaleString();
  }

  /* ---------- FEATURE TABS ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('panel-' + btn.dataset.tab)?.classList.add('active');
    });
  });

  /* ---------- CONSTELLATION CANVAS BACKGROUND (signature element) ---------- */
  function initConstellation(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, nodes = [];
    const NODE_COUNT = window.innerWidth < 700 ? 38 : 80;
    let mouse = { x: -9999, y: -9999 };

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function makeNodes() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6
      }));
    }
    resize();
    makeNodes();
    window.addEventListener('resize', () => { resize(); makeNodes(); });
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

    const purple = getComputedStyle(document.documentElement).getPropertyValue('--purple-2').trim() || '#a855f7';
    const cyan = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || '#22d3ee';

    function draw() {
      ctx.clearRect(0, 0, w, h);
      // update
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        // gentle mouse attraction
        const dx = mouse.x - n.x, dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          n.x -= dx * 0.002;
          n.y -= dy * 0.002;
        }
      });
      // connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;
          if (dist < maxDist) {
            ctx.strokeStyle = `rgba(124,58,237,${(1 - dist / maxDist) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      // nodes
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = Math.random() > 0.985 ? cyan : 'rgba(231,233,245,0.55)';
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }
  initConstellation('constellation');
  initConstellation('constellation2');

  /* ---------- CHART.JS — REVENUE MIX (DONUT) ---------- */
  function initCharts() {
    if (!window.Chart) return;
    const fontColor = 'rgba(231,233,245,0.7)';

    const revCanvas = document.getElementById('revenueChart');
    if (revCanvas) {
      new Chart(revCanvas, {
        type: 'doughnut',
        data: {
          labels: ['Business Subscriptions', 'Enterprise Contracts', 'Premium', 'AI Add-ons', 'Marketplace'],
          datasets: [{
            data: [34, 26, 18, 14, 8],
            backgroundColor: ['#7c3aed', '#3b82f6', '#22d3ee', '#a855f7', '#34d399'],
            borderColor: 'rgba(10,10,18,0.9)',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'right', labels: { color: fontColor, font: { family: 'Inter', size: 11 }, boxWidth: 12 } }
          },
          cutout: '62%'
        }
      });
    }

    const forecastCanvas = document.getElementById('forecastChart');
    if (forecastCanvas) {
      new Chart(forecastCanvas, {
        type: 'bar',
        data: {
          labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
          datasets: [{
            label: 'Projected Revenue ($M)',
            data: [1.2, 6.5, 22, 58, 120],
            backgroundColor: ctx => {
              const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200);
              g.addColorStop(0, '#7c3aed');
              g.addColorStop(1, '#22d3ee');
              return g;
            },
            borderRadius: 8,
            maxBarThickness: 46
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: fontColor, font: { family: 'JetBrains Mono', size: 11 } }, grid: { display: false } },
            y: { ticks: { color: fontColor, font: { family: 'JetBrains Mono', size: 11 } }, grid: { color: 'rgba(255,255,255,0.06)' } }
          }
        }
      });
    }
  }
  // wait briefly for Chart.js CDN to register, then init when canvases are near viewport
  const chartObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        initCharts();
        obs.disconnect();
      }
    });
  }, { threshold: 0.2 });
  const firstChartCanvas = document.getElementById('revenueChart');
  if (firstChartCanvas) chartObserver.observe(firstChartCanvas);

  /* ---------- MOUSE WHEEL "SNAP-ASSIST" (subtle, non-blocking) ---------- */
  // Intentionally left as native smooth scrolling to respect user control;
  // keyboard arrows above provide explicit slide-to-slide navigation.

});

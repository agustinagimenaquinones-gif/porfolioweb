/* ===============================================
   BECOMING AGUSTINA — script.js
   =============================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── NAVBAR SCROLL ─────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }, { passive: true });

  /* ─── MOBILE MENU ───────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const overlay   = document.getElementById('overlay');

  function closeMobileNav() {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
  function openMobileNav() {
    hamburger.classList.add('active');
    mobileNav.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  hamburger?.addEventListener('click', () => {
    hamburger.classList.contains('active') ? closeMobileNav() : openMobileNav();
  });
  overlay?.addEventListener('click', closeMobileNav);

  document.querySelectorAll('.mobile-nav a').forEach(a =>
    a.addEventListener('click', closeMobileNav)
  );

  /* ─── TYPEWRITER HERO ───────────────────────── */
  const roles = [
    'Emprendedora',
    'Creadora de Contenido',
    'Apasionada por la IA',
    'Constructora de Ideas',
    'Innovación y Futuro'
  ];
  let roleIdx = 0, charIdx = 0, deleting = false;
  const typeEl = document.getElementById('heroType');

  function type() {
    if (!typeEl) return;
    const current = roles[roleIdx];
    if (!deleting) {
      typeEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      typeEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 60 : 95);
  }
  type();

  /* ─── TIMELINE ACCORDION ────────────────────── */
  document.querySelectorAll('.timeline-card').forEach(card => {
    card.addEventListener('click', () => {
      const item = card.closest('.timeline-item');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.timeline-item').forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  /* ─── SKILL BARS ────────────────────────────── */
  function animateSkills() {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      const pct = bar.dataset.pct;
      bar.style.width = pct + '%';
    });
  }

  /* ─── SCROLL REVEAL + SKILL TRIGGER ────────── */
  const revealEls = document.querySelectorAll('.reveal');
  let skillsAnimated = false;

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObs.observe(el));

  const skillsSection = document.getElementById('habilidades');
  if (skillsSection) {
    const skillObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !skillsAnimated) {
        skillsAnimated = true;
        animateSkills();
      }
    }, { threshold: 0.2 });
    skillObs.observe(skillsSection);
  }

  /* ─── PROJECTS FILTER ───────────────────────── */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          card.style.display = match ? 'block' : 'none';
          if (match) {
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            });
          }
        }, 200);
      });
    });
  });

  /* ─── CONTACT FORM ──────────────────────────── */
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Conectemos';
      btn.disabled = false;
      if (successMsg) {
        successMsg.style.display = 'block';
        setTimeout(() => { successMsg.style.display = 'none'; }, 4000);
      }
    }, 1800);
  });

  /* ─── FLOATING PARTICLES ────────────────────── */
  const colors = ['#F8D7E6','#F5E6D3','#D4B483','#EDB8CE','#EDD5BB'];
  function spawnParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 4;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}vw;
      bottom:-10px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${6 + Math.random()*6}s;
      animation-delay:${Math.random()*2}s;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 14000);
  }
  setInterval(spawnParticle, 1800);

  /* ─── SMOOTH SCROLL NAV LINKS ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── ACTIVE NAV LINK HIGHLIGHT ─────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObs.observe(s));

  /* ─── CURSOR GLOW (desktop) ─────────────────── */
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.style.cssText = `
    position:fixed; width:300px; height:300px;
    border-radius:50%; pointer-events:none; z-index:0;
    background:radial-gradient(circle, rgba(248,215,230,0.18) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:left 0.08s ease,top 0.08s ease;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  }, { passive: true });

});

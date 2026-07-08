/* ============================================================
   Sandeep Pal — Portfolio  |  interactivity (vanilla ES6+)
   - typewriter subheading
   - navbar opacity on scroll
   - mobile hamburger toggle
   - smooth scrolling for nav links
   - skills category filtering / highlighting
   - interactive experience timeline (accordion)
   - scroll-reveal animations
   - placeholder contact form
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Current year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Typewriter ---------- */
  const twEl = document.getElementById('typewriter');
  const phrases = [
    'Lead Software Engineer',
    'Architecting High-Performance Distributed Systems',
    'GenAI · Cloud · Scalable Backends',
  ];
  let pIdx = 0, cIdx = 0, deleting = false;

  function typeLoop() {
    if (!twEl) return;
    const current = phrases[pIdx];
    twEl.textContent = deleting
      ? current.slice(0, cIdx--)
      : current.slice(0, cIdx++);

    let delay = deleting ? 40 : 75;

    if (!deleting && cIdx > current.length) {
      deleting = true;
      delay = 1600;            // hold at full phrase
    } else if (deleting && cIdx < 0) {
      deleting = false;
      cIdx = 0;
      pIdx = (pIdx + 1) % phrases.length;
      delay = 350;
    }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ---------- Navbar opacity on scroll ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile hamburger ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  const closeMenu = () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  };

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', closeMenu)
  );

  /* ---------- Smooth scrolling for all in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- Skills filtering / highlighting ---------- */
  const filters = document.querySelectorAll('#skillFilters .chip');
  const skills = document.querySelectorAll('#skillsGrid .skill-tag');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      skills.forEach(tag => {
        const match = filter === 'all' || tag.dataset.cat === filter;
        tag.classList.toggle('dimmed', !match);
        tag.classList.toggle('highlight', match && filter !== 'all');
      });
    });
  });

  /* ---------- Experience timeline (accordion) ---------- */
  document.querySelectorAll('.tl-item').forEach(item => {
    const head = item.querySelector('.tl-head');
    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Collapse others for a clean single-open feel
      document.querySelectorAll('.tl-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.tl-head').setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', !isOpen);
      head.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- Cursor-tracking shadow ---------- */
  // Sets --mx/--my (-0.5 to 0.5) on each .tilt-shadow card based on pointer
  // position, so its box-shadow (defined in CSS) shifts as if lit from the cursor.
  document.querySelectorAll('.tilt-shadow').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--mx', relX.toFixed(3));
      el.style.setProperty('--my', relY.toFixed(3));
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--mx', 0);
      el.style.setProperty('--my', 0);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- Placeholder contact form ---------- */
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();

      note.classList.remove('hidden');
      if (!name || !email || !message) {
        note.textContent = 'Please fill in all fields.';
        note.style.color = '#f87171';
        return;
      }
      note.textContent = `Thanks, ${name}! This is a demo form — reach me directly at er.pal.sandeep@outlook.com.`;
      note.style.color = '#34D399';
      form.reset();
    });
  }
});

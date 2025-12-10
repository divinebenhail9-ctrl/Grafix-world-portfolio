// mobile menu, reveals, modal, form demo
document.addEventListener('DOMContentLoaded', () => {
  // footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  menuBtn && menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // hide nav after click (mobile)
  nav && nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (nav.classList.contains('open')) {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  }));

  // reveal on scroll (IntersectionObserver)
  const revealables = document.querySelectorAll('.hero-copy, .visual-card, .card, .project, .about-photo, .contact-card');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'opacity 640ms ease, transform 640ms ease';
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'none';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealables.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    io.observe(el);
  });

  // Portfolio modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.project').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const title = card.dataset.title || '';
      const img = card.dataset.img || card.querySelector('img').src;
      modalImg.src = img;
      modalTitle.textContent = title;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose && modalClose.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });

  modal && modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });

  // contact form demo
  window.handleForm = function (e) {
    e.preventDefault();
    const form = e.target;
    const name = (form.name && form.name.value) || 'there';
    alert(`Thanks ${name}! This demo form doesn't send yet. To make it live use Formspree, Netlify Forms, or a webhook.`);
    form.reset();
    return false;
  };
});
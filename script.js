/* ── Navbar shrink on scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Mobile hamburger ── */
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'))
);

/* ── Scroll reveal ── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Skill bar animation ── */
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });
skillObs.observe(document.getElementById('qualifications'));

/* ── Formspree AJAX submission ── */
const form  = document.getElementById('contactForm');
const msgEl = document.getElementById('formMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('.btn-send');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      msgEl.className = 'form-msg success';
      msgEl.textContent = '✓ Message sent successfully! I will get back to you soon.';
      form.reset();
    } else {
      throw new Error('Server error');
    }
  } catch {
    msgEl.className = 'form-msg error';
    msgEl.textContent = '✗ Something went wrong. Please email me directly at s226101762@mandela.ac.za';
  }

  btn.innerHTML = '<i class="fas fa-paper-plane" style="margin-right:0.5rem;"></i> Send Message';
  btn.disabled = false;
});
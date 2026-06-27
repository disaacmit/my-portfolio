// mobile menu
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('show');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('show');
  burger.classList.remove('open');
}));

// typing effect
const roles = ["Backend Dev", "API Architect", "Problem Solver", "DevOps Engineer"];
const el = document.getElementById('typed');
let r = 0, c = 0, del = false;
(function type() {
  const w = roles[r];
  el.textContent = del ? w.slice(0, c--) : w.slice(0, c++);
  if (!del && c === w.length + 1) { del = true; return setTimeout(type, 1400); }
  if (del && c < 0) { del = false; c = 0; r = (r + 1) % roles.length; }
  setTimeout(type, del ? 55 : 110);
})();

// scroll reveal + skill bars
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      e.target.querySelectorAll?.('.bar i').forEach(i => i.style.width = i.dataset.w);
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(x => io.observe(x));

// active nav on scroll
const links = [...document.querySelectorAll('.menu a')];
const secs = links.map(l => document.querySelector(l.getAttribute('href')));
window.addEventListener('scroll', () => {
  const y = scrollY + 120;
  secs.forEach((s, i) => {
    if (s && s.offsetTop <= y && s.offsetTop + s.offsetHeight > y) {
      links.forEach(l => l.classList.remove('active'));
      links[i].classList.add('active');
    }
  });
});

// ===== contact form -> Formspree =====
// 1. Create a free form at https://formspree.io and copy your form ID.
// 2. Paste it below (replace YOUR_FORM_ID). That's it — messages arrive in your inbox.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xojoebaj";

const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const sendBtn = document.getElementById('sendBtn');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();

  if (!name || !email || !msg) {
    note.style.color = '#c0392b';
    note.textContent = 'Please fill in your name, email and message.';
    return;
  }

  // not configured yet — fail gracefully instead of hitting a fake URL
  if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
    note.style.color = 'var(--primary)';
    note.textContent = 'Form is ready — add your Formspree ID in script.js to start receiving messages.';
    form.reset();
    return;
  }

  sendBtn.disabled = true;
  const original = sendBtn.textContent;
  sendBtn.textContent = 'Sending...';
  note.textContent = '';

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });
    if (res.ok) {
      note.style.color = 'var(--primary)';
      note.textContent = 'Thanks, ' + name + '! Your message has been sent.';
      form.reset();
    } else {
      const data = await res.json().catch(() => ({}));
      note.style.color = '#c0392b';
      note.textContent = data.errors?.[0]?.message || 'Something went wrong. Please try again.';
    }
  } catch (err) {
    note.style.color = '#c0392b';
    note.textContent = 'Network error. Please check your connection and try again.';
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = original;
  }
});

// download CV demo
document.getElementById('cvBtn').addEventListener('click', e => {
    e.preventDefault();

    const link = document.createElement('a');
    link.href = 'cv/Isaac_Mitchell_Portfolio_Master_CV.pdf';
    link.download = 'Isaac_Mitchell_Portfolio_Master_CV.pdf';
    link.click();
});

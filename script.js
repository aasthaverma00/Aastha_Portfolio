/* AASTHA VERMA PORTFOLIO — JAVASCRIPT
   Each feature starts with a comment describing what that block controls. */
/* MOBILE NAVBAR: open and close the navigation menu */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', opened);
  menuToggle.textContent = opened ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

/* ACTIVE NAV LINK: highlight the section currently visible while scrolling. */
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
const pageSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-24% 0px -62% 0px', threshold: 0 });
pageSections.forEach(section => sectionObserver.observe(section));

/* ROTATING GREETING: cycle through Hello, Hola and Namaste on the home section. */
const greetingText = document.getElementById('greetingText');
const greetings = [
    "Hello, I'm",
    "Hola, I'm",
    "Bonjour, I'm",
    "Namaste, I'm",
    "Ciao, I'm"
];
let greetingIndex = 0;
setInterval(() => {
  greetingIndex = (greetingIndex + 1) % greetings.length;
  greetingText.style.animation = 'none';
  void greetingText.offsetWidth;
  greetingText.textContent = greetings[greetingIndex];
  greetingText.style.animation = '';
}, 2300);

/* THEME SWITCHER: apply dark/light colours and remember the visitor’s choice. */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
function applyTheme(light) {
  document.body.classList.toggle('light-theme', light);
  themeIcon.textContent = light ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeToggle.title = light ? 'Switch to dark theme' : 'Switch to light theme';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f5fc' : '#080812');
}
try { applyTheme(localStorage.getItem('portfolio-theme') === 'light'); } catch (_) { applyTheme(false); }
themeToggle.addEventListener('click', () => {
  const light = !document.body.classList.contains('light-theme');
  applyTheme(light);
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch (_) {}
});

/* FOOTER + BACK-TO-TOP: set the current year and reveal the scroll-up button. */
document.getElementById('year').textContent = new Date().getFullYear();
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 450));
toTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

/* STAR BACKGROUND: create and redraw the small decorative background stars. */
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
function makeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: Math.floor(innerWidth * innerHeight / 8500)}, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.2 + .25, a: Math.random() * .65 + .2
  }));
  drawStars();
}
function drawStars() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  stars.forEach(s => {
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(174,190,255,${s.a})`; ctx.fill();
  });
}
window.addEventListener('resize', makeStars);
makeStars();


/* PROJECT MARQUEE: duplicate the cards for an endless CSS loop; pause on hover via CSS. */
const projectMarquee = document.getElementById('projectMarquee');
const projectTrack = document.getElementById('projectTrack');
const projectGroup = projectTrack?.querySelector('.project-group');
const projectGroupCopy = projectTrack?.querySelector('.project-group-copy');

if (projectMarquee && projectTrack && projectGroup && projectGroupCopy) {
  // Duplicate the cards once so the animation loops without an empty gap.
  projectGroupCopy.innerHTML = projectGroup.innerHTML;
  projectGroupCopy.querySelectorAll('a, button, input, [tabindex]').forEach(el => {
    el.setAttribute('tabindex', '-1');
  });

  // Start the marquee when the Projects section comes into view.
  const projectMarqueeObserver = new IntersectionObserver(entries => {
    projectMarquee.classList.toggle('is-visible', entries.some(entry => entry.isIntersecting));
  }, { threshold: 0.12 });
  projectMarqueeObserver.observe(projectMarquee);
}

/* CONTACT FORM: send the message to Aastha's email through FormSubmit. */
document.getElementById('helloForm')?.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('formStatus');
  const name = form.elements.name.value.trim();
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch('https://formsubmit.co/ajax/aasthavermar30@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim(),
        _subject: `Portfolio message from ${name}`
      })
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
    form.reset();
    status.textContent = 'Message sent. Thank you!';
  } catch (_) {
    status.textContent = 'Message not sent. Please email aasthavermar30@gmail.com directly.';
  } finally {
    button.disabled = false;
  }
});

/* TOUCH PAUSE: tap a project card to pause or resume the showcase. */
projectTrack?.addEventListener('pointerup', event => {
  if (event.pointerType === 'mouse' || event.target.closest('a')) return;
  projectMarquee.classList.toggle('is-paused');
});

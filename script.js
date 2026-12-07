// Background colour follows whichever section is in view
const root = document.documentElement;
const sections = document.querySelectorAll('[data-bg]');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      root.style.setProperty('--bg', e.target.dataset.bg);
      root.style.setProperty('--ink', e.target.dataset.ink);
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });
sections.forEach(s => io.observe(s));

// Hero arches drift with the pointer
const arches = document.querySelectorAll('.hero-arches .arch');
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    arches.forEach((a, i) => a.style.transform = `translate(${x * (14 + i * 10)}px, ${y * (14 + i * 10)}px)`);
  });
}

// Photo viewer
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
document.querySelectorAll('.frames .arch').forEach(f => {
  f.tabIndex = 0;
  const open = () => { const i = f.querySelector('img'); lbImg.src = i.src; lbImg.alt = i.alt; lb.hidden = false; };
  f.addEventListener('click', open);
  f.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
});
const close = () => lb.hidden = true;
lb.addEventListener('click', close);
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

document.getElementById('yr').textContent = new Date().getFullYear();

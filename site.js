document.getElementById('yr').textContent = new Date().getFullYear();

// nav glass + phone call dock after leaving the hero
const nav = document.getElementById('nav'), dock = document.getElementById('dock');
const onScroll = () => {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 20);
  dock?.classList.toggle('show', y > innerHeight * 0.7);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// card spotlight follows cursor
document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

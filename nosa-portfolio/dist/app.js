const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.hash));
const narrow = matchMedia('(max-width: 760px)');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.hidden = false;
document.body.classList.add('interactive');
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
narrow.addEventListener('change', () => toggleMenu(false));
function syncNav() {
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top <= 115);
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) index = links.length - 1;
  links.forEach((link,i) => {
    if (i === Math.max(0,index)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', syncNav, {passive:true});
window.addEventListener('resize',syncNav);
syncNav();
const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', e => {
  const active = e.target.closest('button');
  if (!active) return;
  for (const btn of filters.children) btn.setAttribute('aria-pressed', String(btn === active));
  const filter = active.dataset.filter;
  for (const card of document.querySelectorAll('[data-type]')) {
    card.hidden = filter !== 'all' && !card.dataset.type.split(' ').includes(filter);
  }
  syncNav();
});

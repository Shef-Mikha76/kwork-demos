// Плавное появление блоков и концепт-форма (данные никуда не отправляются).
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.svc article,.w,.proc li,.facts li').forEach(el => { el.classList.add('rv'); io.observe(el); });
// Если IntersectionObserver недоступен или страницу снимают целиком — показать всё
setTimeout(() => document.querySelectorAll('.rv').forEach(el => el.classList.add('in')), 1500);
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => document.getElementById('menu').classList.remove('open')));
const f = document.getElementById('f'), msg = document.getElementById('msg');
f.addEventListener('submit', e => {
  e.preventDefault();
  [f.n, f.c].forEach(i => i.classList.remove('bad'));
  let err = '';
  if (f.n.value.trim().length < 2) { f.n.classList.add('bad'); err = 'Укажите имя.'; }
  else if (!/^(\+?\d[\d\s\-()]{9,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(f.c.value.trim())) { f.c.classList.add('bad'); err = 'Укажите телефон или почту.'; }
  msg.className = 'msg ' + (err ? 'err' : 'ok');
  msg.textContent = err || 'Спасибо! Это концепт-форма: ничего не отправлено.';
});

// Концепт-каталог: данные товаров вымышленные, иллюстрации генерируются в SVG.
const PRODUCTS = [
  { id: 1, name: 'Кружка «Дюна»', cat: 'Кружки', price: 1200, shape: 'mug', bg: '#efe3d0', fill: '#c9966e', desc: 'Образец описания: кружка с матовой глазурью и широкой ручкой.', spec: { 'Объём': '300 мл', 'Материал': 'керамика (концепт)', 'Уход': 'можно мыть вручную' } },
  { id: 2, name: 'Кружка «Туман»', cat: 'Кружки', price: 1350, shape: 'mug', bg: '#e3e8e6', fill: '#8aa39a', desc: 'Образец описания: спокойный серо-зелёный цвет.', spec: { 'Объём': '350 мл', 'Материал': 'керамика (концепт)', 'Уход': 'можно мыть вручную' } },
  { id: 3, name: 'Ваза «Арка»', cat: 'Вазы', price: 3400, shape: 'vase', bg: '#f1dfd3', fill: '#b5623a', desc: 'Образец описания: ваза с узким горлом для сухоцветов.', spec: { 'Высота': '24 см', 'Материал': 'керамика (концепт)', 'Особенности': 'ручная лепка (пример)' } },
  { id: 4, name: 'Ваза «Капля»', cat: 'Вазы', price: 2800, shape: 'drop', bg: '#e6e2f0', fill: '#7a6fa8', desc: 'Образец описания: компактная ваза для одной ветки.', spec: { 'Высота': '18 см', 'Материал': 'керамика (концепт)', 'Особенности': 'ручная лепка (пример)' } },
  { id: 5, name: 'Тарелка «Луна»', cat: 'Тарелки', price: 1900, shape: 'plate', bg: '#f3ead6', fill: '#d9b36a', desc: 'Образец описания: плоская тарелка для основных блюд.', spec: { 'Диаметр': '26 см', 'Материал': 'керамика (концепт)', 'Уход': 'можно мыть вручную' } },
  { id: 6, name: 'Тарелка «Море»', cat: 'Тарелки', price: 1700, shape: 'bowl', bg: '#dfeaee', fill: '#4f8ba3', desc: 'Образец описания: глубокая тарелка для супа и салатов.', spec: { 'Диаметр': '20 см', 'Материал': 'керамика (концепт)', 'Уход': 'можно мыть вручную' } },
  { id: 7, name: 'Подсвечник «Холм»', cat: 'Декор', price: 1500, shape: 'candle', bg: '#ece4dc', fill: '#8c6a4f', desc: 'Образец описания: подсвечник под тонкую свечу.', spec: { 'Высота': '12 см', 'Материал': 'керамика (концепт)', 'Свеча': 'в комплект не входит' } },
  { id: 8, name: 'Кашпо «Луг»', cat: 'Декор', price: 2200, shape: 'pot', bg: '#e1ebdc', fill: '#6d8f5e', desc: 'Образец описания: кашпо с отверстием для дренажа.', spec: { 'Диаметр': '14 см', 'Материал': 'керамика (концепт)', 'Дренаж': 'есть' } },
];
const CATS = ['Все', ...new Set(PRODUCTS.map(p => p.cat))];
const state = { cat: 'Все', q: '', sort: 'def', cart: [] };
const $ = id => document.getElementById(id);
const rub = n => n.toLocaleString('ru-RU') + ' ₽';

function art(p) {
  const f = p.fill, d = 'rgba(0,0,0,.12)';
  const shapes = {
    mug: `<path d="M30 40h70v70a18 18 0 0 1-18 18H48a18 18 0 0 1-18-18z" fill="${f}"/><path d="M100 55h10a14 14 0 0 1 0 38h-10" fill="none" stroke="${f}" stroke-width="9"/><rect x="30" y="40" width="70" height="9" fill="${d}"/>`,
    vase: `<path d="M52 20h26v22c0 10 24 20 24 52 0 24-14 36-37 36s-37-12-37-36c0-32 24-42 24-52z" fill="${f}"/><rect x="52" y="20" width="26" height="7" fill="${d}"/>`,
    drop: `<path d="M65 18c14 28 38 44 38 78a38 38 0 0 1-76 0c0-34 24-50 38-78z" fill="${f}"/><ellipse cx="50" cy="80" rx="7" ry="14" fill="rgba(255,255,255,.22)"/>`,
    plate: `<ellipse cx="65" cy="70" rx="56" ry="56" fill="${f}"/><ellipse cx="65" cy="70" rx="38" ry="38" fill="rgba(255,255,255,.28)"/>`,
    bowl: `<path d="M12 56h106a53 53 0 0 1-106 0z" fill="${f}"/><ellipse cx="65" cy="56" rx="53" ry="9" fill="${d}"/>`,
    candle: `<rect x="58" y="22" width="14" height="40" rx="3" fill="#f7f1e4"/><path d="M65 8c6 8 6 12 0 16-6-4-6-8 0-16z" fill="#e8a33c"/><path d="M40 118c0-26 12-40 25-40s25 14 25 40z" fill="${f}"/><rect x="34" y="116" width="62" height="9" rx="4" fill="${f}"/>`,
    pot: `<path d="M26 56h78l-10 62H36z" fill="${f}"/><rect x="22" y="48" width="86" height="14" rx="5" fill="${d}"/><path d="M65 48c-4-18-18-26-30-26 4 14 14 24 30 26zm0 0c4-18 18-26 30-26-4 14-14 24-30 26z" fill="#4c7a4a"/>`,
  };
  return `<svg viewBox="0 0 130 140" aria-hidden="true">${shapes[p.shape]}</svg>`;
}

function visible() {
  let list = PRODUCTS.filter(p => (state.cat === 'Все' || p.cat === state.cat) && (p.name + ' ' + p.cat).toLowerCase().includes(state.q.toLowerCase()));
  if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);
  return list;
}
function render() {
  const list = visible();
  $('grid').innerHTML = list.map(p => `
    <article class="item" data-id="${p.id}">
      <div class="item__art" style="background:${p.bg}">${art(p)}<span class="item__tag">концепт</span></div>
      <div class="item__body"><span class="item__cat">${p.cat}</span><h3>${p.name}</h3>
        <div class="item__row"><span class="item__price">${rub(p.price)}</span><button class="add" data-add="${p.id}">В корзину</button></div></div>
    </article>`).join('');
  $('empty').hidden = list.length > 0;
  $('found').textContent = list.length ? `Показано товаров: ${list.length}` : '';
}
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800); }
function add(id) { const p = PRODUCTS.find(x => x.id === id); state.cart.push(id); $('cnt').textContent = state.cart.length; toast(`«${p.name}» добавлено в корзину (концепт)`); }
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  $('mArt').style.background = p.bg; $('mArt').innerHTML = art(p);
  $('mName').textContent = p.name; $('mCat').textContent = p.cat; $('mDesc').textContent = p.desc;
  $('mSpec').innerHTML = Object.entries(p.spec).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  $('mPrice').textContent = rub(p.price); $('mAdd').onclick = () => add(id);
  $('modal').hidden = false;
}
$('chips').innerHTML = CATS.map(c => `<button class="chip${c === 'Все' ? ' on' : ''}" data-cat="${c}">${c}</button>`).join('');
$('chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; state.cat = b.dataset.cat; document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); render(); });
$('q').addEventListener('input', e => { state.q = e.target.value; render(); });
$('sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
$('grid').addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { e.stopPropagation(); add(+a.dataset.add); return; }
  const it = e.target.closest('.item'); if (it) openModal(+it.dataset.id);
});
$('mx').onclick = () => { $('modal').hidden = true; };
$('modal').addEventListener('click', e => { if (e.target === $('modal')) $('modal').hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('modal').hidden = true; });
$('cartBtn').onclick = () => toast(state.cart.length ? `В корзине товаров: ${state.cart.length} (концепт)` : 'Корзина пуста (концепт)');
render();

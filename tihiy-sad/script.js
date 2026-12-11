// Концепт-интерактив макета: мобильное меню, всплывающие подсказки, концепт-формы. Ничего никуда не отправляется.
(function () {
  const toastEl = document.getElementById('toast');
  function toast(text) {
    if (!toastEl) return;
    toastEl.textContent = text; toastEl.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('show'), 2000);
  }
  const burger = document.querySelector('[data-burger]'), mnav = document.getElementById('mnav');
  if (burger && mnav) {
    burger.addEventListener('click', () => {
      const open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open); burger.textContent = open ? '✕' : '☰';
    });
    mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mnav.classList.remove('open'); burger.textContent = '☰'; burger.setAttribute('aria-expanded', 'false'); }));
  }
  document.querySelectorAll('[data-toast]').forEach(el => el.addEventListener('click', () => toast(el.dataset.toast)));
  // Корзина (Тихий сад)
  let cart = 0;
  document.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
    cart++; document.querySelectorAll('[data-cart]').forEach(c => c.textContent = cart);
    const name = b.closest('.p') && b.closest('.p').querySelector('h3'); toast('«' + (name ? name.textContent : 'Товар') + '» в корзине (концепт)');
  }));
  // Поиск по карточкам (Тихий сад)
  const search = document.querySelector('[data-search]');
  if (search) search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll('.grid .p').forEach(p => p.classList.toggle('hide', q && !p.textContent.toLowerCase().includes(q)));
  });
  // Концепт-форма подписки
  document.querySelectorAll('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const i = f.querySelector('input');
    toast(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()) ? 'Спасибо! Это концепт-форма: ничего не отправлено' : 'Укажите почту в формате mail@example.com');
  }));
  // Вкладки боковой панели (Складик)
  const tabs = document.querySelector('[data-tabs]'), title = document.querySelector('[data-tabtitle]');
  if (tabs) tabs.querySelectorAll('div').forEach(d => d.addEventListener('click', () => {
    tabs.querySelectorAll('div').forEach(x => x.classList.remove('on')); d.classList.add('on');
    if (title) title.textContent = 'Склад · ' + d.textContent.toLowerCase();
  }));
})();

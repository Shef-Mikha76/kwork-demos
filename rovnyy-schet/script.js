// Концепт-форма: проверка полей на клиенте, данные никуда не отправляются.
const form = document.getElementById('lead'), msg = document.getElementById('msg');
document.querySelectorAll('[data-plan]').forEach(a => a.addEventListener('click', () => { form.plan.value = a.dataset.plan; }));
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name, contact = form.contact;
  [name, contact].forEach(i => i.classList.remove('bad'));
  const okContact = /^(\+?\d[\d\s\-()]{9,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(contact.value.trim());
  let err = '';
  if (name.value.trim().length < 2) { name.classList.add('bad'); err = 'Укажите имя.'; }
  else if (!okContact) { contact.classList.add('bad'); err = 'Укажите телефон или почту.'; }
  else if (!form.agree.checked) err = 'Нужно согласие на обработку данных.';
  msg.className = 'msg ' + (err ? 'err' : 'ok2');
  msg.textContent = err || 'Спасибо! Это концепт-форма: заявка никуда не отправлена.';
});

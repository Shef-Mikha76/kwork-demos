// Концепт-интерактив: отметка привычек в «телефоне» и переключатель периода оплаты.
const items = [...document.querySelectorAll('#habits li')];
function update() {
  const n = items.filter(li => li.classList.contains('done')).length;
  document.getElementById('ringTxt').textContent = n + ' из ' + items.length;
  document.getElementById('ring').style.strokeDashoffset = 314 - 314 * n / items.length;
}
items.forEach(li => li.addEventListener('click', () => { li.classList.toggle('done'); update(); }));
update();
const prices = { m: ['290', '/мес · концепт'], y: ['2 490', '/год · концепт'] };
document.querySelectorAll('.switch button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.switch button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  document.getElementById('pp').textContent = prices[b.dataset.per][0];
  document.getElementById('pu').textContent = prices[b.dataset.per][1];
}));

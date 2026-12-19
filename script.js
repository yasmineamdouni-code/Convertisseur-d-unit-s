const categories = {
  length: { units: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344, ft: 0.3048 }, labels: { m: 'mètre (m)', km: 'kilomètre (km)', cm: 'centimètre (cm)', mm: 'millimètre (mm)', mile: 'mile (mi)', ft: 'pied (ft)' } },
  mass: { units: { kg: 1, g: 0.001, mg: 0.000001, tonne: 1000, lb: 0.45359237 }, labels: { kg: 'kilogramme (kg)', g: 'gramme (g)', mg: 'milligramme (mg)', tonne: 'tonne (t)', lb: 'livre (lb)' } },
  temperature: { units: ['C', 'F', 'K'], labels: { C: 'Celsius (°C)', F: 'Fahrenheit (°F)', K: 'Kelvin (K)' } }
};
let activeCategory = 'length';
const amount = document.getElementById('amount');
const from = document.getElementById('from-unit');
const to = document.getElementById('to-unit');
const result = document.getElementById('result');
const error = document.getElementById('error');
function fillUnits() {
  const data = categories[activeCategory];
  const keys = Array.isArray(data.units) ? data.units : Object.keys(data.units);
  [from, to].forEach(select => {
    select.innerHTML = '';
    keys.forEach(key => {
      const option = document.createElement('option');
      option.value = key; option.textContent = data.labels[key]; select.append(option);
    });
  });
  from.selectedIndex = 0; to.selectedIndex = Math.min(1, keys.length - 1);
  update();
}
function convertTemperature(value, source, target) {
  let celsius = value;
  if (source === 'F') celsius = (value - 32) * 5 / 9;
  if (source === 'K') celsius = value - 273.15;
  if (target === 'F') return celsius * 9 / 5 + 32;
  if (target === 'K') return celsius + 273.15;
  return celsius;
}
function update() {
  error.textContent = '';
  if (amount.value.trim() === '' || !Number.isFinite(Number(amount.value))) {
    result.textContent = '—'; document.getElementById('result-label').textContent = 'Saisissez une valeur valide'; error.textContent = 'La valeur doit être un nombre.'; return;
  }
  const value = Number(amount.value);
  if (activeCategory === 'temperature' && from.value === 'K' && value < 0) {
    result.textContent = '—'; error.textContent = 'Une température en Kelvin ne peut pas être négative.'; return;
  }
  let converted;
  if (activeCategory === 'temperature') converted = convertTemperature(value, from.value, to.value);
  else converted = value * categories[activeCategory].units[from.value] / categories[activeCategory].units[to.value];
  const rounded = Number(converted.toFixed(6));
  result.textContent = rounded.toLocaleString('fr-FR', { maximumFractionDigits: 6 });
  document.getElementById('result-label').textContent = `${value} ${from.value} = ${rounded} ${to.value}`;
}
document.querySelectorAll('.category').forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  document.querySelectorAll('.category').forEach(item => item.classList.toggle('active', item === button));
  amount.value = '1'; fillUnits();
}));
amount.addEventListener('input', update);
from.addEventListener('change', update);
to.addEventListener('change', update);
document.getElementById('swap').addEventListener('click', () => {
  const oldFrom = from.value; from.value = to.value; to.value = oldFrom; update();
});
document.getElementById('reset').addEventListener('click', () => {
  amount.value = '1'; from.selectedIndex = 0; to.selectedIndex = Math.min(1, to.options.length - 1); update();
});
fillUnits();
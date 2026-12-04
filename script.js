// Учебные данные, тенге. Рост выручки — условный сценарий.
const revenue0 = 500000;
const variableCost = 280000;
const otherCost = 70000;
const ads0 = 30000;
let chart = null;

const money = n => Math.round(n).toLocaleString('ru-RU') + ' ₸';

function result(revenue, ads) {
  return revenue - variableCost - otherCost - ads;
}

function drawChart(baseProfit, newProfit) {
  const canvas = document.getElementById('financeChart');
  if (typeof Chart === 'undefined' || !canvas) {
    return false;
  }
  if (chart) {
    chart.destroy();
  }
  chart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Базовый', 'Новый'],
      datasets: [{
        label: 'Финансовый результат (₸)',
        data: [baseProfit, newProfit],
        backgroundColor: ['#5079a4', '#5b997c']
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
  return true;
}

function showScenario() {
  const ads = Number(document.getElementById('adsInput').value);
  const growth = Number(document.getElementById('growthInput').value);
  const message = document.getElementById('message');

  if (!Number.isFinite(ads) || !Number.isFinite(growth) ||
      ads < 0 || growth < 0 || growth > 100) {
    message.textContent = 'Ошибка: проверьте суммы и процент.';
    return;
  }

  const revenue1 = revenue0 * (1 + growth / 100);
  const baseProfit = result(revenue0, ads0);
  const newProfit = result(revenue1, ads);

  // Өтеу шегі: жаңа нәтиже базалықтан төмен болмауы үшін түсімнің ең аз өсімі
  const extraAds = ads - ads0;
  const minGrowthPct = extraAds / revenue0 * 100;

  document.getElementById('revenue').textContent = money(revenue1);
  document.getElementById('totalCost').textContent =
    money(variableCost + otherCost + ads);
  document.getElementById('profit').textContent = money(newProfit);

  document.getElementById('minGrowth').textContent =
    extraAds <= 0
      ? 'Жарнама бюджеті бастапқыдан аспайды, қосымша түсім өсімі қажет емес.'
      : money(extraAds) + ' (' + minGrowthPct.toFixed(2) + ' %)';

  message.textContent = 'Базовый результат: ' + money(baseProfit) +
    '; изменение: ' + money(newProfit - baseProfit);

  const ok = drawChart(baseProfit, newProfit);
  if (!ok) {
    message.textContent += ' (Chart.js не загрузился)';
  }
}

document.getElementById('calculateBtn')
  .addEventListener('click', showScenario);
showScenario();

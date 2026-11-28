// StatsNation Client-Side Router and Procedural Visualization Engine
const app = document.getElementById('app');

const nationalData = {
  kpis: [
    { title: 'Total Population', val: '68.42M', delta: '+0.58% YoY', pos: true },
    { title: 'Gross Domestic Product', val: '$3.18T', delta: '+2.4% Annual', pos: true },
    { title: 'Inflation Rate (CPI)', val: '2.14%', delta: '-0.3% vs Target', pos: true },
    { title: 'Unemployment Rate', val: '3.75%', delta: 'Historic 15-Yr Low', pos: true },
    { title: 'Clean Energy Share', val: '46.2%', delta: '+4.1% YoY', pos: true },
    { title: 'Trade Balance', val: '+$14.8B', delta: 'Surplus', pos: true }
  ],
  gdpTrend: [
    { year: 2020, gdp: 2.68 },
    { year: 2021, gdp: 2.82 },
    { year: 2022, gdp: 2.94 },
    { year: 2023, gdp: 3.01 },
    { year: 2024, gdp: 3.09 },
    { year: 2025, gdp: 3.14 },
    { year: 2026, gdp: 3.18 }
  ],
  demographics: [
    { group: '0-14 Years (Youth)', count: '12.1M', pct: '17.7%', color: '#38bdf8' },
    { group: '15-64 Years (Working Age)', count: '43.8M', pct: '64.0%', color: '#3b82f6' },
    { group: '65+ Years (Seniors)', count: '12.5M', pct: '18.3%', color: '#818cf8' }
  ],
  sectors: [
    { name: 'Technology & Info Services', share: 24, count: '8.4M workers', gdpShare: '28%' },
    { name: 'Advanced Manufacturing', share: 18, count: '6.2M workers', gdpShare: '21%' },
    { name: 'Healthcare & Biotech', share: 16, count: '5.5M workers', gdpShare: '17%' },
    { name: 'Finance & Insurance', share: 14, count: '4.8M workers', gdpShare: '15%' },
    { name: 'Retail, Trade & Logistics', share: 15, count: '5.1M workers', gdpShare: '11%' },
    { name: 'Renewable Energy & Utilities', share: 13, count: '4.4M workers', gdpShare: '8%' }
  ],
  regions: [
    { name: 'Metropolitan Capital District', pop: '14.2M', gdp: '$840B', unemp: '3.2%' },
    { name: 'Northern Industrial Belt', pop: '18.6M', gdp: '$780B', unemp: '4.1%' },
    { name: 'Coastal Tech & Logistics Corridor', pop: '16.4M', gdp: '$810B', unemp: '3.4%' },
    { name: 'Central Agricultural & Energy Basin', pop: '11.8M', gdp: '$460B', unemp: '3.9%' },
    { name: 'Southern Maritime Province', pop: '7.4M', gdp: '$290B', unemp: '3.8%' }
  ]
};

function renderOverview() {
  return `
    <div class="kpi-grid">
      ${nationalData.kpis.map(k => `
        <div class="kpi-card">
          <div class="kpi-title">${k.title}</div>
          <div class="kpi-value">${k.val}</div>
          <div class="kpi-delta ${k.pos ? 'delta-pos' : 'delta-neut'}">${k.delta}</div>
        </div>
      `).join('')}
    </div>

    <div class="grid-2col">
      <div class="chart-card">
        <div class="card-header">
          <div class="card-title">National GDP Growth Trend ($ Trillions)</div>
          <div class="card-sub">2020 — 2026 Constant USD</div>
        </div>
        <canvas id="gdpChart" class="chart-canvas" width="540" height="220"></canvas>
      </div>

      <div class="chart-card">
        <div class="card-header">
          <div class="card-title">Population Age Distribution</div>
          <div class="card-sub">Census Cohort Breakdown</div>
        </div>
        <canvas id="demoChart" class="chart-canvas" width="540" height="220"></canvas>
      </div>
    </div>

    <div class="table-card">
      <div class="card-header">
        <div class="card-title">Regional Economic Performance & Demographics</div>
        <div class="card-sub">Published 2026 Official Survey</div>
      </div>
      <table class="stats-table">
        <thead>
          <tr>
            <th>Economic Zone</th>
            <th>Resident Population</th>
            <th>Regional GDP</th>
            <th>Unemployment Rate</th>
          </tr>
        </thead>
        <tbody>
          ${nationalData.regions.map(r => `
            <tr>
              <td><strong>${r.name}</strong></td>
              <td>${r.pop}</td>
              <td>${r.gdp}</td>
              <td>${r.unemp}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderDemographics() {
  return `
    <div class="table-card" style="margin-bottom: 24px;">
      <div class="card-header">
        <div class="card-title">National Demographics & Age Cohort Census (68.42M Total)</div>
      </div>
      <table class="stats-table">
        <thead>
          <tr>
            <th>Cohort Category</th>
            <th>Total Count</th>
            <th>Population Share</th>
          </tr>
        </thead>
        <tbody>
          ${nationalData.demographics.map(d => `
            <tr>
              <td><strong>${d.group}</strong></td>
              <td>${d.count}</td>
              <td><span class="badge" style="background:${d.color}">${d.pct}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function drawCharts() {
  const gdpCanvas = document.getElementById('gdpChart');
  if (gdpCanvas) {
    const ctx = gdpCanvas.getContext('2d');
    ctx.clearRect(0, 0, 540, 220);
    // Draw bar chart
    const data = nationalData.gdpTrend;
    const barWidth = 46;
    const gap = 26;
    const startX = 35;
    const baseLine = 180;
    
    // Axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(startX - 10, baseLine);
    ctx.lineTo(startX + data.length * (barWidth + gap), baseLine);
    ctx.stroke();

    data.forEach((d, i) => {
      const x = startX + i * (barWidth + gap);
      const h = ((d.gdp - 2.5) / (3.3 - 2.5)) * 130;
      const y = baseLine - h;
      
      // Gradient
      const grad = ctx.createLinearGradient(0, y, 0, baseLine);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(1, '#0284c7');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barWidth, h);

      // Label
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(d.year), x + barWidth / 2, baseLine + 16);
      
      // Value
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('$' + d.gdp + 'T', x + barWidth / 2, y - 6);
    });
  }

  const demoCanvas = document.getElementById('demoChart');
  if (demoCanvas) {
    const ctx = demoCanvas.getContext('2d');
    ctx.clearRect(0, 0, 540, 220);
    
    // Horizontal stacked bars
    const items = nationalData.demographics;
    let currX = 40;
    const y = 80;
    const h = 42;
    const totalW = 460;
    
    items.forEach((item) => {
      const w = (parseFloat(item.pct) / 100) * totalW;
      ctx.fillStyle = item.color;
      ctx.fillRect(currX, y, w, h);
      currX += w;
    });

    // Legend
    let legY = 160;
    items.forEach((item, idx) => {
      ctx.fillStyle = item.color;
      ctx.fillRect(40 + idx * 160, legY, 12, 12);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.group.split(' ')[0] + ' (' + item.pct + ')', 58 + idx * 160, legY + 10);
    });
  }
}

function router() {
  const hash = window.location.hash || '#/';
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === hash);
  });

  if (hash === '#/demographics') {
    app.innerHTML = renderDemographics();
  } else {
    app.innerHTML = renderOverview();
    setTimeout(drawCharts, 50);
  }
}

window.addEventListener('hashchange', router);
router();

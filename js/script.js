// =============================================
// RENDER HOME PAGE
// =============================================
function renderHome() {
  const grid = document.getElementById('algo-grid');
  grid.innerHTML = algorithms.map(a => `
    <div class="algo-card" onclick="openAlgo('${a.id}')">
      <div class="card-corner"></div>
      <div class="card-num">// ${a.num}</div>
      <div class="card-icon">${a.icon}</div>
      <div class="card-title">${a.title}</div>
      <div class="card-desc">${a.shortDesc}</div>
      <div class="card-tags">
        ${a.tags.map((t,i) => `<span class="tag ${a.tagColors[i]}">${t}</span>`).join('')}
      </div>
      <div class="card-complexity">
        <div class="complexity-item">TIME <span>${a.timeAvg}</span></div>
        <div class="complexity-item">SPACE <span>${a.space}</span></div>
      </div>
      <div class="card-btn">EXPLORE →</div>
    </div>`).join('');
}

function scrollToAlgos() {
  document.getElementById('algo-grid').scrollIntoView({ behavior: 'smooth' });
}

// =============================================
// NAVIGATION
// =============================================
function openAlgo(id) {
  const algo = algorithms.find(a => a.id === id);
  if (!algo) return;

  document.getElementById('home-page').classList.remove('active');
  const detailPage = document.getElementById('detail-page');
  detailPage.classList.add('active');
  window.scrollTo(0, 0);

  document.getElementById('detail-content').innerHTML = buildDetailHTML(algo);

  detailPage.classList.remove('page-enter');
  void detailPage.offsetWidth;
  detailPage.classList.add('page-enter');

  setTimeout(() => initAnimation(algo), 200);
}

function goHome() {
  animRunId++;  // stop any running animation
  document.getElementById('detail-page').classList.remove('active');
  document.getElementById('home-page').classList.add('active');
  window.scrollTo(0, 0);
}

// =============================================
// BUILD DETAIL HTML
// =============================================
function buildDetailHTML(algo) {
  return `
    <div class="detail-hero">
      <div>
        <div class="detail-num">// ALGORITHM ${algo.num}</div>
        <div class="detail-icon">${algo.icon}</div>
        <div class="detail-title">${algo.title}</div>
        <div class="detail-tags">
          ${algo.tags.map((t,i) => `<span class="tag ${algo.tagColors[i]}">${t}</span>`).join('')}
          <span class="tag">STABLE: ${algo.stable}</span>
        </div>
        <div class="detail-description">${algo.description}</div>
      </div>
      <div>
        <div class="complexity-table">
          <h4>// COMPLEXITY ANALYSIS</h4>
          <div class="ct-row"><span class="ct-label">TIME (AVERAGE)</span><span class="ct-val">${algo.timeAvg}</span></div>
          <div class="ct-row"><span class="ct-label">TIME (WORST)</span><span class="ct-val ${algo.timeWorst.includes('n²') ? 'bad' : ''}">${algo.timeWorst}</span></div>
          <div class="ct-row"><span class="ct-label">TIME (BEST)</span><span class="ct-val ok">${algo.timeBest}</span></div>
          <div class="ct-row"><span class="ct-label">SPACE</span><span class="ct-val">${algo.space}</span></div>
          <div class="ct-row"><span class="ct-label">STABLE</span><span class="ct-val">${algo.stable}</span></div>
        </div>
        <br>
        <div class="how-section">
          <div class="panel-title">// HOW IT WORKS</div>
          <div class="steps-list">
            ${algo.steps.map(s => `
              <div class="step-item">
                <div class="step-dot"></div>
                <div class="step-text">${s}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- ANIMATION PANEL -->
    <div class="animation-panel">
      <div class="panel-title">// LIVE VISUALIZATION</div>
      <div id="anim-container"></div>
      <div class="anim-controls">
        <button class="ctrl-btn" id="run-btn" onclick="startAnimation()">▶ RUN</button>
        <button class="ctrl-btn secondary" onclick="resetAnimation()">⟳ RESET</button>
        <div class="speed-control">
          SPEED:
          <input type="range" id="speed-slider" min="100" max="1000" value="500" step="100" oninput="updateSpeed(this.value)">
          <span id="speed-val">500ms</span>
        </div>
      </div>
      <div class="anim-status" id="anim-status">// Ready — Press RUN to start the visualization</div>
    </div>

    <!-- CODE SECTION -->
    <div class="code-section">
      <div class="panel-title">// SOURCE CODE</div>
      <div class="code-tabs">
        <button class="code-tab active" onclick="switchTab('python', this)">🐍 PYTHON</button>
        <button class="code-tab" onclick="switchTab('csharp', this)"><svg width="14" height="14" viewBox="0 0 256 256" style="vertical-align:middle;margin-right:6px;border-radius:2px"><rect width="256" height="256" fill="#9B4F96"/><path d="M173 128c0-24.9-20.1-45-45-45s-45 20.1-45 45 20.1 45 45 45c12.4 0 23.7-5 31.9-13.1l-16-16C140.4 148.4 134.4 151 128 151c-12.7 0-23-10.3-23-23s10.3-23 23-23c9.6 0 17.8 5.9 21.4 14.3L173 128zm-8 12h8v-8h8v8h8v8h-8v8h-8v-8h-8v-8zm20 0h8v-8h8v8h8v8h-8v8h-8v-8h-8v-8z" fill="white"/></svg> C#</button>
      </div>
      <div class="code-pane active" id="pane-python">
        <button class="copy-btn" onclick="copyCode('python')">COPY</button>
        <pre>${algo.python}</pre>
      </div>
      <div class="code-pane" id="pane-csharp">
        <button class="copy-btn" onclick="copyCode('csharp')">COPY</button>
        <pre>${algo.csharp}</pre>
      </div>
    </div>
  `;
}

// =============================================
// CODE TABS & COPY
// =============================================
function switchTab(lang, btn) {
  document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.code-pane').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('pane-' + lang).classList.add('active');
}

function copyCode(lang) {
  const pre = document.querySelector('#pane-' + lang + ' pre');
  if (!pre) return;
  navigator.clipboard.writeText(pre.innerText).then(() => {
    const btn = document.querySelector('#pane-' + lang + ' .copy-btn');
    if (btn) {
      btn.textContent = 'COPIED!';
      btn.style.color = '#50fa7b';
      btn.style.borderColor = '#50fa7b';
      setTimeout(() => { btn.textContent = 'COPY'; btn.style.color = ''; btn.style.borderColor = ''; }, 1500);
    }
  });
}

// =============================================
// LOGO HELPER
// =============================================
function setLogo(src) {
  ['logo-img', 'logo-img-2'].forEach(id => {
    const img = document.getElementById(id);
    if (img) { img.src = src; img.style.display = 'block'; }
  });
}

// =============================================
// INIT
// =============================================
renderHome();

// To add your logo, uncomment the line below and set the path:
// setLogo('your-logo.png');
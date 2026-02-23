// =============================================
// ANIMATION ENGINE
// =============================================
let animState = {};
let animTimer = null;
let animSpeed = 500;
let animRunId = 0;  // cancellation token — incremented on every new run/reset

const sleep = () => new Promise(r => {
  const id = animRunId;
  setTimeout(r, animSpeed);
  // resolved promise will be checked by caller
});

// Each async anim captures runId at start and checks before each await
function isCancelled(id) { return id !== animRunId; }

function updateSpeed(val) {
  animSpeed = parseInt(val);
  document.getElementById('speed-val').textContent = val + 'ms';
}

function getCurrentAlgo() {
  const dc = document.getElementById('detail-content');
  if (!dc) return null;
  const numEl = dc.querySelector('.detail-num');
  if (!numEl) return null;
  const num = numEl.textContent.replace('// ALGORITHM ', '').trim();
  return algorithms.find(a => a.num === num) || null;
}

function initAnimation(algo) {
  const container = document.getElementById('anim-container');
  if (!container) return;
  animState = {};
  if (animTimer) clearInterval(animTimer);

  if      (algo.id === 'bubble-sort')    initBubbleSortAnim(container);
  else if (algo.id === 'binary-search')  initBinarySearchAnim(container);
  else if (algo.id === 'merge-sort')     initMergeSortAnim(container);
  else if (algo.id === 'quick-sort')     initQuickSortAnim(container);
  else if (algo.id === 'bfs')            initBFSAnim(container);
  else if (algo.id === 'dfs')            initDFSAnim(container);
  else if (algo.id === 'dijkstra')       initDijkstraAnim(container);
  else if (algo.id === 'hash-table')     initHashAnim(container);
  else if (algo.id === 'fibonacci-dp')   initDPAnim(container);
  else if (algo.id === 'selection-sort') initSelectionSortAnim(container);
}

function startAnimation() {
  const algo = getCurrentAlgo();
  if (!algo) return;
  if (animTimer) clearInterval(animTimer);
  animRunId++;  // cancel any running animation
  const runBtn = document.getElementById('run-btn');
  if (runBtn) { runBtn.disabled = true; runBtn.textContent = '⏳ RUNNING...'; runBtn.style.opacity = '0.5'; }

  if      (algo.id === 'bubble-sort')    runBubbleSortAnim();
  else if (algo.id === 'binary-search')  runBinarySearchAnim();
  else if (algo.id === 'merge-sort')     runMergeSortAnim();
  else if (algo.id === 'quick-sort')     runQuickSortAnim();
  else if (algo.id === 'bfs')            runBFSAnim();
  else if (algo.id === 'dfs')            runDFSAnim();
  else if (algo.id === 'dijkstra')       runDijkstraAnim();
  else if (algo.id === 'hash-table')     runHashAnim();
  else if (algo.id === 'fibonacci-dp')   runDPAnim();
  else if (algo.id === 'selection-sort') runSelectionSortAnim();
}

function resetAnimation() {
  if (animTimer) clearInterval(animTimer);
  animRunId++;  // cancel running animation
  const algo = getCurrentAlgo();
  if (!algo) return;
  const runBtn = document.getElementById('run-btn');
  if (runBtn) { runBtn.disabled = false; runBtn.textContent = '▶ RUN'; runBtn.style.opacity = ''; }
  setStatus('// Ready — Press RUN to start the visualization');
  initAnimation(algo);
}

function setStatus(msg) {
  const el = document.getElementById('anim-status');
  if (el) el.innerHTML = msg;
  // Re-enable RUN btn on completion
  if (msg.includes('✓') || msg.includes('✗')) {
    const runBtn = document.getElementById('run-btn');
    if (runBtn) { runBtn.disabled = false; runBtn.textContent = '▶ RUN'; runBtn.style.opacity = ''; }
  }
}


// =============================================
// SHARED GRAPH NODES/EDGES
// =============================================
function getGraphData() {
  return {
    nodes: [
      { id:'A', x:80,  y:95  },
      { id:'B', x:200, y:40  },
      { id:'C', x:340, y:40  },
      { id:'D', x:140, y:158 },
      { id:'E', x:280, y:158 },
      { id:'F', x:420, y:95  }
    ],
    edges: [['A','B'],['A','D'],['B','C'],['B','D'],['B','E'],['C','E'],['C','F'],['D','E'],['E','F']],
    adj: {
      'A': ['B','D'],
      'B': ['A','C','D','E'],
      'C': ['B','E','F'],
      'D': ['A','B','E'],
      'E': ['B','C','D','F'],
      'F': ['C','E']
    }
  };
}

function renderGraphSVG(nodes, edges, visited, activeNode, activeEdges, distances) {
  let svg = `<svg viewBox="0 0 500 200" style="width:100%;height:100%;" preserveAspectRatio="xMidYMid meet">`;

  // Edges
  edges.forEach(([a, b]) => {
    const n1 = nodes.find(n => n.id === a);
    const n2 = nodes.find(n => n.id === b);
    const isActive = activeEdges.some(([x,y]) => (x===a&&y===b)||(x===b&&y===a));
    svg += `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}"
      stroke="${isActive ? '#ff00aa' : 'rgba(0,245,255,0.2)'}"
      stroke-width="${isActive ? 3 : 1.5}"/>`;
  });

  // Nodes
  nodes.forEach(n => {
    const isVisited = visited.includes(n.id);
    const isCurrent = activeNode === n.id;
    const fill   = isCurrent ? 'rgba(255,0,170,0.3)'   : isVisited ? 'rgba(80,250,123,0.15)' : 'rgba(3,6,16,0.9)';
    const stroke = isCurrent ? '#ff00aa' : isVisited ? '#50fa7b' : '#00f5ff';
    const textCol = (isVisited || isCurrent) ? stroke : '#c8e8ff';
    svg += `<circle cx="${n.x}" cy="${n.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    svg += `<text x="${n.x}" y="${n.y}" font-family="'Share Tech Mono',monospace" font-size="14" font-weight="bold" fill="${textCol}" text-anchor="middle" dominant-baseline="central">${n.id}</text>`;
    // Show Dijkstra distances above nodes
    if (distances) {
      const d = distances[n.id];
      const dText = (d === Infinity) ? '∞' : d;
      svg += `<text x="${n.x}" y="${n.y - 28}" font-family="'Share Tech Mono',monospace" font-size="11" fill="${d === 0 ? '#ffe600' : d === Infinity ? 'rgba(200,232,255,0.3)' : '#00f5ff'}" text-anchor="middle">${dText}</text>`;
    }
  });

  // Legend
  svg += `<text x="10" y="192" font-family="'Share Tech Mono',monospace" font-size="9" fill="rgba(200,232,255,0.3)">● UNVISITED  `;
  svg += `<tspan fill="#ff00aa">● CURRENT  </tspan>`;
  svg += `<tspan fill="#50fa7b">● VISITED</tspan></text>`;

  svg += '</svg>';
  return svg;
}

// =============================================
// 01 — BUBBLE SORT
// =============================================
function initBubbleSortAnim(container) {
  animState.original = [72, 45, 18, 88, 34, 61, 27, 56, 13, 42];
  container.innerHTML = `<div class="anim-canvas" id="sort-canvas"></div>`;
  renderSortBars(animState.original, [], [], []);
}

function renderSortBars(arr, comparing, swapping, sorted, minIdx) {
  const canvas = document.getElementById('sort-canvas');
  if (!canvas) return;
  const max = Math.max(...arr);
  canvas.innerHTML = arr.map((v, i) => {
    let cls = 'bar';
    if (sorted.includes(i))         cls += ' sorted';
    else if (swapping.includes(i))  cls += ' swapping';
    else if (i === minIdx)          cls += ' swapping';   // reuse magenta for min
    else if (comparing.includes(i)) cls += ' comparing';
    const h = Math.max(12, Math.round((v / max) * 160));
    return `<div class="${cls}" style="height:${h}px;position:relative;">
      <span style="position:absolute;bottom:-18px;font-family:'Share Tech Mono',monospace;font-size:9px;color:rgba(200,232,255,0.4);width:100%;text-align:center;">${v}</span>
    </div>`;
  }).join('');
}

async function runBubbleSortAnim() {
  const rid = animRunId;
  const arr = [...animState.original];
  const n = arr.length;
  const sorted = [];
  setStatus('// Bubble Sort — comparing adjacent pairs...');

  for (let i = 0; i < n - 1; i++) {
    let swappedAny = false;
    for (let j = 0; j < n - i - 1; j++) {
      renderSortBars(arr, [j, j+1], [], sorted);
      setStatus(`// Pass ${i+1}: Comparing <span class="highlight">${arr[j]}</span> and <span class="highlight">${arr[j+1]}</span>`);
      await sleep();
      if (isCancelled(rid)) return;
      if (arr[j] > arr[j+1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
        swappedAny = true;
        renderSortBars(arr, [], [j, j+1], sorted);
        setStatus(`// Swapped! Now: <span class="highlight">${arr[j]}</span> ← ${arr[j+1]}`);
        await sleep();
        if (isCancelled(rid)) return;
      }
    }
    sorted.unshift(n - i - 1);  // largest goes to end
    if (!swappedAny) break;
  }
  renderSortBars(arr, [], [], [...Array(n).keys()]);
  setStatus('// <span class="highlight">✓ Bubble Sort complete!</span> Array sorted in ascending order.');
}

// =============================================
// 02 — BINARY SEARCH
// =============================================
function initBinarySearchAnim(container) {
  animState.searchArr = [2, 8, 14, 21, 28, 35, 44, 51, 62, 77];
  animState.target    = 35;
  container.innerHTML = `<div class="anim-canvas" id="bs-canvas" style="align-items:center;flex-direction:column;gap:24px;padding-top:30px;"></div>`;
  renderBSBars(animState.searchArr, -1, -1, -1);
}

function renderBSBars(arr, low, high, foundIdx) {
  const canvas = document.getElementById('bs-canvas');
  if (!canvas) return;
  const mid = (low >= 0 && high >= 0) ? Math.floor((low + high) / 2) : -1;

  let html = `<div style="display:flex;gap:6px;align-items:flex-start;padding-top:28px;">` +
    arr.map((v, i) => {
      let bg = 'rgba(0,245,255,0.08)', border = 'rgba(0,245,255,0.25)', color = 'rgba(200,232,255,0.5)';
      if      (foundIdx === i)                            { bg='rgba(80,250,123,0.2)';  border='#50fa7b';   color='#50fa7b'; }
      else if (i === mid && foundIdx === -1)              { bg='rgba(255,0,170,0.15)';  border='#ff00aa';   color='#ff00aa'; }
      else if (low >= 0 && (i < low || i > high))        { bg='rgba(0,0,0,0.3)';       border='rgba(200,232,255,0.08)'; color='rgba(200,232,255,0.15)'; }
      else if (low >= 0 && (i === low || i === high))    { bg='rgba(0,245,255,0.12)';  border='rgba(0,245,255,0.6)'; color='#00f5ff'; }

      let topLabel = '';
      if (foundIdx === -1) {
        if (i === low && i === high)  topLabel = `<div style="position:absolute;top:-22px;font-size:9px;color:#00f5ff;width:100%;text-align:center;">L=H</div>`;
        else if (i === low)           topLabel = `<div style="position:absolute;top:-22px;font-size:9px;color:#00f5ff;width:100%;text-align:center;">LOW</div>`;
        else if (i === high)          topLabel = `<div style="position:absolute;top:-22px;font-size:9px;color:#00f5ff;width:100%;text-align:center;">HIGH</div>`;
        if (i === mid)                topLabel = `<div style="position:absolute;top:-22px;font-size:9px;color:#ff00aa;width:100%;text-align:center;">MID</div>`;
      }

      return `<div style="position:relative;width:44px;height:52px;background:${bg};border:1px solid ${border};display:flex;align-items:center;justify-content:center;font-family:'Share Tech Mono',monospace;font-size:14px;color:${color};transition:all 0.35s;">
        ${topLabel}${v}
        <div style="position:absolute;bottom:-18px;font-size:9px;color:rgba(200,232,255,0.25);">[${i}]</div>
      </div>`;
    }).join('') + '</div>';

  html += `<div style="font-family:'Share Tech Mono',monospace;font-size:12px;letter-spacing:2px;">
    TARGET: <span style="color:#ffe600;font-size:16px;">${animState.target}</span>
    &nbsp;&nbsp;|&nbsp;&nbsp;
    <span style="color:rgba(0,245,255,0.5)">🟦 IN RANGE</span>&nbsp;
    <span style="color:#ff00aa">🟥 MID</span>&nbsp;
    <span style="color:#50fa7b">🟩 FOUND</span>
  </div>`;
  canvas.innerHTML = html;
}

async function runBinarySearchAnim() {
  const rid = animRunId;
  const arr = animState.searchArr;
  const target = animState.target;
  let low = 0, high = arr.length - 1;

  setStatus(`// Binary Search — looking for <span class="highlight">${target}</span> in sorted array of ${arr.length} elements`);
  await sleep();
  if (isCancelled(rid)) return;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    renderBSBars(arr, low, high, -1);
    setStatus(`// Step: low=<span class="highlight">${low}</span>, high=<span class="highlight">${high}</span>, mid=<span class="highlight">${mid}</span> → checking arr[${mid}]=${arr[mid]}`);
    await sleep();
    if (isCancelled(rid)) return;

    if (arr[mid] === target) {
      renderBSBars(arr, low, high, mid);
      setStatus(`// <span class="highlight">✓ FOUND! ${target} is at index ${mid}</span> — took ${Math.ceil(Math.log2(arr.length))} steps max`);
      return;
    } else if (arr[mid] < target) {
      setStatus(`// arr[${mid}]=${arr[mid]} < ${target} → discard LEFT half, move low to ${mid+1}`);
      await sleep();
      if (isCancelled(rid)) return;
      low = mid + 1;
    } else {
      setStatus(`// arr[${mid}]=${arr[mid]} > ${target} → discard RIGHT half, move high to ${mid-1}`);
      await sleep();
      if (isCancelled(rid)) return;
      high = mid - 1;
    }
  }
  renderBSBars(arr, -1, -1, -1);
  setStatus(`// ✗ ${target} not found in array`);
}

// =============================================
// 03 — MERGE SORT
// =============================================
function initMergeSortAnim(container) {
  animState.original = [38, 27, 43, 3, 9, 82, 10, 55];
  container.innerHTML = `<div class="anim-canvas" id="sort-canvas" style="flex-direction:column;gap:12px;align-items:center;justify-content:center;"></div>`;
  renderMergeBars(animState.original, [], [], []);
}

function renderMergeBars(arr, left, right, merged) {
  const canvas = document.getElementById('sort-canvas');
  if (!canvas) return;
  const max = Math.max(...arr);
  let html = '<div style="display:flex;gap:8px;align-items:flex-end;height:160px;">';
  html += arr.map((v, i) => {
    let bg = 'linear-gradient(to top, #00f5ff, rgba(0,245,255,0.3))';
    let border = '#00f5ff';
    let shadow = '0 0 8px rgba(0,245,255,0.3)';
    if (merged.includes(i))     { bg='linear-gradient(to top,#50fa7b,rgba(80,250,123,0.3))'; border='#50fa7b'; shadow='0 0 8px rgba(80,250,123,0.4)'; }
    else if (right.includes(i)) { bg='linear-gradient(to top,#ff00aa,rgba(255,0,170,0.3))'; border='#ff00aa'; shadow='0 0 10px rgba(255,0,170,0.5)'; }
    else if (left.includes(i))  { bg='linear-gradient(to top,#ffe600,rgba(255,230,0,0.3))';  border='#ffe600'; shadow='0 0 10px rgba(255,230,0,0.4)'; }
    const h = Math.max(12, Math.round((v / max) * 140));
    return `<div style="width:40px;height:${h}px;background:${bg};border:1px solid ${border};box-shadow:${shadow};position:relative;transition:all 0.4s;">
      <span style="position:absolute;bottom:-18px;font-family:'Share Tech Mono',monospace;font-size:10px;color:rgba(200,232,255,0.5);width:100%;text-align:center;">${v}</span>
    </div>`;
  }).join('');
  html += '</div>';
  html += `<div style="font-family:'Share Tech Mono',monospace;font-size:10px;color:rgba(200,232,255,0.3);margin-top:8px;">
    <span style="color:#ffe600">■ LEFT</span>&nbsp;&nbsp;
    <span style="color:#ff00aa">■ RIGHT</span>&nbsp;&nbsp;
    <span style="color:#50fa7b">■ MERGED</span>&nbsp;&nbsp;
    <span style="color:#00f5ff">■ UNSORTED</span>
  </div>`;
  canvas.innerHTML = html;
}

async function runMergeSortAnim() {
  const rid = animRunId;
  const arr = [...animState.original];
  setStatus('// Merge Sort — dividing array into halves...');
  await sleep();
  if (isCancelled(rid)) return;

  // Iterative bottom-up merge sort for animation
  const n = arr.length;
  const merged = [];

  for (let width = 1; width < n; width *= 2) {
    for (let lo = 0; lo < n; lo += width * 2) {
      const mid  = Math.min(lo + width, n);
      const hi   = Math.min(lo + width * 2, n);
      const leftIdx  = Array.from({length: mid - lo},  (_, k) => lo + k);
      const rightIdx = Array.from({length: hi - mid},  (_, k) => mid + k);

      renderMergeBars(arr, leftIdx, rightIdx, merged);
      setStatus(`// Merging subarray [${lo}..${mid-1}] with [${mid}..${hi-1}] — values: [${arr.slice(lo,mid)}] + [${arr.slice(mid,hi)}]`);
      await sleep();
      if (isCancelled(rid)) return;

      // Merge
      const left  = arr.slice(lo, mid);
      const right = arr.slice(mid, hi);
      let i = 0, j = 0, k = lo;
      while (i < left.length && j < right.length) {
        arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
      }
      while (i < left.length)  arr[k++] = left[i++];
      while (j < right.length) arr[k++] = right[j++];

      for (let x = lo; x < hi; x++) merged.push(x);
      renderMergeBars(arr, [], [], [...new Set(merged)]);
      setStatus(`// Merged result: [${arr.slice(lo, hi)}]`);
      await sleep();
      if (isCancelled(rid)) return;
    }
  }
  renderMergeBars(arr, [], [], [...Array(n).keys()]);
  setStatus(`// <span class="highlight">✓ Merge Sort complete!</span> Final: [${arr.join(', ')}]`);
}

// =============================================
// 04 — QUICK SORT
// =============================================
function initQuickSortAnim(container) {
  animState.original = [64, 34, 25, 12, 22, 11, 90, 45];
  animState.qArr = [...animState.original];
  container.innerHTML = `<div class="anim-canvas" id="sort-canvas"></div>`;
  renderQuickBars(animState.qArr, -1, [], [], []);
}

function renderQuickBars(arr, pivotIdx, comparing, swapping, sorted) {
  const canvas = document.getElementById('sort-canvas');
  if (!canvas) return;
  const max = Math.max(...arr);
  canvas.innerHTML = arr.map((v, i) => {
    let cls = 'bar';
    if (sorted.includes(i))         cls += ' sorted';
    else if (swapping.includes(i))  cls += ' swapping';
    else if (comparing.includes(i)) cls += ' comparing';
    const h = Math.max(12, Math.round((v / max) * 160));
    const pivotStyle = i === pivotIdx ? 'outline:2px solid #ffe600;outline-offset:2px;' : '';
    return `<div class="${cls}" style="height:${h}px;position:relative;${pivotStyle}">
      ${i === pivotIdx ? `<span style="position:absolute;top:-20px;font-size:9px;color:#ffe600;width:100%;text-align:center;">P</span>` : ''}
      <span style="position:absolute;bottom:-18px;font-family:'Share Tech Mono',monospace;font-size:9px;color:rgba(200,232,255,0.4);width:100%;text-align:center;">${v}</span>
    </div>`;
  }).join('');
}

async function runQuickSortAnim() {
  const rid = animRunId;
  const arr = [...animState.original];
  const sorted = [];
  setStatus('// Quick Sort — selecting pivot and partitioning...');

  async function partition(lo, hi) {
    const pivot = arr[hi];
    renderQuickBars(arr, hi, [], [], sorted);
    setStatus(`// Pivot = <span class="highlight">${pivot}</span> (index ${hi}) — partitioning [${lo}..${hi}]`);
    await sleep();
    if (isCancelled(rid)) return;

    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      renderQuickBars(arr, hi, [j], [], sorted);
      setStatus(`// Comparing arr[${j}]=${arr[j]} with pivot=${pivot}`);
      await sleep();
      if (isCancelled(rid)) return;
      if (arr[j] <= pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        renderQuickBars(arr, hi, [], [i, j], sorted);
        setStatus(`// arr[${j}]=${arr[j]} ≤ pivot → swap with i=${i}`);
        await sleep();
        if (isCancelled(rid)) return;
      }
    }
    [arr[i+1], arr[hi]] = [arr[hi], arr[i+1]];
    sorted.push(i+1);
    renderQuickBars(arr, -1, [], [], sorted);
    setStatus(`// Pivot <span class="highlight">${pivot}</span> placed at index ${i+1} ✓`);
    await sleep();
    if (isCancelled(rid)) return;
    return i + 1;
  }

  async function quickSort(lo, hi) {
    if (lo < hi) {
      const pi = await partition(lo, hi);
      await quickSort(lo, pi - 1);
      await quickSort(pi + 1, hi);
    } else if (lo === hi) {
      sorted.push(lo);
      renderQuickBars(arr, -1, [], [], sorted);
    }
  }

  await quickSort(0, arr.length - 1);
  renderQuickBars(arr, -1, [], [], [...Array(arr.length).keys()]);
  setStatus(`// <span class="highlight">✓ Quick Sort complete!</span> Final: [${arr.join(', ')}]`);
}

// =============================================
// 05 — BFS
// =============================================
function initBFSAnim(container) {
  const g = getGraphData();
  animState.graphNodes = g.nodes;
  animState.graphEdges = g.edges;
  animState.adj        = g.adj;
  container.innerHTML = `<div class="anim-canvas" id="graph-canvas" style="padding:0;"></div>`;
  document.getElementById('graph-canvas').innerHTML = renderGraphSVG(g.nodes, g.edges, [], null, []);
}

async function runBFSAnim() {
  const rid = animRunId;
  const { nodes, edges, adj } = { nodes: animState.graphNodes, edges: animState.graphEdges, adj: animState.adj };
  const visited = [], queue = ['A'], activeEdges = [];
  const canvas = document.getElementById('graph-canvas');

  setStatus('// BFS — explores level by level using a QUEUE (FIFO)');
  await sleep();
  if (isCancelled(rid)) return;

  while (queue.length > 0) {
    const node = queue.shift();
    if (visited.includes(node)) continue;
    visited.push(node);
    canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges);
    setStatus(`// Dequeue → visiting <span class="highlight">${node}</span> | Queue: [${queue.join(', ')}] | Visited: ${visited.join(' → ')}`);
    await sleep();
    if (isCancelled(rid)) return;

    for (const nb of adj[node]) {
      if (!visited.includes(nb) && !queue.includes(nb)) {
        queue.push(nb);
        activeEdges.push([node, nb]);
        canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges);
        setStatus(`// Enqueue neighbor <span class="highlight">${nb}</span> | Queue: [${queue.join(', ')}]`);
        await sleep();
        if (isCancelled(rid)) return;
      }
    }
  }
  canvas.innerHTML = renderGraphSVG(nodes, edges, visited, null, activeEdges);
  setStatus(`// <span class="highlight">✓ BFS complete!</span> Traversal order: ${visited.join(' → ')}`);
}

// =============================================
// 06 — DFS  (uses STACK, not queue!)
// =============================================
function initDFSAnim(container) {
  const g = getGraphData();
  animState.graphNodes = g.nodes;
  animState.graphEdges = g.edges;
  animState.adj        = g.adj;
  container.innerHTML = `<div class="anim-canvas" id="graph-canvas" style="padding:0;"></div>`;
  document.getElementById('graph-canvas').innerHTML = renderGraphSVG(g.nodes, g.edges, [], null, []);
}

async function runDFSAnim() {
  const rid = animRunId;
  const { nodes, edges, adj } = { nodes: animState.graphNodes, edges: animState.graphEdges, adj: animState.adj };
  const visited = [], stack = ['A'], activeEdges = [];
  const canvas = document.getElementById('graph-canvas');

  setStatus('// DFS — explores as deep as possible using a STACK (LIFO)');
  await sleep();
  if (isCancelled(rid)) return;

  while (stack.length > 0) {
    const node = stack.pop();   // ← POP (LIFO) — this is what makes it DFS!
    if (visited.includes(node)) continue;
    visited.push(node);
    canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges);
    setStatus(`// Pop → visiting <span class="highlight">${node}</span> | Stack: [${stack.join(', ')}] | Visited: ${visited.join(' → ')}`);
    await sleep();
    if (isCancelled(rid)) return;

    // Push neighbors in reverse so leftmost is explored first
    const neighbors = [...adj[node]].reverse();
    for (const nb of neighbors) {
      if (!visited.includes(nb)) {
        stack.push(nb);
        activeEdges.push([node, nb]);
        canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges);
        setStatus(`// Push neighbor <span class="highlight">${nb}</span> onto stack | Stack: [${stack.join(', ')}]`);
        await sleep();
        if (isCancelled(rid)) return;
      }
    }
  }
  canvas.innerHTML = renderGraphSVG(nodes, edges, visited, null, activeEdges);
  setStatus(`// <span class="highlight">✓ DFS complete!</span> Traversal order: ${visited.join(' → ')}`);
}

// =============================================
// 07 — DIJKSTRA (weighted graph, shows distances)
// =============================================
function initDijkstraAnim(container) {
  // Weighted adjacency for Dijkstra
  animState.graphNodes = [
    { id:'A', x:80,  y:95  },
    { id:'B', x:200, y:40  },
    { id:'C', x:340, y:40  },
    { id:'D', x:140, y:158 },
    { id:'E', x:280, y:158 },
    { id:'F', x:420, y:95  }
  ];
  animState.graphEdges = [['A','B'],['A','D'],['B','C'],['B','E'],['C','F'],['D','E'],['E','F']];
  animState.weightedAdj = {
    'A': [['B',4], ['D',2]],
    'B': [['A',4], ['C',3], ['E',1]],
    'C': [['B',3], ['F',5]],
    'D': [['A',2], ['E',6]],
    'E': [['B',1], ['D',6], ['F',2]],
    'F': [['C',5], ['E',2]]
  };
  // Init distances display
  const dist = {'A':0,'B':Infinity,'C':Infinity,'D':Infinity,'E':Infinity,'F':Infinity};
  container.innerHTML = `<div class="anim-canvas" id="graph-canvas" style="padding:0;"></div>`;
  document.getElementById('graph-canvas').innerHTML =
    renderGraphSVG(animState.graphNodes, animState.graphEdges, [], null, [], dist);
}

async function runDijkstraAnim() {
  const rid = animRunId;
  const nodes = animState.graphNodes;
  const edges = animState.graphEdges;
  const adj   = animState.weightedAdj;
  const canvas = document.getElementById('graph-canvas');

  const dist    = {'A':0,'B':Infinity,'C':Infinity,'D':Infinity,'E':Infinity,'F':Infinity};
  const visited = [];
  const activeEdges = [];

  setStatus('// Dijkstra — finding shortest paths from <span class="highlight">A</span> (distances shown above nodes)');
  canvas.innerHTML = renderGraphSVG(nodes, edges, visited, 'A', activeEdges, dist);
  await sleep();
  if (isCancelled(rid)) return;

  // Simple priority queue using array
  const pq = [['A', 0]];

  while (pq.length > 0) {
    // Get min distance node
    pq.sort((a, b) => a[1] - b[1]);
    const [node, d] = pq.shift();
    if (visited.includes(node)) continue;
    visited.push(node);

    canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges, dist);
    setStatus(`// Processing <span class="highlight">${node}</span> with dist=${d} — checking neighbors...`);
    await sleep();
    if (isCancelled(rid)) return;

    for (const [nb, w] of adj[node]) {
      if (!visited.includes(nb)) {
        const newDist = dist[node] + w;
        activeEdges.push([node, nb]);
        canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges, dist);
        setStatus(`// Edge ${node}→${nb}: dist[${node}](${dist[node]}) + weight(${w}) = <span class="highlight">${newDist}</span> ${newDist < dist[nb] ? '< ' + (dist[nb]===Infinity?'∞':dist[nb]) + ' → UPDATE!' : '>= ' + dist[nb] + ' → skip'}`);
        await sleep();
        if (isCancelled(rid)) return;
        if (newDist < dist[nb]) {
          dist[nb] = newDist;
          pq.push([nb, newDist]);
          canvas.innerHTML = renderGraphSVG(nodes, edges, visited, node, activeEdges, dist);
          await sleep();
          if (isCancelled(rid)) return;
        }
      }
    }
  }
  canvas.innerHTML = renderGraphSVG(nodes, edges, visited, null, activeEdges, dist);
  setStatus(`// <span class="highlight">✓ Dijkstra complete!</span> Shortest from A: B=${dist.B} C=${dist.C} D=${dist.D} E=${dist.E} F=${dist.F}`);
}

// =============================================
// 08 — HASH TABLE
// =============================================
function initHashAnim(container) {
  animState.hashData = Array(8).fill(null);
  container.innerHTML = `<div class="anim-canvas" id="hash-canvas" style="flex-direction:column;justify-content:center;align-items:center;gap:8px;"></div>`;
  renderHash(-1, '');
}

function hashFn(key) {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 8;
  return h;
}

function renderHash(highlightIdx, formula) {
  const canvas = document.getElementById('hash-canvas');
  if (!canvas) return;
  const data = animState.hashData;
  let html = '<div class="hash-table-anim">';
  for (let i = 0; i < 8; i++) {
    const occ = data[i] !== null;
    const hi  = i === highlightIdx;
    html += `<div class="hash-cell ${hi ? 'highlight' : occ ? 'occupied' : ''}">
      <div class="h-idx">[${i}]</div>
      ${occ ? `<span style="font-size:10px">${data[i].key}</span>` : '—'}
    </div>`;
  }
  html += '</div>';
  if (formula) {
    html += `<div style="font-family:'Share Tech Mono',monospace;font-size:11px;color:rgba(200,232,255,0.4);margin-top:4px;">${formula}</div>`;
  }
  canvas.innerHTML = html;
}

async function runHashAnim() {
  const rid = animRunId;
  const pairs = [['name','Alice'],['age','25'],['city','Tokyo'],['lang','Python'],['score','99'],['rank','1st']];
  animState.hashData = Array(8).fill(null);
  renderHash(-1, '');

  for (const [k, v] of pairs) {
    const idx = hashFn(k);
    const formula = `hash("${k}") = Σ(char × 31ⁿ) % 8 = <span style="color:#ff00aa">${idx}</span>`;
    setStatus(`// Computing hash for key <span class="highlight">"${k}"</span>...`);
    renderHash(idx, formula);
    await sleep();
    if (isCancelled(rid)) return;
    // Handle collision
    let slot = idx;
    while (animState.hashData[slot] !== null) {
      slot = (slot + 1) % 8;  // Linear probing
    }
    if (slot !== idx) {
      setStatus(`// Collision at [${idx}]! Linear probe → using slot <span class="highlight">[${slot}]</span>`);
    } else {
      setStatus(`// Stored <span class="highlight">"${k}"</span> at bucket [${slot}] ✓`);
    }
    animState.hashData[slot] = { key: k, val: v };
    renderHash(slot, formula);
    await sleep();
    if (isCancelled(rid)) return;
  }
  renderHash(-1, '');
  setStatus('// <span class="highlight">✓ All keys inserted!</span> Hash table — average O(1) lookup');
}

// =============================================
// 09 — DYNAMIC PROGRAMMING (Fibonacci)
// =============================================
function initDPAnim(container) {
  container.innerHTML = `<div class="anim-canvas" id="dp-canvas" style="flex-direction:column;gap:16px;justify-content:center;align-items:center;padding:20px;"></div>`;
  renderDP([], -1, -1);
}

function renderDP(dpArr, current, prev1, prev2) {
  const canvas = document.getElementById('dp-canvas');
  if (!canvas) return;
  let html = '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">';
  for (let i = 0; i <= 10; i++) {
    const val = dpArr[i] !== undefined ? dpArr[i] : '?';
    const isCur  = i === current;
    const isPrev = i === prev1 || i === prev2;
    let bg     = isCur ? 'rgba(255,0,170,0.2)'   : isPrev ? 'rgba(255,230,0,0.12)' : val !== '?' ? 'rgba(0,245,255,0.08)' : 'var(--dark3)';
    let border = isCur ? 'var(--magenta)'         : isPrev ? '#ffe600'              : val !== '?' ? 'rgba(0,245,255,0.4)'  : 'rgba(200,232,255,0.1)';
    let color  = isCur ? 'var(--magenta)'         : isPrev ? '#ffe600'              : val !== '?' ? 'var(--cyan)'          : 'rgba(200,232,255,0.2)';
    html += `<div style="width:52px;height:62px;background:${bg};border:1px solid ${border};display:flex;flex-direction:column;align-items:center;justify-content:center;transition:all 0.35s;font-family:'Share Tech Mono',monospace;">
      <div style="font-size:9px;color:rgba(200,232,255,0.3);">F(${i})</div>
      <div style="font-size:18px;font-weight:bold;color:${color};">${val}</div>
      ${isCur ? '<div style="font-size:8px;color:#ff00aa;">NEW</div>' : isPrev ? '<div style="font-size:8px;color:#ffe600;">SRC</div>' : ''}
    </div>`;
  }
  html += '</div>';
  html += `<div style="font-family:'Share Tech Mono',monospace;font-size:11px;color:rgba(200,232,255,0.3);letter-spacing:1px;">
    F(n) = F(n-1) + F(n-2) &nbsp;|&nbsp;
    <span style="color:#ff00aa">■ COMPUTING</span>&nbsp;
    <span style="color:#ffe600">■ SOURCE</span>&nbsp;
    <span style="color:#00f5ff">■ DONE</span>
  </div>`;
  canvas.innerHTML = html;
}

async function runDPAnim() {
  const rid = animRunId;
  const dp = [0, 1];
  renderDP([0, 1], -1, -1, -1);
  setStatus('// DP Fibonacci — base cases: F(0)=0, F(1)=1');
  await sleep();
  if (isCancelled(rid)) return;

  for (let i = 2; i <= 10; i++) {
    renderDP(dp, i, i-1, i-2);
    setStatus(`// Computing F(${i}) = F(${i-1})<span class="highlight">(${dp[i-1]})</span> + F(${i-2})<span class="highlight">(${dp[i-2]})</span>`);
    await sleep();
    if (isCancelled(rid)) return;
    dp[i] = dp[i-1] + dp[i-2];
    renderDP(dp, i, i-1, i-2);
    setStatus(`// F(${i}) = <span class="highlight">${dp[i]}</span> ✓ stored in table`);
    await sleep();
    if (isCancelled(rid)) return;
  }
  renderDP(dp, -1, -1, -1);
  setStatus(`// <span class="highlight">✓ Complete!</span> F(10)=${dp[10]} | Naive O(2ⁿ) → DP O(n) — ${Math.pow(2,10)} calls → 10 steps!`);
}

// =============================================
// 10 — SELECTION SORT (proper animation with minIdx highlight)
// =============================================
function initSelectionSortAnim(container) {
  animState.original = [64, 25, 12, 22, 11, 90, 38, 47];
  container.innerHTML = `<div class="anim-canvas" id="sort-canvas"></div>`;
  renderSortBars(animState.original, [], [], []);
}

async function runSelectionSortAnim() {
  const rid = animRunId;
  const arr = [...animState.original];
  const n = arr.length;
  const sorted = [];
  setStatus('// Selection Sort — finding minimum in unsorted portion each pass...');

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    renderSortBars(arr, [i], [], sorted, minIdx);
    setStatus(`// Pass ${i+1}: Starting search for minimum from index ${i}`);
    await sleep();
    if (isCancelled(rid)) return;

    for (let j = i + 1; j < n; j++) {
      renderSortBars(arr, [j], [], sorted, minIdx);
      setStatus(`// Checking arr[${j}]=${arr[j]} vs current min arr[${minIdx}]=${arr[minIdx]}`);
      await sleep();
      if (isCancelled(rid)) return;
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        renderSortBars(arr, [j], [], sorted, minIdx);
        setStatus(`// New minimum found! arr[${minIdx}]=${arr[minIdx]} 🎯`);
        await sleep();
        if (isCancelled(rid)) return;
      }
    }

    if (minIdx !== i) {
      renderSortBars(arr, [], [i, minIdx], sorted);
      setStatus(`// Swapping minimum ${arr[minIdx]} (pos ${minIdx}) with ${arr[i]} (pos ${i})`);
      await sleep();
      if (isCancelled(rid)) return;
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    sorted.push(i);
    renderSortBars(arr, [], [], sorted);
    setStatus(`// Position ${i} is now sorted with value ${arr[i]} ✓`);
    await sleep();
    if (isCancelled(rid)) return;
  }
  sorted.push(n - 1);
  renderSortBars(arr, [], [], [...Array(n).keys()]);
  setStatus(`// <span class="highlight">✓ Selection Sort complete!</span> Final: [${arr.join(', ')}]`);
}
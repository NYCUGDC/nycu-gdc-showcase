(() => {
const D = window.SHOWCASE, $ = id => document.getElementById(id), root = $('sc'), stage = $('sc-stage'), strip = $('sc-strip'), win = $('sc-win'), body = $('sc-body');
const still = matchMedia('(prefers-reduced-motion:reduce)'), TH = .8660254;
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const k in attrs) if (attrs[k] != null) k in e && k !== 'style' ? e[k] = attrs[k] : e.setAttribute(k, attrs[k]); e.append(...kids.filter(k => k != null)); return e; };
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

const focus = (im, f, box) => { // 讓 focus 那一點落在畫面中間
  if (!f || !im.naturalWidth) return; const [x, y] = f.match(/[\d.]+/g).map(v => v / 100), r = im.naturalWidth / im.naturalHeight, vx = Math.min(1, box / r), vy = Math.min(1, r / box), p = (c, v) => v > .999 ? 50 : Math.min(100, Math.max(0, (c - v / 2) / (1 - v) * 100)); return p(x, vx) + '% ' + p(y ?? .5, vy) + '%'; };

/* ── 內容 ── */
const FL = ['#ffd24a', '#8fd6f5', '#f4f0ff', '#ef6f8f', '#f4574a', '#c99cf5', '#8fe3b0', '#ffb3dc', '#5fd9d0', '#e3f27a']; // 每件作品的花色，data.js 裡可以用 flower 換掉
const tulip = c => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 20 26'); s.setAttribute('class', 'sc-flower'); s.setAttribute('aria-hidden', 'true'); for (const [d, f, o] of [['M10 13L9 26', 'none', 1], ['M10 15L16 10V2L10 7Z', c, .62], ['M10 15L3 8L6 1L12 6Z', c, .85], ['M10 15L7 7L12 0L15 7Z', c, 1]]) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('fill', f); p.setAttribute('opacity', o); if (f === 'none') { p.setAttribute('stroke', '#7152a0'); p.setAttribute('stroke-width', 1.6); } s.append(p); } return s; };
const items = D.exhibits.map((e, i) => ({ ...e, flower: e.flower || FL[i % FL.length], id: e.id || 'work-' + (i + 1), name: e.name || '未命名作品', motif: D.courses[e.course]?.motif || 'motifs/default.svg', courseName: D.courses[e.course]?.name }));
// 還沒有作品的課程：放一片點不開的線框碎片，那門課一有作品就自動消失
const soon = (D.upcoming || []).filter(c => D.courses[c] && !items.some(x => x.course === c)).map(c => ({ soon: true, motif: D.courses[c].motif, name: D.courses[c].name })), slots = [...items, ...soon];
const ev = D.event || {};
$('sc-term').textContent = ev.term || ''; $('sc-when').append(...[ev.date && el('b', {}, ev.date), ev.place, ev.place && ev.time && el('br'), ev.time && el('span', {}, ev.time)].filter(Boolean));
$('sc-schedule').append(...(ev.schedule || []).map(([t, x]) => el('div', {}, el('dt', {}, t), el('dd', {}, x)))); if (!ev.schedule?.length) document.querySelector('.sc-day h2').hidden = true;
$('sc-note').textContent = D.draftNote || ''; $('sc-note').hidden = !D.draftNote;

slots.forEach((x, i) => {
  const art = el('span', { className: 'sc-art' }), vis = el('span', { className: 'sc-vis' }, art), a = el('a', { href: x.soon ? null : '#' + x.id }, vis);
  const useMotif = () => { x.image = null; x.cutout = false; a.querySelector('.sc-cut')?.remove(); art.style.background = ''; art.replaceChildren(el('img', { src: x.motif, alt: '' })); };
  if (!x.image) useMotif(); else { const im = el('img', { src: x.image, alt: '', draggable: false }); im.onerror = useMotif; // 圖壞掉或還沒放，就改用課程的線框圖案
    if (x.cutout) { im.className = 'sc-cut'; art.style.background = x.backdrop ||= '#f0a04b'; a.append(im); } else { im.onload = () => { const f = focus(im, x.focus, 1.3 / (1.08 * TH)); f && a.style.setProperty('--focus', f); }; art.append(im); } }
  a.append(el('span', { className: 'sc-hit' }), el('span', { className: 'sc-name' }, el('small', {}, x.soon ? '之後加入' : tulip(x.flower), x.soon ? null : x.group || x.courseName || ''), el('span', {}, x.name)));
  const li = el('li', { className: i % 2 ? 'down' : 'up' }, a); x.el = a; strip.append(li);
});

/* ── 版面：碎片排成三角帶，其他東西跟著它走 ── */
const inset = (pts, d) => { // 三角形往內縮 d，做出等寬的邊
  const n = pts.length, area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), sg = area > 0 ? 1 : -1;
  const L = pts.map((p, i) => { const q = pts[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [p[0] - dy / l * d * sg, p[1] + dx / l * d * sg, dx, dy]; });
  return L.map((b, i) => { const a = L[(i + n - 1) % n], den = a[2] * b[3] - a[3] * b[2], t = ((b[0] - a[0]) * b[3] - (b[1] - a[1]) * b[2]) / den; return [a[0] + a[2] * t, a[1] + a[3] * t]; }); };
const poly = p => 'polygon(' + p.map(q => q.map(v => v.toFixed(1) + 'px').join(' ')).join(',') + ')';
let world = null, geo = null, H = 0;
function layout() {
  const W = stage.clientWidth, vh = Math.max(innerHeight, 680), n = slots.length, narrow = W < 620, gut = narrow ? 18 : Math.max(28, Math.min(W * .055, 110));
  const cols = narrow ? 2 : W < 1000 ? 3 : Math.ceil(n / Math.ceil(n / 7)), rows = Math.ceil(n / cols), gap = narrow ? 8 : 12;
  const inner = Math.min(W - (narrow ? 24 : gut * 1.3), 1560), wide = rows === 1;
  let s = (inner - gap * (cols - 1)) / ((cols + 1) / 2); s = Math.min(s, wide ? vh * .37 / TH : 340); const h = s * TH, rowH = h + (narrow ? 72 : 82);
  const stripH = rowH * rows, hero = wide ? vh - stripH - 14 : narrow ? 432 : 500; H = Math.round(hero + stripH + (wide ? 14 : 34));
  stage.style.height = H + 'px'; root.style.setProperty('--gut', gut + 'px');
  const fs = narrow ? Math.min(W * .172, 84) : wide ? Math.min(W * .082, vh * (vh < 760 ? .106 : .124), 150) : Math.min(W * .125, 112); root.style.setProperty('--fs', fs + 'px');
  geo = slots.map((x, i) => { const r = Math.floor(i / cols), c = i % cols, m = Math.min(cols, n - r * cols), w = s * (m + 1) / 2 + gap * (m - 1), up = i % 2 === 0;
    const sx = (W - w) / 2 + c * (s / 2 + gap), sy = hero + 40 + r * rowH, st = x.el.style; st.setProperty('--s', s + 'px'); st.left = sx + 'px'; st.top = sy + 'px'; x.el.parentNode.className = up ? 'up' : 'down';
    const ox = s * .15, oy = h * .04, T = up ? [[0, h], [s / 2, 0], [s / 2, 0], [s, h]] : [[0, 0], [0, 0], [s, 0], [s / 2, h]], tri = up ? [[0, h], [s / 2, 0], [s, h]] : [[0, 0], [s, 0], [s / 2, h]];
    const o = q => q.map(p => [p[0] + ox, p[1] + oy]), k = inset(tri, 4.5), BW = s * 1.3, RH = Math.min(BW * .5625, h * 1.08), y0 = (h * 1.08 - RH) / 2, R = [[0, y0 + RH], [0, y0], [BW, y0], [BW, y0 + RH]], b = 4.5;
    st.setProperty('--tri', poly(o(T))); st.setProperty('--trii', poly(o(up ? [k[0], k[1], k[1], k[2]] : [k[0], k[0], k[1], k[2]])));
    st.setProperty('--rec', poly(up ? R : [R[0], R[1], R[2], R[3]])); st.setProperty('--reci', poly([[b, y0 + RH - b], [b, y0 + b], [BW - b, y0 + b], [BW - b, y0 + RH - b]]));
    st.setProperty('--hit', poly(tri)); st.setProperty('--cy', up ? '-14%' : '-10%'); return { x: sx, y: sy, s, up }; });
  // 狐狸、紅日、色帶
  const foxY = hero + (wide ? 34 : 26), foxH = wide ? Math.min(vh * .47, foxY - 84, W * .33) : narrow ? 214 : 300, foxX = W * (wide ? .735 : narrow ? .77 : .74);
  const spans = [...$('sc-h1').querySelectorAll('span')], tl = $('sc-h1').getBoundingClientRect().left - stage.getBoundingClientRect().left, tw = spans[1].offsetWidth, bx = tl + tw - fs * (narrow ? .74 : .72), bw = narrow ? W * .2 : wide ? W * .165 : W * .19;
  spans.forEach(e => e.style.setProperty('--bx', bx - tl + 'px'));
  const R = foxH * (narrow ? .7 : .68), rise = wide ? vh * .055 : narrow ? 70 : 90;
  // 花：[模型, 畫面 x, 往前多少, 高度]
  const P = narrow ? [['stalkB', W * .46, 1.6, 3.2], ['stalkB', W * .95, 2.6, 3]]
    : [['stalkA', W * .425, 1.0, 4.1], ['stalkB', W * .445, 1.8, 3.1], ['stalkB', W * .935, 1.6, 4.4], ['stalkB', W * .97, 2.2, 3.2]];
  // 花不要長在文字和名牌上
  const o = stage.getBoundingClientRect(), avoid = [$('sc-h1'), $('sc-when'), $('sc-hint'), ...strip.querySelectorAll('.sc-name')].map(e => { const b = e.getBoundingClientRect(); return [b.left - o.left, b.top - o.top, b.right - o.left, b.bottom - o.top]; });
  world?.layout({ W, H, rows, avoid, foxX, foxY, foxH, rise, band: [bx, bw], sun: [foxX - foxH * .02, foxY - foxH * .42, R], plants: P, headset: wide ? [W * .274, vh * .04, Math.min(W * .078, 132)] : narrow ? [W * .165, 40, 82] : [W * .13, 48, 110], gamepad: wide ? [n >= 6 ? geo[2].x + s * .7 : W * .5, vh * .052, Math.min(W * .066, 110)] : narrow ? [W * .44, 34, 56] : [W * .43, 44, 80], catX: narrow ? W * .11 : W * .39, shards: geo });
}

/* ── 作品視窗 ── */
let cur = -1;
// 瀏覽次數：拿不到就不顯示
let views = {}; const seen = new Set(), okViews = async r => { if (!r.ok || !/json/.test(r.headers.get('content-type'))) return; views = await r.json(); showViews(); world?.counts(views); };
function showViews() { const p = $('sc-views'), n = items[cur] && (items[cur].views ?? views[items[cur].id]); if (!p) return; p.replaceChildren(tulip(items[cur].flower), Number.isFinite(n) && n > 0 ? `瀏覽 ${n.toLocaleString('zh-TW')} 次` : '種在草坡上了'); }
const hosted = !/claude/.test(location.hostname) && location.protocol !== 'file:'; // 在 Claude 裡預覽時沒有計數和內嵌影片
function count(id) { if (!hosted || seen.has(id)) return; seen.add(id); fetch('api/views/' + encodeURIComponent(id), { method: 'POST' }).then(okViews).catch(() => {}); }
// YouTube 直接在視窗裡播，其他網址開新分頁
function trailer(u, text, pic) { const a = link(u, text), id = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/)?.[1];
  if (id && hosted) a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); pic.classList.remove('cut'); pic.replaceChildren(el('iframe', { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, title: text, allow: 'autoplay; fullscreen; encrypted-media; picture-in-picture' })); pic.scrollIntoView({ block: 'nearest' }); for (const b of body.querySelectorAll('.sc-shots button')) b.ariaPressed = false; body.querySelector('.sc-info').focus({ preventScroll: true }); }); return a; }
// 遊戲畫面：點小圖換到上面（左邊）的大圖，第一張是主視覺
function gallery(x, shots, img, pic) { const all = [x.image, ...shots].filter(Boolean), bs = all.map((u, i) => el('button', { type: 'button', ariaPressed: i === 0 ? 'true' : 'false', ariaLabel: i || !x.image ? `${x.course === 'character' ? '製作過程' : '遊戲畫面'} ${x.image ? i : i + 1}` : '主視覺' }, el('img', { src: u, alt: '', loading: 'lazy' })));
  bs.forEach((b, i) => { b.firstChild.onerror = () => b.remove(); b.onclick = () => { img.src = all[i]; img.alt = `${x.name}的${b.ariaLabel}`; if (img.parentNode !== pic) pic.replaceChildren(img); bs.forEach(c => c.ariaPressed = c === b ? 'true' : 'false'); }; }); return el('div', { className: 'sc-shots' }, ...bs); }
// 海報：先看整張，點一下（或按「放大」）換成原尺寸，可以捲動看小字
const poster = $('sc-poster'), sheet = $('sc-sheet'), zoomBtn = $('sc-poster-zoom');
function zoom(on, fx = .5, fy = 0) { sheet.classList.toggle('big', on); zoomBtn.ariaPressed = on; zoomBtn.textContent = on ? '看整張' : '放大'; const g = sheet.firstChild; if (on) { sheet.scrollLeft = g.offsetWidth * fx - sheet.clientWidth / 2; sheet.scrollTop = g.offsetHeight * fy - sheet.clientHeight / 2; } }
function showPoster(x) {
  const g = el('img', { src: x.poster, alt: x.name + '的海報' }); g.onerror = () => { zoomBtn.hidden = true; sheet.replaceChildren(el('p', {}, '海報載不出來，關掉再開一次試試。')); };
  g.onclick = e => { const b = g.getBoundingClientRect(); zoom(!sheet.classList.contains('big'), (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); };
  $('sc-poster-name').textContent = x.name + ' 海報'; zoomBtn.hidden = false; sheet.replaceChildren(g); zoom(false); poster.showModal(); sheet.focus({ preventScroll: true });
}
zoomBtn.onclick = () => zoom(!sheet.classList.contains('big')); $('sc-poster-close').onclick = () => poster.close();
sheet.onclick = e => { if (e.target === sheet) poster.close(); };
const posterLink = x => { const a = link(x.poster, '看海報'); a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); showPoster(x); }); return a; };
const link = (href, text, cls) => el('a', { href, target: '_blank', rel: 'noopener', className: cls || '' }, text), safe = u => { try { return /^https?:$/.test(new URL(u, location.href).protocol) ? u : null; } catch { return null; } };
function fill(i) {
  const x = items[i], itch = safe(x.itch), tr = safe(x.trailer), demo = safe(x.demo), slides = safe(x.slides), shots = x.shots || [], au = x.authors?.filter(a => a.name) || [], ct = x.controls || [], gp = x.gameplay || [];
  const img = el('img', { src: x.image || x.motif, alt: x.image ? (x.alt || x.name + '的作品圖') : '' }), pic = el('figure', { className: 'sc-pic' + (x.cutout ? ' cut' : '') }, img);
  if (x.cutout) pic.style.background = x.backdrop;
  const list = (h, li) => el('div', {}, ...(li.length ? [el('h3', {}, h), el('ul', { className: 'sc-list' }, ...li)] : []));
  // 骨架固定，沒有的欄位留在原位空著
  body.replaceChildren(
    el('div', { className: 'sc-frame' }, pic, el('div', { className: 'sc-strap' }, x.courseName ? el('img', { src: x.motif, alt: '' }) : null, x.courseName || null, el('p', { className: 'sc-views', id: 'sc-views' }))),
    el('div', { className: 'sc-text' },
      el('div', { className: 'sc-info', tabIndex: -1 }, el('p', { className: 'sc-group' }, x.group || '', x.genre ? x.group ? el('span', {}, x.genre) : x.genre : null), el('h2', { id: 'sc-win-name' }, x.name), x.tagline ? el('p', { className: 'sc-tag' }, x.tagline) : null, shots.length ? gallery(x, shots, img, pic) : null,
        x.story ? el('h3', {}, x.course === 'character' ? '介紹' : '故事') : null, x.story ? el('p', { className: 'sc-story' }, x.story) : null, gp.length ? el('h3', {}, x.course === 'character' ? '製作流程' : '核心玩法') : null, gp.length ? el('ul', { className: 'sc-play' }, ...gp.map(g => el('li', {}, g))) : null,
        el('div', { className: 'sc-more' }, list('作者', au.map(a => el('li', {}, el('b', {}, a.name), a.role ? el('span', {}, a.role) : null))), ct.length ? list('操作方式', ct.map(([k, d]) => el('li', {}, el('kbd', {}, k), el('span', {}, d)))) : list('人數', x.players ? [el('li', {}, x.players)] : []))),
      el('p', { className: 'sc-go' }, itch ? link(itch, '到 itch.io 玩', 'main') : null, tr ? trailer(tr, '看預告片', pic) : null, demo ? trailer(demo, '看 Demo', pic) : null, slides ? link(slides, '看簡報') : null, safe(x.poster) ? posterLink(x) : null)));
  showViews();
  const n = items.length; $('sc-win-group').textContent = `第 ${i + 1} 件，共 ${n} 件`; const p = items[(i + n - 1) % n], q = items[(i + 1) % n];
  $('sc-prev').textContent = '上一件：' + p.name; $('sc-next').textContent = '下一件：' + q.name; document.querySelector('.sc-turn').hidden = n < 2;
}
const small = i => { // 碎片 ↔ 視窗的變形
  const r = items[i].el.getBoundingClientRect(), w = win.getBoundingClientRect(), up = geo[i].up; if (!w.width) return null;
  return { transform: `translate(${r.left + r.width / 2 - w.left - w.width / 2}px,${r.top + r.height / 2 - w.top - w.height / 2}px) scale(${r.width / w.width},${r.height / w.height})`, clipPath: up ? 'polygon(0% 100%,50% 0%,50% 0%,100% 100%)' : 'polygon(0% 0%,0% 0%,100% 0%,50% 100%)' }; };
const full = up => ({ transform: 'none', clipPath: up ? 'polygon(0% 102%,0% 0%,102% 0%,102% 102%)' : 'polygon(0% 102%,0% 0%,102% 0%,102% 102%)' });
function open(i, anim = true) {
  const was = win.open; if (poster.open) poster.close(); cur = i; fill(i); if (!was) { win.classList.remove('max'); win.showModal(); world?.visible(false); } body.querySelector('.sc-info').focus({ preventScroll: true }); count(items[i].id); visit(items[i].id);
  if (!was && anim && !still.matches) { const s = small(i); s && win.animate([s, full(geo[i].up)], { duration: 340, easing: 'cubic-bezier(.2,.85,.25,1)' }); }
}
let closing = false;
function close() {
  if (poster.open) poster.close(); if (!win.open || closing) return; const i = cur, end = () => { closing = false; win.close(); cur = -1; world?.visible(true); bloom(); items[i].el.focus({ preventScroll: true }); };
  if (still.matches || win.classList.contains('max')) return end(); const s = small(i); if (!s) return end(); closing = true; const a = win.animate([full(), s], { duration: 200, easing: 'ease-in', fill: 'forwards' }); a.onfinish = () => { end(); a.cancel(); };
}
const setHash = h => { try { history.replaceState(null, '', h || location.pathname + location.search); } catch { location.hash = h; } };
const sync = first => { const id = decodeURIComponent(location.hash.slice(1)), i = items.findIndex(x => x.id === id); if (i >= 0) { skip(); open(i, !first); } else close(); };
const turn = d => { const i = (cur + d + items.length) % items.length; open(i); setHash('#' + items[i].id); }, shut = () => { setHash(''); close(); };
addEventListener('hashchange', () => sync());
strip.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const i = items.findIndex(x => x.el === a); setHash('#' + items[i].id); open(i); });
for (const id of ['sc-close', 'sc-min']) $(id).onclick = shut; $('sc-prev').onclick = () => turn(-1); $('sc-next').onclick = () => turn(1);
$('sc-max').onclick = () => { const m = win.classList.toggle('max'); $('sc-max').ariaPressed = m; $('sc-max').ariaLabel = m ? '還原視窗' : '放大視窗'; };
win.addEventListener('cancel', e => { e.preventDefault(); shut(); }); win.addEventListener('close', () => { if (cur >= 0 && !closing) { cur = -1; setHash(''); world?.visible(true); bloom(); } });
win.addEventListener('pointerdown', e => { if (e.target !== win) return; const r = win.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) shut(); });
win.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); });

/* ── 暫停、開場 ── */
let paused = store.get('sc-paused') === '1' || still.matches;
const setPause = p => { paused = p; const b = $('sc-pause'); b.ariaPressed = p; b.lastChild.textContent = p ? '繼續' : '暫停'; b.title = p ? '讓畫面動起來' : '停住草和碎片'; root.classList.toggle('still', p); world?.motion(!p); };
/* ── 修草坡、種花：看過哪幾件只記在這個瀏覽器 ── */
let done = []; try { done = JSON.parse(store.get('sc-seen-works') || '[]').filter(id => items.some(x => x.id === id)); } catch {}
function progress() { const n = done.length, all = items.length; $('sc-hint').textContent = !n ? '草坡壞了幾塊，每點開一件作品就會修好一塊。' : n < all ? `草坡修好了 ${n} 塊，還有 ${all - n} 塊。` : '草坡全部修好了，謝謝你看完。'; $('sc-reset').hidden = !n; items.forEach(x => x.el.classList.toggle('seen', done.includes(x.id))); }
function visit(id) { if (!done.includes(id)) { done.push(id); store.set('sc-seen-works', JSON.stringify(done)); progress(); } }
let shown = 0;
function bloom() { if (!world || done.length === shown) return; shown = done.length; world.repaired(done); const all = done.length === items.length, id = done.at(-1), g = geo[items.findIndex(x => x.id === id)]; world.look(all ? world.mine() : [g.x + g.s / 2, g.y], all ? 5 : 2.5); if (all) setTimeout(() => world.react(), 1500); }
$('sc-reset').onclick = () => { done = []; shown = 0; store.set('sc-seen-works', '[]'); progress(); world?.repaired([], true); scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }); };

$('sc-pause').onclick = () => { setPause(!paused); store.set('sc-paused', paused ? '1' : '0'); };
let waiting = 0;
const endIntro = () => { clearTimeout(waiting); waiting = 0; root.classList.remove('intro'); if (world) $('sc-replay').hidden = still.matches; };
function skip() { if (!root.classList.contains('intro')) return; world?.playing ? world.skip() : world?.show(); endIntro(); }
$('sc-skip').onclick = e => { e.stopPropagation(); skip(); }; stage.addEventListener('click', () => skip());
addEventListener('keydown', e => { if (root.classList.contains('intro') && !['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) { if (e.key !== 'Tab') e.preventDefault(); skip(); } });
addEventListener('wheel', skip, { passive: true }); addEventListener('touchmove', skip, { passive: true });
$('sc-replay').onclick = async e => { e.stopPropagation(); await world.prepare(); scrollTo({ top: 0 }); root.classList.add('intro'); $('sc-replay').hidden = true; world.play(endIntro); };

progress(); layout(); setPause(paused);
if (hosted) { const get = () => { if (!document.hidden) fetch('api/views').then(okViews).catch(() => {}); }; get(); setInterval(get, 30000); } // 大螢幕開著也會看到新的花
const deep = items.some(x => '#' + x.id === location.hash), wantIntro = !still.matches && !deep && !paused && store.get('sc-seen') !== '1' && !/[?&]nointro/.test(location.search);
if (wantIntro) { root.classList.add('intro'); waiting = setTimeout(skip, 3500); } // 太久沒載好就不等了
sync(true);

(async () => {
  try {
    const { createWorld } = await import('./world.js'); const w = await createWorld($('sc-canvas'), { exhibits: slots, catSrc: 'images/gdc-cat.png' });
    world = w; w.onSlow(() => { if (!paused) setPause(true); }); const pg = [...$('sc-lens').children]; w.onLens(p => pg.forEach((g, i) => g.setAttribute('points', p ? p[i].map(q => q.map(v => v.toFixed(1)).join()).join(' ') : '')));
    let ready = false; if (wantIntro && waiting) ready = await w.prepare().then(() => true, () => false);
    w.motion(!paused); layout(); shown = win.open ? 0 : done.length; w.repaired(win.open ? done.slice(0, -1) : done, true); w.counts(views);
    if (ready && waiting) { clearTimeout(waiting); waiting = 1; w.play(endIntro); store.set('sc-seen', '1'); root.classList.add('live'); } else { w.show(); root.classList.add('live'); endIntro(); }
    setTimeout(() => win.open && w.visible(false), 500);
    new IntersectionObserver(([e]) => { if (!win.open) w.visible(e.isIntersecting); }).observe(stage);
    const at = e => { if (root.classList.contains('intro')) return; const r = stage.getBoundingClientRect(); const p = [e.clientX - r.left, e.clientY - r.top]; w.pointer(e.target.closest?.('.sc-strip a,.sc-top') ? null : p); w.look(p); };
    strip.addEventListener('focusin', e => { const g = geo[items.findIndex(x => x.el === e.target)]; if (g && e.target.matches(':focus-visible')) w.look([g.x + g.s / 2, g.y + g.s * .4], 4); });
    stage.addEventListener('pointermove', at); stage.addEventListener('pointerdown', at); stage.addEventListener('pointerleave', () => { w.pointer(null); w.look(null); });
    $('sc-canvas').addEventListener('webglcontextlost', e => { e.preventDefault(); root.classList.remove('live'); });
  } catch (err) { console.info('沒有 3D 場景，改用靜態背景：', err?.message); skip(); }
})();
let rz = 0; new ResizeObserver(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(layout); }).observe(document.documentElement); addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(layout); });
document.fonts?.ready.then(layout);
window.__sc = { get world() { return world; } };
})();

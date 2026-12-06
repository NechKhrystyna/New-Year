{
const I = window.I18N, app = document.getElementById('app');
const KEY = 'mlw2026-v1';
const QUICK = ['01','02','03','04','05','07','10','13','14','15','16','17','17b','18','19','19b','20b','23','24'];
const DEEP  = ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','17b','18','19','19b','20','20b','21','21b','22','23','24'];
const POS = {stocking:'60% 62%', swan:'45% 74%', dove:'50% 66%', candle:'60% 55%', angel:'50% 12%', tree:'70% 60%', rosette:'50% 22%', bells:'50% 50%'};
const THUMB = {stocking:'98% 64%', swan:'46% 72%', dove:'50% 58%', candle:'80% 44%', angel:'50% 8%'};
const COVERS = {stocking:'img/stocking.jpg', swan:'img/hero_swan.jpg', dove:'img/dove.jpg', candle:'img/candle.jpg', angel:'img/angel.jpg'};
const fresh = () => ({lang:'en', track:'shchedryk', mode:'quick', narr:false, amb:false, rm:false, cur:'01', hist:[], a:{
  word:'', mom:[{c:'',img:''},{c:'',img:''},{c:'',img:''}], first:'', wins:[], own:[], goals:[{t:'',s:-1}], hard:'', lesson:'', thanks:'', left:'',
  feel:[], ownFeel:'', prio:[{t:'',w:'',s:''},{t:'',w:'',s:''},{t:'',w:'',s:''}], w27:'', letter:'', lph:[], sealed:false, note:-1,
  cover:'stocking', cards:['cover','word','wins','mom','lesson'], fmt:'story'}});
let st;
try { st = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch(e) { st = fresh(); }
if (!st.a) st = fresh();
if (!st.mode) st.mode = 'quick';
let ret = null, saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e) {} }, 250); };
const t = k => (I[st.lang] && I[st.lang][k] !== undefined) ? I[st.lang][k] : I.en[k];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const A = () => st.a;
const winsList = () => [...A().wins.map(i => t('wins')[i]), ...A().own.filter(Boolean)];
const momFilled = () => A().mom.filter(m => m.c || m.img);
const dateStr = () => new Date().toLocaleDateString(st.lang === 'uk' ? 'uk-UA' : 'en-GB', {day:'numeric', month:'long', year:'numeric'});

/* ---------- flow ---------- */
function flow() {
  let f = st.mode === 'deep' ? DEEP : QUICK;
  return f.filter(c => {
    if (c === '14') return !!A().word.trim();
    if (c === '15') return winsList().length > 0;
    if (c === '16') return momFilled().length > 0;
    if (c === '17') return !!A().lesson.trim();
    return true;
  });
}
function nextOf(c) { const f = flow(); const i = f.indexOf(c); return f[i + 1]; }

/* ---------- icons ---------- */
const CBP = 'M0 0H1.05a2.2 2.2 0 0 0 4.4 0H7.55a2.2 2.2 0 0 0 4.4 0H14.05a2.2 2.2 0 0 0 4.4 0H20.55a2.2 2.2 0 0 0 4.4 0H26V1.05a2.2 2.2 0 0 0 0 4.4V7.55a2.2 2.2 0 0 0 0 4.4V14.05a2.2 2.2 0 0 0 0 4.4V20.55a2.2 2.2 0 0 0 0 4.4V26H24.95a2.2 2.2 0 0 0 -4.4 0H18.45a2.2 2.2 0 0 0 -4.4 0H11.95a2.2 2.2 0 0 0 -4.4 0H5.45a2.2 2.2 0 0 0 -4.4 0H0V24.95a2.2 2.2 0 0 0 0 -4.4V18.45a2.2 2.2 0 0 0 0 -4.4V11.95a2.2 2.2 0 0 0 0 -4.4V5.45a2.2 2.2 0 0 0 0 -4.4Z';
const CB = `<svg class="cbx" viewBox="0 0 26 26" aria-hidden="true"><path class="cbb" d="${CBP}"/><path class="cbt" d="M8 13.5L11.5 17L18.5 9.5" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* scalloped (stamp) edge path for any size: semicircle bites along every edge */
function stampPath(w, h, r, gap) {
  const seg = (len) => { const n = Math.max(1, Math.round((len - gap) / (2 * r + gap))); const sp = (len - n * 2 * r) / (n + 1); return {n, sp}; };
  let d = 'M0 0', a = seg(w), b = seg(h), x = 0, y = 0;
  for (let i = 0; i < a.n; i++) { x += a.sp; d += `H${x}a${r} ${r} 0 0 0 ${2*r} 0`; x += 2 * r; } d += `H${w}`;
  for (let i = 0; i < b.n; i++) { y += b.sp; d += `V${y}a${r} ${r} 0 0 0 0 ${2*r}`; y += 2 * r; } d += `V${h}`;
  x = w; for (let i = 0; i < a.n; i++) { x -= a.sp; d += `H${x}a${r} ${r} 0 0 0 ${-2*r} 0`; x -= 2 * r; } d += 'H0';
  y = h; for (let i = 0; i < b.n; i++) { y -= b.sp; d += `V${y}a${r} ${r} 0 0 0 0 ${-2*r}`; y -= 2 * r; } return d + 'Z';
}
const stampRO = new ResizeObserver(es => es.forEach(e => drawStamp(e.target)));
function drawStamp(el) {
  const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
  const [r, gap, fill, stroke, inner] = (el.dataset.stamp || '5,6,paper,,').split(',');
  let sv = el.querySelector(':scope > svg.stampbg');
  if (!sv) { sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'stampbg'); sv.setAttribute('aria-hidden', 'true'); el.prepend(sv); }
  sv.setAttribute('viewBox', `0 0 ${w} ${h}`); sv.setAttribute('width', w); sv.setAttribute('height', h); sv.style.cssText = `width:${w}px;height:${h}px;margin:0;color:inherit`;
  const f = fill === 'paper' ? 'url(#paperpat)' : fill;
  sv.innerHTML = `<path d="${stampPath(w, h, +r, +gap)}" fill="${f}" ${stroke ? `stroke="${stroke}" stroke-width="1"` : ''}/>` + (inner ? `<rect x="${+r + 6}" y="${+r + 6}" width="${w - 2 * (+r + 6)}" height="${h - 2 * (+r + 6)}" fill="none" stroke="${inner}" stroke-dasharray="3 3"/>` : '');
}
function decorate(root) { root.querySelectorAll('[data-stamp]').forEach(el => { drawStamp(el); stampRO.observe(el); }); }
const ic = {
  tree: '<svg viewBox="0 0 16 20" fill="currentColor"><path d="M8 0l3.2 4.6H9.6l3.6 5H11l4 5.6H9.2V20H6.8v-4.8H1l4-5.6H2.8l3.6-5H4.8z"/></svg>',
  back: '<svg viewBox="0 0 16 20" fill="#053B2D" style="transform:rotate(-90deg);width:18px;height:22px"><path d="M8 0l3.2 4.6H9.6l3.6 5H11l4 5.6H9.2V20H6.8v-4.8H1l4-5.6H2.8l3.6-5H4.8z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  flake: '<svg viewBox="0 0 16 16" width="16" height="16"><g stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"><path d="M8 1v14M1.9 4.5l12.2 7M1.9 11.5l12.2-7"/><path d="M6.3 2.3L8 3.6l1.7-1.3M6.3 13.7L8 12.4l1.7 1.3"/></g></svg>',
  pen: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 13l1-3.5L11 2.5l2.5 2.5-7 7z"/></svg>',
  mic: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5.5" y="1.5" width="5" height="8" rx="2.5"/><path d="M3 8a5 5 0 0010 0M8 13v2"/></svg>',
  cam: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="4" width="13" height="9.5" rx="2"/><circle cx="8" cy="8.7" r="2.6"/><path d="M5.5 4l1-2h3l1 2"/></svg>',
  check: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 6.5l2.5 2.5L10 3"/></svg>',
  note1: '<svg viewBox="0 0 16 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 15V2l7 3"/><ellipse cx="4" cy="15.5" rx="2.6" ry="2" fill="currentColor"/></svg>',
  note2: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 15V4l10-2v11"/><circle cx="4.5" cy="15" r="2.5"/><circle cx="14.5" cy="13" r="2.5"/></svg>',
  play: '<svg viewBox="0 0 12 12" fill="#FCFAF6"><path d="M3 1.5l7.5 4.5L3 10.5z"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 12h1M7 8v8M11 5v14M15 8v8M19 10v4"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
};

/* ---------- shared parts ---------- */
function wavePath() { let d = 'M0 8'; for (let x = 0, k = 0; x < 300; x += 6, k++) d += ` Q${x + 3} ${k % 2 ? 13 : 3} ${x + 6} 8`; return d; }
const WAVE = wavePath();
function header(dark) {
  return `<div class="hd"><button class="hbtn home" data-act="home" aria-label="${esc(t('toStart'))}">${esc(t('brand'))}</button><div class="r">
    <button class="hbtn" data-act="sound" aria-pressed="${st.amb}">${esc(st.amb ? t('soundOn') : t('soundOff'))}</button>
    <button class="gear" data-act="settings" aria-label="${esc(t('settings'))}">${ic.gear}</button>
    <div class="seg" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${st.lang==='en'}">EN</button><button data-lang="uk" aria-pressed="${st.lang==='uk'}">UA</button></div>
  </div></div>`;
}
function progress(code, dark, opt) {
  const f = flow(), i = Math.max(0, f.indexOf(code)), p = Math.round((i + 1) / f.length * 100);
  const tr = dark ? 'rgba(252,250,246,.35)' : 'rgba(79,91,84,.3)', fl = dark ? '#FCFAF6' : '#941704';
  return `<div class="pg"><div class="pgw" style="--p:${p}%"><svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
    <defs><clipPath id="cp${code}"><rect width="${p * 3}" height="16"/></clipPath></defs>
    <path d="${WAVE}" fill="none" stroke="${tr}" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
    <path d="${WAVE}" fill="none" stroke="${fl}" stroke-width="1.8" vector-effect="non-scaling-stroke" clip-path="url(#cp${code})"/></svg>
    <span class="flk" style="color:${fl}">${ic.flake}</span></div>
    <span class="pc">${p}%</span>${opt ? `<button class="sk" data-act="skip">${esc(t('skip'))}</button>` : ''}</div>`;
}
function nav(label, noBack, disabled) {
  return `<div class="nv">${noBack ? '' : `<button class="bk" data-act="back" aria-label="${esc(t('back'))}"><i class="lp"></i><i class="cap"></i><span class="ball">${ic.back}</span></button>`}
    <button class="go" data-act="next" ${disabled ? 'disabled' : ''}>${ic.tree}<span>${esc(label)}</span></button></div>`;
}
const head = (eye, title, lead, cls = 'h1') => `<div><p class="eye">${esc(eye)}</p><h1 class="${cls}">${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div>`;
const qn = n => `${t('q')} ${String(n).padStart(2,'0')}  `;
function letter(k, field) {
  return `<div class="sheet" data-stamp="5,6,paper,,rgba(79,91,84,.18)"><div class="date">${esc(dateStr())}</div><div class="sal">${esc(t(k + '_sal'))}</div>
    <textarea class="lined" data-f="${field}" rows="5" placeholder="${esc(t(k + '_ph'))}">${esc(A()[field])}</textarea>
    <div class="sign">${esc(t(k + '_sign'))}</div></div>
    <div class="tools"><button class="tool" data-act="focus">${ic.pen}${esc(t('write'))}</button><button class="tool" data-act="dictate">${ic.mic}${esc(t('dictate'))}</button><button class="tool" data-act="lphoto">${ic.cam}${esc(t('addPhotoTool'))}</button></div>`;
}
function tag(label, field, ph) {
  return `<div class="tagw"><div class="tagbox"><i class="cord"></i><div class="tag"><i class="hole"></i>
    <label for="tg">${esc(label)}</label><input id="tg" data-f="${field}" maxlength="18" autocomplete="off" placeholder="${esc(ph)}" value="${esc(A()[field])}"></div></div></div>`;
}

/* ---------- screens ---------- */
const S = {
'01': {th:'dark', photo:'img/hero_swan.jpg', noBack:1, btn:'s01_c', body:() => `
  <div><p class="eye">${esc(t('s01_eye'))}</p><p class="sc">${esc(t('s01_h'))}</p><h1 class="h1">${esc(t('s01_t'))}</h1><p class="lead">${esc(t('s01_b'))}</p></div>`},
'02': {btn:'begin', body:() => `${head(t('s02_eye'), t('s02_t'), t('s02_b'))}
  <div class="pick">
   <button class="card" data-mode="quick" aria-pressed="${st.mode==='quick'}"><i class="tick">${CB}</i><img src="img/bauble.jpg" alt=""><b>${esc(t('quick'))}</b><span class="m">${esc(t('quick_m'))}</span><p>${esc(t('quick_d'))}</p></button>
   <button class="card" data-mode="deep" aria-pressed="${st.mode==='deep'}"><i class="tick">${CB}</i><img src="img/horse_card.jpg" alt=""><b>${esc(t('deep'))}</b><span class="m">${esc(t('deep_m'))}</span><p>${esc(t('deep_d'))}</p></button>
  </div>`},
'03': {btn:'cont', body:() => `${head(t('s03_eye'), t('s03_t'), t('s03_b'))}
  <div class="music"><img src="img/gramophone.png" alt="" class="sway">${[['18%','4%','r'],['25%','16%','r2'],['74%','12%','s'],['17%','58%','s'],['74%','48%','r'],['70%','72%','s2']].map((p,i) => `<span class="note ${p[2].replace('2','')}" style="left:${p[0]};top:${p[1]};animation-delay:${i*.6}s">${p[2].endsWith('2') ? ic.note2 : ic.note1}</span>`).join('')}</div>
  ${opt('narr', ic.wave, t('narr'), t('narr_d'))}${opt('amb', ic.note, t('amb'), t('amb_d'))}${trackPicker()}
  <button class="prev" data-act="preview"><i>${ic.play}</i>${esc(t('preview'))}<span class="bars">${[4,9,6,12,8,14,7,11,5,9,6].map(h => `<span style="--h:${h}px"></span>`).join('')}</span><span class="dur">0:05</span></button>`},
'04': {btn:'cont', body:() => `${head(qn(1) + t('s04_eye'), t('s04_t'), t('s04_b'))}${tag(t('myword'), 'word', t('word_ph'))}`},
'05': {btn:'cont', opt:1, body:() => `${head(qn(2) + t('s05_eye'), t('s05_t'), t('s05_b'))}
  <div class="pols">${A().mom.map((m,i) => `<div class="pol" data-stamp="4,5,#fff,,"><button class="ph" data-photo="${i}" style="${m.img ? `background-image:url(${m.img})` : ''}">${m.img ? '' : esc(t('addphoto'))}</button>
   <input data-mom="${i}" maxlength="40" placeholder="${esc(t('cap_ph')[i])}" value="${esc(m.c)}"></div>`).join('')}</div>
  <p class="small">${esc(t('tapFrame'))}</p>`},
'06': {btn:'cont', opt:1, body:() => head(qn(3) + t('s06_eye'), t('s06_t'), t('s06_b')) + letter('s06', 'first')},
'07': {btn:'cont', opt:1, body:() => `${head(qn(st.mode==='deep'?4:3) + t('s07_eye'), t('s07_t'), t('s07_b'))}
  <div class="stamps">${t('wins').map((w,i) => `<button class="stamp" data-win="${i}" aria-pressed="${A().wins.includes(i)}"><span>${esc(w)}</span><i class="seal">26</i></button>`).join('')}
  ${A().own.map((w,i) => `<div class="stamp" aria-pressed="${!!w.trim()}"><input data-own="${i}" placeholder="${esc(t('own_ph'))}" value="${esc(w)}"><i class="seal">26</i></div>`).join('')}
  <button class="stamp addst" data-act="addown"><span>${esc(t('addOwn'))}</span></button></div>`},
'08': {btn:'cont', opt:1, body:() => `${head(qn(5) + t('s08_eye'), t('s08_t'), t('s08_b'))}
  ${A().goals.map((g,i) => `<div class="goal"><input class="gin" data-goal="${i}" placeholder="${esc(t('goal_ph'))}" value="${esc(g.t)}">
   <div class="gst">${t('st').map((x,j) => `<button class="gs" data-gs="${i}:${j}" aria-pressed="${g.s===j}"><i class="cb">${CB}</i>${esc(x)}</button>`).join('')}</div></div>`).join('')}
  <button class="link" data-act="addgoal">${esc(t('addGoal'))}</button>`},
'09': {btn:'cont', opt:1, body:() => head(qn(6) + t('s09_eye'), t('s09_t'), t('s09_b')) + letter('s09', 'hard') + `<p class="small">🔒 ${esc(t('private'))}</p>`},
'10': {btn:'cont', opt:1, body:() => head(qn(st.mode==='deep'?7:4) + t('s10_eye'), t('s10_t'), t('s10_b')) + letter('s10', 'lesson')},
'11': {btn:'cont', opt:1, body:() => head(qn(8) + t('s11_eye'), t('s11_t'), t('s11_b')) + letter('s11', 'thanks')},
'12': {btn:'cont', opt:1, body:() => head(qn(9) + t('s12_eye'), t('s12_t'), t('s12_b')) + letter('s12', 'left')},
'13': {th:'dark', photo:() => COVERS[A().cover], btn:'s13_c', body:() => `
  <div><p class="eye">${esc(t('s13_eye'))}</p><p class="sc">${esc(t('s13_h'))}</p><h1 class="h1">${esc(t('s13_t'))}</h1><p class="small" style="max-width:300px">${esc(t('s13_b'))}</p></div>
  <p class="big y13"><span>20</span><span>26</span></p>`},
'14': {th:'dark green', photo:'img/tree.jpg', btn:'nextCard', body:() => `
  <div><p class="eye">${esc(t('s14_eye'))}</p><h1 class="wtitle">${esc(A().word.trim())}.</h1><p class="lead">${esc(t('s14_b'))}</p><p class="wsig" style="margin-top:40px">${esc(t('sig'))}</p></div>`},
'15': {th:'dark green', photo:'img/rosette.jpg', top:1, end:1, btn:'nextCard', body:() => `
  <div><div class="cnt"><span class="big" data-count="${winsList().length}">0</span><span class="cl">${esc(t('s15_t'))}</span></div><p class="lead">${esc(t('s15_b'))}</p>
  <p class="wsig" style="margin-top:28px">${esc(t('sig'))}</p></div>`},
'16': {th:'dark', photo:'img/velvet_red.jpg', tile:1, btn:'nextCard', body:() => { const m = A().mom; return `
  ${head(t('s16_eye'), t('s16_t'), t('s16_b'), 'h2')}
  <div class="booth"><div class="strip" data-stamp="4,5,#fff,,"><div class="lb">${esc(t('booth'))}</div>${m.map((x,i) => `<div class="fr" style="background-image:url(${x.img || `img/photo${i+1}.jpg`})"></div>`).join('')}<div class="lb">${esc(t('booth2'))}</div></div>
  <div class="caps"><div class="cap0"></div>${m.map((x,i) => `<div class="cp">${x.c || x.img ? `<span>${t('q')} 0${i+1}</span><b>${esc(x.c || '…')}</b>` : ''}</div>`).join('')}</div></div>
  <p class="small">${esc(t('stays'))}</p>`}},
'17': {th:'dark green', photo:'img/dove.jpg', btn:'nextCard', body:() => `
  <div><p class="eye">${esc(t('s17_eye'))}</p><h1 class="wtitle" style="font-size:clamp(28px,8vw,40px)">${esc(A().lesson.trim())}</h1><p class="lead">${esc(t('s17_b'))}</p><p class="wsig" style="margin-top:40px">${esc(t('sig'))}</p></div>`},
'17b': {btn:'cont', body:() => `${head(t('s17b_eye'), t('s17b_t'), t('s17b_b'))}<div class="sheet" data-stamp="5,6,paper,,"><div class="sum">${summary()}</div></div>`},
'18': {btn:'s18_c', body:() => `${head(t('s18_eye'), t('s18_t'), t('s18_b'))}
  <div class="cards ${A().fmt}">${cardList().map(k => `<button class="cv" data-card="${k}" aria-pressed="${A().cards.includes(k)}"><div class="stf" data-stamp="4,4,#fff,,"><div class="im" style="background-image:url(${cardBg(k)});background-position:${cardPos(k)}"></div></div><i class="ck">${CB}</i><span>${esc(t('c_' + k))}</span></button>`).join('')}</div>
  <div class="big-seg"><button data-fmt="story" aria-pressed="${A().fmt==='story'}">${esc(t('story'))}</button><button data-fmt="post" aria-pressed="${A().fmt==='post'}">${esc(t('post'))}</button></div>
  <div><p class="eye" style="margin-bottom:10px">${esc(t('coverArt'))}</p><div class="covs">${Object.keys(COVERS).map(k => `<button class="cov" data-cover="${k}" aria-pressed="${A().cover===k}"><i style="background-image:url(${COVERS[k]});background-size:170% auto;background-position:${THUMB[k]}"></i>${esc(t('covers')[k])}</button>`).join('')}</div></div>`},
'19': {th:'dark green', photo:'img/goat.jpg', top:1, end:1, btn:'s19_c', body:() => `
  <div><p class="eye">${esc(t('s19_eye'))}</p><p class="sc">${esc(t('s19_h'))}</p><h1 class="h1">${esc(t('s19_t'))}</h1><p class="lead">${esc(t('s19_b'))}</p></div>`},
'19b': {btn:'cont', body:() => `${head(t('s19b_eye'), t('s19b_t'), t('s19b_b'))}
  <div class="chips" id="feels">${t('feels').map((f,i) => `<button class="chip" data-feel="${i}" aria-pressed="${A().feel.includes(i)}">${esc(f)}</button>`).join('')}${A().ownFeel ? `<button class="chip" data-act="rmfeel" aria-pressed="true">${esc(A().ownFeel)} ×</button>` : ''}</div>
  <div class="inw"><input class="inp" id="ownfeel" maxlength="24" placeholder="${esc(t('feel_ph'))}" enterkeyhint="done"><button class="tool" data-act="dictate">${ic.mic}${esc(t('dictate'))}</button></div>`},
'20': {btn:'cont', opt:1, body:() => `${head(t('s20_eye'), t('s20_t'), t('s20_b'))}
  <div><img class="bowtop" src="img/bow.png" alt=""><div class="sheet agenda" data-stamp="5,6,paper,,rgba(79,91,84,.18)"><h3>${esc(t('agenda'))}</h3><div class="sub">${esc(t('agenda2'))}</div>
  ${A().prio.map((p,i) => `<div class="pr"><span class="n">0${i+1}/</span><input class="t" data-pr="${i}:t" placeholder="${esc(t('p_ph'))}" value="${esc(p.t)}"><span></span><input data-pr="${i}:w" placeholder="${esc(t('why_ph'))}" value="${esc(p.w)}"><span></span><input data-pr="${i}:s" placeholder="${esc(t('step_ph'))}" value="${esc(p.s)}"></div>`).join('')}</div></div>`},
'20b': {btn:'cont', body:() => `${head(t('s20b_eye'), t('s20b_t'), t('s20b_b'))}${tag(t('ichoose'), 'w27', t('w27_ph'))}
  ${A().feel.length || A().ownFeel ? `<div class="chips">${[...A().feel.map(i => t('feels')[i]), A().ownFeel].filter(Boolean).map(f => `<button class="chip" data-w27="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}`},
'21': {btn:'s21_c', body:() => `${head(t('s21_eye'), t('s21_t'), t('s21_b'))}
  <div class="starters">${t('starters').map(s => `<button class="chip" data-start="${esc(s)}">${esc(s)}</button>`).join('')}</div>
  <div class="sheet" data-stamp="5,6,paper,,rgba(79,91,84,.18)"><div class="date">${esc(dateStr())}</div><div class="sal">${esc(t('s21_sal'))}</div><textarea class="lined" data-f="letter" rows="7" placeholder="${esc(t('s21_ph'))}">${esc(A().letter)}</textarea><div class="sign">${esc(t('s06_sign'))}</div></div>
  ${A().lph.length ? `<div class="lph">${A().lph.map(p => `<i style="background-image:url(${p})"></i>`).join('')}</div>` : ''}
  <div class="tools"><button class="tool" data-act="focus">${ic.pen}${esc(t('write'))}</button><button class="tool" data-act="dictate">${ic.mic}${esc(t('dictate'))}</button><button class="tool" data-act="lphoto">${ic.cam}${esc(t('addPhotoTool'))}</button></div>`},
'21b': {btn:'s21b_c', body:() => `${head(t('s21b_eye'), t('s21b_t'), t('s21b_b'))}
  <div class="sheet" data-stamp="5,6,paper,,rgba(79,91,84,.18)"><div class="date">${esc(dateStr())}</div><div class="sal">${esc(t('s21_sal'))}</div>
  <div class="rd">${A().letter.trim() ? esc(A().letter) : `<span class="small" style="font-family:var(--mono)">${esc(t('emptyLetter'))}</span>`}</div>
  ${A().lph.length ? `<div class="lph">${A().lph.map(p => `<i style="background-image:url(${p})"></i>`).join('')}</div>` : ''}<div class="sign">${esc(t('s06_sign'))}</div></div>
  <div class="tools"><button class="tool" data-act="edit">${ic.pen}${esc(t('edit'))}</button></div>`},
'22': {th:'dark', photo:'img/velvet_red.jpg', tile:1, btn:'s22_c', body:() => `
  <div class="env22"><img src="img/env22.jpg" alt=""><i class="wax ${A().sealed ? 'on' : ''}">26</i></div>
  <div><p class="eye">${esc(t('s22_eye'))}</p><p class="sc" style="font-size:52px">${esc(t('s22_h'))}</p><h1 class="h2">${esc(t('s22_t'))}</h1><p class="lead">${esc(t('s22_b'))}</p></div>
  <div class="fromto"><span>${esc(t('from'))}</span><span>${esc(t('to'))}</span></div><div style="height:8px"></div>`},
'23': {btn:'s23_c', body:() => { const n = t('notes'), k = A().note; return `${head(t('s23_eye'), t('s23_t'), k < 0 ? t('s23_b') : t('s23_b2'))}
  <div class="padw"><div class="padh"><b>${esc(t('pad'))}</b><span>${esc(t('pad2'))}</span></div>
  <div class="strips">${n.map((x,i) => i === k ? '<div class="strip2 torn"></div>' : `<div class="strip2 ${k < 0 && i===2?'hint':''} ${k >= 0 ? 'off' : ''}" data-note="${i}" role="button" tabindex="0" aria-label="${esc(x[0])}"><div class="vt"><b>${esc(x[0])}</b>${esc(x[1])}</div></div>`).join('')}</div></div>
  ${k >= 0 ? `<div class="kept"><div class="k"><b>${esc(n[k][0])}</b><span>${esc(n[k][1])}</span></div></div>` : ''}`}},
'24': {th:'dark', env:'img/env_open.jpg', end:1, btn:'s24_c', card:1, body:() => `
  <div><p class="eye">${esc(t('s24_eye'))}</p><p class="sc" style="font-size:54px">${esc(t('s24_h'))}</p><h1 class="h2">${esc(t('s24_t'))}</h1></div>
  <div class="pills">${st.mode==='deep' ? `<button class="pill" data-goto="20">${esc(t('p_plans'))}</button><button class="pill" data-goto="21b">${esc(t('p_letter'))}</button>` : `<button class="pill" data-goto="20b">${esc(t('p_word'))}</button>`}
  <button class="pill" data-goto="18">${esc(t('p_share'))}</button><button class="pill" data-act="restart">${esc(t('startOver'))}</button></div>`},
};
function opt(k, icon, title, desc) {
  return `<div class="sheet opt" data-stamp="4,6,paper,,rgba(79,91,84,.16)">${icon}<div class="t"><b>${esc(title)}</b><span>${esc(desc)}</span></div>
   <button class="sw" role="switch" data-sw="${k}" aria-checked="${!!st[k]}" aria-label="${esc(title)}"><span>${esc(t('off'))}</span><span>${esc(t('on'))}</span></button></div>`;
}
function summary() {
  const a = A(), rows = [], f = flow();
  const add = (k, code, html) => rows.push(`<button class="sr" data-goto="${code}"><span>${esc(t(k))}</span><div class="v">${html}</div></button>`);
  if (a.word.trim()) add('r_word', '04', `<span class="scw">${esc(a.word)}</span>`);
  if (momFilled().length) add('r_mom', '05', `<div class="thumbs">${a.mom.map((m,i) => (m.c || m.img) ? `<figure><i style="background-image:url(${m.img || `img/photo${i+1}.jpg`})"></i><figcaption>${esc(m.c)}</figcaption></figure>` : '').join('')}</div>`);
  if (winsList().length) add('r_wins', '07', `<div class="wrow"><b>${winsList().length}</b><span>${esc(winsList().slice(0,3).join(' '))}</span></div>`);
  if (f.includes('08') && a.goals.some(g => g.t)) add('r_goals', '08', esc(a.goals.filter(g => g.t).map(g => g.t + (g.s >= 0 ? ` (${t('st')[g.s]})` : '')).join(', ')));
  if (f.includes('06') && a.first.trim()) add('r_first', '06', esc(a.first));
  if (a.lesson.trim()) add('r_lesson', '10', esc(a.lesson));
  if (f.includes('11') && a.thanks.trim()) add('r_thanks', '11', esc(a.thanks));
  if (f.includes('12') && a.left.trim()) add('r_left', '12', esc(a.left));
  return rows.join('') || `<p class="small">${esc(t('nothingYet'))}</p>`;
}
const cardList = () => ['cover','word','wins','lesson','mom'].filter(k => k === 'cover' || flow().includes({word:'14',wins:'15',mom:'16',lesson:'17'}[k])).slice(0, 3);
const cardBg = k => ({cover: COVERS[A().cover], word:'img/tree.jpg', wins:'img/bells.jpg', mom:'img/velvet_red.jpg', lesson:'img/dove.jpg'})[k];
const cardPos = k => ({cover: POS[A().cover], word: POS.tree, wins: POS.bells, mom: 'center', lesson: POS.dove})[k];
const cardTitle = k => ({cover: t('s13_h'), word: A().word, wins: winsList().length + ' ' + t('s15_t'), mom: t('s16_t'), lesson: A().lesson})[k] || '';

/* ---------- render ---------- */
let curEl = null;
function render(code, dir = 1) {
  const s = S[code]; if (!s) return;
  st.cur = code; save();
  const dark = !!s.th;
  const el = document.createElement('section');
  el.className = 'scr ' + (s.th || '') + (dir < 0 ? ' back-in' : dir === 0 ? ' still' : '');
  const keep = dir === 0 && curEl && curEl.dataset.code === code ? curEl.querySelector('.bd')?.scrollTop : 0;
  el.dataset.code = code;
  const ph = typeof s.photo === 'function' ? s.photo() : s.photo;
  el.innerHTML =
    (ph ? `<div class="photo ${s.top ? 'top' : ''}" style="background-image:url(${ph});${s.tile ? 'background-size:420px' : ''}"></div>` : '') +
    (s.env ? `<div class="envimg" style="background-image:url(${s.env})">${s.card ? `<div class="ccard">${esc(t('card1'))}\n${esc(t('card2'))}</div>` : ''}</div>` : '') +
    (dark ? '<canvas class="snow"></canvas>' : '') +
    header(dark) + progress(code, dark, s.opt) +
    `<main class="bd" style="${s.end ? 'justify-content:flex-end' : ''}">${s.body()}</main>` +
    nav(t(s.btn), s.noBack, s.dis && s.dis());
  if (curEl) { const old = curEl; if (dir === 0) old.remove(); else { old.classList.add('out'); setTimeout(() => old.remove(), 320); } }
  app.appendChild(el); curEl = el;
  if (keep) el.querySelector('.bd').scrollTop = keep;
  if (dark && !st.rm) snow(el.querySelector('.snow'));
  posFlake(el);
  el.querySelectorAll('textarea.lined').forEach(autosize);
  decorate(el);
  if (dir !== 0) stagger(el);
  el.querySelectorAll('[data-count]').forEach(countUp);
  if (dir !== 0) speak(el);
}
let lastP = 0;
function stagger(el) {
  if (st.rm) return;
  const items = [...el.querySelectorAll('.bd > *:not(.photo), .pols > *, .stamps > *, .chips > *, .gst > *, .cards > *, .covs > *, .strips > *, .sum > *, .pick > *, .starters > *, .caps > .cp, .pills > *, .agenda .pr')];
  items.forEach((n, i) => { n.style.setProperty('--d', Math.min(i, 18) * 45 + 'ms'); n.classList.add('rise'); });
}
function countUp(n) {
  const to = +n.dataset.count; if (st.rm || !to) { n.textContent = to; return; }
  const t0 = performance.now(), dur = 1100; const f = now => { const k = Math.min(1, (now - t0) / dur); n.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
function posFlake(el) {
  const w = el.querySelector('.pgw'); if (!w) return;
  const f = w.querySelector('.flk'), p = parseFloat(w.style.getPropertyValue('--p')), W = w.clientWidth;
  f.style.transition = 'none'; f.style.transform = `translateX(${W * lastP / 100 - 8}px)`;
  const cp = w.querySelector('clipPath rect'); if (cp) cp.setAttribute('width', lastP * 3);
  void f.offsetWidth; f.style.transition = '';
  requestAnimationFrame(() => { f.style.transform = `translateX(${W * p / 100 - 8}px)`; animClip(cp, lastP, p); lastP = p; });
}
function animClip(r, a, b) { if (!r || st.rm) { r && r.setAttribute('width', b * 3); return; } const t0 = performance.now(); const step = n => { const k = Math.min(1, (n - t0) / 900), e = 1 - (1 - k) ** 3; r.setAttribute('width', Math.max(0, (a + (b - a) * e) * 3)); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
function updProgress() { const old = curEl.querySelector('.pg'); if (!old) return; const s = S[st.cur]; old.outerHTML = progress(st.cur, !!s.th, s.opt); posFlake(curEl); }
function go(code, dir = 1) {
  if (!code) return;
  if (dir > 0 && st.cur) st.hist.push(st.cur);
  if (code === '13' && dir > 0 && st.cur !== '13') { loading(() => render(code, dir)); return; }
  render(code, dir);
}
function next() {
  if (ret) { const r = ret; ret = null; go(r); return; }
  go(nextOf(st.cur));
}
function back() {
  const p = st.hist.pop();
  if (p) render(p, -1); else render('01', -1);
}

/* ---------- events ---------- */
app.addEventListener('click', e => {
  const b = e.target.closest('button, [data-note]'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.lang) { st.lang = d.lang; document.documentElement.lang = st.lang === 'uk' ? 'uk' : 'en'; render(st.cur, 0); return; }
  if (d.mode) { st.mode = d.mode; save(); app.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)); updProgress(); return; }
  if (d.sw) { st[d.sw] = !st[d.sw]; b.setAttribute('aria-checked', st[d.sw]); if (d.sw === 'amb') music(st.amb); if (d.sw === 'rm') app.classList.toggle('rm', st.rm); save(); if (curEl.dataset.code && !b.closest('.ov')) {} refreshHeader(); return; }
  if (d.track) { st.track = d.track; st.amb = true; save(); b.parentNode.querySelectorAll('[data-track]').forEach(x => x.setAttribute('aria-pressed', x === b)); music(true); refreshHeader(); const sw = curEl.querySelector('[data-sw=amb]'); sw && sw.setAttribute('aria-checked', 'true'); return; }
  if (d.win !== undefined) { const i = +d.win, w = A().wins, k = w.indexOf(i); k < 0 ? w.push(i) : w.splice(k, 1); b.setAttribute('aria-pressed', k < 0); save(); return; }
  if (d.gs) { const [i, j] = d.gs.split(':').map(Number); A().goals[i].s = A().goals[i].s === j ? -1 : j; save(); b.parentNode.querySelectorAll('.gs').forEach((c, x) => c.setAttribute('aria-pressed', A().goals[i].s === x)); return; }
  if (d.feel !== undefined) { const i = +d.feel, f = A().feel, k = f.indexOf(i);
    if (k >= 0) f.splice(k, 1); else if (f.length + (A().ownFeel ? 1 : 0) >= 3) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); toast(t('upTo3')); return; } else f.push(i);
    b.setAttribute('aria-pressed', k < 0); save(); return; }
  if (d.w27) { A().w27 = d.w27; save(); const inp = curEl.querySelector('#tg'); inp.value = d.w27; bump(); return; }
  if (d.start) { const ta = curEl.querySelector('textarea'); ta.value = (ta.value.trim() ? ta.value.replace(/\s*$/, '\n') : '') + d.start + ' '; A().letter = ta.value; save(); autosize(ta); ta.focus(); return; }
  if (d.card) { const c = A().cards, k = c.indexOf(d.card); k < 0 ? c.push(d.card) : c.splice(k, 1); b.setAttribute('aria-pressed', k < 0); save(); return; }
  if (d.fmt) { A().fmt = d.fmt; save(); b.parentNode.querySelectorAll('[data-fmt]').forEach(x => x.setAttribute('aria-pressed', x === b)); curEl.querySelector('.cards').className = 'cards ' + d.fmt; return; }
  if (d.cover) { A().cover = d.cover; save(); b.parentNode.querySelectorAll('[data-cover]').forEach(x => x.setAttribute('aria-pressed', x === b)); const im = curEl.querySelector('[data-card=cover] .im'); if (im) { im.style.backgroundImage = `url(${COVERS[d.cover]})`; im.style.backgroundPosition = POS[d.cover]; } return; }
  if (d.photo !== undefined) { pickPhoto(img => { A().mom[+d.photo].img = img; save(); render(st.cur, 0); }, () => { b.classList.add('fail'); b.textContent = t('retry'); }); return; }
  if (d.goto) { if (curEl.dataset.code === '17b') ret = '17b'; go(d.goto); return; }
  if (d.note !== undefined) { tear(b); return; }
  switch (d.act) {
    case 'next': return onNext();
    case 'back': return back();
    case 'skip': return go(nextOf(st.cur));
    case 'settings': return settings();
    case 'sound': st.amb = !st.amb; music(st.amb); save(); refreshHeader(); return;
    case 'preview': b.classList.add('playing'); speakText(t('s01_h') + ' ' + t('s01_b'), () => b.classList.remove('playing')); return;
    case 'focus': { const ta = curEl.querySelector('textarea'); ta && ta.focus(); return; }
    case 'dictate': return toast(t('dictateNo'));
    case 'addown': A().own.push(''); save(); render(st.cur, 0); setTimeout(() => { const ins = curEl.querySelectorAll('[data-own]'); ins[ins.length - 1]?.focus(); }, 50); return;
    case 'addgoal': A().goals.push({t:'', s:-1}); save(); render(st.cur, 0); return;
    case 'rmfeel': A().ownFeel = ''; save(); render(st.cur, 0); return;
    case 'lphoto': if (A().lph.length >= 4) return; pickPhoto(img => { A().lph.push(img); save(); render(st.cur, 0); }); return;
    case 'edit': return back();
    case 'savecards': return saveCards();
    case 'home': if (st.cur === '01') return; st.hist = []; return render('01', -1);
    case 'restart': st.hist = []; return render('01', -1);
  }
});
function onNext() {
  const c = st.cur;
  if (c === '22' && !A().sealed) { A().sealed = true; save(); curEl.querySelector('.wax').classList.add('on'); toast(t('sealed')); setTimeout(next, 1500); return; }
  if (c === '24') { save(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e) {} burst(); saveCards(); return; }
  next();
}
app.addEventListener('input', e => {
  const x = e.target, d = x.dataset;
  if (d.f) { A()[d.f] = x.value; if (x.tagName === 'TEXTAREA') autosize(x); if (x.id === 'tg') bump(); }
  else if (d.mom !== undefined) A().mom[+d.mom].c = x.value;
  else if (d.own !== undefined) { A().own[+d.own] = x.value; x.parentNode.setAttribute('aria-pressed', !!x.value.trim()); }
  else if (d.goal !== undefined) A().goals[+d.goal].t = x.value;
  else if (d.pr) { const [i, k] = d.pr.split(':'); A().prio[+i][k] = x.value; }
  save();
});
app.addEventListener('keydown', e => {
  if (e.target.id === 'ownfeel' && e.key === 'Enter') { addOwnFeel(e.target); e.target.blur(); }
  if (e.target.dataset.note !== undefined && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tear(e.target); }
});
app.addEventListener('focusout', e => { if (e.target.id === 'ownfeel' && e.target.value.trim()) addOwnFeel(e.target); });
function addOwnFeel(inp) {
  const v = inp.value.trim(); if (!v) return;
  if (A().feel.length >= 3) A().feel.pop();
  A().ownFeel = v; inp.value = ''; save(); render(st.cur, 0);
}
let bumpT; function bump() { const tb = curEl.querySelector('.tagbox'); if (!tb) return; tb.classList.remove('bump'); void tb.offsetWidth; tb.classList.add('bump'); clearTimeout(bumpT); bumpT = setTimeout(() => tb.classList.remove('bump'), 750); }
function autosize(ta) { ta.style.height = 'auto'; ta.style.height = Math.max(180, ta.scrollHeight) + 'px'; }
function refreshHeader() { const h = curEl.querySelector('.hd'); if (h) h.outerHTML = header(!!S[st.cur].th); }

/* ---------- tear-off (pointer drag) ---------- */
let drag = null;
app.addEventListener('pointerdown', e => { const s = e.target.closest('.strip2'); if (!s) return; drag = {s, y: e.clientY}; s.setPointerCapture(e.pointerId); s.classList.remove('hint'); });
app.addEventListener('pointermove', e => { if (!drag) return; const dy = Math.max(0, e.clientY - drag.y); drag.s.style.transform = `translateY(${Math.min(dy, 120)}px) rotate(${Math.min(dy, 120) / 30}deg)`; if (dy > 90) { const s = drag.s; drag = null; tear(s); } });
app.addEventListener('pointerup', () => { if (drag) { drag.s.style.transform = ''; drag = null; } });
function tear(s) {
  if (s.classList.contains('gone') || A().note >= 0) return;
  s.style.transform = ''; s.classList.add('gone');
  try { navigator.vibrate && navigator.vibrate(15); } catch(e) {}
  A().note = +s.dataset.note; save(); setTimeout(() => render('23', 0), 800);
}

/* ---------- photos ---------- */
function pickPhoto(ok, fail) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = () => {
    const f = inp.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => {
      const m = 640, sc = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      ok(c.toDataURL('image/jpeg', .82)); };
      im.onerror = () => { fail && fail(); toast(t('photoFail'), t('tryAgain'), () => pickPhoto(ok, fail)); };
      im.src = r.result; };
    r.onerror = im => { fail && fail(); toast(t('photoFail'), t('tryAgain'), () => pickPhoto(ok, fail)); };
    r.readAsDataURL(f);
  };
  inp.click();
}

/* ---------- overlays ---------- */
function toast(msg, act, fn) {
  app.querySelector('.toast')?.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status');
  d.innerHTML = `<span>${esc(msg)}</span>${act ? `<button>${esc(act)}</button>` : ''}`;
  if (act) d.querySelector('button').onclick = () => { d.remove(); fn(); };
  app.appendChild(d); setTimeout(() => d.remove(), 3200);
}
function loading(done) {
  const d = document.createElement('div'); d.className = 'loading';
  d.innerHTML = `<p class="sc">${esc(t('s13_h'))}</p><p class="h2" style="font-size:22px;margin:0">${esc(t('load_t'))}</p><p class="small">${esc(t('load_b'))}</p>${ic.flake.replace('width="16" height="16"', '')}`;
  app.appendChild(d);
  let gone = false; const fin = () => { if (gone) return; gone = true; done(); setTimeout(() => d.remove(), 200); };
  setTimeout(() => d.addEventListener('click', fin), 1000);
  setTimeout(fin, st.rm ? 900 : 2000);
}
function sheet(html) {
  const ov = document.createElement('div'); ov.className = 'ov';
  ov.innerHTML = `<div class="sheetb" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) ov.remove(); });
  app.appendChild(ov); return ov;
}
function settings() {
  const ov = sheet(`<p class="eye">${esc(t('settings'))}</p><h2 class="h1" style="margin-bottom:6px">${esc(t('set_t'))}</h2><p class="lead" style="margin-bottom:18px">${esc(t('set_b'))}</p>
    ${opt('narr', ic.wave, t('narr'), t('narr_d'))}${opt('amb', ic.note, t('amb'), t('amb_d'))}${trackPicker()}<div style="height:12px"></div>${opt('rm', ic.flake, t('rm'), t('rm_d'))}
    <div class="sheet opt" data-stamp="4,6,paper,,rgba(79,91,84,.16)"><div class="t"><b>${esc(t('lang'))}</b><span>${esc(t('lang_d'))}</span></div><div class="seg"><button data-l2="en" aria-pressed="${st.lang==='en'}">EN</button><button data-l2="uk" aria-pressed="${st.lang==='uk'}">UA</button></div></div>
    <button class="btn2 s" data-home>${esc(t('toStart'))}</button><button class="btn2 s" data-clr>${esc(t('clear'))}</button><button class="btn2 p" data-x>${esc(t('close'))}</button>`);
  ov.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.sw) { e.stopPropagation(); st[b.dataset.sw] = !st[b.dataset.sw]; b.setAttribute('aria-checked', st[b.dataset.sw]); if (b.dataset.sw === 'amb') music(st.amb); app.classList.toggle('rm', st.rm); save(); }
    if (b.dataset.l2) { st.lang = b.dataset.l2; save(); ov.remove(); render(st.cur, 0); settings(); }
    if (b.dataset.clr !== undefined) { ov.remove(); confirmClear(); }
    if (b.dataset.home !== undefined) { ov.remove(); st.hist = []; render('01', -1); }
  }, true);
}
function confirmClear() {
  const ov = sheet(`<h2 class="h2" style="margin-top:0">${esc(t('clear_t'))}</h2><p class="lead">${esc(t('clear_b'))}</p>
    <button class="btn2 p" data-x>${esc(t('keep'))}</button><button class="btn2 s" data-go>${esc(t('clearAll'))}</button>`);
  ov.querySelector('[data-go]').onclick = () => { const l = st.lang; st = fresh(); st.lang = l; try { localStorage.removeItem(KEY); } catch(e) {} ov.remove(); render('01', -1); toast(t('cleared')); };
}

/* ---------- Wrapped cards as images ---------- */
const imgCache = {};
const loadImg = src => imgCache[src] || (imgCache[src] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }));
async function drawCard(k) {
  const W = 1080, H = A().fmt === 'post' ? 1350 : 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), bg = await loadImg(cardBg(k));
  x.fillStyle = '#3D000F'; x.fillRect(0, 0, W, H);
  if (bg) { if (k === 'mom') { for (let yy = 0; yy < H; yy += 420) for (let xx = 0; xx < W; xx += 420) x.drawImage(bg, xx, yy, 420, 420); }
    else { const s = Math.max(W / bg.width, H / bg.height); x.drawImage(bg, (W - bg.width * s) / 2, H - bg.height * s, bg.width * s, bg.height * s); } }
  x.fillStyle = '#FCFAF6'; x.textBaseline = 'top';
  const mono = s => `400 ${s}px "IBM Plex Mono", monospace`, scr = s => `400 ${s}px "Great Vibes", cursive`;
  const wrap = (txt, px, y, max, lh) => { const words = String(txt).split(/\s+/); let line = ''; for (const w of words) { const tt = line ? line + ' ' + w : w; if (x.measureText(tt).width > max && line) { x.fillText(line, px, y); y += lh; line = w; } else line = tt; } x.fillText(line, px, y); return y + lh; };
  const P = 80;
  if (k === 'cover') { x.font = mono(34); x.fillText(t('s13_eye'), P, 120); x.font = scr(150); x.fillText(t('s13_h'), P, 170); x.font = mono(72); wrap(t('s13_t'), P, 380, W - 2 * P, 86); x.font = mono(250); x.fillText('20', P, H - 640); x.fillText('26', P, H - 380); }
  if (k === 'word') { x.font = mono(34); x.fillText(t('s14_eye'), P, 120); x.font = mono(130); wrap(A().word + '.', P, 180, W - 2 * P, 140); }
  if (k === 'wins') { x.font = mono(260); x.fillText(String(winsList().length), P, H - 720); x.font = mono(90); wrap(t('s15_t'), P, H - 430, W - 2 * P, 100); x.font = mono(34); wrap(t('s15_b'), P, H - 220, W - 2 * P, 46); }
  if (k === 'mom') { x.font = mono(34); x.fillText(t('s16_eye'), P, 120); x.font = mono(64); wrap(t('s16_t'), P, 180, W - 2 * P, 80);
    const ims = await Promise.all(A().mom.map((m, i) => loadImg(m.img || `img/photo${i + 1}.jpg`))); let y = 400; const fw = 420;
    x.save(); x.translate(P + 20, 0); x.rotate(-.04); x.fillStyle = '#fff'; x.fillRect(0, y - 30, fw + 40, (fw * .92 + 24) * 3 + 50); x.restore();
    ims.forEach((im, i) => { if (!im) return; x.save(); x.translate(P + 20, 0); x.rotate(-.04); const s = Math.max(fw / im.width, fw * .92 / im.height); x.beginPath(); x.rect(20, y, fw, fw * .92); x.clip(); x.drawImage(im, 20 + (fw - im.width * s) / 2, y + (fw * .92 - im.height * s) / 2, im.width * s, im.height * s); x.restore(); x.fillStyle = '#FCFAF6'; x.font = scr(58); x.fillText(A().mom[i].c || '', P + fw + 90, y + 120); y += fw * .92 + 24; }); }
  if (k === 'lesson') { x.font = mono(34); x.fillText(t('s17_eye'), P, 120); x.font = mono(80); wrap(A().lesson, P, 180, W - 2 * P, 96); }
  x.fillStyle = 'rgba(252,250,246,.85)'; x.font = scr(56); x.fillText(t('sig'), P, H - 130);
  return c.toDataURL('image/jpeg', .9);
}
async function saveCards() {
  const ks = cardList().filter(k => A().cards.includes(k)); if (!ks.length) return;
  try { await document.fonts.ready; } catch(e) {}
  const ov = sheet(`<p class="eye">${esc(t('s18_eye'))}</p><p class="lead" style="margin:6px 0 12px">${esc(t('holdSave'))}</p><div class="prevw"></div>
    <button class="btn2 s" data-copy>${esc(t('copyText'))}</button><button class="btn2 p" data-x>${esc(t('close'))}</button>`);
  const box = ov.querySelector('.prevw');
  for (const k of ks) { const u = await drawCard(k); const im = new Image(); im.src = u; im.alt = t('c_' + k); box.appendChild(im); }
  ov.querySelector('[data-copy]').onclick = async e => { const txt = [t('brand') + ' 2026', A().word && t('r_word') + ': ' + A().word, winsList().length && t('r_wins') + ': ' + winsList().join(', '), A().lesson && t('r_lesson') + ': ' + A().lesson].filter(Boolean).join('\n');
    try { await navigator.clipboard.writeText(txt); e.target.textContent = t('copied'); } catch(err) { e.target.textContent = '—'; } };
}

/* ---------- snow ---------- */
function snow(cv) {
  const x = cv.getContext('2d'); let W, H, fl;
  const size = () => { W = cv.width = cv.clientWidth * devicePixelRatio; H = cv.height = cv.clientHeight * devicePixelRatio; fl = Array.from({length: 38}, () => ({x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + .6) * devicePixelRatio, v: Math.random() * .35 + .2, d: Math.random() * 6})); };
  size();
  const tick = () => { if (!cv.isConnected) return; x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(252,250,246,.55)';
    for (const f of fl) { f.y += f.v * devicePixelRatio; f.d += .01; f.x += Math.sin(f.d) * .25; if (f.y > H) { f.y = -4; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.3); x.fill(); }
    requestAnimationFrame(tick); };
  tick();
}
function burst() {
  const cv = curEl.querySelector('.snow'); if (!cv || st.rm) return;
  const x = cv.getContext('2d'), W = cv.width, H = cv.height, ps = Array.from({length: 70}, () => ({x: W / 2, y: H * .3, vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 2, c: ['#FCFAF6', '#d4b26a', '#ADC6E4'][Math.floor(Math.random() * 3)], l: 90}));
  const step = () => { let alive = 0; for (const p of ps) { if (p.l-- <= 0) continue; alive++; p.vy += .35; p.x += p.vx; p.y += p.vy; x.fillStyle = p.c; x.fillRect(p.x, p.y, 5, 5); } if (alive) requestAnimationFrame(step); };
  step();
}

/* ---------- sound: narration + music box ---------- */
function speakText(txt, done) {
  try { const s = window.speechSynthesis; if (!s) { done && done(); return; } s.cancel();
    const u = new SpeechSynthesisUtterance(txt); u.lang = st.lang === 'uk' ? 'uk-UA' : 'en-GB'; u.rate = .92; u.pitch = 1.02; u.onend = () => done && done(); s.speak(u);
    setTimeout(() => done && done(), 9000);
  } catch(e) { done && done(); }
}
function speak(el) {
  if (!st.narr) return;
  const h = el.querySelector('.h1, .h2, .wtitle'), l = el.querySelector('.lead');
  speakText([el.querySelector('.sc')?.textContent, h?.textContent, l?.textContent].filter(Boolean).join('. '));
}
let ac = null, mTimer = null, master = null, playing = null;
const TRACKS = {
  // Mykola Leontovych, 1916 (public domain)
  shchedryk: {beat: .25, mel: (() => { const a = 'Bb4:2 A4:1 Bb4:1 G4:2', b = 'D5:2 C5:1 D5:1 Bb4:2', c = 'F5:2 Eb5:1 F5:1 D5:2';
      return [a,a,a,a,b,b,b,b,c,c,b,b,a,a,a,'G4:6'].join(' '); })(), bass: 'G3:12 G3:12 F3:12 F3:12 Eb3:12 Eb3:12 D3:12 D3:12 G3:6', bells: 0},
  // traditional English carol (public domain)
  wish: {beat: .22, mel: 'G4:2 C5:2 C5:1 D5:1 C5:1 B4:1 A4:2 A4:2 A4:2 D5:2 D5:1 E5:1 D5:1 C5:1 B4:2 G4:2 G4:2 E5:2 E5:1 F5:1 E5:1 D5:1 C5:2 A4:2 G4:1 G4:1 A4:2 D5:2 B4:2 C5:6',
    bass: 'C3:8 F3:6 D3:6 G3:6 E3:6 A3:6 F3:4 G3:4 C3:6', bells: 0},
  // German folk song "O Tannenbaum" (public domain)
  tannenbaum: {beat: .28, mel: 'G4:2 C5:3 C5:1 C5:3 D5:2 E5:3 E5:1 E5:4 E5:2 D5:2 E5:2 F5:4 B4:2 D5:2 C5:6',
    bass: 'C3:6 C3:6 C3:6 G2:6 G2:6 C3:8', bells: 0},
  // James Lord Pierpont, 1857 (public domain)
  jingle: {beat: .2, mel: 'E5:2 E5:2 E5:4 E5:2 E5:2 E5:4 E5:2 G5:2 C5:3 D5:1 E5:8 F5:2 F5:2 F5:3 F5:1 F5:2 E5:2 E5:2 E5:1 E5:1 G5:2 G5:2 F5:2 D5:2 C5:8',
    bass: 'C3:8 C3:8 C3:8 C3:8 F3:8 C3:8 G2:8 C3:8', bells: 4},
  // Franz Xaver Gruber, 1818 (public domain)
  silent: {beat: .34, mel: 'G4:3 A4:1 G4:2 E4:6 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 B4:6 C5:4 C5:2 G4:6',
    bass: 'C3:12 C3:12 G2:12 C3:12', bells: 0},
};
const hz = n => { const m = n.match(/^([A-G])(b|#)?(\d)$/); const base = {C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]] + (m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0); return 440 * 2 ** ((base + (+m[3] + 1) * 12 - 69) / 12); };
const seq = str => str.split(' ').map(x => { const [n, d] = x.split(':'); return [n, +d]; });
let bus = null;
function music(on) {
  try {
    clearTimeout(mTimer);
    if (bus && ac) { const old = bus; old.gain.setTargetAtTime(0, ac.currentTime, .08); setTimeout(() => { try { old.disconnect(); } catch(e) {} }, 400); bus = null; }
    if (!on) { playing = null; return; }
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    if (!master) { master = ac.createGain(); master.gain.value = .9; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; master.connect(lp).connect(ac.destination); }
    bus = ac.createGain(); bus.gain.setValueAtTime(0, ac.currentTime); bus.gain.linearRampToValueAtTime(1, ac.currentTime + .4); bus.connect(master);
    const tr = TRACKS[st.track] || TRACKS.shchedryk, id = playing = {}, out = bus;
    let tm = ac.currentTime + .2, t0 = tm;
    for (const [n, d] of seq(tr.mel)) { bell(hz(n), tm, .07, out); tm += tr.beat * d; }
    let tb = t0; for (const [n, d] of seq(tr.bass)) { if (tb < tm) pad(hz(n), tb, Math.min(tr.beat * d, tm - tb), out); tb += tr.beat * d; }
    if (tr.bells) for (let x = t0; x < tm; x += tr.beat * tr.bells) sleigh(x, out);
    mTimer = setTimeout(() => { if (st.amb && playing === id) music(true); }, (tm - ac.currentTime + 2) * 1000);
  } catch(e) {}
}
function bell(f, at, v, out) {
  [[1, 1], [2.01, .45], [3.02, .22], [4.1, .08]].forEach(([m, a]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * m;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v * a, at + .008); g.gain.exponentialRampToValueAtTime(.0001, at + 1.8 / m);
    o.connect(g).connect(out); o.start(at); o.stop(at + 2); });
}
function pad(f, at, dur, out) {
  [f, f * 1.5, f * 2].forEach((x, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = x; o.detune.value = (i - 1) * 4;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.012 / (i + 1), at + .25); g.gain.setValueAtTime(.012 / (i + 1), at + dur - .2); g.gain.linearRampToValueAtTime(0, at + dur + .3);
    o.connect(g).connect(out); o.start(at); o.stop(at + dur + .4); });
}
let noiseBuf = null;
function sleigh(at, out) {
  if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
  const s = ac.createBufferSource(), h = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; h.type = 'highpass'; h.frequency.value = 7000; g.gain.value = .05;
  s.connect(h).connect(g).connect(out); s.start(at);
}
function trackPicker() {
  return `<div class="chips tracks" role="group" aria-label="${esc(t('melody'))}">${Object.keys(TRACKS).map(k => `<button class="chip" data-track="${k}" aria-pressed="${(st.track || 'shchedryk') === k}">♪ ${esc(t('tracks')[k])}</button>`).join('')}</div>`;
}

/* ---------- keyboard awareness ---------- */
if (window.visualViewport) visualViewport.addEventListener('resize', () => { app.classList.toggle('kb', window.innerHeight - visualViewport.height > 150); });
window.addEventListener('resize', () => curEl && posFlake(curEl));

/* ---------- start ---------- */
app.classList.toggle('rm', !!st.rm);
document.documentElement.lang = st.lang === 'uk' ? 'uk' : 'en';
app.innerHTML = '';
render(S[st.cur] ? st.cur : '01', 1);
window.__mlw = {go: c => render(c, 1), st: () => st};
}

/* ============ APP CLIENTE BIG4PLAY ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const eur = n => '€ ' + n.toFixed(2).replace('.', ',');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
const ITEMS = Object.fromEntries(APP.menu.flatMap(c => c.items.map(i => [i.id, { ...i, cat: c.cat }])));

let cart = {};                       // id -> qty
let pos = LS.get('b4p_pos', null);   // {tipo, n}
let myIds = LS.get('b4p_my', []);

/* ---------- navigazione ---------- */
function go(v) {
  $$('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.go === v));
  scrollTo({ top: 0 });
  updateCartBar();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go) });

function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), 2600) }

/* ---------- sheet ---------- */
function openSheet(html) { $('#sheetBody').innerHTML = html; $('#sheet').classList.add('on'); $('#sheetBg').classList.add('on') }
function closeSheet() { $('#sheet').classList.remove('on'); $('#sheetBg').classList.remove('on') }
$('#sheetBg').onclick = closeSheet;

/* ---------- stato sala / ordinanza ---------- */
const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m };
function statoGioco(d = new Date()) {
  const m = d.getHours() * 60 + d.getMinutes();
  const f = APP.fasce.find(([a, b]) => m >= toMin(a) && m < toMin(b));
  if (f) {
    let fine = f[1] === '24:00' ? APP.fasce[0][1] : f[1]; // 21-24 continua con 00-07:30
    return { attivo: true, fino: fine };
  }
  const next = APP.fasce.map(([a]) => a).find(a => toMin(a) > m) || APP.fasce[0][0];
  return { attivo: false, fino: next };
}
function renderStato() {
  const s = statoGioco();
  $('#stIc').textContent = s.attivo ? '🟢' : '⏸️';
  $('#stT').textContent = s.attivo ? 'Sala aperta · gioco attivo fino alle ' + s.fino : 'Pausa di gioco per ordinanza fino alle ' + s.fino;
  $('#stD').textContent = s.attivo ? 'Siamo aperti H24. Bar e servizi sempre disponibili.' : 'La sala resta aperta: bar, biliardo e maxi schermi sono disponibili.';
}

/* ---------- big match ---------- */
let match = null;
async function loadMatch() {
  try { match = await (await fetch('../match.json', { cache: 'no-store' })).json() } catch { match = null }
  if (!match) return;
  $('#l1').src = match.logo1; $('#l2').src = match.logo2;
  $('#s1').textContent = match.sigla1; $('#s2').textContent = match.sigla2;
  $('#mNote').textContent = match.note;
}
function renderCountdown() {
  if (!match) { $('#cd').innerHTML = ''; return }
  let ms = new Date(match.data) - Date.now();
  if (ms <= 0) { $('#cd').innerHTML = '<div style="min-width:auto;padding:8px 16px"><b style="font-size:16px;color:var(--red2)">IN DIRETTA ORA</b></div>'; return }
  const u = [['GG', 864e5], ['ORE', 36e5], ['MIN', 6e4], ['SEC', 1e3]].map(([l, v]) => { const n = Math.floor(ms / v); ms -= n * v; return `<div><b>${String(n).padStart(2, '0')}</b><small>${l}</small></div>` });
  $('#cd').innerHTML = u.join('');
}

/* ---------- news / sala ---------- */
const newsHtml = n => `<div class="news"><div class="tg">${esc(n.tag)}</div><b>${esc(n.t)}</b><p>${esc(n.d)}</p></div>`;
$('#newsHome').innerHTML = APP.news.map(newsHtml).join('');
$('#gal').innerHTML = APP.foto.map(f => `<img src="${f}" alt="Big4Play Bergamo" loading="lazy">`).join('');
$('#svc').innerHTML = APP.servizi.map(s => `<div class="svc"><span>${s[0]}</span><div><b>${esc(s[1])}</b><small>${esc(s[2])}</small></div></div>`).join('');
$('#mapsBtn').href = APP.maps;

/* ---------- posizione (dove sei) ---------- */
const posLabel = p => { const t = APP.posti.find(x => x.id === p.tipo); return t ? `${t.t} ${p.n}` : '' };
const posIco = p => (APP.posti.find(x => x.id === p.tipo) || {}).ico || '📍';
function renderPos() {
  $('#locIc').textContent = pos ? posIco(pos) : '📍';
  $('#locT').textContent = pos ? posLabel(pos) : 'Scegli dove sei';
}
function pickPos(after) {
  let sel = pos ? { ...pos } : { tipo: APP.posti[0].id, n: null };
  const draw = () => {
    const t = APP.posti.find(x => x.id === sel.tipo);
    openSheet(`<h3>Dove sei in sala?</h3>
      <p class="muted" style="font-size:15px">Trovi il numero sull'adesivo con il QR, sul tavolo o sulla postazione.</p>
      <span class="lbl">Zona</span>
      <div class="chips">${APP.posti.map(p => `<button data-t="${p.id}" class="${p.id === sel.tipo ? 'on' : ''}"><span>${p.ico}</span>${p.t}</button>`).join('')}</div>
      <span class="lbl">Numero ${t.t.toLowerCase()}</span>
      <div class="nums">${Array.from({ length: t.max }, (_, i) => i + 1).map(n => `<button data-n="${n}" class="${n === sel.n ? 'on' : ''}">${n}</button>`).join('')}</div>
      <button class="btn" id="posOk" ${sel.n ? '' : 'disabled'}>Conferma</button>`);
    $$('#sheetBody [data-t]').forEach(b => b.onclick = () => { sel = { tipo: b.dataset.t, n: null }; draw() });
    $$('#sheetBody [data-n]').forEach(b => b.onclick = () => { sel.n = +b.dataset.n; draw() });
    $('#posOk').onclick = () => { pos = sel; LS.set('b4p_pos', pos); renderPos(); closeSheet(); after && after() };
  };
  draw();
}
$('#locCard').onclick = () => pickPos();

// QR sulle postazioni: ?pos=VLT-7 imposta già il posto
(() => {
  const q = new URLSearchParams(location.search).get('pos');
  if (!q) return;
  const [tipo, n] = q.toUpperCase().split('-');
  const t = APP.posti.find(x => x.id === tipo);
  if (t && +n >= 1 && +n <= t.max) { pos = { tipo, n: +n }; LS.set('b4p_pos', pos); setTimeout(() => { go('bar'); toast('📍 Sei a: ' + posLabel(pos)) }, 300) }
  history.replaceState(null, '', location.pathname);
})();

/* ---------- menu ---------- */
let curCat = APP.menu[0].cat;
function renderMenu() {
  const off = new Set(Store.soldOut());
  $('#cats').innerHTML = APP.menu.map(c => `<button class="${c.cat === curCat ? 'on' : ''}" data-c="${esc(c.cat)}">${c.ico} ${esc(c.cat)}</button>`).join('');
  const c = APP.menu.find(x => x.cat === curCat);
  $('#menu').innerHTML = c.items.map(i => {
    const q = cart[i.id] || 0, so = off.has(i.id);
    return `<div class="item ${so ? 'off' : ''}"><div class="nm"><b>${esc(i.t)}</b><small>${so ? 'Esaurito al momento' : eur(i.p)}</small></div>
      ${so ? '' : `<div class="qty">${q ? `<button data-m="${i.id}">−</button><span>${q}</span>` : ''}<button class="add" data-p="${i.id}">+</button></div>`}</div>`;
  }).join('');
  $$('#cats button').forEach(b => b.onclick = () => { curCat = b.dataset.c; renderMenu(); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }) });
  $$('#menu [data-p]').forEach(b => b.onclick = () => { cart[b.dataset.p] = (cart[b.dataset.p] || 0) + 1; navigator.vibrate?.(12); renderMenu() });
  $$('#menu [data-m]').forEach(b => b.onclick = () => { if (!--cart[b.dataset.m]) delete cart[b.dataset.m]; renderMenu() });
  updateCartBar();
}
const cartLines = () => Object.entries(cart).map(([id, q]) => ({ id, q, t: ITEMS[id].t, p: ITEMS[id].p }));
const cartTot = () => cartLines().reduce((s, l) => s + l.q * l.p, 0);
function updateCartBar() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  $('#cartN').textContent = n; $('#cartTot').textContent = eur(cartTot());
  $('#cartbar').classList.toggle('on', n > 0 && $('#v-bar').classList.contains('on'));
}
$('#cartbar').onclick = () => pos ? checkout() : pickPos(checkout);

function checkout() {
  const L = cartLines();
  if (!L.length) return closeSheet();
  openSheet(`<h3>Il tuo ordine</h3>
    ${L.map(l => `<div class="row"><span>${l.q} × ${esc(l.t)}</span><b>${eur(l.q * l.p)}</b></div>`).join('')}
    <div class="tot"><span>Totale</span><span>${eur(cartTot())}</span></div>
    <span class="lbl">Consegna a</span>
    <div class="card loc" id="ckPos"><span class="ic">${posIco(pos)}</span><div><b>${posLabel(pos)}</b></div><span class="chg">Cambia</span></div>
    <span class="lbl">Note per il bar</span>
    <input id="ckNote" maxlength="80" placeholder="Es. caffè macchiato freddo, senza ghiaccio…">
    <span class="lbl">Pagamento</span>
    <div class="chips" id="ckPay"><button class="on" data-pay="carta">💳 Carta alla consegna</button><button data-pay="contanti">💶 Contanti alla consegna</button></div>
    <button class="btn" id="ckGo">Invia ordine · ${eur(cartTot())}</button>
    <p class="muted" style="font-size:13px;text-align:center;margin-top:10px">Bevande alcoliche servite solo a maggiorenni.</p>`);
  $('#ckPos').onclick = () => pickPos(checkout);
  let pay = 'carta';
  $$('#ckPay button').forEach(b => b.onclick = () => { pay = b.dataset.pay; $$('#ckPay button').forEach(x => x.classList.toggle('on', x === b)) });
  $('#ckGo').onclick = () => {
    const o = Store.addOrder({ righe: L, totale: cartTot(), tipo: pos.tipo, n: pos.n, posto: posLabel(pos), note: $('#ckNote').value.trim(), pay, nome: LS.get('b4p_name', '') });
    myIds = [...myIds, o.id]; LS.set('b4p_my', myIds);
    cart = {}; closeSheet(); renderMenu(); renderOrders(); go('ordini');
    toast('✅ Ordine ' + o.code + ' inviato al bar');
  };
}

/* ---------- ordini + tracking ---------- */
const STEP = [['nuovo', '📨', 'Ricevuto'], ['preparazione', '☕', 'In preparazione'], ['consegna', '🏃', 'In arrivo'], ['consegnato', '✅', 'Consegnato']];
function orderCard(o) {
  const idx = STEP.findIndex(s => s[0] === o.status);
  const ann = o.status === 'annullato';
  const w = ann ? 0 : (idx / (STEP.length - 1)) * 100;
  return `<div class="card" style="margin-bottom:10px">
    <div class="ord-h"><b>${o.code}</b><span class="muted" style="font-size:14px">${new Date(o.at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })} · ${esc(o.posto)}</span></div>
    ${ann ? '<p style="color:var(--red2);font-weight:700;margin-top:8px">Ordine annullato dal bar. Chiedi allo staff.</p>' :
      `<div class="track"><div class="bar" style="width:${w * .75}%"></div>${STEP.map((s, i) => `<div class="st ${i <= idx ? 'on' : ''}"><i>${s[1]}</i>${s[2]}</div>`).join('')}</div>`}
    <p class="muted" style="font-size:15px;margin-top:8px">${o.righe.map(r => `${r.q}× ${esc(r.t)}`).join(' · ')} — <b style="color:#fff">${eur(o.totale)}</b></p>
  </div>`;
}
let lastStatus = {};
function renderOrders() {
  const mine = Store.orders().filter(o => myIds.includes(o.id)).sort((a, b) => b.at - a.at);
  // notifica cambio stato
  mine.forEach(o => {
    if (lastStatus[o.id] && lastStatus[o.id] !== o.status) {
      const s = STEP.find(x => x[0] === o.status);
      const msg = o.status === 'consegna' ? `🏃 ${o.code}: stiamo arrivando!` : o.status === 'annullato' ? `${o.code} annullato` : `${s ? s[1] + ' ' + o.code + ': ' + s[2] : o.code}`;
      toast(msg); navigator.vibrate?.([30, 50, 30]);
    }
    lastStatus[o.id] = o.status;
  });
  const active = mine.filter(o => !['consegnato', 'annullato'].includes(o.status));
  $('#myOrders').innerHTML = mine.length ? mine.map(orderCard).join('') :
    `<div class="card" style="text-align:center;padding:30px 16px"><div style="font-size:40px">🍸</div><p style="margin:8px 0 0">Nessun ordine per ora.</p><button class="btn" data-go="bar">Vai al bar</button></div>`;
  $('#activeOrders').innerHTML = active.length ? '<h2>Il tuo ordine</h2>' + active.map(orderCard).join('') : '';
  $('#ordBadge').textContent = active.length; $('#ordBadge').classList.toggle('hidden', !active.length);
}

/* ---------- chiama lo staff ---------- */
$('#qCall').onclick = () => {
  const ask = () => openSheet(`<h3>Chiama lo staff</h3><p class="muted">Ti raggiungiamo a <b style="color:#fff">${posLabel(pos)}</b>.</p>
    <div class="chips" style="margin-top:14px">
      ${[['🙋', 'Assistenza'], ['🧾', 'Conto bar'], ['🧹', 'Pulizia tavolo'], ['🖥️', 'Problema postazione']].map(([i, t]) => `<button data-why="${t}"><span>${i}</span>${t}</button>`).join('')}
    </div>`);
  const send = () => { ask(); $$('#sheetBody [data-why]').forEach(b => b.onclick = () => { Store.addCall({ why: b.dataset.why, posto: posLabel(pos), nome: LS.get('b4p_name', '') }); closeSheet(); toast('🙋 Richiesta inviata: arriviamo!') }) };
  pos ? send() : pickPos(send);
};

/* ---------- profilo + promemoria pausa ---------- */
$('#myName').value = LS.get('b4p_name', '');
$('#myName').oninput = e => LS.set('b4p_name', e.target.value.trim());
function renderTimer() {
  const t = LS.get('b4p_pause', null);
  $$('#timerOpts button').forEach(b => b.classList.toggle('on', t ? +b.dataset.m === t.every : b.dataset.m === '0'));
  $('#timerInfo').textContent = t ? `Prossimo promemoria alle ${new Date(t.next).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}.` : 'Promemoria disattivato.';
}
$$('#timerOpts button').forEach(b => b.onclick = async () => {
  const m = +b.dataset.m;
  if (!m) LS.set('b4p_pause', null);
  else {
    LS.set('b4p_pause', { every: m, next: Date.now() + m * 6e4 });
    if ('Notification' in window && Notification.permission === 'default') { try { await Notification.requestPermission() } catch { } }
  }
  renderTimer();
});
function checkPause() {
  const t = LS.get('b4p_pause', null);
  if (!t || Date.now() < t.next) return;
  LS.set('b4p_pause', { ...t, next: Date.now() + t.every * 6e4 }); renderTimer();
  const txt = `Sei in sala da un po'. È un buon momento per una pausa.`;
  if ('Notification' in window && Notification.permission === 'granted') navigator.serviceWorker?.ready.then(r => r.showNotification('Big4Play · Promemoria pausa', { body: txt, icon: 'icons/icon-192.png' })).catch(() => { });
  openSheet(`<h3>⏸️ Promemoria pausa</h3><p>${txt}</p><p class="muted" style="margin-top:8px;font-size:15px">Hai bisogno di parlarne? Telefono Verde 800 558822, gratuito e anonimo.</p><button class="btn ghost" onclick="closeSheet()">Ok, grazie</button>`);
}

/* ---------- avvio ---------- */
Store.subscribe(k => { renderOrders(); if (k === 'b4p_soldout_v1') renderMenu() });
renderStato(); renderPos(); renderMenu(); renderOrders(); renderTimer();
loadMatch().then(renderCountdown);
setInterval(() => { renderCountdown(); }, 1000);
setInterval(() => { renderStato(); checkPause() }, 15000);
// fallback: alcuni browser non propagano gli eventi tra schede → ricontrolla ogni 4s
setInterval(renderOrders, 4000);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });

/* =========================================================
   STORE — livello dati dell'app Big4Play
   PROTOTIPO: gli ordini vivono nel browser (localStorage) e si
   sincronizzano tra le schede dello stesso dispositivo.
   Per l'uso reale basta riscrivere queste funzioni verso un backend
   (es. Supabase / Firebase): app.js e staff.js non cambiano.
   ========================================================= */
const Store = (() => {
  const K = { orders: 'b4p_orders_v1', off: 'b4p_soldout_v1', calls: 'b4p_calls_v1', seq: 'b4p_seq_v1' };
  const subs = new Set();
  const bc = 'BroadcastChannel' in self ? new BroadcastChannel('b4p') : null;
  const read = (k, d = []) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
  const emit = k => subs.forEach(f => f(k));
  const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); bc && bc.postMessage(k); emit(k) };
  addEventListener('storage', e => emit(e.key));
  if (bc) bc.onmessage = e => emit(e.data);

  const uid = () => Math.random().toString(36).slice(2, 10);
  const nextCode = () => { const n = (read(K.seq, 0) % 999) + 1; localStorage.setItem(K.seq, n); return 'B' + String(n).padStart(3, '0') };

  return {
    STATI: ['nuovo', 'preparazione', 'consegna', 'consegnato'],
    orders: () => read(K.orders),
    addOrder(o) {
      const order = { id: uid(), code: nextCode(), at: Date.now(), status: 'nuovo', log: { nuovo: Date.now() }, ...o };
      write(K.orders, [...read(K.orders), order]);
      return order;
    },
    setStatus(id, status) {
      write(K.orders, read(K.orders).map(o => o.id === id ? { ...o, status, log: { ...o.log, [status]: Date.now() } } : o));
    },
    clearDone() { write(K.orders, read(K.orders).filter(o => !['consegnato', 'annullato'].includes(o.status))) },
    soldOut: () => read(K.off),
    toggleSoldOut(itemId) {
      const s = new Set(read(K.off)); s.has(itemId) ? s.delete(itemId) : s.add(itemId); write(K.off, [...s]);
    },
    calls: () => read(K.calls),
    addCall(c) { const call = { id: uid(), at: Date.now(), ...c }; write(K.calls, [...read(K.calls), call]); return call },
    closeCall(id) { write(K.calls, read(K.calls).filter(c => c.id !== id)) },
    subscribe(f) { subs.add(f); return () => subs.delete(f) }
  };
})();

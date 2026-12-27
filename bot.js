(() => {
  if (window.__ncBot) return;
  // ── ตัวจับความหน่วง: จับเวลางานของบอทที่รันเป็นรอบ (ตั้งผ่าน setInterval) + งานหน่วงทั้งหน้า (>50ms) แล้วสรุปลงล็อก 2 ครั้งหลังเปิดหน้า (ดูในล็อก ขึ้นต้น 🐢) ──
  const PF = { t0: performance.now(), lab: {}, ltN: 0, ltSum: 0, ltMax: 0, boot: 0 };
  const pfWrap = (f, lab) => typeof f !== 'function' ? f : function () { const t = performance.now(); try { return f.apply(this, arguments); } finally { const d = performance.now() - t, r = PF.lab[lab] || (PF.lab[lab] = { n: 0, sum: 0, max: 0, over: 0 }); r.n++; r.sum += d; if (d > r.max) r.max = d; if (d >= 50) r.over++; } };
  const setInterval = (f, ms, ...a) => { let lab = '?'; try { const m = /:(\d+):\d+\)?\s*$/.exec(new Error().stack.split('\n')[2] || ''); if (m) lab = 'บรรทัด ' + m[1]; } catch (e) { } return window.setInterval(pfWrap(f, lab), ms, ...a); };
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) { PF.ltN++; PF.ltSum += e.duration; if (e.duration > PF.ltMax) PF.ltMax = e.duration; } }).observe({ type: 'longtask', buffered: true }); } catch (e) { }
  const KEY = 'ncbot_cfg_v1';
  // ===== ค่ากลาง (แก้ตัวเลขที่นี่ที่เดียว ทุกส่วนของบอทอ่านจากตรงนี้) =====
  const K = Object.freeze({
    UI_W: 390, UI_FONT: 16,                        // ความกว้างแผง (px) · ตัวหนังสือหลัก
    MS_WIN: 5 * 60000, MS_GAP: 3, MS_SEG: 15,      // 📏 วัดจริง: ช่วงวัด · เว้นว่างเกิน(วิ) = พัก · ช่วงย่อย(วิ)
    REAL_MIN: 3 * 60000,                           // แดชบอร์ดใช้ค่าวัดจริงเมื่อวัดได้อย่างน้อยเท่านี้
    MOVE_CAMP: 1.05, MOVE_LV: 1.15,                // ย้ายแมพเมื่อแมพใหม่ดีกว่า (อยู่ค่าย / เลเวลอัพ)
    AOE_MID: 2, EL_WIN: 1.2, BASIC_W: 100, PROC_W: 30,
    MAT_FULL: 400, MAT_DROP: 5000, W_GATE: 85, W_AUTO: 90                  // ลุงโกโก้รับวัสดุชนิดละ 400 ชิ้นแรก/วันราคาเต็ม แล้วลด 1/5000 ต่อชิ้น (ต่ำสุด 40%) · วันใหม่ = เที่ยงคืนไทย
  });
  const DEF = {
    farmMap: '', farmName: '', campMap: 'camp', unitK: 'min', unitM: 'hr', dropGear: true,
    weightPct: 70, redMin: 20, blueMin: 20,
    redTarget: 200, blueTarget: 20, redSize: 'กลาง', blueSize: 'กลาง',
    pos: null, repairBelow: 20, startMode: 'saved', respawn: true, skipNpc: true, sellEquip: true, sellMats: true, buyPots: true, brew: true, repair: true, skillBar: true, skillLearn: false,
    hotBadge: true, bossBadge: true, fleeWarpOnly: true, acOn: false, acList: [], acMob: 'all', acLoot: 'fight', acHp: '0.3', acSp: '0.2', valBadge: true, fltBadge: true, walkDash: true, huntScout: true, fullHp: false, fullSp: false, fullHpPct: 100, fullSpPct: 100, fullWhen: 'bot', hotPrice: true, hotSales: 15, hotRange: '24 ชม.', mktHot: true, mktKey: ']', dangerN: 3, dangerMin: 15, pickAllMobs: true, mmBoss: true, bossHuntLv: 0, bossHuntMin: 0, fltLock: false, fltStash: false, bossDodge: true, huntDie: 'farm', dodgeRange: 350, dodgeRing: true, dodgeAll: false, autoMap: true, mapGoal: 'ฟาร์มเวล', minExp: 20, fltOn: false, fltK_weapon: 'ตำนานเท่านั้น', fltK_hat: 'ตำนานเท่านั้น', fltK_top: 'ตำนานเท่านั้น', fltK_pants: 'ตำนานเท่านั้น', fltK_cape: 'ตำนานเท่านั้น', fltK_shield: 'ตำนานเท่านั้น', fltK_acc: 'ตำนานเท่านั้น', fltK_glasses: 'ตำนานเท่านั้น', autoPromote: true, autoReset: true, statLearn: true, mapCheckMin: 5, lvMargin: 3, lvSkip: true, bossMode: 'ignore', bossFleeIf: 'bad', bossLvOver: 10, bossAlt: [], bossManual: 'camp', walkMaps: true, hpPct: 70, walkMax: 300, mapList: [], poorMode: true, matKeepPct: 90, mktAuto: false, mktGain: 5, mktDay: 100000, mktKeep: 50000, poorGold: 1000, poorMin: 1, poorMinBlue: 3, poorHold: 100, autoUpdate: true, resumeOn: true, resumeWaitMin: 360, autoBotUpdate: false, poorLv: 30, gearAuto: true, gearSets: true, gearKeepSet: true, gearKeepAllLines: false, valKeep: true, valMin: 5000, valSales: 2, valSalesH: 24, valRange: '24 ชม.', keepBoss: true, storeReview: false, mktSell: false, mkAll: false, mkCats: { item: true, card: true, stone: true, boss: false }, mkCut: 5, mkCutMode: '%', mkFloor: 90, mkRelistH: 6, mktBudget: 0, huntMax: 120, huntSet: false, lowPower: false, elRank: true
  };
  // ===== กันพังลามแบบโดมิโน: ส่วนไหนของแผงพัง → ขึ้นแค่กล่องเตือนตรงนั้น ส่วนอื่นและตัวบอทยังทำงานต่อ =====
  const ISO_ERR = {};
  const BOT_VER = '1.48.195';   // ต้องตรงกับ manifest.json (แสดงที่หัวแผง)
  const iso = (name, fn) => { try { const r = fn(); return r == null ? '' : r; } catch (e) {
    const now = Date.now(), msg = (e && e.message) || String(e);
    if (!ISO_ERR[name] || now - ISO_ERR[name].t > 60000) { ISO_ERR[name] = { t: now, msg }; try { console.warn('[NightCamp Bot] ' + name + ':', e); } catch (x) { } }
    return '<div title="' + String(msg).replace(/[<>"&]/g, '') + '" style="margin:6px 0 10px;padding:7px 10px;border-radius:10px;border:1px dashed #ffb02088;background:#ffb02012;color:#ffd27a;font-size:14px">⚠ ส่วนนี้ใช้ไม่ได้ชั่วคราว (' + name + ') · ส่วนอื่นยังทำงานปกติ</div>'; } };
  for (const g of ['weapon', 'hat', 'top', 'pants', 'cape', 'shield', 'acc', 'glasses']) Object.assign(DEF, { ['fltR_' + g]: g === 'weapon' ? 4 : 2, ['fltS_' + g]: 90, ['fltL_' + g]: 'top', ['fltG_' + g]: '0', ['fltM_' + g]: 'or' });   // v1.48.109 ตัวกรองเก็บอุปกรณ์ตั้งแยกต่อประเภท: R=ออปชันกี่แถว (0=ไม่ใช้) · S=คะแนนชิ้น (0=ไม่ใช้) · L=โชคท็อป · G=เกรด · K=ระดับ
  let cfg = Object.assign({}, DEF, (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } })());
  if (!cfg.fwoMig) { cfg.fwoMig = 1; cfg.fleeWarpOnly = true; }   // v1.48.190: v1.48.188 บันทึกค่า false ลงเครื่องไว้แล้ว (ค่าเริ่มต้นเดิมปิด) → บังคับเปิดครั้งเดียว · หลังจากนี้ใครปิดเองก็คงตามนั้น
  if (!cfg.fwoMig) { cfg.fwoMig = 1; cfg.fleeWarpOnly = true; }   // v1.48.190: เปิด 'ไปเฉพาะแมพที่วาร์ปได้' ให้ทุกจอครั้งเดียว (v188 บันทึกค่าปิดไว้ในเครื่องแล้ว เปลี่ยนค่าเริ่มต้นอย่างเดียวไม่พอ) · หลังจากนี้ปิดเองได้ตามปกติ
  if (!cfg.rwmMig) { cfg.rwmMig = 1; if (+cfg.resumeWaitMin === 30) cfg.resumeWaitMin = 360; }   // v1.48.184 ค่าเริ่มต้นเดิม 30 นาที → 360 (6 ชม.) · ค่าที่ผู้ใช้ตั้งเองอย่างอื่นไม่แตะ
  for (const k of ['bossHuntLv', 'bossHuntMin', 'dodgeRange', 'fullHpPct', 'fullSpPct']) if (typeof cfg[k] !== 'number' || !isFinite(cfg[k])) cfg[k] = DEF[k];
  if (cfg.bossFleeWhen) { if (cfg.bossFleeWhen === 'spawn' && cfg.bossFleeIf === 'always') cfg.bossFleeIf = 'spawn'; delete cfg.bossFleeWhen; }   // v1.48.103 ตัวเลือก 'หนีตอนไหน' รวมเข้า 'หนีเมื่อ' แล้ว
  if (cfg.fltPerV !== 1) {   // v1.48.109 ย้ายค่ากฎรวมเดิม (ออปชัน/คะแนน/โชค/เกรด) ไปใส่ทุกประเภท · 'ตรงครบทุกข้อ' เลิกใช้ (กลายเป็นข้อใดข้อหนึ่ง)
    const old = k => cfg[k], has = ['fltRows', 'fltRowsW', 'fltScore', 'fltScoreMin', 'fltGrade', 'fltLuck'].some(k => cfg[k] !== undefined);
    if (has) for (const g of ['weapon', 'hat', 'top', 'pants', 'cape', 'shield', 'acc', 'glasses']) {
      const r = Math.max(1, Math.min(4, Math.round(+(g === 'weapon' ? old('fltRowsW') : old('fltRows')) || DEF['fltR_' + g])));
      cfg['fltR_' + g] = r; cfg['fltS_' + g] = old('fltScore') === false ? 0 : Math.max(1, Math.round(+old('fltScoreMin') || 90)); cfg['fltL_' + g] = old('fltLuck') === undefined || old('fltLuck') ? 'top' : '0'; cfg['fltG_' + g] = String(+old('fltGrade') || 0); cfg['fltM_' + g] = old('fltMode') === 'and' ? 'and' : 'or';
    }
    for (const k of ['fltRows', 'fltRowsW', 'fltScore', 'fltScoreMin', 'fltGrade', 'fltLuck', 'fltMode']) delete cfg[k];
    cfg.fltPerV = 1;
  }
  for (const k of Object.keys(cfg)) { if (/^fltL_/.test(k)) cfg[k] = cfg[k] === true ? 'top' : (cfg[k] === 'top' || cfg[k] === 'mid') ? cfg[k] : '0'; else if (/^fltR_/.test(k)) cfg[k] = Math.max(0, Math.min(4, Math.round(+cfg[k]) || 0)); else if (/^fltS_/.test(k)) cfg[k] = Math.max(0, Math.min(100, Math.round(+cfg[k]) || 0)); else if (/^flt[AB]_/.test(k)) cfg[k] = Math.max(0, Math.min(99, Math.round(+cfg[k]) || 0)); }
  for (const k of Object.keys(cfg)) if (/^fltK_/.test(k)) { if (cfg[k] === 'ไม่เก็บตามระดับ') cfg[k] = 'ธรรมดาขึ้นไป'; else if (cfg[k] === 'เอพิคขึ้นไป') cfg[k] = 'อีปิคขึ้นไป'; }   // v1.48.79: ชื่อตัวเลือกระดับใหม่ (ค่าเก่าแปลงให้)   // v1.48.75: เกมมีออปชันได้สูงสุด 4 แถว (MAX_ROWS) · ค่าที่เคยเซฟเกิน 4 → 4   // v1.48.66: v1.48.62-65 เผลอเก็บค่าเป็นอาร์เรย์ [ต่ำสุด, สูงสุด] ลงเครื่อง → ซ่อมกลับเป็นค่าเริ่มต้น
  if (cfg.valSalesH !== 24) { cfg.valSales = 2; cfg.valSalesH = 24; }   // เดิมนับครั้ง/7 วัน → เปลี่ยนเป็นครั้ง/24 ชม. (ค่าเริ่ม 2)
  // บันทึกแบบรวมกับของเดิม: หลายแท็บ/หน้าต่างในเบราว์เซอร์เดียวกันใช้ที่เก็บเดียวกัน → ค่าของตัวละครอื่นเอาจากที่เก็บ (แท็บของตัวนั้นเป็นคนเขียน) ไม่ทับด้วยของเก่าในแท็บนี้
  const CHAR_DEL = new Set();   // รหัสเก่า (ชื่อ) ที่ย้ายไปไอดีแล้ว → ลบออกจากที่เก็บด้วย
  const save = () => { try {
    let cur = {}; try { cur = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { }
    const chars = Object.assign({}, cfg.chars || {}, cur.chars || {}); for (const d of CHAR_DEL) delete chars[d];
    if (cfg.charKey) { const o = {}; for (const f of ['farmMap', 'farmName', 'plan', 'danger', 'planUndo', 'hunt', 'name']) if (cfg[f] !== undefined || f === 'name') o[f] = f === 'name' ? ((chars[cfg.charKey] || {}).name || cfg.charName || '') : cfg[f]; chars[cfg.charKey] = o; }
    cfg.chars = chars; localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} };
  for (const c of ['red', 'blue']) if (!['เล็ก', 'กลาง', 'ใหญ่'].includes(cfg[c + 'Size'])) { cfg[c + 'Size'] = ['เล็ก', 'กลาง', 'ใหญ่'].includes(cfg[c + 'Brew']) ? cfg[c + 'Brew'] : 'กลาง'; save(); }   // รวมไซส์นับ/ต้มเป็นอันเดียว
  if (cfg.farmMap === cfg.campMap || cfg.farmMap === 'camp') { cfg.farmMap = ''; cfg.farmName = ''; save(); }   // ค่ายไม่ใช่แมพฟาร์ม
  if (cfg.mapListV !== 2) { cfg.mapList = []; cfg.mapListV = 2; save(); }
  if (cfg.calib) { delete cfg.calib; save(); }   // ตัวคูณของจริงต่อแมพ (v1.19.32) เลิกใช้แล้ว
  const hms = ms => { const t = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, x = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const S = { bad: {}, abort: false, running: false, busy: false, deaths: [], lastDur: 0, dur: null, sold: 0, log: [], status: 'หยุด' };
  const sleep = async ms => { if (S.abort) throw new Error('STOP'); await new Promise(r => setTimeout(r, ms)); if (S.abort) throw new Error('STOP'); };
  const A = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'];
  const fire = e => { if (!e) return false; const r = e.getBoundingClientRect(), x = Math.round(r.left + r.width / 2), y = Math.round(r.top + r.height / 2); for (const t of A) { const dn = /down|click/.test(t); const o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons: (t === 'pointerup' || t === 'mouseup' || t === 'click') ? 0 : 1, detail: t === 'click' ? 1 : 0 }; if (t.startsWith('pointer')) { o.pointerId = 1; o.pointerType = 'mouse'; o.isPrimary = true; o.width = 1; o.height = 1; o.pressure = dn && t !== 'click' ? 0.5 : 0; } e.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, o)); } return true; };
  const key = (k, code) => { for (const t of ['keydown', 'keyup']) document.dispatchEvent(new KeyboardEvent(t, { key: k, code, bubbles: true })); };
  const txt = e => ((e && e.innerText) || '').trim();
  const num = s => parseInt(String(s).replace(/,/g, ''), 10) || 0;
  const body = () => [...document.body.children].filter(e => e.id !== 'ncbot' && e.id !== 'ncbot-side').map(e => e.innerText || '').join('\n');
  const wins = () => [...document.querySelectorAll('.win')];
  const winBy = re => wins().find(w => re.test(w.innerText || ''));
  // ร้านลุงโกโก้เท่านั้น: หน้าต่างที่เปิดอยู่จริง + มีคำว่าลุงโกโก้ + ไม่ใช่หน้าตลาดกลาง (หัวตลาดก็มีคำว่าลุงโกโก้ · ปุ่ม "ซื้อ" ในตลาดคือซื้อของผู้เล่น)
  const isMarketWin = w => !!w && /ชั้นของฉัน|ของฉันในตลาดกลาง|วางขายบนชั้นของลุง/.test(w.innerText || '');
  const shopWin = () => wins().find(w => w.getClientRects().length > 0 && /ลุงโกโก้/.test(w.innerText || '') && !isMarketWin(w)) || null;
  const btn = (root, re) => [...(root || document).querySelectorAll('button')].find(b => re.test(txt(b)));
  // v1.48.185: ล็อกเก็บได้ 400 บรรทัด · ข้อความถี่ๆ (พบบอส/ขนาดข้อมูล/ความหน่วง) เก็บแค่ 20 บรรทัดล่าสุด ไม่ให้ดันบรรทัดสำคัญ (ตาย/หยุด/หนีบอส/กดเข้าเล่น) ทิ้ง · จดลงเครื่องไว้ รีเฟรชหน้าแล้วยังอยู่ (ไม่เกิน 12 ชม.)
  const LOG_NOISE = /^\d\d:\d\d(?::\d\d)? (?:👑 (?:พบบอส|ดึงข้อมูลบอส)|🧮|🐢)/, LOG_KEY = 'ncbot_log_v1';
  let logSaveT = 0;
  const logSaveNow = () => { try { localStorage.setItem(LOG_KEY, JSON.stringify({ t: Date.now(), l: S.log.slice(0, 400) })); } catch (e) { } };
  const logSave = () => { if (logSaveT) return; logSaveT = setTimeout(() => { logSaveT = 0; logSaveNow(); }, 2000); };
  try { const o = JSON.parse(localStorage.getItem(LOG_KEY) || 'null'); if (o && Array.isArray(o.l) && o.l.length && Date.now() - o.t < 12 * 3600000) { S.log = o.l.filter(x => typeof x === 'string').slice(0, 400); S.log.unshift(new Date().toTimeString().slice(0, 5) + ' 📜 เปิดหน้าเกมใหม่ · ด้านล่างคือล็อกก่อนหน้านี้ ' + S.log.length + ' บรรทัด'); } } catch (e) { }
  try { window.addEventListener('pagehide', logSaveNow); } catch (e) { }
  const log = m => {
    const t = new Date().toTimeString().slice(0, 5);
    S.log.unshift(t + ' ' + m);
    if (LOG_NOISE.test(S.log[0])) { let n = 0; for (let i = 0; i < S.log.length; i++) if (LOG_NOISE.test(S.log[i]) && ++n > 20) { S.log.splice(i, 1); i--; } }
    if (S.log.length > 400) S.log.length = 400;
    logSave(); ui();
  };
  const closeAll = async () => {
    for (let i = 0; i < 3; i++) {
      const vis = () => [...document.querySelectorAll('.win button[data-sqb="close"]')].filter(x => x.getClientRects().length > 0);
      const b = vis();
      if (!b.length) break;
      b.forEach(fire); await waitFor(() => !vis().length, 1500, 60);
    }
  };
  const waitFor = async (fn, ms = 8000, step = 80) => { const t = Date.now(); while (Date.now() - t < ms) { const v = fn(); if (v) return v; await sleep(step); } return null; };

  // ---------- state ----------
  // อ่านจำนวนยาจากข้อความ tooltip ของช่องฮอตบาร์ (title/aria-label/data-*) หรือข้อความที่ลอยอยู่บนจอ
  const potCache = {};
  // อ่านจากปุ่มยาบนแถบลัด (title = "ยาแดง ขนาดอัตโนมัติ · ยาแดงเล็ก 10 · ยาแดงกลาง 9 · ยาแดงใหญ่ 0") — แม่นสุด ไม่ไปจับข้อความยาในหน้าต่างอื่น (สูตรต้มยา/รางวัล)
  const hotbarPots = () => {
    const r = {};
    for (const b of document.querySelectorAll('button[title]')) {
      const t = b.getAttribute('title') || ''; const c = (t.match(/^ยา(แดง|ฟ้า)/) || [])[1]; if (!c || r[c]) continue;
      const o = {}; for (const z of ['เล็ก', 'กลาง', 'ใหญ่']) { const m = t.match(new RegExp('ยา' + c + z + '\\s*[×x:]?\\s*(\\d[\\d,]*)')); if (m) o[z] = num(m[1]); }
      if (Object.keys(o).length) r[c] = o;
    }
    return r;
  };
  const readPotions = () => {
    const hb = hotbarPots();
    if (hb['แดง'] || hb['ฟ้า']) {
      const g = (c, z) => { const o = hb[c]; if (!o) return null; return z === 'รวม' ? Object.values(o).reduce((a, b) => a + b, 0) : (o[z] != null ? o[z] : null); };
      const k = JSON.stringify(hb); if (k !== S.potKey && Date.now() - (S.potLog || 0) > 60000) { S.potKey = k; S.potLog = Date.now(); log('ยาในกระเป๋า: ' + ['แดง', 'ฟ้า'].filter(c => hb[c]).map(c => c + ' ' + Object.entries(hb[c]).map(([z, n]) => z + ' ' + n).join('/')).join(' · ')); }
      return { red: g('แดง', 'รวม'), blue: g('ฟ้า', 'รวม'), redSz: g('แดง', cfg.redSize), blueSz: g('ฟ้า', cfg.blueSize) };
    }
    const parts = [];
    document.querySelectorAll('[title],[aria-label],[data-tip],[data-title],[data-tooltip]').forEach(e => {
      for (const a of ['title', 'aria-label', 'data-tip', 'data-title', 'data-tooltip']) { const v = e.getAttribute(a); if (v && /ยา(แดง|ฟ้า)/.test(v)) parts.push(v); }
    });
    const all = parts.join(' | ') + ' | ' + body();
    const pick1 = (color, size) => {
      const m = all.match(new RegExp('ยา' + color + size + '\\s*[×x:]?\\s*(\\d[\\d,]*)'));
      if (m) { potCache[color + size] = num(m[1]); }
      return potCache[color + size] != null ? potCache[color + size] : null;
    };
    const pick = (color, size) => {
      if (size !== 'รวม') return pick1(color, size);
      const v = ['เล็ก', 'กลาง', 'ใหญ่'].map(z => pick1(color, z)).filter(x => x != null);
      return v.length ? v.reduce((a, b) => a + b, 0) : null;
    };
    return { red: pick('แดง', 'รวม'), blue: pick('ฟ้า', 'รวม'), redSz: pick('แดง', cfg.redSize), blueSz: pick('ฟ้า', cfg.blueSize) };
  };
  // ข้อมูลตรงจากตัวเกม (เร็วและแม่นกว่าอ่านตัวหนังสือบนจอ) — ถ้าเกมเปลี่ยนโครงสร้าง จะถอยไปอ่านจากจอเหมือนเดิม
  const GM = () => { try { const g = window.__nc && window.__nc.game; return g && g.player ? g : null; } catch (e) { return null; } };
  const gameMap = () => { const g = GM(); return g && typeof g.mapId === 'string' ? g.mapId : ''; };
  const mapNameOf = id => { try { const m = window.NC && window.NC.MAPS && window.NC.MAPS[id]; return (m && m.name) || ''; } catch (e) { return ''; } };
  const heroLv = () => { const g = GM(); if (g && g.player.lv) return +g.player.lv; const m = body().match(/Lv\s*(\d+)\s*\|\s*Job Lv/); return m ? +m[1] : 0; };
  // แบล็กลิสต์แมพอันตราย (จำข้ามรีเฟรช): นับเฉพาะ "ตายระหว่างฟาร์มจริง" (ออโต้ติดอยู่ในแมพนั้น ≥ 60 วิ) — ตายตอนเดินทาง/ก่อนออโต้ติด/แลค ไม่นับ
  //   ตาย 2 ครั้งใน 2 ชม. → เลี่ยง 2 ชม. · โดนซ้ำ → 12 ชม. · ครั้งที่ 3+ → 24 ชม. · เลเวลขึ้นแล้วล้างประวัติแมพนั้น
  // โหมดฟาร์มดรอป (กด 🗺️ ไปฟาร์ม จากกล่องแนะนำ): ฟาร์มแมพนั้นจนได้ของ/หมดเวลา โดยไม่ปิดสวิตช์ "ย้ายไปแมพที่แนะนำอัตโนมัติ" · ระหว่างนี้หยุดย้ายแมพชั่วคราว
  const AM = () => cfg.autoMap && !cfg.hunt;
  const ownCount = id => { try { const G = NC.GEAR, p = GM().player; return G.bag(p).concat(G.store(p)).filter(c => c.id === id).length + (Object.values(p.equip || {}).includes(id) && !G.bag(p).some(c => c.id === id) ? 1 : 0); } catch (e) { return 0; } };
  const endHunt = why => { const h = cfg.hunt; if (!h) return; cfg.hunt = null; cfg.farmMap = h.prevMap || ''; cfg.farmName = h.prevName || ''; S.huntEnded = true; save(); log('🎯 จบฟาร์มดรอป ' + (h.itemName || h.item) + ': ' + why + (cfg.autoMap ? ' → กลับไปหาแมพที่เหมาะกับเราที่สุดเอง' : ' → กลับแมพฟาร์มเดิม')); ui(); };
  // เป้าหมาย: ชิ้นที่กด (ต้องได้เพิ่ม) · ถ้าติ๊ก "ฟาร์มให้ครบเซ็ต" = ทุกชิ้นของเซ็ตนั้น (ชิ้นที่มีอยู่แล้วนับว่าครบ)
  const huntSetOn = h => !!(cfg.huntSet && h && h.pieces && h.pieces.length > 1);
  const huntProg = h => huntSetOn(h) ? h.pieces.map(id => ({ id, ok: ownCount(id) > 0 })) : [{ id: h.item, ok: ownCount(h.item) > (typeof h.have0 === 'object' ? (h.have0[h.item] || 0) : (h.have0 || 0)) }];
  const huntCheck = () => { const h = cfg.hunt; if (!h) return; const pr = huntProg(h);
    for (const x of pr) if (x.ok && !(h.got || []).includes(x.id)) { h.got = (h.got || []).concat(x.id); save(); if (!(typeof h.have0 === 'object' && h.have0[x.id] > 0 && x.id !== h.item)) log('🎉 ได้ ' + itName(x.id) + ' แล้ว!' + (pr.length > 1 ? ' (' + pr.filter(y => y.ok).length + '/' + pr.length + ')' : '')); }
    if (pr.every(x => x.ok)) { endHunt(pr.length > 1 ? 'ครบเซ็ตแล้ว' : 'ได้ของแล้ว'); return; } if (h.max > 0 && Date.now() - h.t > h.max * 60000) endHunt('ครบเวลา ' + h.max + ' นาที'); };
  const isBad = id => { const now = Date.now(); if (S.bad[id] && now - S.bad[id] < 60 * 60000) return true; const r = (cfg.danger || {})[id]; return !!(r && r.until > now && r.lv === heroLv()); };
  const noteDeath = id => {
    if (!id) return;
    const now = Date.now(), lv = heroLv(), farming = S.onMap === id && now - (S.onSince || now) >= 60000;
    if (!farming) { log('ตายระหว่างเดินทาง/ก่อนออโต้ติด → ไม่นับว่าแมพนี้อันตราย'); return; }
    cfg.danger = cfg.danger || {}; let r = cfg.danger[id]; if (!r || r.lv !== lv) r = cfg.danger[id] = { d: [], lv, strikes: 0, until: 0 };
    const N = Math.max(1, +cfg.dangerN || 3), M = Math.max(1, +cfg.dangerMin || 15), nm = mapNameOf(id) || id;
    r.d = r.d.filter(t => now - t < M * 60000); r.d.push(now);
    if (r.d.length >= N) { r.strikes++; const h = [2, 12, 24][Math.min(r.strikes, 3) - 1]; r.until = now + h * 3600000; r.d = []; log('ตายที่ ' + nm + ' ครบ ' + N + ' ครั้งใน ' + M + ' นาที → เลี่ยงแมพนี้ ' + h + ' ชม.'); }
    else log('ตายระหว่างฟาร์มที่ ' + nm + ' ครั้งที่ ' + r.d.length + '/' + N + ' (ใน ' + M + ' นาที)');
    save();
  };
  // v1.48.180: อยู่หน้าเลือกตัวละคร (เกมหลุด/ถูกเตะ/เพิ่งรีเฟรช) แต่ข้อมูลตัวละครเก่ายังค้างใน game.player → เดิมบอทอ่านได้น้ำหนัก 53% เลยนึกว่าอยู่ในเกม: ขึ้น "กำลังฟาร์ม" ทั้งที่ยังอยู่หน้าเลือกตัว ไม่รอ/ไม่กดเข้าเล่นให้
  // สัญญาณ (วัดจากเกมจริง): หน้าเลือกตัว = Online.status 'ready' ไม่มี playerId/matchId + มีปุ่ม "เข้าเล่น" ที่มองเห็น · ในเกม = status 'online' มี playerId+matchId และปุ่มหาย · ต้องครบทั้งสองอย่างถึงนับว่าอยู่หน้าเลือกตัว (กันพลาดตอนรีคอนเน็คสั้นๆ)
  // v1.48.185: โดนเตะ (ยืนนิ่งในค่ายเกิน 15 นาที) → หน้าเลือกตัวละครแต่เกมขึ้น status 'error' และยัง "มี playerId ค้าง" (วัดจากเกมจริง) → เดิมนึกว่ายังอยู่ในเกม ไม่กดเข้าเล่น/ไม่รีเฟรช/กดเริ่มไม่ได้
  // ตอนนี้: ปุ่ม "เข้าเล่น" ขึ้น + ไม่มี matchId + status ไม่ใช่ 'online' = หน้าเลือกตัวละคร · ถ้ามี playerId ค้างต้องเป็นแบบนี้ต่อเนื่อง 20 วิ (กันรีคอนเน็คสั้นๆ) · ไม่มี playerId = ทันที (เหมือนเดิม)
  let LOBBY_T = 0;
  const lobbyRaw = () => { try {
    const o = window.NC && window.NC.Online; const st = o && o.enabled && o.getState && o.getState();
    if (!st || st.matchId || st.status === 'online') return false;
    return [...document.querySelectorAll('button')].some(b => /^เข้าเล่น$/.test((b.innerText || '').trim()) && b.getClientRects().length > 0);
  } catch (e) { return false; } };
  const inLobby = () => { try {
    if (!lobbyRaw()) { LOBBY_T = 0; return false; }
    if (!window.NC.Online.getState().playerId) return true;
    if (!LOBBY_T) LOBBY_T = Date.now(); return Date.now() - LOBBY_T >= 20000;
  } catch (e) { return false; } };
  const readState = () => {
    const g = inLobby() ? null : GM();   // หน้าเลือกตัวละคร = ยังไม่เข้าเกม (ไม่เชื่อข้อมูลตัวละครเก่าที่ค้าง)
    if (g) { const p = g.player, ld = p.load || {};
      const sz = { 'เล็ก': '', 'กลาง': 'M', 'ใหญ่': 'L' };
      const pot = (pre, size) => { const v = k => +p[pre + k] || 0; return size === 'รวม' ? v('') + v('M') + v('L') : (sz[size] != null ? v(sz[size]) : null); };
      const auto = (() => { const f = document.querySelector('button[data-a="autoT"] [data-f="afon"]'); if (f) return !f.hidden; return !![...document.querySelectorAll('button')].find(x => /^AUTO\s*ON$/.test(txt(x))); })();
      if (ld.cap) return { gold: p.gold != null ? +p.gold : +p.coins, w: +ld.w, wMax: +ld.cap, red: pot('potions', 'รวม'), blue: pot('spPotions', 'รวม'), redSz: pot('potions', cfg.redSize), blueSz: pot('spPotions', cfg.blueSize),   /* ยอดรวมทุกไซส์ (เกมกินแบบขนาดอัตโนมัติ) */ dead: (p.hp != null && +p.hp <= 0) || (!!p.dead && !!btn(document, /กลับค่าย/)), auto, src: 'game' };   // ไม่อ่านข้อความทั้งหน้า (หนักเครื่อง) เรียกถี่ได้
    }
    const t = body();
    const m = t.match(/Job Lv \d+\s*\n([\d,]+)\s*\n([\d,]+)\s*\/\s*([\d,]+)/);
    const pot = readPotions();
    const r = pot.red, b = pot.blue;
    return {
      gold: m ? num(m[1]) : null, w: m ? num(m[2]) : null, wMax: m ? num(m[3]) : null,
      red: r, blue: b, redSz: pot.redSz, blueSz: pot.blueSz,
      dead: /หมดแรง/.test(t) && !!btn(document, /กลับค่าย/),
      auto: (() => { const f = document.querySelector('button[data-a="autoT"] [data-f="afon"]'); if (f) return !f.hidden; return !![...document.querySelectorAll('button')].find(x => /^AUTO\s*ON$/.test(txt(x))); })()   // ป้าย ON ซ่อนด้วย hidden
    };
  };

  // ---------- map / warp ----------
  const mapWin = () => wins().find(w => w.querySelector('.mw-pin') && w.getClientRects().length > 0);
  const openMap = async () => {
    if (!mapWin()) { key('m', 'KeyM'); await waitFor(mapWin, 4000); await sleep(150); }
    return !!mapWin();
  };
  const here = async () => {
    { const id = gameMap(); if (id) { S.hereName = mapNameOf(id) || hudMap(); return id; } }   // อ่านจากตัวเกมทันที ไม่ต้องเปิดแผนที่
    await closeAll(); if (!(await openMap())) return null;
    const mw = mapWin(); const h = mw && mw.querySelector('.mw-pin.here'); const id = h && h.dataset.map; let nm = ''; const nb = mw && mw.querySelector('.mw-where b'); if (nb) nm = txt(nb);
    if (!nm && mw) { const w = mw.querySelector('.mw-where'); if (w) nm = txt(w).replace(/^.*?(ตำแหน่ง|อยู่ที่|ตอนนี้)[:\\s]*/, '').trim(); }
    if (!nm && h) nm = (h.getAttribute('title') || h.getAttribute('aria-label') || txt(h) || '').trim();
    S.hereName = nm; await closeAll(); return id || null;
  };
  // ชื่อแมพที่แผงข้อมูลด้านขวาของแผนที่กำลังแสดง (คลาส .sel ของหมุดไม่อัปเดตเสมอ ใช้ยืนยันไม่ได้)
  const regionTabs = mw => [...(mw ? mw.querySelectorAll('button.tab') : [])].filter(b => /^(ป่า|แดน|ที่ราบ|ดินแดน|เมือง)/.test(txt(b) || (b.textContent || '').trim()));   // แท็บภูมิภาค (ไม่รวม "แมพนี้" / "มอน & ดรอป")
  const infoShows = name => { const mw = mapWin(); return !!mw && !!name && [...mw.querySelectorAll('b,span,div,h2,h3,h4')].some(e => e.children.length === 0 && !e.closest('.mw-pin') && !e.closest('.mw-best') && !e.closest('.mw-sign') && (e.textContent || '').trim() === name); };
  const selectPin = async id => {
    try {   // ทางลัด: สั่งหน้าต่างแผนที่ของเกมเลือกแมพตรงๆ (ใช้ได้ทั้งหมุดและชั้นใต้ดิน/ดันเจี้ยนที่ไม่มีหมุด)
      const MW = window.NC && NC.MapWin;
      if (MW && MW.select && MW.sel) { MW.select(id); if (await waitFor(() => MW.sel() === id, 1500, 60)) { await sleep(250); return true; } }
    } catch (e) {}
    const find = () => { const mw = mapWin(); return mw && mw.querySelector('.mw-pin[data-map="' + id + '"]'); };
    let p = find();
    if (!p) {
      const w = mapWin();
      const n = regionTabs(w).length;
      for (let i = 0; i < n && !p; i++) {   // แท็บถูกสร้างใหม่ทุกครั้งที่กด → ต้องหาใหม่ทุกรอบ
        const tb = regionTabs(mapWin())[i]; if (!tb) break;
        fire(tb); p = await waitFor(find, 1500, 60);
      }
    }
    if (!p) return false;
    const name = (p.getAttribute('title') || '').trim();
    for (let i = 0; i < 3; i++) {
      fire(find() || p);
      if (!name || await waitFor(() => infoShows(name), 1500, 60)) { await sleep(120); return true; }
    }
    log('เลือกหมุดแมพไม่ติด: ' + (name || id)); return false;
  };
  // ติ๊กมอนทั้งหมดในหน้าต่างออโต้ฟาร์ม (ถ้าหน้าต่างปิดอยู่และ openIt = true จะลองเปิดจากปุ่ม "ออโต้" บนแถบเมนู)
  const pickAllMobs = async openIt => {
    // ทางตรง (ไม่ต้องเปิดหน้าต่าง): ปุ่ม "ทั้งหมด" ของเกม = NC.Auto.press(game, {all:'on'}) → ลบมอนในแมพนี้ออกจาก set.off · แมพใหม่ที่เพิ่งเดินมาถึงก็ติ๊กได้ทันที
    try { const A = window.NC && NC.Auto, g = GM();
      if (A && typeof A.press === 'function' && A.set && Array.isArray(A.set.off) && g && g.player) {
        const before = A.set.off.length; A.press(g, { all: 'on' }); const after = A.set.off.length;
        if (after !== before) { try { if (A.saveSet) A.saveSet(); } catch (e) { } log('ติ๊กมอนทั้งหมดแล้ว (เปิดเพิ่ม ' + (before - after) + ' ชนิด)'); }
        return true; } } catch (e) { }
    let w = winBy(/ออโต้ฟาร์ม/), opened = false;
    if (!w && openIt) {
      const t = [...document.querySelectorAll('button,[role="button"],div,span')].find(e => !e.closest('#ncbot,#ncbot-side') && !e.closest('.win') && txt(e) === 'ออโต้' && e.children.length <= 2);
      if (t) { fire(t); w = await waitFor(() => winBy(/ออโต้ฟาร์ม/), 2000, 80); opened = !!w; }
    }
    if (!w) { if (openIt) log('ติ๊กมอน: ไม่เจอหน้าต่างออโต้ฟาร์ม'); return false; }
    const m = txt(w).match(/เลือก\s*(\d+)\s*\/\s*(\d+)/);
    if (!m || +m[1] < +m[2]) { const b = btn(w, /^ทั้งหมด$/); if (b) { fire(b); await sleep(250); log('ติ๊กมอนทั้งหมดแล้ว' + (m ? ' (เดิม ' + m[1] + '/' + m[2] + ')' : '')); } }
    if (opened) await closeAll();
    return true;
  };
  // ---------- ⚔️ ให้บอทคุมค่าออโต้ในเกม (v1.48.193) ----------
  // ปิดสวิตช์ในหน้าออโต้ของเกมทั้งหมด เหลือเฉพาะที่ผู้ใช้เพิ่ม (cfg.acList) + มอน/ของดรอป/ยาตามที่เลือก · ปิดไว้เป็นค่าเริ่มต้น (cfg.acOn) = ทำงานเหมือนเดิมทุกอย่าง
  // ชื่อค่า = NC.Auto.set ของเกม (วัดจากเกมจริง 27 ธ.ค.) · ค่าที่เกมไม่มี/ชนิดไม่ตรง = ข้าม ไม่สร้างเอง · ไม่แตะ สกิล บัฟ อาหาร ระยะล่า
  const AC_SW = [['retaliate', 'ตีสวนมอนที่รุม'], ['stand', 'ยืนตีอยู่กับที่ ไม่เดินไล่มอน'], ['group', 'เกาะกลุ่มตี้'], ['share', 'ไม่แย่งมอนคนอื่น'], ['counter', 'ตอบโต้ผู้เล่นที่ตีเรา'], ['santa', 'ตีซานต้าต้องสาปก่อน'], ['noDummy', 'ไม่ตีหุ่นซ้อมในค่าย'], ['noQuest', 'ไม่ทำเควส'], ['questIn', 'ส่งเควสเมื่อครบ'], ['rest', 'นั่งพักเมื่อ HP/SP ต่ำและยาหมด'], ['flee', 'ถอยเมื่อเลือดน้อยและยังดื่มยาไม่ได้'], ['rise', 'ตายแล้วใช้ใบเกิดที่เดิม'], ['warpOut', 'HP ต่ำให้ใช้ใบวาปกลับค่าย']];
  const acList = () => Array.isArray(cfg.acList) ? cfg.acList : [];
  const acWant = () => { const L = acList(), o = {}; for (const [k] of AC_SW) o[k] = L.includes(k); o.loot = cfg.acLoot !== 'off'; if (o.loot) o.lootWhen = cfg.acLoot === 'near' ? 'near' : 'fight'; o.hpPot = [0, 0.3, 0.5, 0.7].includes(+cfg.acHp) ? +cfg.acHp : 0.3; o.spPot = [0, 0.2, 0.4].includes(+cfg.acSp) ? +cfg.acSp : 0.2; return o; };
  const acApply = () => { const A = window.NC && NC.Auto, g = GM(); if (!A || !A.set || !g || !g.player || inLobby()) return false;
    const W = acWant(), ch = Object.keys(W).filter(k => typeof A.set[k] === typeof W[k] && A.set[k] !== W[k]);
    if (!cfg.acPrev) { const p = {}; for (const k of [...Object.keys(W), 'lootWhen']) if (A.set[k] !== undefined) p[k] = A.set[k]; if (Array.isArray(A.set.off)) p.off = A.set.off.slice(); cfg.acPrev = p; save(); }   // จำค่าเดิมของเกมไว้คืนตอนปิดสวิตช์หลัก
    if (ch.length) { for (const k of ch) A.set[k] = W[k]; try { if (A.saveSet) A.saveSet(); } catch (e) { } const L = acList(); log('⚔️ ตั้งค่าออโต้ในเกม: เปิด ' + (AC_SW.filter(x => L.includes(x[0])).map(x => x[1]).join(', ') || 'ไม่มี') + ' · ที่เหลือปิด (ปรับ ' + ch.length + ' ค่า)'); }
    return true; };
  const acMobs = () => { try { const A = window.NC && NC.Auto, g = GM(); if (!A || typeof A.press !== 'function' || !A.set || !Array.isArray(A.set.off) || !g || !g.player || gameMap() === cfg.campMap) return;
      const n = A.set.off.length; A.press(g, { all: 'off' }); if (A.set.off.length !== n) { try { if (A.saveSet) A.saveSet(); } catch (e) { } log('⚔️ เอาติ๊กมอนออกแล้ว ' + (A.set.off.length - n) + ' ชนิด'); } } catch (e) { } };
  const acRestore = () => { const p = cfg.acPrev, A = window.NC && NC.Auto; if (!p || !A || !A.set) return; for (const k of Object.keys(p)) A.set[k] = Array.isArray(p[k]) ? p[k].slice() : p[k]; try { if (A.saveSet) A.saveSet(); } catch (e) { } cfg.acPrev = null; save(); log('⚔️ เลิกคุมค่าออโต้ → คืนค่าเดิมของเกม'); };
  // จุดเดียวที่ทุกส่วนของบอทเรียกตอนเปิด/เฝ้าออโต้ (เดิมเรียก pickAllMobs ตรงๆ)
  const autoCfg = async openIt => { if (!cfg.acOn) { if (cfg.pickAllMobs) await pickAllMobs(openIt); return; } acApply(); if (cfg.acMob === 'none') acMobs(); else await pickAllMobs(openIt); };
  // กดเปลี่ยนในแผง → มีผลทันทีถ้าอยู่ในเกม
  const acNow = () => { try { if (!cfg.acOn) { acRestore(); return; } if (acApply() && gameMap() !== cfg.campMap) { if (cfg.acMob === 'none') acMobs(); else pickAllMobs(false); } } catch (e) { } };
  // ข้อความแจ้งเตือนกลางจอตอนกดออโต้ในค่าย (ไม่นับข้อความในหน้าต่างต่างๆ)
  const toastCamp = () => [...document.querySelectorAll('body *')].some(e => e.children.length === 0 && !e.closest('.win') && !e.closest('#ncbot,#ncbot-side') && /ทำสวนด้วยมือได้ตามเดิม/.test(e.textContent || ''));
  const autoDiag = () => [...document.querySelectorAll('button')].filter(x => /AUTO/i.test(txt(x))).map(x => txt(x).replace(/\s+/g, ' ') + '[' + (x.className || '') + ']').join(' | ');
  // กด Z ทีละครั้ง แล้วรอให้สถานะเปลี่ยนก่อน (Z เป็นปุ่มสลับ กดซ้ำถี่ๆ จะปิดออโต้เอง)
  // ชื่อแมพที่มุมขวาบนของเกม (มินิแมพ) ถ้าเป็นค่าย = ยังอยู่ค่าย ห้ามกดออโต้ (ในค่ายออโต้จะไปทำอาชีพเสริม/รับเควสตัดไม้แทน)
  const hudMap = () => { const sh = [...document.querySelectorAll('.sh')].find(x => x.querySelector(':scope > .chb')); const e = sh && sh.querySelector(':scope > .th'); return e && e.getClientRects().length ? (e.textContent || '').trim() : ''; };   // ชื่อแมพ = .th คู่กับป้ายช่อง (CH) ไม่ใช่ชื่ออาชีพ
  const isCampName = n => /^(ลานกองไฟ|ค่ายกลางป่า)$/.test(n);
  // true = ยังอยู่ค่าย / ยังโหลดแมพไม่เสร็จ (ห้ามกดออโต้)
  const inCampHud = () => { const gm = gameMap(); if (gm) return gm === cfg.campMap; const n = hudMap(); if (n) return isCampName(n); return [...document.querySelectorAll('body *')].some(e => e.children.length === 0 && !e.closest('.win') && !e.closest('#ncbot,#ncbot-side') && isCampName((e.textContent || '').trim()) && e.getClientRects().length > 0 && (() => { const r = e.getBoundingClientRect(); return r.top < 110 && r.left > innerWidth - 320; })()); };
  const quickAuto = async ms => {
    const t0 = Date.now(); let tries = 0, lastPress = 0, picked = false;
    while (Date.now() - t0 < ms) {
      const st = readState();
      if (st.dead) { log('ตายระหว่างรอเปิดออโต้ → ไปจัดการตายทันที'); return false; }   // ไม่รอจนหมดเวลา
      if (st.auto) { await sleep(700); if (!readState().auto) continue; }   // ยืนยันว่า ON ค้างจริง ไม่ใช่ค่าเก่าก่อนเกมปิด
      if (st.auto) { if (!picked) { picked = true; await autoCfg(true); }   // กดออโต้ให้ติดก่อน แล้วค่อยติ๊กมอน (กันโดนตีตายระหว่างรอ)
        log('ออโต้ ON (' + ((Date.now() - t0) / 1000).toFixed(1) + ' วิ)'); return true; }
      if (tries > 0 && toastCamp()) { S.campHold = Date.now(); if (!S.campSince) S.campSince = Date.now(); log('อยู่ในค่าย: ออโต้ล่ามอนใช้ไม่ได้ที่นี่ ข้ามไปก่อน'); return false; }
      if (!st.dead && tries < 4 && Date.now() - lastPress > 2500) {
        let okPress = gameMap() ? gameMap() !== cfg.campMap : (!!hudMap() && !inCampHud());                       // อ่านชื่อแมพได้ และไม่ใช่ค่าย
        if (!okPress && !hudMap() && !inCampHud() && Date.now() - t0 > 3000) { const h = await here(); okPress = !!h && h !== cfg.campMap; }   // อ่านชื่อไม่ได้ → ยืนยันจากหน้าต่างแผนที่
        if (!okPress && Date.now() - (S.noPressLog || 0) > 4000) { S.noPressLog = Date.now(); log('ยังไม่กดออโต้ (รอ ' + ((Date.now() - t0) / 1000).toFixed(0) + ' วิ): แมพบนจอ=' + (hudMap() || 'อ่านไม่ได้') + (inCampHud() ? ' [ค่าย/ยังโหลด]' : '')); }
        if (okPress) {
          const ab = document.querySelector('button[data-a="autoT"]');
          if (tries >= 1 && ab) { fire(ab); log('กดปุ่ม AUTO บนจอ (Z ไม่ติด)'); } else key('z', 'KeyZ');   // ครั้งแรกกด Z ถ้าไม่ติดใช้คลิกปุ่มแทน
          tries++; lastPress = Date.now();
        }
      }
      await sleep(100);
    }
    if (inCampHud()) { S.campHold = Date.now(); if (!S.campSince) S.campSince = Date.now(); log('ยังอยู่ค่าย → ไม่กดออโต้ (รอไปถึงแมพฟาร์มก่อน)'); return false; }
    log('เปิดออโต้ไม่สำเร็จ · ปุ่ม: ' + (autoDiag() || 'ไม่เจอปุ่ม AUTO'));
    return false;
  };
  // วาร์ปด้วยคำสั่งของเกมโดยตรง (NC.Econ.warp = ปุ่มวาร์ปในแผนที่) ไม่ต้องเปิดหน้าต่าง · ใช้ไม่ได้ค่อยกดผ่านแผนที่
  const afterArrive = async (id, noAuto) => {
    if (id === cfg.campMap || id === 'camp') { await sleep(300); await closeAll(); await dismissStory(); return true; }
    log('ถึงแมพแล้ว: ' + (mapNameOf(id) || hudMap()));
    if (readState().dead) { log('ตายระหว่างวาร์ป'); return false; }
    await waitFor(() => !readState().auto, 1500, 50);   // เกมปิดออโต้หลังย้ายแมพเล็กน้อย → รอให้ปิดก่อน แล้วค่อยกดเปิด
    await closeAll(); await dismissStory(); if (!noAuto) await quickAuto(20000); return true;
  };
  const warp = async (id, noAuto) => {
    S.warpWhy = '';
    if (gameMap() === id) return true;
    // v1.48.148: เช็กเงินก่อนวาร์ปทุกจุด — เงินไม่พอค่าวาร์ป → ไม่ลอง คืน false ทันที (ผู้เรียกจะเปลี่ยนไปเดินเอง ถ้าเปิด "เดินไปเอง") · ไม่รู้ค่าวาร์ป/อ่านเงินไม่ได้ = ลองตามเดิม
    try { const fee0 = warpFee(id), gold0 = readState().gold; if (fee0 != null && gold0 != null && gold0 < fee0) { S.warpWhy = 'money'; log('วาร์ปไป ' + (mapNameOf(id) || id) + ' ไม่ได้: เงิน ' + gold0.toLocaleString() + ' ไม่พอค่าวาร์ป ' + fee0.toLocaleString() + ' → ข้ามการวาร์ป (เดินแทน ถ้าเปิดเดินไว้)'); return false; } } catch (e) { }
    const E = window.NC && NC.Econ, g = GM();
    if (E && E.warp && g) {
      const vis = visitedMaps();
      if (vis && id !== 'camp' && id !== cfg.campMap && !vis[id]) { S.warpWhy = 'nobtn'; log('วาร์ปไป ' + (mapNameOf(id) || id) + ' ไม่ได้ (ยังไม่เคยไป)'); return false; }
      if (readState().dead) return false;
      await closeAll(); const c0 = readState().gold;
      for (let i = 0; i < 3; i++) {
        let a = null; try { a = E.warp(g, id, { auto: true }); } catch (e) {}
        if (!a) { if (gameMap() === id) break; await sleep(1600); continue; }   // เกมกันกดถี่ 1.5 วิ / เหรียญไม่พอ → รอแล้วลองใหม่
        if (await waitFor(() => gameMap() === id || readState().dead, 8000, 60)) break;
      }
      if (gameMap() === id) { await noteWarpFee(c0); return await afterArrive(id, noAuto); }
      if (readState().dead) return false;
      log('วาร์ป (คำสั่งเกม) ไป ' + (mapNameOf(id) || id) + ' ไม่ติด → ลองกดผ่านแผนที่');
    }
    const c1 = readState().gold, okU = await warpUI(id, noAuto); if (okU) await noteWarpFee(c1); return okU;
  };
  const noteWarpFee = async c0 => {   // ค่าวาร์ป = เหรียญที่ลดลงหลังวาร์ป (เก็บแยกในสถิติ)
    if (c0 == null || !S.st) return; await waitFor(() => (readState().gold || c0) < c0, 1200, 100);
    const c1 = readState().gold; if (c1 != null && c1 < c0) { S.st.warp = (S.st.warp || 0) + (c0 - c1); S.st.warpN = (S.st.warpN || 0) + 1; }
  };
  const warpUI = async (id, noAuto) => {
    await closeAll();
    if (!(await openMap())) return false;
    const hp = mapWin() && mapWin().querySelector('.mw-pin[data-map="' + id + '"]');
    if (gameMap() === id || (hp && hp.classList.contains('here'))) { await closeAll(); return true; }
    S.warpWhy = '';
    if (!(await selectPin(id))) { await closeAll(); S.warpWhy = 'nopin'; log('วาร์ป: เลือกแมพ ' + (mapNameOf(id) || id) + ' บนแผนที่ไม่ได้'); return false; }
    const w = await waitFor(() => btn(mapWin(), /^วาร์ป/), 3000);
    if (!w) {
      await closeAll();
      if (id === cfg.campMap) { log('ไม่มีปุ่มวาร์ปไปค่าย (น่าจะอยู่ค่ายอยู่แล้ว) ทำต่อ'); return true; }
      S.warpWhy = 'nobtn'; log('วาร์ปไป ' + (mapNameOf(id) || id) + ' ไม่ได้ (ไม่มีปุ่มวาร์ป = ยังไม่เคยไป)'); return false;
    }
    const h0 = hudMap(); fire(w);
    if (id === cfg.campMap || (noAuto && id === 'camp')) { await sleep(2500); await closeAll(); await dismissStory(); return true; }
    // ไปแมพฟาร์ม: รีบเปิดออโต้ทันทีที่โหลดเสร็จ ก่อนมอนมาตี
    const arrived = await waitFor(() => { if (readState().dead) return true; const gm = gameMap(); if (gm) return gm === id; const h = hudMap(); return h && h !== h0; }, 10000, 60);   // ยืนยันจาก mapId ของเกม   // รอให้ชื่อแมพบนจอเปลี่ยนก่อน (เกมจะปิดออโต้ตอนถึงแมพใหม่ ถ้าเช็กเร็วไปจะเห็นออโต้ค้างเป็น ON จากที่เดิม)
    if (!arrived) S.warpWhy = 'noarrive';
    if (!arrived) { log('กดวาร์ปแล้วแต่ไม่ได้ย้ายแมพ (ยังอยู่ ' + (hudMap() || '?') + ') → ถือว่าวาร์ปไม่สำเร็จ'); await closeAll(); return false; }   // ไม่วนกดซ้ำ ให้ตัวเรียกตัดสินใจ (เดิน/ข้าม)
    log('ถึงแมพแล้ว: ' + hudMap());
    if (readState().dead) { log('ตายระหว่างวาร์ป'); return false; }
    await waitFor(() => !readState().auto, 1500, 50);   // เกมปิดออโต้หลัง mapId เปลี่ยนเล็กน้อย (วัดได้ ~0.4 วิ) → รอให้ปิดก่อน แล้วค่อยกดเปิด
    await closeAll(); await dismissStory(); if (!noAuto) await quickAuto(20000); return true;
  };
  const dismissStory = async () => {
    if (!cfg.skipNpc) return;
    for (let i = 0; i < 4; i++) {
      const b = btn(document, /^เยี่ยม! ไปต่อ|^ต่อไป$|^จบ$/);
      if (!b) break; fire(b); await sleep(300);
    }
  };

  // ---------- camp tasks ----------
  const brewOne = async (nameRe, target, getCount) => {
    let last = -1;
    for (let i = 0; i < 12; i++) {
      const c = getCount(); if (c == null || c >= target || c === last) return;
      last = c;
      const w = winBy(/งานฝีมือ/); const it = w && [...w.querySelectorAll('.it')].find(e => nameRe.test(txt(e)));
      if (!it) { log('ต้มยา: ไม่เจอสูตร ' + nameRe.source); return; }
      if (i === 0) {   // คุ้มไหม: เกมบอกว่าถูกกว่าซื้อกี่เหรียญ (ต่อ 10 ขวด) เทียบกับราคาขายวัสดุที่ต้องใช้ ถ้าขายวัสดุได้มากกว่า → ข้ามต้ม ให้ร้านเติมแทน
        const t = (it.textContent || '').replace(/\s+/g, ' '), save = (t.match(/ถูกกว่าซื้อ\s*([\d,.]+)/) || [])[1], nMat = +((t.match(/วัสดุมอน\s*(\d+)/) || [])[1] || 0);
        const img = it.querySelector('img[title]'), mat = img && img.getAttribute('title'), gp = mat ? matPriceGame(mat) : null, price = gp != null ? gp : (mat && cfg.matPrice ? cfg.matPrice[mat] : null);
        if (!save) { log('ต้มยา: ' + nameRe.source.replace(/[\^\\]|×|\s/g, '') + ' ไม่ถูกกว่าซื้อ → ข้าม (ให้ร้านเติมแทน)'); return; }
        if (price != null && nMat && nMat * price >= num(save)) { log('ต้มยา: ข้าม · วัสดุ ' + mat + ' ' + nMat + ' ชิ้น ขายได้ ' + (nMat * price).toFixed(1) + ' ≥ ประหยัด ' + save + ' ต่อ 10 ขวด → ขายวัสดุแล้วซื้อยาคุ้มกว่า'); return; }
      }
      const need = target - c; const opts = [...it.querySelectorAll('span')].map(x => ({ x, n: +(txt(x).match(/^ต้ม (\d+)$/) || [])[1] })).filter(o => o.n).sort((a, b) => b.n - a.n);
      const pick = opts.find(o => o.n <= need) || opts[opts.length - 1]; if (!pick) return;
      fire(pick.x); await waitFor(() => getCount() !== c, 4000, 100); await sleep(100);
    }
  };
  // งานฝีมือ (ต้มยา) ทำได้เมื่อพ้นการต่อสู้ 8 วิ · อ่านเวลาที่เหลือจากเกม (NC.CraftGo.state) แล้วรอให้ครบก่อน
  const waitQuiet = async (what) => {
    const CG = window.NC && NC.CraftGo; if (!CG || !CG.state) return true;
    const t0 = Date.now(); let said = false;
    while (Date.now() - t0 < 20000) {
      let st = null; try { st = CG.state(GM()); } catch (e) { return true; }
      if (!st || st.ok) { if (said) log(what + ': พ้นการต่อสู้แล้ว → เริ่ม'); S.status = 'ค่าย · ' + what; ui(); return true; }
      if (st.code !== 'fight') { log(what + ': ทำไม่ได้ตอนนี้ (' + (st.why || st.code) + ')'); return false; }
      if (!said) { said = true; log(what + ': กำลังต่อสู้ · รออีก ' + (st.left || '?') + ' วิ'); }
      S.status = 'ค่าย · ' + what + ' · รอพ้นการต่อสู้ ' + (st.left || '') + ' วิ'; ui(); await sleep(500);
    }
    log(what + ': ยังโดนตีอยู่ (เกิน 20 วิ) → ข้ามรอบนี้'); return false;
  };
  // ต้มยาตรง: สั่งคำสั่งเกม NC.Brew.brew(game, สูตร, ล็อต) ตัวเดียวกับที่ปุ่มในหน้างานฝีมือเรียก (ไม่เปิดหน้าต่าง) · ไม่ได้ผล → ถอยไปกดปุ่มแบบเดิม
  const brewDirect = async (color, size, target, getCount) => {
    const B = window.NC && NC.Brew, g = GM(); if (!B || !B.plan || !B.brew || !g) return 'ui';
    const sz = { 'เล็ก': 's', 'กลาง': 'm', 'ใหญ่': 'l' }[size] || size, rid = color + (sz && sz !== 's' ? '_' + sz : ''), R = (B.RECIPES || []).find(x => x.id === rid); if (!R) return 'ui';
    const per = (B.batchOf ? B.batchOf(R) : B.BATCH) || 10; let first = true;
    for (let i = 0; i < 12; i++) {
      const c = (() => { try { return NC.POT.count(GM().player, color); } catch (e) { return getCount(); } })(); if (c == null || c >= target) return 'ok';
      const p = GM().player, P1 = B.plan(p, rid, 1); if (!P1) return 'ui';
      if (!P1.ok) { log('ต้มยา' + (color === 'red' ? 'แดง' : 'ฟ้า') + ': ' + (P1.short > 0 ? 'วัสดุมอนไม่พอ (ขาด ' + P1.short + ')' : 'เหรียญไม่พอ') + ' → ข้าม'); return 'ok'; }
      if (first) { first = false; if (!(P1.save > 0)) { log('ต้มยา' + (color === 'red' ? 'แดง' : 'ฟ้า') + ': ไม่ถูกกว่าซื้อ (ขายวัสดุแล้วซื้อยาคุ้มกว่า) → ข้าม ให้ร้านเติมแทน'); return 'ok'; } }
      let n = Math.max(1, Math.floor((target - c) / per)); while (n > 1 && !(B.plan(p, rid, n) || {}).ok) n--;
      const gc = () => { try { return NC.POT.count(GM().player, color); } catch (e) { return getCount(); } }, g0 = gc();   // นับจากข้อมูลตัวละครตรงๆ (ไม่พึ่งแถบยา ซึ่งอ่านเป็น 0 ได้ตอนเพิ่งเกิด)
      let r = false; try { r = B.brew(GM(), rid, n); } catch (e) { log('ต้มยาตรง: error ' + (e && e.message)); return 'ui'; }
      if (r && typeof r.then === 'function') { try { r = await r; } catch (e) { log('ต้มยาตรง: error ' + (e && e.message)); return 'ui'; } }
      const okC = await waitFor(() => gc() !== g0, 6000, 100);
      if (!okC) { log('ต้มยาตรง: สั่ง ' + rid + ' ×' + n + ' แล้วยาไม่เพิ่ม (คืนค่า ' + String(r) + ' · ยา ' + g0 + ' → ' + gc() + ' · เหรียญ ' + GM().player.coins + ')'); return 'ui'; }
      await sleep(100);
    }
    return 'ok';
  };
  const doBrew = async () => {
    if (!cfg.brew) return;
    let s0 = readState();
    const pc = c => { try { return NC.POT.count(GM().player, c); } catch (e) { return null; } }, rr = pc('red') != null ? pc('red') : s0.red, bb = pc('blue') != null ? pc('blue') : s0.blue;
    const nR = rr != null && rr < cfg.redTarget, nB = bb != null && bb < cfg.blueTarget;
    if (!nR && !nB) return;
    if (!(await waitQuiet('ต้มยา'))) return;
    let ok = true;
    if (nR && nB) {   // v1.48.151: ต้มสลับสีทีละล็อต (สีที่มีน้อยกว่าก่อน) — เดิมต้มแดงจนถึงเป้า/วัสดุหมดก่อน ฟ้าเลยไม่ได้วัสดุ (แดง 13 ฟ้า 0) · วัสดุขยะใช้ร่วมกันทั้งสองสูตร
      const J = [{ k: 'red', size: potSz('red'), target: cfg.redTarget, get: () => readState().red }, { k: 'blue', size: potSz('blue'), target: cfg.blueTarget, get: () => readState().blue }];
      const cnt = j => { try { return NC.POT.count(GM().player, j.k); } catch (e) { return j.get() || 0; } };
      for (let round = 0; round < 300 && J.some(j => !j.done) && ok; round++) {
        const j = J.filter(x => !x.done).sort((a, b) => cnt(a) - cnt(b))[0], c0 = cnt(j), o = J.find(x => x !== j), tg = Math.max(c0 + 1, Math.min(j.target, cnt(o)));
        const r = await brewDirect(j.k, j.size, tg, j.get);   // ไล่ให้เท่าอีกสีก่อน (ต่างกันมากต้มทีเดียว) · เท่ากันแล้วต้มสลับทีละล็อต
        if (r !== 'ok') { ok = false; break; }
        const c1 = cnt(j); if (c1 <= c0 || c1 >= j.target) j.done = true;   // ต้มไม่ได้เพิ่ม (วัสดุหมด/ไม่คุ้ม) หรือถึงเป้า → เลิกสีนี้
      }
    } else {
      if (nR) ok = (await brewDirect('red', potSz('red'), cfg.redTarget, () => readState().red)) === 'ok' && ok;
      if (nB) ok = (await brewDirect('blue', potSz('blue'), cfg.blueTarget, () => readState().blue)) === 'ok' && ok;
    }
    if (ok) { log('ต้มยา: แดง ' + readState().red + ' ฟ้า ' + readState().blue); return; }
    log('ต้มยาตรงไม่สำเร็จ → ลองแบบกดปุ่มในหน้างานฝีมือ'); await doBrewUI();
  };
  const doBrewUI = async () => {
    if (!cfg.brew) return;
    let s = readState();
    const needR = s.red != null && s.red < cfg.redTarget, needB = s.blue != null && s.blue < cfg.blueTarget;
    if ((needR || needB) && !(await waitQuiet('ต้มยา'))) return;
    if (!needR && !needB) return;
    await closeAll(); key('y', 'KeyY'); if (!(await waitFor(() => winBy(/งานฝีมือ/), 4000))) { log('ต้มยา: เปิดหน้างานฝีมือไม่ได้'); return; }
    const tb = btn(winBy(/งานฝีมือ/), /^ต้มยา/); if (tb) { fire(tb); await waitFor(() => { const w = winBy(/งานฝีมือ/); return w && w.querySelector('.it'); }, 2500, 80); }
    if (needR) await brewOne(new RegExp('^ยาแดง' + potSz('red') + ' ×'), cfg.redTarget, () => readState().red);
    if (needB) await brewOne(new RegExp('^ยาฟ้า' + potSz('blue') + ' ×'), cfg.blueTarget, () => readState().blue);
    log('ต้มยา: แดง ' + readState().red + ' ฟ้า ' + readState().blue); await closeAll();
  };
  const openCraftPage = async name => {
    await closeAll(); key('y', 'KeyY'); if (!(await waitFor(() => winBy(/งานฝีมือ/), 4000))) return null;
    let nv = btn(document, new RegExp('^' + name + '$'));
    if (!nv) { const o = document.querySelector('button[aria-label="หน้าอื่นของงานฝีมือ"]'); fire(o); nv = await waitFor(() => [...document.querySelectorAll('button.nv')].find(b => txt(b) === name), 2000, 80); }
    if (!nv) return null; fire(nv); await sleep(350); return winBy(/งานฝีมือ/);
  };
  const durNow = () => { try { const D = window.NC && NC.DurUI; if (!D || !D.rows) return null; const rows = D.rows(); if (!Array.isArray(rows)) return null; const ws = rows.filter(r => r.slot); return ws.length ? Math.min(...ws.map(r => r.pct)) : 100; } catch (e) { return null; } };   // ความทนของของที่ใส่อยู่ จากข้อมูลเกม
  const matPriceGame = name => { try { const M = NC.MATERIALS, p = GM() && GM().player; if (!M || !NC.Econ || !NC.Econ.priceOf) return null; const id = Object.keys(M).find(k => M[k] && M[k].name === name); if (!id) return null; const v = NC.Econ.priceOf(id, p); return v > 0 ? v : null; } catch (e) { return null; } };   // ราคาขายวัสดุจากเกม
  const readDur = async () => {
    const w = await openCraftPage('ซ่อมของ'); if (!w) return null;
    const ps = [...txt(w).matchAll(/(\d+)%/g)].map(m => +m[1]);
    S.dur = ps.length ? Math.min(...ps) : 100; S.lastDur = Date.now(); return { w, d: S.dur };
  };

  // ===== สกิล: เน้นสกิลที่แรงที่สุด (อ่านตัวเลขจากหน้าต่างสกิลของเกม) =====
  // คะแนน = ดาเมจ% × จำนวนครั้งที่โดน × ตีหลายตัว ÷ รอบเวลา (max(ร่าย+ดีเลย์, คูลดาวน์))
  const skillScore = (desc, hdr) => {
    if (!desc) return 0;
    let pct = 0; for (const m of desc.matchAll(/([\d.]+)\s*%\s*ของ\s*M?ATK/g)) pct += +m[1];
    if (!pct) return 0;
    let hits = 1, aoe = 1;
    const ev = desc.match(/ทุก\s*([\d.]+)\s*วิ/), du = desc.match(/([\d.]+)\s*วิ[^ทุ]*ทุก/) || desc.match(/(\d+(?:\.\d+)?)\s*วิ/);
    if (ev && du && +ev[1] > 0) hits = Math.min(30, +du[1] / +ev[1]);
    const balls = desc.match(/(\d+)\s*ลูก/); if (balls) hits *= Math.min(6, +balls[1]);
    const tg = desc.match(/(\d+)\s*ตัว/); if (tg) aoe = Math.min(3, +tg[1]); else if (/เป็นวง|รอบตัว|พื้นที่|แนว|ทุกตัว/.test(desc)) aoe = 2;
    const cd = +((hdr.match(/คูลดาวน์\s*([\d.]+)/) || [])[1] || 0), ct = +((hdr.match(/ร่าย\s*([\d.]+)/) || [])[1] || 0), dl = +((hdr.match(/ดีเลย์\s*([\d.]+)/) || [])[1] || 0);
    const cyc = Math.max(0.5, ct + dl, cd);
    return pct * hits * aoe / cyc;
  };
  const skillWin = () => wins().find(w => w.getClientRects().length && /แต้มสกิลคงเหลือ/.test(w.innerText || ''));
  const openSkills = async () => { if (!skillWin()) { key('k', 'KeyK'); await waitFor(skillWin, 3000, 80); await sleep(200); } return skillWin(); };
  const readSkills = async () => {
    const w = await openSkills(); if (!w) return null;
    const out = [], tabs = [...w.querySelectorAll('button[data-tab]')].map(b => b.dataset.tab);
    for (const tb of (tabs.length ? tabs : [null])) {
      if (tb) { const b = skillWin() && skillWin().querySelector('button[data-tab="' + tb + '"]'); if (b) { fire(b); await sleep(250); } }
      const ww = skillWin(); if (!ww) break;
      const ids = [...ww.querySelectorAll('.sk[data-id]')].map(r => r.dataset.id);   // แผงวาดใหม่ทุกครั้งที่คลิก → หาแถวใหม่ทุกรอบ
      for (const id of ids) {
        const row = () => skillWin() && skillWin().querySelector('.sk[data-id="' + id + '"]'), r = row(); if (!r) continue;
        const rt = (r.innerText || '').replace(/\s+/g, ' '), lv = (rt.match(/Lv\s*(\d+)\s*\/\s*(\d+)/) || []).slice(1).map(Number);
        if (!/แอคทีฟ|ท่าใหญ่/.test(rt) || lv.length < 2) continue;
        r.click();
        const c = await waitFor(() => skillWin() && skillWin().querySelector('[data-f="card"][data-id="' + id + '"]'), 1500, 50); if (!c) continue;
        const t = (c.innerText || '').replace(/\s+/g, ' ');
        if (!/ดาเมจ/.test(t)) continue;
        const hdr = t.split('ตอนนี้')[0] || '', cur = (t.match(/ตอนนี้\s*·\s*Lv\s*\d+(.*?)เลเวลถัดไป/) || [])[1] || '', nxt = (t.match(/เลเวลถัดไป\s*·\s*Lv\s*\d+(.*?)(โบนัส|ต้องเรียน|รูนจารึก|$)/) || [])[1] || '';
        const canLearn = !!skillWin().querySelector('button[data-learn="' + id + '"]') && !/ยังเรียนไม่ได้/.test(t) && lv[0] < lv[1];
        out.push({ id, name: (rt.match(/^(?:[QERF3-6]\s+)?(.+?)\s+Lv/) || [])[1] || id, lv: lv[0], max: lv[1], now: lv[0] > 0 ? skillScore(cur, hdr) : 0, next: lv[0] < lv[1] ? skillScore(nxt, hdr) : 0, canLearn, tab: tb });
      }
    }
    return out;
  };
  // คะแนนแรงจากข้อมูลสกิลของเกมโดยตรง (สูตร mul/desc ของแต่ละสกิล) · ไม่ต้องเปิดหน้าต่างสกิล ใช้ได้ทุกคลาส
  const skScoreDef = (id, lv) => { try { const d = NC.SKILLS[id]; if (!d || !lv || typeof d.mul !== 'function' || typeof d.desc !== 'function') return 0; const m = Math.round(d.mul(lv) * 100); if (!(m > 0)) return 0; return skillScore(d.desc(lv, m), 'คูลดาวน์ ' + (+d.cd || 0) + ' ร่าย 0.8 ดีเลย์ 0.6'); } catch (e) { return 0; } };
  const skillListDef = () => {
    try { const p = GM() && GM().player; if (!p || !NC.jobSkills || !NC.SKILLS) return null; let left = 0; try { left = NC.skillLeft(p); } catch (e) {}
      return NC.jobSkills(p).filter(id => { const d = NC.SKILLS[id]; return d && (d.active || d.ult) && d.kind !== 'buff' && typeof d.mul === 'function'; }).map(id => { const d = NC.SKILLS[id], lv = skLv(id), max = d.max || 10;
        return { id, name: d.name || id, lv, max, now: skScoreDef(id, lv), next: lv < max ? skScoreDef(id, lv + 1) : 0, canLearn: left > 0 && lv < max && reqMet(id), tab: null }; }).filter(x => x.now > 0 || x.next > 0);
    } catch (e) { return null; }
  };
  const doSkills = async () => {
    if (!cfg.plan) { if (!S.noPlanSaid) { S.noPlanSaid = true; log('สกิล/สเตตัส/อาชีพ: ยังไม่ได้บันทึกแผนบิลด์ → ไม่แตะ (กด 📋 วางแผน แล้วบันทึกเพื่อให้บอทจัดการ)'); } return; }   // ไม่มีแผน = ไม่อัปสกิล ไม่จัดแถบ ไม่ลงสเตตัส ไม่เลื่อนขั้น กันมั่วตอนลืมตั้ง
    S.noPlanSaid = false; slotSeenInit();
    if (!cfg.skillBar && !cfg.skillLearn) { applyBuffs(); return; }
    if (applyPlan()) return;   // มีคำสั่งเกม → ทำทันที ไม่ต้องเปิดหน้าต่างสกิล
    const g = GM(), p = g && g.player; if (!p) return;
    let list = skillListDef(), viaWin = false; if (!list || !list.length) { list = await readSkills(); viaWin = true; } if (!list || !list.length) { if (viaWin) await closeAll(); return; }   // ปกติไม่ต้องเปิดหน้าต่างสกิล
    // 1) อัปสกิล (ถ้าเปิด): ทุกแต้มลงสกิลที่เพิ่มแรงได้มากที่สุดต่อ 1 แต้ม
    let left = 0; try { left = NC.skillLeft ? NC.skillLeft(p) : 0; } catch (e) {}
    const pick = () => list.filter(x => x.canLearn).map(x => ({ x, gain: x.next - x.now })).sort((a, b) => b.gain - a.gain)[0];
    const pk = pick(); S.skillTip = left > 0 ? 'แต้มสกิลเหลือ ' + left + (pk ? ' · แนะนำ: ' + pk.x.name + ' Lv' + (pk.x.lv + 1) : '') : '';
    if (cfg.skillLearn && left > 0 && !resetHold()) {   // ตามแผนบิลด์ก่อน · หมดแผนแล้วใช้ "แรงสุด" (ถ้าเปิดอัตโนมัติ)
      for (let i = 0; i < 40; i++) {
        try { left = NC.skillLeft(GM().player); } catch (e) { left = 0; } if (left <= 0) break;
        const nx = planNext(); let id = nx && nx.id, why = nx ? (nx.id !== nx.for ? 'ปูทาง ' + skName(nx.for) : 'ตามแผน') : '';
        if (!id && planSaving()) { log('อัปสกิล: เก็บแต้มไว้ตามแผน (💾) → ไม่ลง'); break; }
        if (!id && false) { const c = await skAuto(GM().player); if (c) { id = c.id; why = c.why; } else { const k = pick(); if (k && k.gain > 0) { id = k.x.id; why = 'แรงสุด +' + Math.round(k.gain); } } }
        if (!id) break;
        const lv0 = skLv(id); if (!(await learnOne(id))) break;
        log('อัปสกิล: ' + skName(id) + ' Lv' + lv0 + ' → ' + (lv0 + 1) + ' (' + why + ')');
        if (!nx) list = skillListDef() || list;
      }
      try { left = NC.skillLeft(GM().player); } catch (e) {} const pk2 = pick(); S.skillTip = left > 0 ? 'แต้มสกิลเหลือ ' + left + (pk2 ? ' · แนะนำ: ' + pk2.x.name + ' Lv' + (pk2.x.lv + 1) : '') : '';
      list = skillListDef() || list;
    }
    // 2) จัดแถบสกิล: ช่องที่ล็อกในแผนก่อน แล้วช่องที่เหลือใส่สกิลโจมตีที่แรงที่สุด (ไม่ยุ่งช่องบัฟ/สกิลอื่น)
    if (cfg.skillBar) {
      const KEYS = ['q', 'e', 'r', 'f', '3', '4', '5', '6'], hb = () => (GM().player.hotbar || {});
      const pbar = barOf(cfg.plan, (GM().player || {}).job), locked = KEYS.filter(k => pbar[k] && skLv(pbar[k]) > 0), lockedIds = new Set(locked.map(k => pbar[k]));
      for (const k of locked) { if (hb()[k] === pbar[k]) continue; if (await assignSlot(pbar[k], k)) log('แถบสกิล (ตามแผน): ' + skName(pbar[k]) + ' → ช่อง ' + k.toUpperCase()); }
      const free = KEYS.filter(k => !locked.includes(k));
      const atk = list.filter(x => x.lv > 0 && x.now > 0 && !lockedIds.has(x.id)).sort((a, b) => b.now - a.now), atkIds = new Set(atk.map(x => x.id));
      for (const sk of []) {   /* ไม่มีแถบอัตโนมัติ: ช่องที่ไม่ได้ตั้งในแผนปล่อยไว้ */
        const bar = hb(); if (KEYS.some(k => bar[k] === sk.id)) continue;
        let slot = free.find(k => !bar[k]);
        if (!slot) { const weak = free.filter(k => atkIds.has(bar[k])).map(k => ({ k, s: (atk.find(x => x.id === bar[k]) || {}).now || 0 })).sort((a, b) => a.s - b.s)[0]; if (weak && weak.s < sk.now) slot = weak.k; }
        if (!slot) continue;
        if (await assignSlot(sk.id, slot)) log('แถบสกิล: ใส่ ' + sk.name + ' ที่ช่อง ' + slot.toUpperCase() + ' (คะแนนแรง ' + Math.round(sk.now) + ')');
      }
      S.skillTop = atk.slice(0, 3).map(x => x.name + ' ' + Math.round(x.now)).join(' > ');
    }
    if (cfg.skillBar) applyAutoSlots();
    applyBuffs();
    if (skillWin()) await closeAll();
  };
  // ===== แผนบิลด์ (ช่วง 1): เส้นทางอาชีพ + ลำดับอัปสกิล =====
  const JOBS = () => (window.NC && NC.JOBS) || {}, SKD = () => (window.NC && NC.SKILLS) || {};
  const jobName = id => (JOBS()[id] || {}).name || id || '-';
  const skName = id => (SKD()[id] || {}).name || id;
  const skIcon = (id, sz) => { const ic = (SKD()[id] || {}).icon; if (!ic) return ''; const M = (window.NC && NC.ASSET_MANIFEST) || {}, src = (M[ic] && M[ic].src) || ('assets/' + ic + '.png'); return '<img src="' + src + '" alt="" style="width:' + (sz || 20) + 'px;height:' + (sz || 20) + 'px;object-fit:contain;vertical-align:middle;flex:none;border-radius:5px;background:#151a33">'; };   // ไอคอนสกิลจากไฟล์ของเกม
  const kidsOf = pid => Object.keys(JOBS()).filter(id => JOBS()[id].from === pid);
  const tier1s = () => Object.keys(JOBS()).filter(id => JOBS()[id].tier === 1);
  const myChain = () => { const p = GM() && GM().player, out = []; let c = p && p.job; while (c && JOBS()[c]) { if (JOBS()[c].tier >= 1) out.unshift(c); c = JOBS()[c].from; } return out; };
  const planChain = pl => { const mine = myChain(), path = (pl && pl.path) || {}, out = []; for (let t = 1; t <= 3; t++) { const j = mine[t - 1] || path[t]; if (!j) break; if (t > 1 && JOBS()[j] && JOBS()[j].from !== out[t - 2]) break; out.push(j); } return out; };
  const SIM = {};   // เลเวลจำลองสำหรับพรีวิว
  const skLv = id => { let v = 0; try { v = NC.skillLv(GM().player, id) | 0; } catch (e) {} return v + (SIM[id] || 0); };
  const reqOf = id => (SKD()[id] || {}).req || [];
  const reqMet = id => { const r = reqOf(id); if (!r.length) return true; return SKD()[id].reqAny ? r.some(([q, l]) => skLv(q) >= l) : r.every(([q, l]) => skLv(q) >= l); };
  // ตัวถัดไปตามแผน: ไล่ลำดับของคลาสที่มีแล้ว ถ้ายังไม่ปลดล็อก → ไปลงสกิลที่ต้องเรียนก่อน
  const planNext = skip => {
    const pl = cfg.plan; if (!pl || !pl.order) return null; skip = skip || new Set();
    const p0 = GM() && GM().player, have = (p0 && ((JOBS()[p0.job] || {}).tier | 0) === 0 ? [p0.job] : myChain()).concat(['_gen']);   // ขั้น 0 นักเดินทาง · _gen = สกิลทั่วไป (NC.skillJob = null)
    const need = (id, depth) => {
      if (depth > 6 || skip.has(id)) return null;
      if (reqMet(id)) return id;
      const r = reqOf(id).filter(([q, l]) => skLv(q) < l);
      const pick = SKD()[id].reqAny ? r.sort((a, b) => (skLv(b[0]) / b[1]) - (skLv(a[0]) / a[1]))[0] : r[0];
      return pick ? need(pick[0], depth + 1) : null;
    };
    for (const j of have) for (const e of (pl.order[j] || [])) {
      if (e.id === '_save') break;   // 💾 เก็บแต้มที่เหลือของช่วงคลาสนี้ไว้ใช้คลาสถัดไป
      const max = (SKD()[e.id] || {}).max || 10, to = Math.min(e.to || max, max);
      if (skLv(e.id) < to) { const id = need(e.id, 0); if (id) return { id, for: e.id, to }; }
    }
    return null;
  };
  // แผนสั่งเก็บแต้มของคลาสตอนนี้ (ลงครบทุกแถวก่อน 💾 แล้ว) → { n, next }
  // 🛡 ถึงช่วงที่ไกด์ให้รีเซ็ต แต่ยังไม่ได้รีเซ็ต → พักลงแต้มสกิล (ลงไปแล้วต้องรีเซ็ตทิ้งอยู่ดี) · สเตตัสยังลงต่อ
  const resetHold = () => false;   // (v1.39: รีเซ็ตเฉพาะช่วงฟรี ไม่ต้องพักลงแต้ม)
  const planSaving = () => { const pl = cfg.plan, p = GM() && GM().player; if (!pl || !pl.order || !p) return null; const o = pl.order[p.job] || [], i = o.findIndex(e => e.id === '_save'); if (i < 0) return null;
    for (const e of o.slice(0, i)) { const max = (SKD()[e.id] || {}).max || 10; if (skLv(e.id) < Math.min(e.to || max, max)) return null; } const ch = planChain(pl); return { n: o[i].n || 0, next: ch[ch.indexOf(p.job) + 1] || null }; };
  const planLine = () => {
    const pl = cfg.plan; if (!pl || !pl.path) return '';
    const ch = planChain(pl), p = GM() && GM().player, J = p && JOBS()[p.job];
    let s = '📋 แผน: ' + ch.slice(1).map(jobName).join(' → ');
    if (Array.isArray(pl.phases) && pl.phases.length && p) { const k = phaseNow(pl, p), nPh = pl.phases.filter(x => x.type !== 'reset').length, kN = pl.phases.slice(0, k + 1).filter(x => x.type !== 'reset').length, mj = +((J || {}).maxJob) || 50, jl = +p.jobLv || 0, pc = Math.max(0, Math.min(100, jl / mj * 100));
      if (k >= 0) { const ph = pl.phases[k], nx = pl.phases.slice(k + 1).find(x => x.type === 'path' && x.job !== p.job), todo = [], bot = [];
        s += '<br><b style="color:#5ed39a">📖 ไกด์' + (pl.bname ? ' ' + pl.bname : '') + ' · ' + (ph.type === 'farm' ? 'ฟาร์มไว' : 'ปูทาง') + ' ' + kN + '/' + nPh + ' ' + jobName(p.job) + '</b> <span style="color:#9aa3d1">Job ' + jl + '/' + mj + '</span>' +
          '<br><span style="display:inline-block;width:160px;height:6px;border-radius:3px;background:#2a2f4f;overflow:hidden;vertical-align:middle"><i style="display:block;height:100%;width:' + pc.toFixed(0) + '%;background:#5ed39a"></i></span>';
        if (pl.resetWant && !cfg.autoReset) todo.push('🔁 รีเซ็ตสกิลฟรีที่ลุงโกโก้ (ก่อนเลย Lv40)'); if (pl.runeTodo && Date.now() - pl.runeTodo < 1800e3) todo.push('💎 ใส่รูนคืนในสกิล (ถ้ามี)'); if (pl.missed) todo.push('⚠ เลย Lv40 ก่อนรีเซ็ต → ปูทางต่อจากสกิลเดิม');
        { const wt = wtOf((p.equip || {}).weapon); if (ph.wt && wt !== ph.wt) todo.push('⚔ เปลี่ยนเป็น' + (WT_TH[ph.wt] || ph.wt)); if (ph.sh && !(p.equip || {}).shield) todo.push('🛡 ใส่โล่'); }
        { const pr = promoteNext(); if (pr && pr.ready && !cfg.autoPromote) todo.push('⭐ เลื่อนขั้นเป็น' + jobName(pr.id)); }
        const n2 = planNext(); if (pl.resetWant && cfg.autoReset) bot.push('🔁 รีเซ็ตฟรีที่ลุงโกโก้' + (pl.resetWant.kind === 'path' ? ' (Lv39 → เริ่มปูทาง)' : ' (จัดฟาร์มไวใหม่ +' + Math.round((pl.resetWant.gain || 0) * 100) + '%)')); if (n2) bot.push('ลงแต้ม ' + skName(n2.id) + ' Lv' + (skLv(n2.id) + 1)); bot.push('แถบ/บัฟตามช่วงนี้'); if (ph.type === 'farm' && !pl.pathOn) bot.push('Lv' + FREE_LV + ' รีเซ็ตแล้วเริ่มปูทาง'); else if (nx) bot.push('เข้า' + jobName(nx.job) + ' → สลับแผนเอง');
        s += '<br><span style="color:' + (todo.length ? '#ffd27a' : '#9aa3d1') + '">ต้องทำ (คุณ): ' + (todo.length ? todo.join(' · ') : '— ไม่มี') + '</span><br><span style="color:#9aa3d1">บอททำต่อ: ' + bot.join(' · ') + '</span>'; } }
    { let left = 0; try { left = NC.skillLeft(p) | 0; } catch (e) { } const sv = planSaving(); if (!planNext() && left > 0 && sv) s += '<br><span style="color:#ffd873">💾 เก็บแต้มไว้ ' + left + ' ตามแผน → ใช้ตอนเป็น' + (sv.next ? jobName(sv.next) : 'คลาสถัดไป') + '</span>'; else if (!planNext() && left > 0 && pl.auto === false) { const phx = Array.isArray(pl.phases) && p ? pl.phases[phaseNow(pl, p)] : null; s += phx && phx.type === 'path' && phx.saved ? '<br><span style="color:#ffd873">💾 เก็บแต้มไว้ ' + left + ' ตามไกด์ → ลงตอนเข้าคลาสถัดไป</span>' : '<br><span style="color:#ffd27a">⚠ แต้มสกิลค้าง ' + left + ' · แผนหมดแล้ว → กด ✨ ในหน้าวางแผน</span>'; } }
    { const G = pl.guide; if (G && G.pending && p) s += '<br><span style="color:' + (p.lv >= G.resetLv ? '#ffd27a' : '#9aa3d1') + '">📖 ' + (p.lv >= G.resetLv ? 'ถึงจุดรีเซ็ตแล้ว · ไปรีเซ็ตสกิลในเกม (ฟรีถึง Lv40) → บอทเปลี่ยนเป็นแผนปลายทางให้' : 'ไกด์: ช่วงฟาร์มไว · รีเซ็ตสกิลตอน Lv' + G.resetLv) + '</span>'; }
    { let fr = false; try { fr = !!(p && NC.skillResetCoinPrice && +NC.skillResetCoinPrice(p) === 0); } catch (e) { } if (p && fr && p.lv >= 36 && p.lv <= 40) s += '<br><span style="color:#ffd27a">⏳ ใกล้หมดช่วงรีเซ็ตสกิลฟรี (Lv' + p.lv + '/40) · เช็ก 🔁 ในหน้าวางแผน</span>'; }
    { const wt = p && wtOf((p.equip || {}).weapon), want = pl.wplan && Object.keys(pl.wplan).length ? (p && pl.wplan[p.job]) : pl.wtype;   /* แผนที่กำหนดอาวุธแยกคลาส: เตือนเฉพาะคลาสที่กำหนด (นักเดินทางไม่เตือน) */ if (want && wt && wt !== want && !(pl.phases && pl.phases.length)) s += '<br><span style="color:#ffd27a">⚠ แผนช่วงนี้ใช้' + (WT_TH[want] || want) + ' · ตอนนี้ถือ' + (WT_TH[wt] || wt) + (() => { const b = wpnPick(want, +p.lv || 1); return b ? ' · แนะนำ ' + itName(b.id) + ' (Lv' + b.lv + ')' : ''; })() + '</span>'; }
    const nx = pl.resetWait ? null : planNext(); if (nx && !(pl.phases && pl.phases.length)) s += '<br><span style="color:#9aa3d1">ถัดไป: ' + skName(nx.id) + ' Lv' + (skLv(nx.id) + 1) + (nx.id !== nx.for ? ' (ปูทาง ' + skName(nx.for) + ')' : '') + '</span>';
    { const pr = promoteNext(); if (pr && pr.ready) s += '<br><span style="color:#e8b64a">⭐ เลื่อนขั้นได้ → ' + jobName(pr.id) + (cfg.autoPromote ? ' (บอทเลื่อนให้)' : ' (เปิด "เลื่อนขั้นเอง" ในหน้าวางแผน)') + '</span>'; else if (pr) s += '<br><span style="color:#9aa3d1">คลาสถัดไป: ' + jobName(pr.id) + ' ที่ ' + pr.need + '</span>'; else if (p && J && (J.tier || 0) < 3) s += '<br><span style="color:#9aa3d1">ยังไม่ได้เลือกคลาสถัดไปในแผน</span>'; }
    return s;
  };
  // ---- หน้าต่างวางแผน (ซ้อนบนเกม) ----
  let PW = null, PD = null, ptab = null, PICK = null, PCODE = false, PCODEMSG = '';
  /* เลเวลสกิลในบิลด์จำลอง: ที่เรียนจริงแล้ว + แผนของคลาสก่อนหน้า (+ คลาสนี้ ถ้า own) → ใช้โชว์ Lv, ล็อกเงื่อนไข "ต้องเรียนก่อน" แบบเกม */
  const simLvOf = (id, tab, own) => { let v = Math.max(skLv(id), +((SKD()[id] || {}).free) || 0); const ch = planChain(PD), ix = ch.indexOf(tab), js = ix >= 0 ? ch.slice(0, own ? ix + 1 : ix) : (own ? [tab] : []);
    for (const j of js) for (const e of (PD.order[j] || [])) if (e.id === id) v = Math.max(v, e.to || 0); return v; };
  const reqLack = (id, lv) => { const d = SKD()[id] || {}, r = d.req || []; if (!r.length) return []; const bad = r.filter(([q, l]) => lv(q) < l); return d.reqAny ? (bad.length < r.length ? [] : bad) : bad; };
  const orderBad = (list, tab) => { const acc = {}, lv = q => Math.max(simLvOf(q, tab, false), acc[q] || 0); for (const e of list) { if (reqLack(e.id, lv).length) return e.id; acc[e.id] = Math.max(acc[e.id] || 0, e.to || 0); } return null; };
  /* แต้มสกิลของคลาสนี้ที่แผนใช้ไปแล้ว / มีให้ใช้ (นับเหมือนตอนลงแต้มจริง: allocOrder) */
  const ordPts = (list, tab) => { try { const p = GM().player, sn = makeSnap(p, null), pr = priorAdd(sn, PD, tab); if (pr.err) return null; const a = Object.assign({}, pr.add); return { used: allocOrder(sn, list, 1e9, a), pts: jobPts(sn, tab) }; } catch (e) { return null; } };
  /* เพิ่มสกิลเข้าลำดับของแท็บนี้ (กดหรือลากมาวาง · pos = ตำแหน่งที่แทรก ไม่ใส่ = ต่อท้าย) · ตรวจกติกาเกมครบ: ต้องเรียนก่อน · เต็ม Lv · แต้ม */
  const planAddSkill = (add, pos, tab) => { if (!PD) return false; const T = tab || ptab, L = PD.order[T] || [], D = SKD()[add] || {}, mx = D.max || 10, lock = m => { PD._lockMsg = m; drawPlanner(); return false; };
    { let sj = ''; try { sj = NC.skillJob(add) || ''; } catch (e) { } const ch = planChain(PD), si = ch.indexOf(sj), ti = ch.indexOf(T); if (si >= 0 && ti >= 0 && si > ti) return lock('🔒 ' + skName(add) + ' เป็นสกิลของ ' + jobName(sj) + ' · ใช้ได้หลังเลื่อนเป็นคลาสนั้น (ลงในแท็บ ' + jobName(T) + ' ไม่ได้)'); }
    const lack = reqLack(add, q => simLvOf(q, T, true)); if (lack.length) return lock('🔒 ' + skName(add) + ' ต้องเรียน ' + lack.map(([q, l]) => skName(q) + ' Lv' + l).join(D.reqAny ? ' หรือ ' : ' + ') + ' ก่อน (เพิ่มตัวนั้นเข้าแผนก่อน)');
    const cur = simLvOf(add, T, true); if (cur >= mx) return lock('🔒 ' + skName(add) + ' เต็ม Lv' + mx + ' แล้ว (เกมให้อัปเกินไม่ได้)');
    let to = mx; { const I = ordPts(L, T); if (I) { const left = I.pts - I.used; if (left <= 0) return lock('🔒 แต้มสกิลของ ' + jobName(T) + ' หมดแล้ว (ใช้ ' + I.used + '/' + I.pts + ') · เพิ่มไม่ได้'); to = Math.min(mx, cur + left); } }
    const at = pos == null ? L.length : Math.max(0, Math.min(L.length, pos)), nl = L.slice(); nl.splice(at, 0, { id: add, to });
    if (at < L.length && orderBad(L, T) == null) { const b = orderBad(nl, T); if (b) return lock('🔒 วางตรงนี้ไม่ได้: ' + skName(b) + ' ต้องมีสกิลที่ต้องเรียนก่อนอยู่ข้างหน้า'); }
    PD._lockMsg = null; PD.order[T] = nl; drawPlanner(); return true; };
  const planMoveRow = (from, pos) => { if (!PD) return false; const L = PD.order[ptab] || []; if (!L[from]) return false; let at = Math.max(0, Math.min(L.length, pos)); if (at > from) at--; if (at === from) return false;
    const nl = L.slice(), [e] = nl.splice(from, 1); nl.splice(at, 0, e);
    if (orderBad(L, ptab) == null) { const b = orderBad(nl, ptab); if (b) { PD._lockMsg = '🔒 ย้ายตรงนี้ไม่ได้: ' + skName(b) + ' ต้องมีสกิลที่ต้องเรียนก่อนอยู่ข้างหน้า'; drawPlanner(); return false; } }
    PD._lockMsg = null; PD.order[ptab] = nl; drawPlanner(); return true; };
  /* ข้อความอธิบายเลเวลของสกิล (ใช้คำอธิบายของเกมเอง) */
  const attrEsc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const skDescAt = (id, l) => { try { const S = NC.SKILLS[id]; if (!S || typeof S.desc !== 'function' || !(l >= 1)) return ''; return String(S.active && typeof S.mul === 'function' ? S.desc(l, Math.round(S.mul(l) * 100)) : S.desc(l)).replace(/\s+/g, ' '); } catch (e) { return ''; } };
  const skTip = (id, lv, to) => { const mx = (SKD()[id] || {}).max || 10, out = []; if (lv >= 1) out.push('ตอนนี้ Lv' + lv + ': ' + skDescAt(id, lv)); if (lv < mx) out.push('อัปเป็น Lv' + (lv + 1) + ': ' + skDescAt(id, lv + 1)); if (to && to > lv + 1 && to <= mx) out.push('ถึง Lv' + to + ': ' + skDescAt(id, to)); if (mx > lv + 1 && mx !== to) out.push('เต็ม Lv' + mx + ': ' + skDescAt(id, mx)); return out.join('\n'); };
  const planBad = () => planChain(PD).find(t => orderBad(PD.order[t] || [], t) != null);
  /* ย้ายแถวไปลำดับของอีกแท็บ (ใช้แต้มของคลาสนั้น · เกมใช้แต้มกองรวมและอัปสกิลคลาสก่อนหน้าได้: NC.jobSkills = ทั้งสาย) */
  const planMoveToTab = (from, tab) => { if (!PD || tab === ptab) return false; const L = PD.order[ptab] || [], e = L[from]; if (!e) return false; const srcSave = L.slice(), dstSave = (PD.order[tab] || []).slice(), had = planBad() == null;
    PD.order[ptab] = L.filter((_, i) => i !== from); if (had && planBad() != null) { PD.order[ptab] = srcSave; PD._lockMsg = '🔒 ย้ายไม่ได้: สกิลอื่นในแผนต้องใช้ ' + skName(e.id) + ' ก่อน'; drawPlanner(); return false; }
    if (!planAddSkill(e.id, null, tab)) { PD.order[ptab] = srcSave; PD.order[tab] = dstSave; return false; }
    PD._lockMsg = '✅ ย้าย ' + skName(e.id) + ' ไปลำดับของ ' + jobName(tab) + ' แล้ว (ใช้แต้มของ ' + jobName(tab) + ')'; drawPlanner(); return true; };
  /* แถบสกิลแยกตามคลาส: barJob[คลาส] · คลาสไหนไม่ได้ตั้ง = ใช้ bar รวม */
  const barOf = (pl, job) => (pl && pl.barJob && pl.barJob[job]) || (pl && pl.bar) || {};
  const PLAN_KEYS = ['path', 'order', 'auto', 'bar', 'barJob', 'buffs', 'buffsTouched', 'stats', 'statMode', 'mode', 'aoeN', 'wtype', 'from', 'wsrc', 'wobj', 'scope', 'thr', 'wplan', 'guide', 'phases', 'phaseIx', 'resetWait', 'bname', 'pathOn', 'resetWant', 'farmChk', 'missed', 'runeTodo'];
  const planEncode = pl => { const o = {}; for (const k of PLAN_KEYS) if (pl[k] != null) o[k] = pl[k]; return 'NCB1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))); };
  const planDecode = str => { const t = String(str || '').trim().replace(/\s+/g, ''); if (!/^NCB1:/.test(t)) throw new Error('ไม่ใช่รหัสบิลด์ (ต้องขึ้นต้นด้วย NCB1:)'); const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))); if (!o || typeof o !== 'object') throw new Error('รหัสเสีย'); return o; };
  const openPlanner = () => {
    if (!GM() || !window.NC || !NC.JOBS) { log('วางแผนบิลด์: ยังไม่เข้าเกม'); return; }
    PD = JSON.parse(JSON.stringify(cfg.plan || { path: {}, order: {}, auto: false }));   // แผนใหม่: ปิด "ที่เหลือ อัตโนมัติ" (แต้มค้างไว้รอแผน)
    if (!PD.path) PD.path = {}; if (!PD.order) PD.order = {}; PD.auto = false;   /* ไม่มีระบบอัตโนมัติ: อัปเฉพาะที่ใส่ในแผน */
    myChain().forEach((j, i) => { PD.path[i + 1] = j; });
    if (astralFits()) AST_CH.forEach((j, i) => { if (!PD.path[i + 1]) PD.path[i + 1] = j; });
    if (!PW) {
      PW = document.createElement('div'); PW.id = 'ncplan';
      PW.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(5,8,20,.55);display:flex;align-items:center;justify-content:center;font:16px/1.5 "Segoe UI",Tahoma,sans-serif;color:#e8eaf6';
      for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel', 'keydown', 'keyup', 'keypress']) PW.addEventListener(ev, e => e.stopPropagation());
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && PW && PW.style.display !== 'none') { e.stopPropagation(); closePlanner(); } }, true);
      PW.addEventListener('change', onPlanChange);
      /* ลากวาง: การ์ดสกิล → แทรกในลำดับ · แถวในลำดับ → สลับที่ (กติกาเกมตรวจเหมือนกดปุ่ม) */
      { let DR = null; const clr = () => { PW.querySelectorAll('[data-ncrow],[data-ncorder],[data-nct]').forEach(x => { x.style.outline = ''; }); };
        const where = e => { const t = e.target.closest && e.target.closest('[data-nct]'); if (t) return { el: t, tab: t.getAttribute('data-nct'), pos: null }; const r = e.target.closest && e.target.closest('[data-ncrow]'); if (r) { const b = r.getBoundingClientRect(), i = +r.getAttribute('data-ncrow'); return { el: r, pos: e.clientY < b.top + b.height / 2 ? i : i + 1 }; } const h = PW.querySelector('[data-ncorder]'); return h ? { el: h, pos: null } : null; };
        const scrollOf = n => { for (let x = n; x && x !== document.body; x = x.parentElement) { const o = getComputedStyle(x).overflowY; if ((o === 'auto' || o === 'scroll') && x.scrollHeight > x.clientHeight + 4) return x; } return null; };
        PW.addEventListener('dragstart', e => { const c = e.target.closest && e.target.closest('[data-ncadd],[data-ncrow]'); if (!c || (e.target.tagName === 'INPUT')) { DR = null; return; } DR = c.hasAttribute('data-ncrow') ? { row: +c.getAttribute('data-ncrow') } : { add: c.getAttribute('data-ncadd') }; try { e.dataTransfer.setData('text/plain', 'ncb'); e.dataTransfer.effectAllowed = 'move'; } catch (x) { } });
        PW.addEventListener('dragover', e => { if (!DR) return; e.preventDefault();   /* รับการวางทั้งหน้า (ไม่ให้เบราว์เซอร์ทำเป็นห้ามวาง) · เลื่อนหน้าเองเมื่อลากไปชิดขอบบน/ล่าง */
          const sc = scrollOf(e.target); if (sc) { const b = sc.getBoundingClientRect(); if (e.clientY < b.top + 70) sc.scrollTop -= 22; else if (e.clientY > b.bottom - 70) sc.scrollTop += 22; }
          const w = where(e); clr(); if (w) w.el.style.outline = '2px solid #5ed39a'; });
        PW.addEventListener('dragleave', e => { if (e.target === PW) clr(); });
        PW.addEventListener('dragend', () => { DR = null; clr(); });
        PW.addEventListener('drop', e => { if (!DR) return; e.preventDefault(); const w = where(e); clr(); const d = DR; DR = null; if (!w) return;
          if (w.tab) { if (d.add) planAddSkill(d.add, null, w.tab); else if (d.row != null) planMoveToTab(d.row, w.tab); return; }
          if (d.add) planAddSkill(d.add, w.pos); else if (d.row != null) planMoveRow(d.row, w.pos == null ? (PD.order[ptab] || []).length : w.pos); }); }   // คลิกส่งผ่านตัวดักที่ window (ดูด้านล่าง)
      document.body.appendChild(PW);
    }
    PW.style.display = 'flex'; { const p1 = GM() && GM().player; ptab = p1 && ((JOBS()[p1.job] || {}).tier | 0) === 0 ? p1.job : planChain(PD)[myChain().length - 1] || planChain(PD)[0]; } drawPlanner();
  };
  // วาดเป็น SVG (ตัวอักษร ✓ บน Windows กลายเป็นอีโมจิสีเขียวเสมอ แม้ตั้งสีโปร่งใส) · เปิด = ✓ เขียว · ปิด = ✕ แดง
  const ckBox = on => '<span style="width:18px;height:18px;flex:0 0 18px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;' + (on ? 'background:#3ecf8e' : 'background:#4a2230;border:1px solid #b5485e') + '"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="' + (on ? '#0e2a1c' : '#ff8fa3') + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (on ? '<path d="M2 6.5l2.6 2.6L10 3.5"/>' : '<path d="M3 3l6 6M9 3l-6 6"/>') + '</svg></span>';
  const closePlanner = () => { if (PW) PW.style.display = 'none'; PD = null; PICK = null; PCODE = false; PCODEMSG = ''; ui(); };   // (แอตทริบิวต์ hidden ใช้ไม่ได้กับ display:flex)
  const cmpHtml = () => { const C = PD && PD._cmp; if (!C) return ''; const rows = C.rows.slice().sort((a, b) => b.aoe - a.aoe), top = rows.length ? rows[0].aoe : 1, topS = Math.max(1, ...rows.map(r => r.single));
    const bar = (v, t, col) => '<span style="display:inline-block;height:6px;border-radius:3px;background:' + col + ';width:' + Math.max(2, Math.round(v / t * 60)) + 'px;vertical-align:middle"></span>';
    return '<div style="margin-top:8px;padding:8px;border-radius:10px;background:#171c38;border:1px solid #2c3354"><div style="font-weight:700;font-size:14px;margin-bottom:4px">📊 เทียบปลายทาง · ' + rows.length + '/' + C.total + (C.done ? ' · เสร็จแล้ว' : C.stopped ? ' · หยุดกลางทาง' : ' · กำลังคิด…') + (C.quick ? ' · แบบเร็ว' : '') + '</div>' +
      '<div style="font-size:12px;color:#9aa3d1;margin-bottom:4px">หุ่นซ้อมกติกาเดียวกัน · ฝูง ' + C.n + ' ตัว · เรียงตามสายฟาร์ม (หมู่) · เป็นศักยภาพของคลาส ไม่ใช่ตัวเลขของที่ใส่อยู่</div>' +
      rows.map((r, i) => '<div style="display:flex;align-items:center;gap:8px;padding:3px 0;font-size:13px;border-top:1px solid #232a4d"><b style="flex:none;width:20px;color:#9aa3d1">' + (i + 1) + '</b><div style="min-width:0;flex:1"><div style="font-weight:700">' + jobName(r.last) + ' <span style="font-weight:400;font-size:11px;color:#8891b5">' + r.ch.slice(0, -1).map(jobName).join(' → ') + '</span></div><div style="font-size:11px;color:#9aa3d1">⚔ ' + (WT_TH[r.wt] || r.wt) + (r.sh ? ' + โล่' : '') + ' · ' + (r.line || '-') + '</div></div>' +
        '<div style="flex:none;text-align:right;font-size:12px">👥 <b>' + Math.round(r.aoe).toLocaleString() + '</b> ' + bar(r.aoe, top, '#5ed39a') + '<br>🎯 <b>' + Math.round(r.single).toLocaleString() + '</b> ' + bar(r.single, topS, '#6c8cff') + '</div></div>').join('') +
      (C.fails.length ? '<div style="font-size:12px;color:#ffd27a;margin-top:4px">คิดไม่ได้ ' + C.fails.length + ' สาย: ' + C.fails.map(f => f.nm).join(', ') + '</div>' : '') + '</div>'; };
  const drawPlanner = () => {
    if (!PW || !PD) return;
    const p = GM().player, mine = myChain(), ch = planChain(PD), B = 'background:#1c2140;border-radius:11px;padding:10px 11px';
    const btn = (a, l, pri, extra) => '<span role="button" data-ncb="' + a + '"' + (extra || '') + ' style="display:inline-block;cursor:pointer;user-select:none;border-radius:9px;padding:5px 14px;font-size:16px;margin-left:6px;' + (pri ? 'background:#6c8cff;color:#0b1030;border:1px solid #6c8cff;font-weight:700' : 'background:#232a4d;color:#e8eaf6;border:1px solid #3a4475') + '">' + l + '</span>';   // ไม่ใช้ <button> เพราะสไตล์/ตัวดักปุ่มของเกมทับ
    let left = 0; try { left = NC.skillLeft(p); } catch (e) {}
    // คอลัมน์ 1: เส้นทางอาชีพ
    let c1 = '<div style="font-weight:700;color:#cfd6ff;margin-bottom:8px">1 · เส้นทางอาชีพ</div>';
    const t0j = p && ((JOBS()[p.job] || {}).tier | 0) === 0 ? p.job : null;   // ขั้น 0: ยังเป็นนักเดินทาง
    if (t0j) c1 += '<div style="color:#9aa3d1;font-size:15px;margin:6px 0 4px">ขั้น 0 · ตอนนี้</div><div style="padding:6px 9px;border-radius:9px;margin-bottom:5px;border:1.5px solid #2f6b4b;background:#1d3b2c;font-size:16px">' + jobName(t0j) + ' <span style="font-size:12px;color:#9aa3d1">Job ' + (+p.jobLv || 0) + '/' + (+((JOBS()[t0j] || {}).maxJob) || 10) + ' · เลื่อนขั้นแล้วเกมคืนแต้มให้</span></div>';
    for (let t = 1; t <= 3; t++) {
      const parent = t === 1 ? null : PD.path[t - 1]; if (t > 1 && !parent) break;
      const opts = t === 1 ? tier1s() : kidsOf(parent); if (!opts.length) break;
      c1 += '<div style="color:#9aa3d1;font-size:15px;margin:6px 0 4px">ขั้น ' + t + (mine[t - 1] ? ' · ตอนนี้' : ' · เลือก 1') + '</div>';
      for (const j of opts) {
        if (mine[t - 1] && mine[t - 1] !== j) continue;
        const on = PD.path[t] === j, cur = mine[t - 1] === j;
        c1 += '<div data-ncj="' + t + ':' + j + '" style="cursor:' + (cur ? 'default' : 'pointer') + ';padding:6px 9px;border-radius:9px;margin-bottom:5px;border:' + (on ? '1.5px solid ' + (cur ? '#2f6b4b' : '#6c8cff') : '1px solid #2c3354') + ';background:' + (cur ? '#1d3b2c' : on ? '#243066' : '#232a4d') + ';color:' + (cur ? '#8fe3b0' : '#e8eaf6') + '">' + jobName(j) + (on && !cur ? ' ✓' : '') + '</div>';
      }
      const sj = PD.path[t]; if (sj && !mine[t - 1] && JOBS()[sj]) c1 += '<div style="color:#9aa3d1;font-size:14px;margin:2px 0 4px">' + (JOBS()[sj].desc || '').slice(0, 110) + '</div>';
    }
    // คอลัมน์ 2: ลำดับอัปสกิล
    const chT = (p && ((JOBS()[p.job] || {}).tier | 0) === 0 ? [p.job] : []).concat(ch); if (!chT.includes(ptab)) ptab = chT[0];
    let c2 = '<div style="font-weight:700;color:#cfd6ff;margin-bottom:8px">2 · ลำดับอัปสกิล</div><div style="display:flex;gap:6px;margin-bottom:8px">' +
      chT.map(j => '<div data-nct="' + j + '" style="flex:1;cursor:pointer;text-align:center;padding:5px 0;border-radius:8px;font-size:15px;' + (j === ptab ? 'background:#6c8cff;color:#0b1030;font-weight:700' : 'background:#232a4d') + '">' + jobName(j) + '</div>').join('') + '</div>';
    const isNow = !!(p && ptab === p.job), pmode = normMode(PD.mode), paoe = aoeNOf(PD.aoeN);
    { const chip = (m) => '<span data-ncmode="' + m + '" style="cursor:pointer;user-select:none;padding:3px 9px;border-radius:8px;font-size:14px;' + (m === pmode ? 'background:#7a5cff;color:#fff;font-weight:700' : 'background:#232a4d;color:#cfd6ff;border:1px solid #3a4475') + '">' + (m === 'aoe' ? '👥 หมู่ <input data-ncaoen="1" type="number" min="2" max="10" value="' + paoe + '" style="width:38px;background:#151a33;color:#e8eaf6;border:1px solid #3a4475;border-radius:5px;padding:0 3px;text-align:center;font-size:13px"> ตัว' : PL_MODES[m]) + '</span>';
      PD.scope = 'path';
      c2 += '<div style="padding:8px;border-radius:10px;background:#1a1d3a;border:1px solid #4a3f8a;margin-bottom:8px">' +
        (() => { const PF = guideOk() ? { done: true, ch: AST_CH, last: 'astral' } : pathFinal(PD); return PF.done ? '<div style="font-size:13px;color:#9aa3d1;margin-bottom:6px">เส้นทาง: <b style="color:#e8eaf6">' + PF.ch.map(jobName).join(' → ') + '</b></div>' : '<div style="font-size:13px;color:#ffd27a;margin-bottom:6px">⚠ เลือกปลายทางในช่อง 1 ให้ครบขั้นสุดท้ายก่อน (ตอนนี้ถึง ' + (PF.last ? jobName(PF.last) : '-') + ')</div>'; })() +
        (guideOk() ? '<div style="font-size:13px;color:#9aa3d1;margin-bottom:6px">ไกด์ทำ 2 บิ้ว: 🌾 ฟาร์ม (DPS รวมเมื่อสกิลโดนได้เต็มที่ เช่น ชิ่งครบทุกตัว · วงนับตามโอกาส) และ 🎯 บอส (ตีตัวเดียว)</div>' : '<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:14px;color:#9aa3d1">ฝูงใหญ่สุด <input data-ncaoen="1" type="number" min="2" max="10" value="' + paoe + '" style="width:40px;background:#151a33;color:#e8eaf6;border:1px solid #3a4475;border-radius:5px;padding:0 3px;text-align:center;font-size:13px"> ตัว <span style="font-size:12px" title="สุ่มฝูงจำลอง 600 ฉาก: จำนวนมอนสุ่มแบบธรรมชาติ (เฉลี่ยน้อยกว่าที่ตั้ง) · ประชิดมอนห่าง 80–120 · ระยะไกลห่าง 0–340 · นับตามรูปวงจริง (รอบตัว/ที่เป้า/แนว)">(ใช้คิดสายฟาร์ม · ฝูงจริงเฉลี่ยน้อยกว่านี้)</span></div>') +
        (() => { if (!p) return ''; const PF = pathFinal(PD); if (!PF.done) return ''; const ci = ciOf(PF, p); if (ci < 0) return ''; const LV = pathLv(p, PF, ci, +p.jobLv || 0);
          if (guideOk()) return '<div style="font-size:12px;color:#8891b5;margin:0 0 6px">คิดที่ Lv' + LV.lv + ' · เริ่มจากศูนย์ · อาวุธเริ่มต้น · SP เต็มตลอด</div>' + (() => { const wt = (PD.wplan || {})[ptab] || PD.wtype, ph = (PD.phases || []).find(x => x.type === 'path' && x.job === ptab), gl = JOB_LV_GUESS[ptab] || [1, 99], rg = ph && ph.lv ? [ph.lv[0], ph.lv[1]] : gl, L = wpnLadder(wt, rg[0], rg[1]); if (!wt || !L.length) return ''; return '<div style="font-size:13px;color:#cfd6ff;margin:0 0 6px;line-height:1.6">🗡 อาวุธของ<b>' + jobName(ptab) + '</b>: <b style="color:#ffd873">' + (WT_TH[wt] || wt) + '</b> (+' + Math.round(L[0].sk * 100) + '% สกิล) · ช่วง Lv' + rg[0] + '–' + rg[1] + (ph && ph.lv ? '' : ' (ประมาณ)') + ' · ' + L.map(b => itName(b.id) + ' <span style="color:#9aa3d1">Lv' + b.lv + '</span>').join(' → ') + '</div>'; })();
          return '<div style="font-size:13px;color:#9aa3d1;margin:2px 0 6px;line-height:1.5">🎯 วัดที่หุ่นซ้อม (กติกาเดียวกันทุกคลาส): ยืนนิ่ง ไม่ตีกลับ ธาตุกลาง ×1.0 · เริ่มจากศูนย์ อาวุธเริ่มต้นของเกม ช่องอื่นว่าง · Lv' + LV.lv + ' <span style="font-size:12px">(กลางช่วง' + jobName(PF.last) + ' ~Lv' + LV.fs + '–' + LV.fe + ' ประมาณจากอัตราขึ้นเลเวล)</span><br>นับ: คูลดาวน์ · เวลาร่าย · SP เติมด้วยยาฟ้าตลอด (ขวดละ 0.8 วิ) · บัฟติดเท่าที่ระยะเวลา/คูลดาวน์ให้ · หุ่นรบ · เผาไหม้/พิษ</div>'; })() +
        '<div style="display:flex;align-items:center;gap:8px"><span role="button" data-ncauto="1" style="flex:none;cursor:pointer;user-select:none;border-radius:9px;padding:5px 12px;font-size:15px;font-weight:700;background:' + (PD._apBusy || !guideOk() ? '#3a4475' : '#7a5cff') + ';color:#fff">' + (PD._apBusy ? '⏳ กำลังคิด…' : '✨ หาสายการเล่น') + '</span>' + (PD._apBusy ? '<span role="button" data-ncstop="1" style="flex:none;cursor:pointer;font-size:13px;padding:3px 9px;border-radius:7px;background:#4a2230;color:#ff8fa3">⏹ หยุดคิด</span>' : '') + '<span data-apmsg="1" style="font-size:14px;color:' + (PD._apErr ? '#ff8f8f' : '#9aa3d1') + '">' + (PD._apMsg || '') + '</span></div>' +
        (guideOk() ? '' : '<div style="font-size:13px;color:#ffd27a;margin-top:6px">⚠ ไกด์ทำเฉพาะสายจอมเวท → อาร์คเมจ → จอมเวทดาราจักร (ตัวละครนี้อยู่คนละสาย)</div>') + '<div style="margin-top:6px;display:flex;gap:6px">' + (false && ptab && guideOk() && planChain(PD).includes(ptab) ? '<span role="button" data-ncone="1" title="คิดเฉพาะแต้มของคลาสในแท็บนี้ (ไม่สนคลาสถัดไป) ด้วยวิธีเดียวกับ ✨ · เร็วกว่าทั้งเส้นทาง" style="cursor:pointer;user-select:none;border-radius:8px;padding:3px 10px;font-size:13px;background:' + (PD._apBusy ? '#3a4475' : '#7a5cff') + ';color:#fff">🎯 เฉพาะคลาสนี้</span>' : '') + '</div>';
      { const BL = PD._bl; if (BL) { const stale = BL.chainSig !== pathFinal(PD).ch.join('>'), sc = v => '<b style="flex:none;width:34px;font-size:16px;color:' + (v >= 97 ? '#5ed39a' : v >= 85 ? '#ffd873' : '#ff8f8f') + '">' + v + '</b>';
        const row = (b, k, cat) => { const v = cat === 'f' ? b.sA : b.sS, sel = PD._ph && PD._ph.bkey === cat + ':' + (b.skey || b.wt);
          return '<div style="margin-top:6px;padding:7px 8px;border-radius:9px;background:' + (sel ? '#22304f' : '#1c2140') + ';border:1px solid ' + (sel ? '#5ed39a' : '#2c3354') + '">' +
            '<div style="display:flex;align-items:center;gap:8px">' + sc(v) + '<div style="min-width:0;flex:1"><div style="font-size:14px;font-weight:700">⚔ ' + (WT_TH[b.wt] || b.wt) + (b.sh ? ' + โล่' : '') + ' · สาย' + b.lineName + (v >= 97 && k > 0 ? ' <span style="font-size:12px;color:#5ed39a;font-weight:400">ใกล้เคียงอันดับ 1</span>' : '') + '</div>' +
            '<div style="font-size:12px;color:#9aa3d1">' + (BL.n >= FARM_N ? '👥 ฟาร์ม (ฝูงเต็ม) ~' : '👥 หมู่ ' + BL.n + ' ตัว ~') + Math.round(b.aoe).toLocaleString() + ' · 🎯 เดี่ยว ~' + Math.round(b.single).toLocaleString() + ' DPS' + (b.seed ? ' · <span style="color:#8891b5">จาก: ' + b.seed + '</span>' : '') + (b.left ? ' · <span style="color:#ffd27a">แต้มเหลือ ' + b.left + ' (ไม่มีที่ลง)</span>' : '') + '</div></div>' +
            '<span role="button" data-ncbuild="' + cat + ':' + k + '" style="flex:none;cursor:pointer;font-size:13px;font-weight:700;padding:3px 10px;border-radius:7px;background:#4a5aa8;color:#fff">เลือกสายนี้</span></div>' +
            '<div style="font-size:12px;margin-top:4px;line-height:1.6">' + b.key.map(x => '<span style="display:inline-block;margin:1px 4px 1px 0;padding:0 6px;border-radius:5px;background:#2a2f55">' + skName(x.id) + ' ' + x.lv + (x.cap ? ' <span style="color:#7fd0ff">' + x.cap + '</span>' : '') + '</span>').join('') + '</div>' +
            '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">' + (resTxt(b.lines) || '') + '</div></div>'; };
        c2 += '<div style="margin-top:8px;padding:9px;border-radius:10px;background:#1b2036;border:1px solid #4a3f8a;' + (PD._apBusy ? 'opacity:.45' : '') + '">' + (stale ? '<div style="font-size:12px;color:#ffd27a;font-weight:700">เส้นทางเปลี่ยนแล้ว · กด ✨ ใหม่</div>' : '') +
          '<div style="font-size:12px;color:#8891b5">ปลายทาง ' + jobName(BL.job) + (BL.tried ? ' · ค้นหาแล้ว ' + BL.tried + ' แบบ ได้ ' + (BL.nStyle || '?') + ' สไตล์ (โชว์ตัวที่แรงสุดของแต่ละสไตล์)' : '') + ' · หุ่นซ้อม Lv' + BL.lv + ' · คะแนน 100 = ดีที่สุดในกลุ่ม · ต่างกันไม่ถึง 3% ถือว่าพอๆ กัน · ยังไม่รวมสเตตัส (คิดตอนเลือกสาย)</div>' + (((JOBS()[BL.job] || {}).tier | 0) >= 3 ? '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">ⓘ คลาส 3: นับแรงขึ้น + เอฟเฟกต์ปลุกพลัง + ท่าประจำคลาส แล้ว · ยังไม่นับร่างตื่น (ตัวเลขคลาส 3 ต่ำกว่าจริงเล็กน้อย)</div>' : '') + (BL.fails && BL.fails.length ? '<div style="font-size:12px;color:#ffd27a;margin-top:3px">⚠ คิดไม่ได้ ' + BL.fails.length + ' แบบ: ' + BL.fails.slice(0, 3).join(' · ') + '</div>' : '') +
          '<div style="font-weight:700;margin-top:6px">🌾 สายฟาร์ม <span style="font-size:12px;color:#9aa3d1;font-weight:400">เรียงตาม DPS รวมใส่ ' + BL.n + ' ตัว</span></div>' + BL.farm.map((b, k) => row(b, k, 'f')).join('') + (BL.farm.length === 1 ? '<div style="font-size:12px;color:#9aa3d1;margin-top:3px">ค้นหาแล้วได้สไตล์เดียว (แบบอื่นที่ลองเป็นสไตล์เดียวกัน แค่ลงแต้มต่างนิดหน่อย)</div>' : '') +
          '<div style="font-weight:700;margin-top:10px">🎯 สายบอส <span style="font-size:12px;color:#9aa3d1;font-weight:400">เรียงตาม DPS ตีตัวเดียว</span></div>' + BL.boss.map((b, k) => row(b, k, 'b')).join('') + '</div>'; } }
      { const PH = PD._ph; if (PH) { const chip = (t, c) => '<span style="display:inline-block;margin:1px 4px 1px 0;padding:0 6px;border-radius:5px;background:' + (c || '#2a2f55') + '">' + t + '</span>';
        let prevA = {}, num = 0; const NUM = ['①', '②', '③', '④', '⑤', '⑥']; const rows = PH.phases.map((x) => { if (x.hide) return '';
            if (x.type === 'reset') return '<div style="margin-top:7px;padding:6px 8px;border-radius:9px;background:#2a2a1a;border:1px solid #6b5f2f;font-size:13px">🔁 <b style="color:#ffd873">Lv' + x.lv + ' รีเซ็ตฟรีครั้งสุดท้าย</b> → ลงตามบิลด์ปูทาง · ' + (cfg.autoReset ? 'บอทกลับค่ายไปรีเซ็ตที่ลุงโกโก้เอง' : 'สวิตช์รีเซ็ตเองปิดอยู่ → กดเองที่ลุงโกโก้') + ' · หลังจากนี้ไม่รีเซ็ตอีก</div>';
            x._pv = prevA; const A = x.add || {}, d = [], ids = new Set(Object.keys(A).concat(Object.keys(prevA)));
            for (const id of ids) { const a = A[id] || 0, b = prevA[id] || 0; if (a !== b && !SURV.includes(id)) d.push({ id, a, b }); } d.sort((u, v) => Math.abs(v.a - v.b) - Math.abs(u.a - u.b)); prevA = A;
            const add = d.filter(z => z.a > z.b).slice(0, 7).map(z => chip('+' + skName(z.id) + ' ' + z.a, '#21402f')).join(''), rem = d.filter(z => z.a < z.b).slice(0, 7).map(z => chip('−' + skName(z.id) + (z.a ? ' ' + z.a : ''), '#4a2230')).join('');
            const head = x.type === 'farm' ? 'ฟาร์มไว' : x.k === PH.chain.length - 1 ? 'ปลายทาง' : 'ปูทาง';
            return '<div style="margin-top:7px;padding:7px 8px;border-radius:9px;background:#1c2140;border:1px solid #2c3354">' +
              '<div style="font-size:14px"><b style="color:#ffd873">' + NUM[num++] + ' ' + head + '</b> · <b>' + jobName(x.job) + '</b> <span style="font-size:12px;color:#9aa3d1">~Lv' + x.lv[0] + '–' + x.lv[1] + ' · ' + (x.mode === 'single' ? '🎯 เดี่ยว' : PH.n >= FARM_N ? '👥 ฝูงเต็ม' : '👥 หมู่ ' + PH.n) + ' ~' + Math.round(x.dps).toLocaleString() + ' DPS</span></div>' +
              '<div style="font-size:12px;color:#cfd6ff;margin-top:2px">⚔ ' + (WT_TH[x.wt] || x.wt || '-') + (x.sh ? ' + โล่' : '') + ' · 🗺 ' + ((x.maps || []).map(m => mapNameOf(m) || m).join(', ') || '-') + '</div>' +
              (wpnTip(x.wt, x.lv && x.lv[0], x.lv && x.lv[1]) ? '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">🗡 แนะนำ: ' + wpnTip(x.wt, x.lv[0], x.lv[1]) + '</div>' : '') +
              (x.type === 'farm' && x.k === -1 ? '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">ลงให้ฟาร์มช่วงนี้แรงสุด · ⭐ เลื่อนเป็น' + jobName(x.promo) + ' แล้วเกมล้างสกิลและคืนแต้มให้เอง (+9 แต้มติดไปคลาส 1)</div>' : '') + (x.type === 'farm' && x.k >= 0 ? '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">ลงให้ฟาร์มช่วงนี้แรงสุด · ทุก 5 เลเวลคิดใหม่ ถ้าแรงขึ้น ≥ 3% รีเซ็ตฟรีเอง' + (x.resetNow ? ' · <b style="color:#ffd873">ตอนนี้จัดใหม่แรงขึ้น +' + Math.round(x.resetNow * 100) + '% → รีเซ็ตฟรีรอบหน้าที่กลับค่าย</b>' : '') + '</div>' : '') +
              (add || rem ? '<div style="font-size:12px;margin-top:3px;line-height:1.6">' + add + rem + '</div>' : '') +
              (() => { const pv = x._pv || {}, L = []; for (const id in (x.add || {})) { const a = skLvS({ skills: {} }, x.add, id), b = skLvS({ skills: {} }, pv, id); for (const m of msOf(id)) if (m.lv > b && m.lv <= a) L.push('<b>' + skName(id) + ' Lv' + m.lv + '</b>: ' + m.t); }
                return L.length ? '<div style="font-size:12px;color:#cfd6ff;margin-top:3px;line-height:1.5">🎯 ปลดโบนัส: ' + L.slice(0, 5).join(' · ') + '<span style="color:#8891b5"> (โบนัสที่เป็นกลไกใหม่บางตัวยังไม่นับในตัวเลข)</span></div>' : ''; })() +
              (x.type === 'path' && x.saved ? '<div style="font-size:12px;color:#ffd873;margin-top:2px">' + (x.k === PH.chain.length - 1 ? '⚠ แต้มเหลือ ' + x.saved + ' (สกิลที่คุ้มลงครบแล้ว)' : '💾 เก็บ ' + x.saved + ' แต้มไว้ลงช่วงถัดไป (สกิลที่ยังไม่ปลดล็อกในบิลด์ปลายทาง · ลงตอนนี้ไม่คุ้ม)') + '</div>' : '') +
              '<div style="font-size:12px;margin-top:3px;line-height:1.6">แถบ: ' + (x.bar.length ? x.bar.map(id => chip(skName(id))).join('') : '-') + (x.off.length ? ' <span style="color:#8891b5">(ไม่ใส่: ' + x.off.map(skName).join(', ') + ')</span>' : '') + (() => { const A = x.add || {}, bar = x.bar || [], bad = []; for (const id in A) { if (!(A[id] > 0)) continue; if (isAtkSk(id) && !bar.includes(id)) { if (!(['fireball', 'frostdiver', 'thunder'].includes(id) && (A.mg_autospell > 0 || skLv('mg_autospell') > 0))) bad.push(skName(id)); } else { let of = null; try { const B = (NC.C3 && NC.C3.boost) || {}; of = Object.keys(B).find(k => B[k] === id); } catch (e) { } if (of && isAtkSk(of) && !bar.includes(of)) bad.push(skName(id) + ' (ต้องใส่ ' + skName(of) + ')'); } } return bad.length ? '<div style="color:#ffd27a">⚠ อัปแล้วแต่ไม่ได้ใส่แถบ = แต้มสูญเปล่า: ' + bad.join(', ') + '</div>' : ''; })() + '</div>' +
              '<div style="font-size:12px;line-height:1.6">บัฟ: ' + (x.keep.length ? x.keep.map(id => chip(skName(id), '#2d3b6b')).join('') : '-') + (x.offB.length ? ' <span style="color:#8891b5">(ไม่คุ้ม: ' + x.offB.map(skName).join(', ') + ')</span>' : '') + '</div>' +
              '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">' + (resTxt(x.lines) || '') + '</div>' +
              (x.stats && x.stats.length ? '<div style="font-size:12px;margin-top:3px">สเตตัส: ' + x.stats.map(t => chip(t.k.toUpperCase() + ' ' + t.w)).join(':') + '</div>' : '') + '</div>'; }).join('');
        c2 += '<div style="margin-top:8px;padding:9px;border-radius:10px;background:#18242a;border:1px solid #2f6b5b;' + (PD._apBusy ? 'opacity:.45' : '') + '"><b style="font-size:15px">📖 ไกด์ ' + PH.bname + '</b>' +
          '<div style="font-size:12px;color:#8891b5;margin-top:2px">' + (PH.past ? 'เลย Lv40 แล้ว → ปูทางต่อจากสกิลที่มี ไม่รีเซ็ต' : 'ถึง Lv39 ฟาร์มไว (รีเซ็ตฟรีได้) → Lv39 รีเซ็ตฟรีครั้งสุดท้าย → ปูทาง: ทุกแต้มอยู่ในบิลด์ปลายทาง ไม่รีเซ็ตอีก') + ' · หุ่นซ้อม · เลเวลแต่ละช่วงประมาณจากอัตราขึ้นเลเวล · แถบ/บัฟสลับตามช่วงเอง</div>' + rows +
          '<div style="display:flex;justify-content:flex-end;margin-top:8px"><span role="button" data-ncusephase="1" style="cursor:pointer;font-size:14px;font-weight:700;padding:5px 14px;border-radius:8px;background:#2d8f6b;color:#fff">ใช้ไกด์นี้</span></div></div>'; } }
      const SEC = (t, body) => '<div style="border-top:1px solid #2f3b5f;padding-top:6px;margin-top:6px"><div style="font-size:12px;color:#9aa3d1;margin-bottom:3px">' + t + '</div>' + body + '</div>';
      const statChips = st => st && st.length ? st.map(x => '<span style="display:inline-block;padding:1px 8px;border-radius:6px;background:#2a2f55;font-size:13px;font-weight:700">' + x.k.toUpperCase() + ' ' + x.w + '</span>').join(' <span style="color:#9aa3d1">:</span> ') : '<span style="font-size:13px;color:#9aa3d1">ไม่เปลี่ยน</span>';
      const noteLine = (warn, pup) => warn ? '<div style="font-size:12px;color:#ffd27a;margin-top:5px">⚠ มีคลาสที่ดาเมจหลักมาจากหุ่น/สัตว์/กับดัก ซึ่งระบบจำลองยังไม่นับ → สกิลพวกนั้นได้คะแนนต่ำกว่าจริง</div>' : pup ? '<div style="font-size:12px;color:#9aa3d1;margin-top:5px">ⓘ นับดาเมจหุ่นรบแล้ว (หุ่นตีเอง + ชักใยหุ่น) · ยังไม่นับ เชิดมอน / ด้ายนำทาง</div>' : '';
      const APP = PD.scope === 'path' ? PD._apP : null;
      if (APP) { const stale = APP.chainSig !== pathFinal(PD).ch.join('>');
        c2 += '<div style="margin-top:8px;padding:9px;border-radius:10px;background:#18242a;border:1px solid #2f6b5b;' + (PD._apBusy ? 'opacity:.45' : '') + '">' +
          (PD._apBusy ? '<div style="font-size:12px;color:#ffd27a;font-weight:700">ผลรอบก่อน</div>' : '') + (stale ? '<div style="font-size:12px;color:#ffd27a;font-weight:700">เส้นทางเปลี่ยนแล้ว · กด ✨ ใหม่</div>' : '') +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><b style="font-size:15px">📖 ' + (APP.bname ? 'แผนสาย ' + APP.bname : 'ทั้งเส้นทาง') + '</b><span style="font-size:14px;color:#cfd6ff">' + APP.chain.map(jobName).join(' → ') + '</span></div>' +
          '<div style="font-size:12px;color:#8891b5;margin-top:1px">' + modeName(APP.mode, APP.n) + ' · ' + PL_FROM[APP.from] + ' · มอนมาตรฐาน Lv' + APP.lvF + (APP.lvRange ? ' (กลางช่วงคลาสปลายทาง ~Lv' + APP.lvRange[0] + '–' + APP.lvRange[1] + ')' : '') + ' · ธาตุ ×1.0' + (APP.thr ? ' · เก็บแต้มเมื่อไม่ถึง ' + APP.thr + '%/แต้ม' : ' · หุ่นซ้อม · เริ่มจากศูนย์') + '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin:8px 0 2px"><b style="font-size:21px;color:#e8eaf6">⚔ ' + (WT_TH[APP.wt] || APP.wt) + '</b><span style="font-size:13px;color:#9aa3d1">อาวุธปลายทางที่ดีที่สุด · ' + PL_UNIT(APP.mode, APP.abs, APP.n) + ' (ชุดตอนนี้ที่ Lv' + APP.lvF + ')</span></div>' +
          SEC('เทียบอาวุธปลายทาง (100 = ดีที่สุด)', '<div style="display:flex;flex-wrap:wrap;gap:5px">' + (APP.types || []).map((t, k) => '<span style="padding:2px 9px;border-radius:7px;font-size:13px;background:' + (k === 0 ? '#2d6b5b' : '#232a4d') + '">' + (WT_TH[t.wt] || t.wt) + ' <b style="color:' + (t.score >= 95 ? '#5ed39a' : t.score >= 80 ? '#ffd873' : '#ff8f8f') + '">' + t.score + '</b></span>').join('') + '</div>') +
          SEC('อาวุธแต่ละช่วง', '<div style="font-size:13px">' + APP.chain.map(j => jobName(j) + ' → <b>' + (WT_TH[(APP.wseg || {})[j]] || (APP.wseg || {})[j] || '-') + '</b>').join(' · ') + '</div>') +
          SEC('แต้มแต่ละคลาส', '<div style="display:grid;grid-template-columns:repeat(' + APP.segs.length + ',minmax(0,1fr));gap:6px">' + APP.segs.map(x => '<div style="padding:5px 6px;border-radius:8px;background:#222a4a;text-align:center"><div style="font-size:13px;color:#cfd6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + jobName(x.job) + '</div><b style="font-size:16px">' + x.pts + '</b> <span style="font-size:12px;color:#9aa3d1">แต้ม</span>' + (APP.saved[x.job] ? '<div style="font-size:12px;color:#ffd873">💾 เก็บ ' + APP.saved[x.job] + '</div>' : '') + '</div>').join('') + '</div>') +
          SEC('เรโซแนนซ์ตอนจบ', resBars(APP.lines)) +
          SEC('สเตตัส', statChips(APP.stats)) +
          (APP.guide ? SEC('📖 ไกด์เส้นทาง (เลเวลเป็นค่าประมาณ)', APP.guide.steps.map(x => '<div style="display:flex;gap:8px;margin:5px 0"><span style="flex:none;width:22px;text-align:center;font-size:15px">' + x.ic + '</span><div style="min-width:0"><div style="font-size:13px"><b style="color:#ffd873">' + x.at + '</b> · <b>' + x.t + '</b></div>' + x.d.map(t => '<div style="font-size:12px;color:#9aa3d1">' + t + '</div>').join('') + '</div></div>').join('')) : '') +
          noteLine(APP.warn, APP.chain.some(pupLine)) +
          '<div style="display:flex;justify-content:flex-end;margin-top:8px"><span role="button" data-ncusepath="1" style="cursor:pointer;font-size:14px;font-weight:700;padding:5px 14px;border-radius:8px;background:#2d8f6b;color:#fff">ใช้แผนนี้ (ทุกคลาส)</span></div></div>'; }
      const AP = PD.scope !== 'path' && PD._ap && PD._ap.job === ptab ? PD._ap : null;
      if (AP) { c2 += '<div style="margin-top:8px;padding:9px;border-radius:10px;background:#1a1f3d;border:1px solid #3a4475;' + (PD._apBusy ? 'opacity:.45' : '') + '">' + (PD._apBusy ? '<div style="font-size:12px;color:#ffd27a;font-weight:700">ผลรอบก่อน</div>' : '') +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><b style="font-size:15px">✨ ผลวางแผน</b><span style="font-size:14px;color:#cfd6ff">' + jobName(AP.job) + (AP.rough ? ' · <b style="color:#ffd27a">คร่าวๆ</b>' : '') + '</span></div>' +
          '<div style="font-size:12px;color:#8891b5;margin-top:1px">' + modeName(AP.mode, AP.n) + ' · ' + PL_FROM[AP.from || 'now'] + ' · อาวุธ' + PL_WSRC[AP.wsrc || 'starter'] + ' · มอนมาตรฐาน Lv' + AP.mids[0] + (AP.lvInfo ? ' (Lv' + AP.lvInfo.now + ' → จบคลาส ~Lv' + AP.lvInfo.end + ')' : '') + ' · ธาตุ ×1.0</div>' +
          (AP.changed ? '<div style="font-size:12px;color:#ffd27a">⚠ ตัวละครเปลี่ยนระหว่างคิด (ผลคิดจากสำเนาตอนกด) · กด ✨ ใหม่ได้</div>' : '') +
          AP.res.map((r, k) => { const lvs = {}; r.order.forEach(e => { lvs[e.id] = e.to; }); const key = Object.keys(lvs).filter(id => !SURV.includes(id)).sort((a, b) => lvs[b] - lvs[a]).slice(0, 3).map(skName).join(' · '), op = PD._apOpen === k;
            return '<div style="margin-top:6px;border-radius:9px;background:' + (k === 0 ? '#22304f' : '#1c2140') + ';border:1px solid ' + (k === 0 ? '#4a5aa8' : '#2c3354') + '">' +
              '<div data-ncapo="' + k + '" style="cursor:pointer;display:flex;align-items:center;gap:8px;padding:6px 8px"><span style="flex:none;color:#9aa3d1">' + (op ? '▾' : '▸') + '</span><b style="flex:none;width:72px;font-size:14px">' + (WT_TH[r.wt] || r.wt) + (k === 0 ? ' ★' : '') + '</b>' +
              '<b style="flex:none;width:34px;font-size:16px;color:' + (r.score >= 95 ? '#5ed39a' : r.score >= 80 ? '#ffd873' : '#ff8f8f') + '">' + r.score + '</b><div style="min-width:0;flex:1"><div style="font-size:14px">' + PL_UNIT(AP.mode, r.abs, AP.n) + '</div><div style="font-size:12px;color:#9aa3d1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + key + '</div></div>' +
              '<span role="button" data-ncuse="' + k + '" style="flex:none;cursor:pointer;font-size:13px;font-weight:700;padding:3px 10px;border-radius:7px;background:#4a5aa8;color:#fff">ใช้แผนนี้</span></div>' +
              (op ? '<div style="padding:0 9px 8px">' + SEC('อาวุธที่ใช้คิด', '<span style="font-size:13px">⚔ ' + (r.label || '-') + '</span>') + SEC('เรโซแนนซ์ตอนจบ', resBars(r.lines)) + SEC('สเตตัส', statChips(r.stats)) + '</div>' : '') + '</div>'; }).join('') +
          noteLine(AP.warn, pupLine(AP.job)) +
          (AP.cur && AP.res[0] && AP.cur !== AP.res[0].wt ? '<div style="font-size:13px;color:#ffd27a;margin-top:4px">⚠ ตอนนี้ถือ ' + (WT_TH[AP.cur] || AP.cur) + ' · ที่ดีที่สุดคือ ' + (WT_TH[AP.res[0].wt] || AP.res[0].wt) + '</div>' : '') + '</div>'; }
      if (false && isNow) { const RC = PD._rc && PD._rc.job === ptab ? PD._rc : null;
        c2 += '<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><span role="button" data-ncreset="1" style="flex:none;cursor:pointer;font-size:14px;padding:3px 10px;border-radius:8px;background:#232a4d;border:1px solid #3a4475">' + (PD._rcBusy ? '⏳ กำลังเทียบ… <b data-ncstop="1" style="color:#ff8f8f">⏹</b>' : '🔁 ควรรีเซ็ตสกิลไหม') + '</span>' + (PD._rcMsg ? '<span data-rcmsg="1" style="font-size:13px;color:#9aa3d1">' + PD._rcMsg + '</span>' : '') + '</div>';
        if (RC && !RC.err) { const g = RC.gain, free = RC.price === 0, ok = g >= 0.05 && (free || g >= 0.15);
          c2 += '<div style="margin-top:6px;padding:8px;border-radius:9px;background:#1f1d33;border:1px solid ' + (ok ? '#2f8f6b' : '#3a4475') + '">' +
            '<div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:8px"><span style="font-size:13px;color:#9aa3d1">ถ้ารีเซ็ตแล้วจัดใหม่</span><b style="font-size:19px;color:' + (g >= 0.05 ? '#5ed39a' : '#9aa3d1') + '">' + (g >= 0 ? '+' : '') + (g * 100).toFixed(1) + '%</b><span style="font-size:12px;color:#8891b5">' + modeName(RC.mode, RC.n) + ' · มอนมาตรฐาน Lv' + RC.lv + ' · ⚔ ' + (WT_TH[RC.wt] || RC.wt || '-') + '</span></div>' +
            '<div style="font-size:13px;margin-top:3px">ค่ารีเซ็ต: <b>' + (RC.price == null ? 'ไม่ทราบ' : free ? 'ฟรี' : RC.price.toLocaleString() + ' เหรียญ') + '</b>' + (RC.freeTo ? ' <span style="color:#9aa3d1">(ฟรีถึง Lv' + RC.freeTo + ' · เหลืออีก ' + Math.max(0, RC.freeTo - RC.plv) + ' เลเวล)</span>' : '') + '</div>' +
            '<div style="font-size:14px;margin-top:3px;font-weight:700;color:' + (ok ? '#5ed39a' : '#9aa3d1') + '">' + (ok ? '→ คุ้ม' : g < 0.02 ? '→ ไม่จำเป็น แต้มตอนนี้ใกล้แบบดีที่สุดแล้ว' : '→ ยังไม่คุ้มเท่าไหร่') + '</div>' +
            '<div style="font-size:12px;color:#8891b5;margin-top:2px">บอทไม่รีเซ็ตให้ · ถ้าจะรีเซ็ต: กด "ใช้แผนรีเซ็ต" → บันทึก → ไปรีเซ็ตสกิลในเกมเอง แล้วบอทจะลงแต้มตามแผนใหม่</div>' +
            (ok || g >= 0.02 ? '<div style="margin-top:5px"><span role="button" data-ncuserst="1" style="cursor:pointer;font-size:13px;padding:3px 10px;border-radius:7px;background:#4a5aa8;color:#fff">ใช้แผนรีเซ็ต</span></div>' : '') + '</div>'; }
        else if (RC && RC.err) c2 += '<div style="font-size:13px;color:#ff8f8f;margin-top:4px">' + RC.err + '</div>'; }
      const SC = null;
      if (false) c2 += '<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><span role="button" data-ncscore="1" style="flex:none;cursor:pointer;font-size:14px;padding:3px 10px;border-radius:8px;background:#232a4d;border:1px solid #3a4475">' + (PD._scBusy ? '⏳ กำลังคิด…' : '📊 คะแนนแผนนี้') + '</span>' + (PD.wtype ? '<span style="font-size:13px;color:#9aa3d1">แผนนี้สำหรับ: <b style="color:#e8eaf6">' + (WT_TH[PD.wtype] || PD.wtype) + '</b></span>' : '') + '</div>';
      if (SC) c2 += SC.err ? '<div style="font-size:13px;color:#ff8f8f;margin-top:4px">' + SC.err + '</div>' : '<div style="font-size:14px;margin-top:4px">' + Object.keys(PL_MODES).map(m => { const o = SC.out[m]; return '<div style="display:flex;gap:6px"><span style="width:110px">' + modeName(m, SC.n) + '</span><b style="width:52px;color:' + (o.score == null ? '#9aa3d1' : o.score >= 95 ? '#5ed39a' : o.score >= 80 ? '#ffd873' : '#ff8f8f') + '">' + (o.score == null ? '–' : o.score + (o.score > 100 ? ' 🏅' : '')) + '</b><span style="color:#9aa3d1;font-size:13px">' + PL_UNIT(m, o.abs, SC.n) + ' · ' + (o.vsNow >= 0 ? '+' : '') + Math.round(o.vsNow * 100) + '% จากตอนนี้</span></div>'; }).join('') +
        '<div style="font-size:12px;color:#9aa3d1;margin-top:2px">คะแนน = เทียบแผน ✨ ประเภทอาวุธเดียวกันในเป้าหมายที่กด ✨ ไว้ (– = ยังไม่ได้กด ✨ เป้าหมายนั้น) · คิดตอนลงครบแต้มของคลาสนี้ · 🏅 = ดีกว่าที่บอทหาได้</div></div>';
      c2 += '</div>'; }
    const chipW = isNow && PD.wtype ? (PD.wsrc === 'own' && PD.wobj ? PD.wobj : (((window.NC && NC.STARTER_WEAPONS) || {})[PD.wtype] || null)) : null, curWt = p ? wtOf((p.equip || {}).weapon) : '';
    /* คลาสที่ยังไม่ถึง: จำลองเป็นคลาสนั้นที่เลเวลกลางช่วงตามแผน (บิลด์ = แผนคลาสก่อนหน้า + แผนคลาสนี้) แล้วคิด +1 ของแต่ละสกิล */
    let FUT = null; if (p && !isNow && planChain(PD).includes(ptab) && !myChain().includes(ptab)) { try { const sn = makeSnap(p, null), pr = priorAdd(sn, PD, ptab); if (!pr.err) { const add = Object.assign({}, pr.add); allocOrder(sn, PD.order[ptab] || [], jobPts(sn, ptab), add);
      const ph = (PD.phases || []).find(x => x.type === 'path' && x.job === ptab), lvM = ph && ph.lv ? Math.round((ph.lv[0] + ph.lv[1]) / 2) : (+p.lv || 1), wt = (PD.wplan || {})[ptab] || PD.wtype, W = (baseWeapons(p, ptab).find(x => x.wt === wt) || {}).w || null;
      FUT = { add, lvM, ctx: { mids: [lvM], mode: pmode, n: paoe, job: ptab, snap: snapAt(sn, lvM), weapon: W } }; } } catch (e) { FUT = null; } }
    { const mid = p ? +p.lv || 1 : 0; PD._gq = !isNow && FUT ? { mid: FUT.lvM, add: FUT.add, gk: 'F|' + ptab + '|' + FUT.lvM + '|' + pmode + paoe + '|' + JSON.stringify(PD.order[ptab] || []) + JSON.stringify(Object.keys(FUT.add).sort().map(k => [k, FUT.add[k]])), ctx: FUT.ctx } : isNow && mid ? { mid, gk: mid + '|' + pmode + paoe + '|' + JSON.stringify(chipW || '') + '|' + JSON.stringify(p.skills || {}) + JSON.stringify(p.equip || {}), ctx: { mids: [mid], mode: pmode, n: paoe, weapon: chipW } } : null; }   // คิด % ต่อสกิล: กดปุ่มเอง (ไม่คิดเองตอนเปิดหน้า)
    const GN = (isNow || FUT) && PD._gq && PD._gk === PD._gq.gk ? (PD._gain || {}) : null;
    const list = PD.order[ptab] || (PD.order[ptab] = []);
    // สกิลจัดตามสายแบบหน้าต่างสกิลของเกม (JOBS[job].lines + SKILLS[id].line) · แท็บ สกิลอาชีพ / ทั่วไป · กดแถว = เพิ่มเข้าแผน
    const cnt = {}, toOf = {}, D0 = SKD(), all = ((JOBS()[ptab] || {}).skills || []).filter(id => D0[id]); list.forEach(e => { cnt[e.id] = (cnt[e.id] || 0) + 1; toOf[e.id] = Math.max(toOf[e.id] || 0, e.to || 0); });
    const isGen = id => { const d = D0[id]; return !d.line && !d.active && !d.ult && !d.kind; }, gen = all.filter(isGen), jobSk = all.filter(id => !isGen(id)), stab = gen.length && PD._stab === 'gen' ? 'gen' : 'job';
    const lvNow = id => simLvOf(id, ptab, true), wNow = p ? wtOf((p.equip || {}).weapon) : '';
    const KIND = id => { const d = D0[id]; return d.ult ? ['ท่าใหญ่', '#c8612a'] : (d.kind === 'buff' || d.type === 'buff') ? ['บัฟ', '#2f8f55'] : (d.active || d.kind === 'active') ? ['แอคทีฟ', '#2f6fd0'] : ['พาสซีฟ', '#7a4cc2']; };
    const cond = id => { const d = D0[id], lv = lvNow(id), max = d.max || 10, R = (NC.WEAPON_RULES || {})[id];
      if (lv >= max) return '<span style="color:#5ed39a">✓ เต็ม</span>';
      const req = reqLack(id, q => simLvOf(q, ptab, true)); if (req.length) return '🔒 ต้องเรียน ' + req.map(([q, l]) => skName(q) + ' Lv' + l).join(d.reqAny ? ' หรือ ' : ' + ');
      if (R && R.n && R.n.length && !R.n.includes(wNow)) return '<span style="color:#ffd27a">ไม่มีผล · ต้องถือ' + R.n.map(w => WT_TH[w] || w).join('/') + '</span>';
      if (R && R.b && R.b.length && R.note) return 'ถือ' + R.b.filter(w => w !== 'free').map(w => WT_TH[w] || w).join('/') + ' ' + R.note;
      return lv ? '' : 'เรียนได้เลย'; };
    const row = id => { const d = D0[id], [kn, kc] = KIND(id), lv = lvNow(id), G = GN && GN[id];
      const LK = !cnt[id] && reqLack(id, q => simLvOf(q, ptab, true)).length > 0;
      return '<div data-ncadd="' + id + '" draggable="true" title="' + attrEsc(skTip(id, lv)) + '" style="cursor:' + (LK ? 'not-allowed;opacity:.5' : 'pointer') + ';display:flex;align-items:center;gap:7px;padding:5px 6px;border-radius:8px;margin:3px 0;background:' + (cnt[id] ? '#1f2a5a' : '#171b35') + ';border:1px solid ' + (cnt[id] ? '#4a5aa8' : '#262c4f') + '">' + skIcon(id, 30) +
        '<div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px"><b style="font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + skName(id) + '</b><span style="margin-left:auto;flex:none;font-size:13px;color:#9aa3d1">Lv <b style="color:#e8eaf6">' + lv + '</b>/' + (d.max || 10) + '</span></div>' +
        '<div style="display:flex;align-items:center;gap:5px;font-size:12px;margin-top:1px"><span style="flex:none;background:' + kc + ';color:#fff;border-radius:4px;padding:0 5px">' + kn + '</span><span style="min-width:0;color:#9aa3d1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + cond(id) + '</span>' +
        (G ? '<b style="margin-left:auto;flex:none;color:' + (G.per >= SK_MIN ? '#5ed39a' : '#9aa3d1') + '">' + (G.per >= 0 ? '+' : '') + (G.per * 100).toFixed(1) + '%' + (G.for ? '/แต้ม' : '') + '</b>' : '') + '</div></div></div>'; };
    let LI = null; try { LI = p ? ((mine.includes(ptab)) ? NC.lineInfo(p) : withJob(p, ptab, () => NC.lineInfo(p))) : null; } catch (e) { LI = null; }
    let LIe = null; try { if (p) { const sn = makeSnap(p, null), pr = priorAdd(sn, PD, ptab); if (!pr.err) { const a = Object.assign({}, pr.add); allocOrder(sn, PD.order[ptab] || [], jobPts(sn, ptab), a); LIe = lineAt(p, { job: ptab !== p.job ? ptab : null, snap: sn }, a); } } } catch (e) { LIe = null; }   // เรโซแนนซ์ตอนจบแผน
    const ROM = ['', 'I', 'II', 'III', 'IV'], lineHead = L => { const key = ptab + ':' + L.id, n = LI && LI.lineRes ? LI.lineRes[key] : null, t = LI && LI.lineTier ? LI.lineTier[key] : 0; let res = '';
      if (n != null && NC.lineResGoal) { let cap = 0; try { cap = NC.lineResCap(p, ptab, L.id); } catch (e) { } const ne = LIe && LIe.lineRes ? LIe.lineRes[key] : null, te = LIe && LIe.lineTier ? LIe.lineTier[key] : 0; res = '<span style="margin-left:auto;font-size:12px;color:#9aa3d1;text-align:right">เรโซแนนซ์ ' + NC.lineResGoal(n, cap).words + (ne != null && ne !== n ? '<br><b style="color:#8fe3b0">→ จบแผน ' + ne + (te ? ' · ขั้น ' + (ROM[te] || te) + ' +' + ((NC.RES_DMG || [])[te] || 0) + '%' : '') + '</b>' : '') + '</span>'; }
      return '<div style="display:flex;align-items:center;gap:6px;padding:4px 6px;border-radius:7px;background:#232a4d;margin-top:6px"><b style="font-size:14px">สาย' + L.name + '</b>' + (L.auto ? '<span style="font-size:11px;background:#3a4475;border-radius:4px;padding:0 4px">ตีปกติ</span>' : '') + (t ? '<span style="font-size:11px;background:#5a4a1d;color:#ffd873;border-radius:4px;padding:0 4px">ขั้น ' + (ROM[t] || t) + ' +' + ((NC.RES_DMG || [])[t] || 0) + '%</span>' : '') + res + '</div>'; };
    const lines = ((JOBS()[ptab] || {}).lines || []), blocks = lines.map(L => ({ h: lineHead(L), ids: jobSk.filter(id => D0[id].line === L.id) })).filter(b => b.ids.length), loose = jobSk.filter(id => !lines.some(L => L.id === D0[id].line));
    if (loose.length) blocks.push({ h: '<div style="padding:4px 6px;border-radius:7px;background:#232a4d;margin-top:6px"><b style="font-size:14px">สกิลนอกสาย</b></div>', ids: loose });
    c2 += (PD._lockMsg ? '<div style="margin-top:8px;padding:5px 9px;border-radius:8px;background:#3a2f12;color:#ffd27a;font-size:13px">' + PD._lockMsg + '</div>' : '') + '<div style="display:flex;gap:6px;margin:12px 0 4px">' + [['job', 'สกิล' + jobName(ptab) + ' ' + jobSk.length]].concat(gen.length ? [['gen', 'ทั่วไป ' + gen.length]] : []).map(([k, l]) => '<span data-ncstab="' + k + '" style="cursor:pointer;padding:3px 12px;border-radius:8px 8px 0 0;font-size:14px;' + (stab === k ? 'background:#6c8cff;color:#0b1030;font-weight:700' : 'background:#232a4d;color:#cfd6ff') + '">' + l + '</span>').join('') + ((isNow || FUT) ? '<span role="button" data-ncgain="1" style="margin-left:auto;align-self:center;cursor:pointer;font-size:13px;padding:2px 9px;border-radius:7px;background:#232a4d;border:1px solid #3a4475">' + (PD._gBusy ? '⏳ กำลังคิด % … <b data-ncstop="1" style="color:#ff8f8f">⏹ หยุด</b>' : GN ? '🔄 คิด % ใหม่' : '🔄 คิด % ของแต่ละสกิล') + '</span>' : '') + '<span style="' + ((isNow || FUT) ? '' : 'margin-left:auto;') + 'font-size:13px;color:#9aa3d1;align-self:center">กดแถว = เพิ่มเข้าแผน</span></div>' + (PD._gErr ? '<div style="font-size:13px;color:#ff8f8f">' + PD._gErr + '</div>' : '') +
      (stab === 'gen' ? '<div style="padding:4px 6px;border-radius:7px;background:#232a4d;margin-top:6px"><b style="font-size:14px">สกิลติดตัว (ทำงานตลอด)</b></div>' + gen.map(row).join('')
        : '<div style="column-count:' + (innerWidth < 900 ? 1 : 2) + ';column-gap:10px">' + blocks.map(b => '<div style="break-inside:avoid;margin-bottom:4px">' + b.h + b.ids.map(row).join('') + '</div>').join('') + '</div>') +
      '<div style="color:#9aa3d1;font-size:14px;margin-top:6px">' + (GN ? 'ตัวเลข % = เพิ่มขึ้นเท่าไหร่ถ้าอัป +1 (' + modeName(pmode, paoe) + ' · มอนมาตรฐาน Lv' + (FUT ? FUT.lvM : p ? p.lv : '-') + (FUT ? ' · จำลองเป็น' + jobName(ptab) + ' ตามแผน (บิลด์ในแผน +1 แต้ม)' : '') + ' · คิดจาก: <b style="color:#e8eaf6">' + (chipW ? itName(typeof chipW === 'object' ? chipW.id : chipW) + ' (ตามแผน)' + (curWt && curWt !== PD.wtype ? ' · ตอนนี้ถือ' + (WT_TH[curWt] || curWt) : '') : FUT && FUT.ctx.weapon ? itName(FUT.ctx.weapon) + ' (ตามแผน)' : 'อาวุธที่ถืออยู่') + '</b> · /แต้ม = ยังล็อก คิดเฉลี่ยรวมปูทาง) · ' : (isNow || FUT) && PD._gBusy ? 'กำลังคำนวณ +% ของแต่ละสกิล… · ' : '') + 'สกิลที่ต้องเรียนก่อน บอทลงให้เอง · กดซ้ำได้ (เช่น อัปตัวนี้ถึง 5 แล้วไปตัวอื่น แล้วกลับมาต่อ)</div>';
    c2 += '<div data-ncorder="1" style="font-weight:700;color:#cfd6ff;margin:14px 0 6px">📋 ลำดับอัปในแผน · ' + jobName(ptab) + ' <span style="font-weight:400;font-size:13px;color:#9aa3d1">(' + list.filter(e => e.id !== '_save').length + ' แถว)</span>' + (() => { const I = ordPts(list.filter(e => e.id !== '_save'), ptab); if (!I) return ''; const left = I.pts - I.used; return ' <span title="แต้มสกิลของคลาสนี้ที่แผนใช้ / มีให้ใช้" style="float:right;font-size:13px;font-weight:700;padding:1px 8px;border-radius:7px;background:#1c2140;color:' + (left <= 0 ? '#5ed39a' : left <= 3 ? '#ffd873' : '#9aa3d1') + '">แต้ม ' + I.used + '/' + I.pts + (left > 0 ? ' · เหลือ ' + left : ' · ครบ') + '</span>'; })() + '</div>';
    list.forEach((e, i) => {
      if (e.id === '_save') { const nx = planChain(PD)[planChain(PD).indexOf(ptab) + 1]; c2 += '<div style="display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:9px;background:#2a2617;border:1px dashed #8a7a3a;margin-bottom:5px;color:#ffd873"><span style="flex:1">💾 เก็บไว้ ' + (e.n || (() => { try { const sn = makeSnap(GM().player, null), pr = priorAdd(sn, PD, ptab), a = Object.assign({}, pr.add || {}), P = jobPts(sn, ptab); return Math.max(0, P - allocOrder(sn, PD.order[ptab] || [], P, a)); } catch (x) { return 0; } })()) + ' แต้ม → ใช้ตอนเป็น' + (nx ? jobName(nx) : 'คลาสถัดไป') + '</span><span data-ncx="' + i + '" style="cursor:pointer;padding:0 4px;color:#e07b7b">✕</span></div>'; return; }
      const max = (SKD()[e.id] || {}).max || 10, lv = Math.max(mine.includes(ptab) ? skLv(e.id) : 0, +((SKD()[e.id] || {}).free) || 0), done = lv >= Math.min(e.to || max, max);
      c2 += '<div data-ncrow="' + i + '" draggable="true" title="' + attrEsc(skTip(e.id, lv, Math.min(e.to || max, max)) + '\n— ลากเพื่อสลับที่ หรือลากไปวางบนชื่อแท็บคลาสอื่น') + '" style="display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:9px;background:#232a4d;border:1px solid #2c3354;margin-bottom:5px">' +
        skIcon(e.id, 22) + '<span style="flex:1;min-width:0">' + (i + 1) + '. ' + skName(e.id) + '</span><span style="color:#9aa3d1;font-size:15px">ถึง Lv</span>' +
        '<input data-ncl="' + i + '" type="number" min="1" max="' + max + '" value="' + Math.min(e.to || max, max) + '" style="width:44px;background:#151a33;color:#e8eaf6;border:1px solid #3a4475;border-radius:7px;padding:1px 4px;text-align:center">' +
        '<span style="color:' + (done ? '#5ed39a' : '#9aa3d1') + ';font-size:15px;min-width:44px;text-align:right">' + (done ? '✓ ครบ' : lv + '/' + Math.min(e.to || max, max)) + '</span>' +
        '<span data-ncu="' + i + '" style="cursor:pointer;padding:0 4px">▲</span><span data-ncd="' + i + '" style="cursor:pointer;padding:0 4px">▼</span><span data-ncx="' + i + '" style="cursor:pointer;padding:0 4px;color:#e07b7b">✕</span></div>';
    });
    // พรีวิวแต้มที่ค้าง (จำลองตามแผน)
    const sim = []; { const save = cfg.plan; cfg.plan = PD; try { for (let i = 0; i < left && i < 40; i++) { const nx = planNext(); if (!nx) break; SIM[nx.id] = (SIM[nx.id] || 0) + 1; sim.push(nx.id); } } finally { for (const k in SIM) delete SIM[k]; cfg.plan = save; } }
    const agg = {}; sim.forEach(id => { agg[id] = (agg[id] || 0) + 1; });
    const tip = left > 0 ? 'แต้มสกิลเหลือ ' + left + ' → ' + (sim.length ? Object.keys(agg).map(id => skName(id) + ' +' + agg[id]).join(', ') : '') + (sim.length < left ? (sim.length ? ' · ' : '') + 'เหลือไว้ (ไม่ได้ใส่ในแผน = บอทไม่ลง)' : '') : 'ไม่มีแต้มสกิลค้าง';
    c2 += '<div style="margin-top:10px;padding:7px 9px;border-radius:9px;background:#1d3b2c;color:#8fe3b0;font-size:15px">' + tip + '</div>';
    if (!PD.bar) PD.bar = {}; if (!Array.isArray(PD.buffs)) PD.buffs = [];
    let cur = []; try { cur = NC.jobSkills(p) || []; } catch (e) {}
    const chainSk = [...new Set([...cur, ...ch.flatMap(j => (JOBS()[j] || {}).skills || [])])].filter(id => SKD()[id]);   // รวมสกิลของคลาสที่เป็นอยู่ (เช่น นักเดินทาง)
    const usable = chainSk.filter(id => SKD()[id].active || SKD()[id].kind === 'buff' || SKD()[id].ult), buffs = chainSk.filter(id => SKD()[id].kind === 'buff');
    /* ดูล่วงหน้า: เปิดแท็บคลาสที่ยังไม่ถึง → แถบ/บัฟที่ขวาแสดงของช่วงนั้นตามไกด์ (อ่านอย่างเดียว) */
    const BK = ['q', 'e', 'r', 'f', '3', '4', '5', '6'], actPh = Array.isArray(PD.phases) ? PD.phases[PD.phaseIx] : null, pvPh = Array.isArray(PD.phases) ? PD.phases.find(x => x.type === 'path' && x.job === ptab) : null, PV = pvPh && pvPh !== actPh ? pvPh : null;
    const BAR = PV ? (() => { const b = {}; (PV.bar || []).forEach((id, i) => { if (BK[i]) b[BK[i]] = id; }); return b; })() : barOf(PD, ptab), KEEP = PV ? (PV.keep || []) : PD.buffs;
    const pvNote = PV ? '<div style="padding:6px 8px;border-radius:9px;background:#26304f;color:#9fb4ff;font-size:14px;margin-bottom:8px">👁 ดูล่วงหน้า · ช่วง ' + jobName(ptab) + ' · บอทจะใช้แถบ/บัฟนี้เมื่อถึงคลาสนี้ (แก้ตอนนี้ไม่ได้)</div>' : '';
    const exactBar = true;   /* ไม่มีแถบอัตโนมัติ: ช่องที่ไม่เลือก = ว่าง */   // เลือกแม้แต่ช่องเดียว → ช่องอื่นว่าง (ไม่ใช่อัตโนมัติ)
    const slotSel = k => { const id = BAR[k];   // ช่องแถบสกิล: ปุ่มกดเปิดรายการเลือก (มีรูป)
      return '<div ' + (PV ? 'data-ncpv="1"' : 'data-ncslot="' + k + '"') + ' style="cursor:' + (PV ? 'default' : 'pointer') + ';display:flex;align-items:center;gap:6px;padding:3px 6px;border-radius:8px;background:' + (id ? '#232a4d' : '#151a33') + ';border:1px ' + (id ? 'solid #3a4475' : 'dashed #4a5aa8') + ';' + (PICK === k ? 'outline:2px solid #6c8cff;' : '') + 'min-width:0"><span style="color:#9aa3d1;font-size:14px;width:22px;flex:none">' + k.toUpperCase() + (id ? '🔒' : '') + '</span>' +
        (id ? skIcon(id, 22) : exactBar ? '' : '<span style="width:22px;height:22px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;flex:none;background:#1a2550">🤖</span>') +
        '<span style="font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:' + (id ? '#e8eaf6' : exactBar ? '#6b748c' : '#8ea2ff') + '">' + (id ? skName(id) : exactBar ? 'ว่าง' : 'อัตโนมัติ') + '</span></div>'; };
    if (!Array.isArray(PD.stats)) PD.stats = [];
    const statHtml = () => { const base = p.base || {}, left = (() => { try { return NC.statusLeft(p); } catch (e) { return 0; } })(), ratio = PD.statMode === 'ratio', pre = presetFor(PD), eff = statEff(PD), sim = statSim(base, left, eff.rules, eff.mode, p.lv);
      const rows = PD.stats.map((r, i) => '<div style="display:flex;align-items:center;gap:5px;margin-bottom:4px"><span style="color:#9aa3d1;font-size:14px;width:14px">' + (i + 1) + '</span>' +
        '<select data-ncsk="' + i + '" style="background:#151a33;color:#e8eaf6;border:1px solid #3a4475;border-radius:7px;padding:2px;font-size:15px">' + STATS.map(k => '<option value="' + k + '"' + (r.k === k ? ' selected' : '') + '>' + k.toUpperCase() + '</option>').join('') + '</select>' +
        (ratio ? '<input data-ncsw="' + i + '" type="number" min="1" max="20" value="' + (r.w || 1) + '" title="น้ำหนัก" style="width:30px;background:#151a33;color:#ffd27a;border:1px solid #3a4475;border-radius:7px;padding:1px 3px;text-align:center;font-size:15px"><span style="color:#9aa3d1;font-size:14px">ส่วน</span>' : '') + '<span style="color:#9aa3d1;font-size:14px">ถึง</span><input data-ncsv="' + i + '" type="number" min="1" max="' + statMax() + '" value="' + (r.to || statMax()) + '" style="width:42px;background:#151a33;color:#e8eaf6;border:1px solid #3a4475;border-radius:7px;padding:1px 3px;text-align:center;font-size:15px">' +
        '<span style="font-size:14px;color:' + ((base[r.k] || 0) >= (r.to || statMax()) ? '#5ed39a' : '#9aa3d1') + ';min-width:28px;text-align:right">' + (base[r.k] || 0) + '</span>' +
        '<span data-ncsu="' + i + '" style="cursor:pointer;padding:0 2px">▲</span><span data-ncsd="' + i + '" style="cursor:pointer;padding:0 2px">▼</span><span data-ncsx="' + i + '" style="cursor:pointer;padding:0 2px;color:#e07b7b">✕</span></div>').join('');
      const tip = left > 0 ? 'แต้มสเตตัสเหลือ ' + left + (Object.keys(sim.add).length ? ' → ' + Object.keys(sim.add).map(k => k.toUpperCase() + ' +' + sim.add[k] + ' (' + (base[k] || 0) + '→' + sim.base[k] + ')').join(', ') + (sim.left ? ' · เหลือ ' + sim.left : '') : ' · ' + 'ครบตามแผนแล้ว เก็บไว้') : 'ไม่มีแต้มสเตตัสค้าง';
      const autoNote = !(PD.stats || []).length ? '<div style="padding:6px 8px;border-radius:9px;background:#3a3220;color:#ffd27a;font-size:14px;margin-bottom:5px">ยังไม่ได้ตั้ง → บอทไม่อัปสเตตัส · กด ⚡ ใส่สูตรแนะนำ ' + jobName(pre.id) + ' (' + presetTxt(pre.rules) + ') หรือ + เพิ่มเงื่อนไขเอง</div>' : '';
      const mb = (m, lbl) => '<span data-ncsmode="' + m + '" style="cursor:pointer;padding:2px 9px;border-radius:7px;font-size:14px;white-space:nowrap;' + ((PD.statMode || 'seq') === m ? 'background:#3b4ca0;color:#fff' : 'color:#9aa3d1') + '">' + lbl + '</span>';
      return '<div style="font-weight:700;color:#cfd6ff;margin:6px 0">5 · สเตตัส <span style="color:#9aa3d1;font-weight:400;font-size:14px">' + STATS.map(k => k.toUpperCase() + ' ' + (base[k] || 0)).join(' · ') + '</span></div>' +
        '<div style="display:flex;align-items:center;gap:4px;margin-bottom:6px"><span style="display:inline-flex;background:#151a33;border:1px solid #3a4475;border-radius:8px;padding:2px">' + mb('seq', 'ตามลำดับ') + mb('ratio', 'ตามอัตราส่วน') + '</span>' +
        '</div>' + '<span data-ncspre="1" style="display:inline-block;cursor:pointer;font-size:14px;color:#ffd27a;border:1px dashed #6b5a2a;border-radius:7px;padding:1px 8px;margin-bottom:5px">⚡ สูตรแนะนำ ' + jobName(pre.id) + ': ' + presetTxt(pre.rules) + '</span>' +
        '<div style="color:#9aa3d1;font-size:14px;margin-bottom:5px">' + (ratio ? 'อัปตัวที่ค่ายังต่ำกว่าสัดส่วนก่อน ให้ค่าสเตตัสเป็นไปตามจำนวนส่วน (ไม่เกินค่า "ถึง") · ตัวที่เกินเพดานเกม (' + Math.floor(statSoft(p.lv)) + ' ที่ Lv' + p.lv + ' ได้ผลแค่ 40%) จะอัปช้าลง' : 'อัปบรรทัดบนให้ถึงค่าที่ตั้งก่อน แล้วค่อยไปบรรทัดถัดไป') + '</div>' + rows +
        '<span data-ncsadd="1" style="display:inline-block;cursor:pointer;border:1px dashed #4a5aa8;color:#8ea2ff;border-radius:8px;padding:2px 10px;font-size:15px;margin:2px 0 6px">+ เพิ่มเงื่อนไข</span>' +
        autoNote + '<div style="padding:6px 8px;border-radius:9px;background:#1d3b2c;color:#8fe3b0;font-size:14px;margin-bottom:12px">' + tip + '</div>'; };
    const pickList = () => { if (!PICK) return ''; const learned = usable.filter(id => skLv(id) > 0), later = usable.filter(id => !(skLv(id) > 0));
      const opt = (id, lbl, dim) => '<div data-ncpick="' + id + '" style="cursor:pointer;display:flex;align-items:center;gap:7px;padding:4px 6px;border-radius:7px;' + ((barOf(PD, ptab)[PICK] || '') === id ? 'background:#243066;' : '') + (dim ? 'color:#9aa3d1;' : '') + '">' + (id ? skIcon(id, 22) : '<span style="width:22px;text-align:center">🤖</span>') + '<span>' + lbl + '</span></div>';
      return '<div style="margin-top:6px;padding:6px;border-radius:9px;background:#151a33;border:1px solid #3a4475;max-height:260px;overflow:auto"><div style="color:#9aa3d1;font-size:14px;margin:0 0 4px 4px">เลือกสกิลสำหรับช่อง ' + PICK.toUpperCase() + '</div>' + opt('', exactBar ? 'ว่าง (เอาออก)' : 'อัตโนมัติ (บอทใส่สกิลแรงสุด)') +
        learned.map(id => opt(id, skName(id))).join('') + (later.length ? '<div style="color:#9aa3d1;font-size:14px;margin:6px 0 2px 4px">ยังไม่เรียน (ใส่ให้เมื่อเรียนแล้ว)</div>' + later.map(id => opt(id, skName(id), true)).join('') : '') + '</div>'; };
    const c3 = '<div style="font-weight:700;color:#cfd6ff;margin-bottom:8px">3 · แถบสกิล</div>' + pvNote +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 8px">' + ['q', 'e', 'r', 'f', '3', '4', '5', '6'].map(slotSel).join('') + '</div>' + pickList() +
      '<div style="color:#9aa3d1;font-size:14px;margin:5px 0 12px">' + 'แถบของ ' + jobName(ptab) + ((PD.barJob && PD.barJob[ptab]) ? '' : ' (ยังไม่ได้แยก = ใช้แถบรวม)') + ' · ' + 'ช่องที่ไม่ได้เลือก = ว่าง · สกิลที่ยังไม่ได้เรียน ช่องจะว่างไว้จนกว่าจะเรียน' + ' · สกิลที่ยังไม่เรียน ใส่ให้เมื่อเรียนแล้ว</div>' +
      '<div style="font-weight:700;color:#cfd6ff;margin-bottom:6px">4 · บัฟที่คงไว้</div>' +
      (buffs.length ? buffs.map(id => { const on = KEEP.includes(id); return '<div ' + (PV ? 'data-ncpv="1"' : 'data-ncbuff="' + id + '"') + ' style="cursor:' + (PV ? 'default' : 'pointer') + ';display:flex;align-items:center;gap:7px;margin-bottom:4px"><span style="width:14px;height:14px;border-radius:4px;display:inline-block;' + (on ? 'background:#6c8cff' : 'border:1px solid #3a4475') + '"></span>' + skIcon(id, 20) + skName(id) + (skLv(id) > 0 ? '' : ' <span style="color:#9aa3d1;font-size:14px">(ยังไม่เรียน)</span>') + '</div>'; }).join('') : '<div style="color:#9aa3d1;font-size:15px">สายนี้ไม่มีสกิลบัฟ</div>') +
      '<div style="color:#9aa3d1;font-size:14px;margin:3px 0 12px">ออโต้ของเกมจะกดบัฟซ้ำเองเมื่อใกล้หมด</div>' +
      statHtml() +
      '<div style="font-weight:700;color:#cfd6ff;margin-bottom:6px">ใช้แผนนี้</div>' +
      '<div data-ncstat="1" style="cursor:pointer;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:' + (cfg.statLearn ? '#1d3b2c' : '#232a4d') + ';border:1px solid ' + (cfg.statLearn ? '#2f7a52' : '#2c3354') + ';margin-bottom:5px">' + ckBox(cfg.statLearn) + '📊 ลงสเตตัสตามแผนเอง <span style="margin-left:auto;font-size:14px;color:' + (cfg.statLearn ? '#5ed39a' : '#9aa3d1') + '">' + (cfg.statLearn ? 'เปิด' : 'ปิด') + '</span></div>' +
      '<div data-ncon="1" style="cursor:pointer;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:' + (cfg.skillLearn ? '#1d3b2c' : '#232a4d') + ';border:1px solid ' + (cfg.skillLearn ? '#2f7a52' : '#2c3354') + ';margin-bottom:5px">' + ckBox(cfg.skillLearn) + '📈 อัปสกิลตามแผนเอง <span style="margin-left:auto;font-size:14px;color:' + (cfg.skillLearn ? '#5ed39a' : '#9aa3d1') + '">' + (cfg.skillLearn ? 'เปิด' : 'ปิด') + '</span></div>' +
      '<div data-ncpromo="1" style="cursor:pointer;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:' + (cfg.autoPromote ? '#1d3b2c' : '#232a4d') + ';border:1px solid ' + (cfg.autoPromote ? '#2f7a52' : '#2c3354') + ';margin-bottom:5px">' + ckBox(cfg.autoPromote) + '⭐ เลื่อนขั้นตามแผนเอง <span style="margin-left:auto;font-size:14px;color:' + (cfg.autoPromote ? '#5ed39a' : '#9aa3d1') + '">' + (cfg.autoPromote ? 'เปิด' : 'ปิด') + '</span></div>' +
      '<div data-ncarst="1" style="cursor:pointer;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:' + (cfg.autoReset ? '#1d3b2c' : '#232a4d') + ';border:1px solid ' + (cfg.autoReset ? '#2f7a52' : '#2c3354') + ';margin-bottom:5px" title="ถึง Lv40 รีเซ็ตฟรีที่ลุงโกโก้ตามไกด์ · ไม่ใช้รีเซ็ต S2/ของขวัญ · ไม่เสียเหรียญ">' + ckBox(cfg.autoReset) + '🔁 รีเซ็ตเองช่วงฟรี (≤ Lv40) <span style="margin-left:auto;font-size:14px;color:' + (cfg.autoReset ? '#5ed39a' : '#9aa3d1') + '">' + (cfg.autoReset ? 'เปิด' : 'ปิด') + '</span></div>' +
      '<div data-ncbaron="1" style="cursor:pointer;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:' + (cfg.skillBar ? '#1d3b2c' : '#232a4d') + ';border:1px solid ' + (cfg.skillBar ? '#2f7a52' : '#2c3354') + '">' + ckBox(cfg.skillBar) + '🗡 จัดแถบสกิลเอง <span style="margin-left:auto;font-size:14px;color:' + (cfg.skillBar ? '#5ed39a' : '#9aa3d1') + '">' + (cfg.skillBar ? 'เปิด' : 'ปิด') + '</span></div>' +
      '<div style="color:#9aa3d1;font-size:14px;margin-top:6px">อัปสกิล/เลื่อนขั้นย้อนไม่ได้ · เลื่อนขั้นเมื่อ Job เต็ม (คลาส 3 ต้อง Base Lv ถึงด้วย)</div>';
    const keep = PW.firstElementChild ? PW.firstElementChild.scrollTop : 0;   // จำตำแหน่งเลื่อนไว้ วาดใหม่แล้วไม่ดีดขึ้นบนสุด
    PW.innerHTML = '<div style="width:min(1180px,97vw);max-height:90vh;overflow:auto;background:#151a33;border:1px solid #2c3354;border-radius:14px;padding:14px 16px;box-sizing:border-box">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;position:sticky;top:-14px;z-index:5;margin:-14px -16px 12px;padding:14px 16px 10px;background:#151a33;border-radius:14px 14px 0 0"><div><b style="font-size:19px">📋 วางแผนบิลด์</b> <span style="color:#9aa3d1;font-size:15px;margin-left:6px">' + jobName(p.job) + ' Lv' + p.lv + ' · Job ' + p.jobLv + '/' + ((JOBS()[p.job] || {}).maxJob || '-') + ' · แต้มสกิลเหลือ ' + left + (() => { try { return ' · สเตตัสเหลือ ' + NC.statusLeft(p); } catch (e) { return ''; } })() + '</span></div>' +
      '<div>' + btn('reset', S.prst && Date.now() - S.prst < 3000 ? '⚠ กดอีกครั้งเพื่อล้าง' : '🗑 ล้างแผน', false, S.prst && Date.now() - S.prst < 3000 ? ' title="กดซ้ำภายใน 3 วิ"' : ' title="ล้างแผนในหน้านี้ (ยังไม่บันทึกจนกว่าจะกดบันทึก)"') + btn('code', '🔗 รหัสบิลด์') + btn('save', 'บันทึก', true) + btn('close', '✕ ปิด') + '</div></div>' +
      (PCODE ? '<div style="background:#1c2140;border-radius:11px;padding:10px 11px;margin-bottom:12px"><div style="font-weight:700;color:#cfd6ff;margin-bottom:6px">🔗 รหัสบิลด์ <span style="color:#9aa3d1;font-weight:400;font-size:14px">ย้ายแผนไปเครื่อง/ตัวละครอื่น หรือแชร์ให้เพื่อน</span></div>' +
        '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><input readonly value="' + planEncode(PD) + '" style="flex:1;min-width:0;background:#151a33;color:#9aa3d1;border:1px solid #3a4475;border-radius:7px;padding:4px 6px;font-size:14px">' + btn('copy', 'คัดลอก') + '</div>' +
        '<div style="display:flex;gap:6px;align-items:center"><textarea data-nccode="1" placeholder="วางรหัส NCB1:... ตรงนี้" style="flex:1;min-width:0;height:34px;background:#151a33;color:#e8eaf6;border:1px solid #3a4475;border-radius:7px;padding:4px 6px;font-size:14px;resize:vertical"></textarea>' + btn('paste', 'ใช้รหัสนี้', true) + '</div>' +
        (PCODEMSG ? '<div style="font-size:15px;margin-top:6px;color:' + (/^✓/.test(PCODEMSG) ? '#5ed39a' : /^🗑/.test(PCODEMSG) ? '#ffd27a' : '#e07b7b') + '">' + PCODEMSG + '</div>' : '') + '</div>' : '') +
      '<div style="display:grid;grid-template-columns:' + (innerWidth < 900 ? 'minmax(0,1fr)' : '180px minmax(0,1fr) 290px') + ';gap:12px"><div style="' + B + '">' + c1 + '</div><div style="' + B + '">' + c2 + '</div><div style="' + B + '">' + c3 + '</div></div></div>';
    if (PW.firstElementChild) PW.firstElementChild.scrollTop = keep;
  };
  const apMsg = m => { if (!PD) return; PD._apMsg = m; const el = PW && PW.querySelector('[data-apmsg]'); if (el) el.textContent = m; else drawPlanner(); };   // อัปเดตความคืบหน้าโดยไม่วาดทั้งหน้า
  const onPlanClick = e => {
    const t = e.target, g = s => { const el = t.closest('[' + s + ']'); return el && el.getAttribute(s); };
    if (t === PW || g('data-ncb') === 'close') { closePlanner(); return; }
    if (g('data-ncb') === 'code') { PCODE = !PCODE; PCODEMSG = ''; drawPlanner(); return; }
    if (g('data-ncb') === 'copy') { const code = planEncode(PD); const done = () => { PCODEMSG = '✓ คัดลอกแล้ว'; drawPlanner(); }; try { navigator.clipboard.writeText(code).then(done, () => { const i = PW.querySelector('input[readonly]'); if (i) { i.select(); document.execCommand('copy'); } done(); }); } catch (e) { done(); } return; }
    if (g('data-ncb') === 'paste') { const ta = PW.querySelector('[data-nccode]'); PCODEMSG = ''; try { const o = planDecode(ta && ta.value); const mine = myChain(); for (const k of PLAN_KEYS) { if (o[k] != null) PD[k] = o[k]; else delete PD[k]; } PD.order = PD.order || {}; PD._ph = null; PD._bl = null; PD._ap = null;   /* รหัส = แผนทั้งชุด: ค่าที่รหัสไม่มี (เช่น ไกด์รายช่วงเก่า) ต้องล้างทิ้ง ไม่งั้นแถบ/บัฟของไกด์เก่าค้าง */ PD.path = PD.path || {}; mine.forEach((j, i) => { if (PD.path[i + 1] !== j) PCODEMSG = 'หมายเหตุ: ใช้คลาสที่เป็นอยู่แทนในรหัส'; PD.path[i + 1] = j; }); PCODEMSG = '✓ ใช้รหัสแล้ว (กดบันทึกเพื่อเก็บ)' + (PCODEMSG && !/^✓/.test(PCODEMSG) ? ' · ' + PCODEMSG : ''); } catch (e) { PCODEMSG = 'ใช้รหัสไม่ได้: ' + e.message; } drawPlanner(); return; }
    if (g('data-ncb') === 'undo') { if (!cfg.planUndo) return; PD = JSON.parse(JSON.stringify(cfg.planUndo)); if (!PD.path) PD.path = {}; if (!PD.order) PD.order = {}; PICK = null; S.prst = 0;
      PCODEMSG = '✓ โหลดแผนก่อนหน้าแล้ว (' + (planChain(PD).map(jobName).join(' → ') || '-') + ') · กด "บันทึก" เพื่อใช้'; PCODE = true; drawPlanner(); return; }
    if (g('data-ncb') === 'reset') {   // ล้างแผน: กดสองครั้งภายใน 3 วิ · ล้างแค่ในหน้านี้ ต้องกดบันทึกถึงมีผล · ไม่แตะสกิล/สเตตัสที่อัปไปแล้วในเกม
      if (!(S.prst && Date.now() - S.prst < 3000)) { S.prst = Date.now(); drawPlanner(); setTimeout(() => { if (PD) drawPlanner(); }, 3100); return; }
      S.prst = 0; PD = { path: {}, order: {}, auto: false, bar: {}, buffs: [], buffsTouched: false, stats: [], cleared: true }; myChain().forEach((j, i) => { PD.path[i + 1] = j; }); PICK = null;
      PCODEMSG = '🗑 ล้างแผนแล้ว (เหลือแค่อาชีพที่เป็นอยู่) · กด "บันทึก" เพื่อใช้ หรือ "✕ ปิด" เพื่อยกเลิก'; PCODE = true; drawPlanner(); return; }
    if (g('data-ncb') === 'save') {
      // ล้างแผนแล้วไม่ได้ตั้งอะไรเพิ่ม = ไม่มีแผน (บอทไม่แตะสกิล/สเตตัส/อาชีพ) · ถ้าตั้งอะไรต่อหลังล้าง ถือเป็นแผนใหม่
      const chain = myChain(), empty = PD.cleared && !Object.keys(PD.path || {}).some(t => PD.path[t] && PD.path[t] !== chain[+t - 1]) && !Object.values(PD.order || {}).some(a => a && a.length) && !Object.values(PD.bar || {}).some(Boolean) && !PD.buffsTouched && !(PD.stats || []).length && !PD.statMode;
      delete PD.cleared;
      if (cfg.plan && JSON.stringify(cfg.plan) !== JSON.stringify(PD)) cfg.planUndo = JSON.parse(JSON.stringify(cfg.plan));
      if (empty) { cfg.plan = null; save(); log('🗑 ล้างแผนบิลด์แล้ว → บอทไม่แตะสกิล สเตตัส และอาชีพ จนกว่าจะวางแผนใหม่' + (cfg.planUndo ? ' (ย้อนกลับได้ที่ ↩ ในหน้าวางแผน)' : '')); closePlanner(); return; }
      cfg.plan = PD; save(); log('บันทึกแผนบิลด์: ' + planChain(PD).map(jobName).join(' → ')); closePlanner(); if (!applyPlan()) { applyBuffs(); if ((cfg.skillBar || cfg.skillLearn) && !S.busy) { S.busy = true; doSkills().catch(() => {}).finally(() => { S.busy = false; ui(); }); } } ui(); return; }
    const pj = g('data-ncj'); if (pj) { const [t1, j] = pj.split(':'), tn = +t1; if (myChain()[tn - 1]) return; PD.path[tn] = j; for (let k = tn + 1; k <= 3; k++) if (PD.path[k] && JOBS()[PD.path[k]] && JOBS()[PD.path[k]].from !== PD.path[k - 1]) delete PD.path[k]; drawPlanner(); return; }
    const sl = g('data-ncslot'); if (sl) { PICK = PICK === sl ? null : sl; drawPlanner(); return; }
    const pk = g('data-ncpick'); if (pk != null && PICK) { if (!PD.barJob) PD.barJob = {}; if (!PD.barJob[ptab]) PD.barJob[ptab] = Object.assign({}, PD.bar || {}); const B = PD.barJob[ptab]; if (pk) { for (const k in B) if (B[k] === pk) delete B[k]; B[PICK] = pk; } else delete B[PICK]; PICK = null; drawPlanner(); return; }
    if (PICK) { PICK = null; drawPlanner(); }
    const pt = g('data-nct'); if (pt) { ptab = pt; drawPlanner(); return; }
    const L = PD.order[ptab] || [];
    const add = g('data-ncadd'); if (add) { planAddSkill(add); return; }
    const up = g('data-ncu'), dn = g('data-ncd'), x = g('data-ncx');
    const tryOrd = (nl, why) => { if (orderBad(L, ptab) == null) { const b = orderBad(nl, ptab); if (b) { PD._lockMsg = '🔒 ' + why + ': ' + skName(b) + ' ต้องมีสกิลที่ต้องเรียนก่อนอยู่ข้างหน้า'; drawPlanner(); return false; } } PD._lockMsg = null; PD.order[ptab] = nl; drawPlanner(); return true; };
    if (up != null && +up > 0) { const nl = L.slice(); [nl[+up - 1], nl[+up]] = [nl[+up], nl[+up - 1]]; tryOrd(nl, 'เลื่อนขึ้นไม่ได้'); return; }
    if (dn != null && +dn < L.length - 1) { const nl = L.slice(); [nl[+dn + 1], nl[+dn]] = [nl[+dn], nl[+dn + 1]]; tryOrd(nl, 'เลื่อนลงไม่ได้'); return; }
    if (x != null) { const nl = L.slice(); nl.splice(+x, 1); tryOrd(nl, 'ลบไม่ได้'); return; }
    { const m = g('data-ncmode'); if (m) { if (t.matches && t.matches('input') && normMode(PD.mode) === m) return; PD.mode = m; PD._gk = null; drawPlanner(); return; } }
    { const t = g('data-ncstab'); if (t) { PD._stab = t; drawPlanner(); return; } }
    { const f = g('data-ncfrom'); if (f) { PD.from = f; drawPlanner(); return; } }
    { const sc = g('data-ncscope'); if (sc) { PD.scope = sc; drawPlanner(); return; } }
    if (g('data-ncstop')) { PL_STOP = true; return; }
    if (g('data-ncreset')) { if (PD._rcBusy) return; PD._rcBusy = true; PD._rcMsg = 'เริ่มเทียบ…'; PL_STOP = false; drawPlanner();
      resetCheck(PD, PD.mode, PD.aoeN, m => { PD._rcMsg = m; const el = PW && PW.querySelector('[data-rcmsg]'); if (el) el.textContent = m; }).then(r => { PD._rc = r || { err: 'คำนวณไม่ได้' }; PD._rcMsg = ''; })
        .catch(e => { PD._rc = null; PD._rcMsg = e && e.message === 'STOP' ? '⏹ หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e); }).finally(() => { PD._rcBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (g('data-ncuserst') && PD._rc && PD._rc.zero) { const r = PD._rc; PD.order[r.job] = r.zero.order.map(e => Object.assign({}, e)); if (r.zero.stats.length) { PD.stats = r.zero.stats.map(x => Object.assign({}, x)); PD.statMode = 'ratio'; } PD.from = 'zero'; PD._apMsg = '✓ ใส่แผนรีเซ็ตแล้ว → บันทึก แล้วไปรีเซ็ตสกิลในเกม'; PD._apErr = false; drawPlanner(); return; }
    if (g('data-ncgain')) { const Q = PD._gq; if (PD._gBusy || !Q) return; const p = GM().player; PD._gBusy = true; PD._gErr = null; PL_STOP = false; drawPlanner();
      skBest(p, Q.ctx, Q.add).then(B => { PD._gk = Q.gk; PD._gain = {}; for (const c of (B && B.list) || []) { const k = c.for || c.id; if (!(k in PD._gain)) PD._gain[k] = c; } if (!B) PD._gErr = 'คิดไม่ได้ (แมพนี้ยังไม่มีข้อมูลมอน)'; })
        .catch(e => { PD._gErr = e && e.message === 'STOP' ? 'หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._gBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (g('data-ncusepath') && PD._apP) { const r = PD._apP; for (const j in r.orders) PD.order[j] = r.orders[j].map(e => Object.assign({}, e)); if (r.stats.length) { PD.stats = r.stats.map(x => Object.assign({}, x)); PD.statMode = 'ratio'; }
      PD.wtype = r.wt; PD.wplan = Object.assign({}, r.wseg || {}); PD.mode = r.mode; if (r.mode === 'aoe') PD.aoeN = r.n; PD.from = r.from; PD.wsrc = r.wsrc; PD.wobj = r.wsrc === 'own' && r.w && typeof r.w === 'object' ? Object.assign({}, r.w) : null; PD._sc = null;
      const cj = (GM().player || {}).job; PD.guide = null; if (r.guide && r.guide.reset && cj && r.orders[cj]) { PD.guide = { resetLv: r.guide.reset.lv, after: JSON.parse(JSON.stringify(r.orders)), seen: null, pending: true }; PD.order[cj] = r.guide.reset.farmOrder.map(e => Object.assign({}, e)); }
      PD._apMsg = '✓ ใช้แผนทั้งเส้นทาง (' + Object.keys(r.orders).map(jobName).join(', ') + ')' + (PD.guide ? ' · ช่วงแรกใช้แบบฟาร์มไว แล้วรีเซ็ตตอน Lv' + PD.guide.resetLv : '') + ' → ตรวจแต่ละแท็บแล้วกดบันทึก'; PD._apErr = false; drawPlanner(); return; }
    { const w = g('data-ncwsrc'); if (w) { PD.wsrc = w; drawPlanner(); return; } }
    if (g('data-ncusephase') && PD._ph) { const r = PD._ph; PD.phases = JSON.parse(JSON.stringify(r.phases.map(x => ({ type: x.type, job: x.job, k: x.k, lv: x.lv, orders: x.orders, bar: x.bar, keep: x.keep, wt: x.wt, sh: !!x.sh, saved: x.saved || 0, dps: x.dps, mode: x.mode })))); PD.bname = r.bname;
      const fa = r.phases.find(x => x.type === 'farm'), hasR = r.phases.some(x => x.type === 'reset'); PD.pathOn = !hasR; PD.missed = false; PD.farmChk = fa ? +((GM().player || {}).lv) || 1 : null;
      PD.resetWant = fa && fa.resetNow ? { kind: 'farm', gain: fa.resetNow, t: Date.now() } : (!fa && hasR ? { kind: 'path', t: Date.now() } : null); PD.phaseIx = null; PD.resetWait = null;
      const k0 = Math.max(0, PD.phases.findIndex(x => (x.type === 'farm' && !PD.pathOn) || (x.type === 'path' && PD.pathOn && x.job === (GM().player || {}).job))); phaseApply(PD, k0);
      { const LP = r.phases.filter(x => x.type === 'path').pop(); if (LP) for (const j in (LP.orders || {})) if (!(PD.order[j] && PD.order[j].length)) PD.order[j] = LP.orders[j].map(e => Object.assign({}, e)); }   /* แท็บคลาสถัดไปโชว์แผนเต็มตั้งแต่ตอนนี้ (บอทจะเปลี่ยนมาใช้ของช่วงนั้นเองเมื่อถึงคลาส) */
      const L = r.phases[r.phases.length - 1]; if (L.stats && L.stats.length) { PD.stats = L.stats.map(x => Object.assign({}, x)); PD.statMode = 'ratio'; }
      PD.wplan = {}; for (const x of r.phases) if (x.type === 'path' && x.wt) PD.wplan[x.job] = x.wt; PD.wtype = L.wt; PD.mode = L.mode; PD.aoeN = r.n; PD.guide = null; PD.auto = false;
      PD._apMsg = '✓ ใช้ไกด์ ' + r.bname + ' → กดบันทึก' + (PD.resetWant ? ' · บอทจะรีเซ็ตฟรีที่ลุงโกโก้รอบหน้าที่กลับค่าย' : ''); PD._apErr = false; drawPlanner(); return; }
    { const bb = g('data-ncbuild'); if (bb && PD._bl) { if (PD._apBusy) return; const [cat, k] = bb.split(':'), b = (cat === 'f' ? PD._bl.farm : PD._bl.boss)[+k]; if (!b) return;
        if (PD._bl.only) { const job = PD._bl.only, snF = ONLY_SN[job]; if (!snF) { PD._apErr = true; PD._apMsg = 'ผลหมดอายุ กดคิดใหม่'; drawPlanner(); return; } const sq = reqSort(snF, toSeqA(b.add), {}), L = [], cur = {}; for (const id of sq) { cur[id] = (cur[id] != null ? cur[id] : skLvS(snF, {}, id)) + 1; const T = L[L.length - 1]; if (T && T.id === id) T.to = cur[id]; else L.push({ id, to: cur[id] }); }
          PD.order[job] = L; PD.wtype = b.wt; PD.wplan = null; PD._apErr = false; PD._apMsg = '✓ ใช้แผน ' + (WT_TH[b.wt] || b.wt) + (b.sh ? ' + โล่' : '') + ' ลงลำดับอัปของ ' + jobName(job) + ' (' + sq.length + ' แต้ม) → ตรวจแล้วกดบันทึก'; drawPlanner(); return; }
        PD._apBusy = true; PD._apErr = false; PL_STOP = false; const nm = (WT_TH[b.wt] || b.wt) + (b.sh ? ' + โล่' : '') + ' · ' + b.lineName + (cat === 'f' ? ' (ฟาร์ม)' : ' (บอส)'); PD._apMsg = 'กำลังทำแผนเต็มของ ' + nm + '…'; drawPlanner();
        planPhases(PD, Object.assign({}, b, { bkey: cat + ':' + (b.skey || b.wt), bname: nm }), cat, gN(), apMsg).then(r => { if (!r || r.err) { PD._apErr = true; PD._apMsg = (r && r.err) || 'คำนวณไม่ได้'; return; } PD._ph = r; PD._apP = null; PD._apMsg = 'ดูไกด์ด้านล่าง แล้วกด "ใช้ไกด์นี้" → บันทึก'; })
          .catch(e => { PD._apErr = true; PD._apMsg = e && e.message === 'STOP' ? '⏹ หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._apBusy = false; if (PW && PD) drawPlanner(); }); return; } }
    if (g('data-ncone')) { if (PD._apBusy || !ptab) return; if (!ensureAstral()) { PD._apErr = true; PD._apMsg = 'ไกด์รองรับเฉพาะสายจอมเวทดาราจักร (ตัวละครนี้อยู่คนละสาย)'; drawPlanner(); return; } const job = ptab; PD._apBusy = true; PD._apErr = false; PL_STOP = false; PD._apMsg = 'เริ่มคิดเฉพาะ ' + jobName(job) + '…'; drawPlanner();
      planBuilds(PD, gN(), apMsg, { only: job }).then(r => { if (!r || r.err) { PD._apErr = true; PD._apMsg = (r && r.err) || 'คำนวณไม่ได้'; return; } PD._bl = r; PD._apP = null; PD._ph = null; PD._apMsg = 'เลือกสายด้านล่าง → ลงลำดับอัปของ ' + jobName(job); })
        .catch(e => { PD._apErr = true; PD._apMsg = e && e.message === 'STOP' ? '⏹ หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._apBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (g('data-nccmp')) { if (PD._apBusy) return; PD._apBusy = true; PD._apErr = false; PL_STOP = false; PD._apMsg = 'เริ่มเทียบ… (หลายสาย อาจนานหลายสิบนาที · กด ⏹ หยุดคิดได้)'; drawPlanner();
      planCompare(apMsg, g('data-nccmp') === 'q').then(r => { if (r && r.err) { PD._apErr = true; PD._apMsg = r.err; return; } PD._apMsg = r && r.stopped ? '⏹ หยุดแล้ว (ได้บางส่วน)' : '✓ เทียบเสร็จแล้ว'; })
        .catch(e => { PD._apErr = true; PD._apMsg = 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._apBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (g('data-ncauto') && PD.scope === 'path') { if (PD._apBusy) return; if (!ensureAstral()) { PD._apErr = true; PD._apMsg = 'ไกด์รองรับเฉพาะสายจอมเวทดาราจักร (ตัวละครนี้อยู่คนละสาย)'; drawPlanner(); return; } PD._apBusy = true; PD._apErr = false; PL_STOP = false; PD._apMsg = 'เริ่มคิด… (หลายสาย อาจนานหลายนาที)'; drawPlanner();
      planBuilds(PD, gN(), apMsg).then(r => { if (!r || r.err) { PD._apErr = true; PD._apMsg = (r && r.err) || 'คำนวณไม่ได้'; return; } PD._bl = r; PD._apP = null; PD._ph = null; PD._apMsg = 'เลือกสายด้านล่าง → ได้แผนเต็ม'; })
        .catch(e => { PD._apErr = true; PD._apMsg = e && e.message === 'STOP' ? '⏹ หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._apBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (false && g('data-ncauto') && PD.scope === 'path') { if (PD._apBusy || !pathFinal(PD).done) return; PD._apBusy = true; PD._apErr = false; PL_STOP = false; PD._apMsg = 'เริ่มคิด… (ทั้งเส้นทาง อาจนานหลายนาที)'; drawPlanner();
      planPath(PD, normMode(PD.mode), apMsg, { from: PD.from, n: PD.aoeN, thr: PD.thr != null ? PD.thr : 3 }).then(r => { if (!r || r.err) { PD._apErr = true; PD._apMsg = (r && r.err) || 'คำนวณไม่ได้'; return; } PD._apP = r; PD._apMsg = 'ดูผลด้านล่าง แล้วกด "ใช้แผนนี้" → บันทึก'; })
        .catch(e => { PD._apErr = true; PD._apMsg = e && e.message === 'STOP' ? '⏹ หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._apBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (g('data-ncauto')) { if (PD._apBusy) return; const job = ptab, mode = normMode(PD.mode); PD._apBusy = true; PD._apErr = false; PL_STOP = false; PD._apMsg = 'เริ่มคิด…'; drawPlanner();
      planRun(PD, job, mode, apMsg, { from: PD.from, wsrc: PD.wsrc, n: PD.aoeN }).then(r => { if (!r || r.err) { PD._apErr = true; PD._apMsg = (r && r.err) || 'คำนวณไม่ได้'; return; } PD._ap = r; PD._apMsg = 'เลือกแผนด้านล่าง แล้วกดบันทึก'; })
        .catch(e => { PD._apErr = true; PD._apMsg = e && e.message === 'STOP' ? '⏹ หยุดแล้ว' : 'ผิดพลาด: ' + (e && e.message || e) + ' · ส่งรูปนี้มาได้เลย'; }).finally(() => { PD._apBusy = false; if (PW && PD) drawPlanner(); }); return; }
    { const o = g('data-ncapo'); if (o != null && !g('data-ncuse')) { PD._apOpen = PD._apOpen === +o ? -1 : +o; drawPlanner(); return; } }
    { const u = g('data-ncuse'); if (u != null && PD._ap) { const r = PD._ap.res[+u]; if (r) { PD.order[PD._ap.job] = r.order.map(e => Object.assign({}, e)); const now = PD._ap.job === (GM().player || {}).job;
        if (now && r.stats.length) { PD.stats = r.stats.map(x => Object.assign({}, x)); PD.statMode = 'ratio'; } PD.wtype = r.wt; PD.wplan = null; PD.mode = PD._ap.mode; if (PD._ap.mode === 'aoe') PD.aoeN = PD._ap.n; PD.from = PD._ap.from; PD.wsrc = PD._ap.wsrc; PD.wobj = PD._ap.wsrc === 'own' && r.w && typeof r.w === 'object' ? Object.assign({}, r.w) : null; PD._sc = null;
        PD._apMsg = '✓ ใช้แผน' + (WT_TH[r.wt] || r.wt) + ' (สกิล ' + r.seq.length + ' แต้ม' + (now && r.stats.length ? ' · สเตตัส ' + r.stats.map(x => x.k.toUpperCase() + ' ' + x.w).join(' : ') : '') + ') → ตรวจแล้วกดบันทึก'; PD._apErr = false; drawPlanner(); } return; } }
    if (g('data-ncscore')) { if (PD._scBusy) return; PD._scBusy = true; PL_STOP = false; drawPlanner(); const job = ptab;
      planScore(PD, job, PD._ap).then(r => { PD._sc = Object.assign({ job }, r || { err: 'คำนวณไม่ได้' }); }).catch(e => { PD._sc = { job, err: 'ผิดพลาด: ' + (e && e.message || e) }; }).finally(() => { PD._scBusy = false; if (PW && PD) drawPlanner(); }); return; }
    if (g('data-nca')) { PD.auto = !PD.auto; drawPlanner(); return; }
    if (g('data-ncon')) { cfg.skillLearn = !cfg.skillLearn; save(); drawPlanner(); return; }
    if (g('data-ncstat')) { cfg.statLearn = !cfg.statLearn; save(); drawPlanner(); return; }
    { const sm = g('data-ncsmode'); if (sm) { PD.statMode = sm; drawPlanner(); return; } }
    if (g('data-ncspre')) { PD.statMode = 'ratio'; PD.stats = presetFor(PD).rules; drawPlanner(); return; }
    if (g('data-ncsadd')) { const used = new Set(PD.stats.map(r => r.k)); PD.stats.push({ k: STATS.find(k => !used.has(k)) || 'int', w: 1, to: statMax() }); drawPlanner(); return; }
    { const SU = g('data-ncsu'), SD = g('data-ncsd'), SX = g('data-ncsx'), L2 = PD.stats;
      if (SU != null && +SU > 0) { [L2[+SU - 1], L2[+SU]] = [L2[+SU], L2[+SU - 1]]; drawPlanner(); return; }
      if (SD != null && +SD < L2.length - 1) { [L2[+SD + 1], L2[+SD]] = [L2[+SD], L2[+SD + 1]]; drawPlanner(); return; }
      if (SX != null) { L2.splice(+SX, 1); drawPlanner(); return; } }
    if (g('data-ncpromo')) { cfg.autoPromote = !cfg.autoPromote; save(); drawPlanner(); return; }
    if (g('data-ncarst')) { cfg.autoReset = !cfg.autoReset; save(); drawPlanner(); return; }
    if (g('data-ncbaron')) { cfg.skillBar = !cfg.skillBar; save(); drawPlanner(); return; }
    const bf = g('data-ncbuff'); if (bf) { PD.buffsTouched = true; const i = PD.buffs.indexOf(bf); if (i >= 0) PD.buffs.splice(i, 1); else PD.buffs.push(bf); drawPlanner(); return; }
  };
  const onPlanChange = e => { const sk = e.target.getAttribute('data-ncsk'), sv = e.target.getAttribute('data-ncsv'), sw = e.target.getAttribute('data-ncsw'); if (PD && (sk != null || sv != null || sw != null)) { const r = PD.stats[+(sk != null ? sk : sv != null ? sv : sw)]; if (r) { if (sk != null) r.k = e.target.value; else if (sw != null) r.w = Math.max(1, Math.min(20, num(e.target.value) || 1)); else r.to = Math.max(1, Math.min(statMax(), num(e.target.value))); } drawPlanner(); return; }
    if (e.target.getAttribute('data-ncpwt') && PD) { PD._pwt = e.target.value; return; }
    if (e.target.getAttribute('data-ncthr') && PD) { PD.thr = Math.max(0, Math.min(50, +e.target.value || 0)); return; }
    if (e.target.getAttribute('data-ncaoen') && PD) { PD.aoeN = aoeNOf(e.target.value); PD.mode = 'aoe'; PD._gk = null; setTimeout(() => { if (PW && PD) drawPlanner(); }, 0); return; }
    const bk = e.target.getAttribute('data-ncbar'); if (bk && PD) { if (!PD.barJob) PD.barJob = {}; if (!PD.barJob[ptab]) PD.barJob[ptab] = Object.assign({}, PD.bar || {}); const B = PD.barJob[ptab]; if (e.target.value) { for (const k in B) if (B[k] === e.target.value) delete B[k]; B[bk] = e.target.value; } else delete B[bk]; drawPlanner(); return; }
    const i = e.target.getAttribute('data-ncl'); if (i == null || !PD) return; const L = PD.order[ptab] || [], e0 = L[+i]; if (!e0) return;
    /* บังคับตามเกม: ช่วงเลเวลของแถวนี้ต้องมากกว่าแถวก่อนหน้าของสกิลเดียวกัน (หรือที่อัปไว้แล้ว) · ไม่เกินเลเวลสูงสุด · ไม่ชนแถวถัดไป · ไม่เกินแต้ม · ไม่ทำให้สกิลที่ต้องใช้มันขาดเงื่อนไข */
    const mx = (SKD()[e0.id] || {}).max || 10; let v = Math.min(mx, Math.max(1, num(e.target.value))), lo = simLvOf(e0.id, ptab, false), hi = mx;
    for (let k = 0; k < +i; k++) if (L[k].id === e0.id) lo = Math.max(lo, L[k].to || 0);
    for (let k = +i + 1; k < L.length; k++) if (L[k].id === e0.id) { hi = Math.min(hi, (L[k].to || mx) - 1); break; }
    if (lo + 1 > hi) { PD._lockMsg = '🔒 ' + skName(e0.id) + ': แถวนี้ไม่มีช่วงเลเวลให้ (แถวอื่นของสกิลนี้ครอบแล้ว) · ลบแถวนี้แทน'; drawPlanner(); return; }
    v = Math.max(lo + 1, Math.min(hi, v)); let nl = L.map((x, k) => k === +i ? Object.assign({}, x, { to: v }) : x);
    { const I = ordPts(nl, ptab); if (I && I.used > I.pts) { const v2 = v - (I.used - I.pts); if (v2 < lo + 1) { PD._lockMsg = '🔒 แต้มสกิลของ ' + jobName(ptab) + ' ไม่พอ (มี ' + I.pts + ')'; drawPlanner(); return; } v = v2; nl = L.map((x, k) => k === +i ? Object.assign({}, x, { to: v }) : x); PD._lockMsg = '🔒 ปรับเหลือ Lv' + v + ' เพราะแต้มสกิลของ ' + jobName(ptab) + ' มี ' + I.pts + ' แต้ม'; } else PD._lockMsg = null; }
    if (orderBad(L, ptab) == null) { const b = orderBad(nl, ptab); if (b) { PD._lockMsg = '🔒 แก้เลเวลไม่ได้: ' + skName(b) + ' ต้องมีสกิลที่ต้องเรียนก่อนอยู่ข้างหน้า'; drawPlanner(); return; } }
    PD.order[ptab] = nl; drawPlanner(); };
  // ---- ลงแต้มสกิล 1 แต้มที่สกิล id (เปิดหน้าต่างสกิล หาแท็บที่มีสกิลนั้น) ----
  const findSkillRow = async id => {   // หาแถวสกิลในหน้าต่างสกิล (ไล่ทุกแท็บ)
    const w = await openSkills(); if (!w) return null;
    let r = w.querySelector('.sk[data-id="' + id + '"]');
    if (!r) for (const tb of [...w.querySelectorAll('button[data-tab]')].map(b => b.dataset.tab)) { const b = skillWin() && skillWin().querySelector('button[data-tab="' + tb + '"]'); if (b) { fire(b); await sleep(250); } r = skillWin() && skillWin().querySelector('.sk[data-id="' + id + '"]'); if (r) break; }
    if (r) { r.click(); await waitFor(() => skillWin() && skillWin().querySelector('[data-f="card"][data-id="' + id + '"]'), 1500, 50); }
    return r;
  };
  const assignSlot = async (id, slot) => {
    try { if (NC.assignSlot && NC.saveGame) { NC.assignSlot(GM().player, slot, id); saveGame(); if ((GM().player.hotbar || {})[slot] === id) return true; } } catch (e) {}   // คำสั่งเกมตรง
    if (!(await findSkillRow(id))) return false;
    const arm = skillWin() && skillWin().querySelector('button[data-arm="' + id + '"]'); if (!arm) return false;
    arm.click(); await sleep(200);
    const sl = skillWin() && skillWin().querySelector('.slot[data-key="' + slot + '"]'); if (!sl) return false; sl.click();
    return !!(await waitFor(() => (GM().player.hotbar || {})[slot] === id, 2500, 100));
  };
  // บัฟที่คงไว้: ตั้งรายการ "คงบัฟ" ของออโต้ในเกมให้ตรงกับแผน (ออโต้ของเกมกดบัฟซ้ำเองเมื่อใกล้หมด)
  // ติ๊ก "ให้บอทกด" ในหน้าต่างออโต้ของเกม ทุกช่องแถบสกิลที่มีสกิล (ไม่งั้นออโต้ไม่ใช้สกิลนั้น)
  // จำสกิลในแต่ละช่องตอนบอทเห็นครั้งแรก (ก่อนบอทจัดแถบ) → ใช้แยกว่าช่องไหน "เพิ่งใส่สกิลใหม่" กับช่องที่ผู้เล่นตั้งติ๊กไว้เอง
  const slotSeenInit = () => { if (S.slotSeen) return; const p = GM() && GM().player; if (!p) return; S.slotSeen = {}; for (const k of ['q', 'e', 'r', 'f', '3', '4', '5', '6']) S.slotSeen[k] = (p.hotbar || {})[k] || null; };
  const applyAutoSlots = () => {
    try {
      const A = NC.Auto, p = GM() && GM().player; if (!A || !A.set || !p) return;
      slotSeenInit(); if (!S.slotSeen) return;
      const hb = p.hotbar || {}, sl = A.set.slots || (A.set.slots = {}), on = []; let ch = false;
      for (const k of ['q', 'e', 'r', 'f', '3', '4', '5', '6']) { const id = hb[k] || null; if (id === S.slotSeen[k]) continue; S.slotSeen[k] = id;   // ติ๊กเฉพาะช่องที่เพิ่งเปลี่ยนสกิล · ช่องที่ผู้เล่นเอาติ๊กออกเอง (สกิลเดิม) ไม่แตะ
        const want = !!id; if (!!sl[k] !== want) { sl[k] = want; ch = true; if (want) on.push(k.toUpperCase()); } }
      if (on.length && !A.set.skills) A.set.skills = true;
      if (ch) { if (A.saveSet) A.saveSet(); log('ออโต้: ติ๊กให้กดสกิลช่อง ' + (on.join(' ') || '(อัปเดต)')); }
    } catch (e) {}
  };
  const applyBuffs = () => {
    try {
      const A = NC.Auto, pl = cfg.plan; if (!A || !A.set || !pl || !Array.isArray(pl.buffs) || !pl.buffsTouched) return;   // ยังไม่เคยติ๊กบัฟในแผน → ไม่แตะค่าบัฟที่ตั้งไว้ในออโต้ของเกม
      const want = pl.buffs.filter(id => skLv(id) > 0), cur = A.set.keepBuffs || [];
      if (want.length === cur.length && want.every(id => cur.includes(id)) && (!want.length || A.set.skills)) return;
      A.set.keepBuffs = want; if (want.length) A.set.skills = true; if (A.saveSet) A.saveSet();
      log('บัฟที่คงไว้: ' + (want.length ? want.map(skName).join(', ') : '(ไม่มี)'));
    } catch (e) {}
  };
  // ใช้แผนทันทีด้วยคำสั่งเกม (ไม่เปิดหน้าต่าง ไม่ต้องรอบอทว่าง): อัปสกิลตามลำดับ → จัดแถบ → ตั้งบัฟ
  const whyNoLearn = id => { const p = GM().player, d = SKD()[id] || {}; try { if (NC.jobSkills && !NC.jobSkills(p).includes(id)) return 'ไม่ใช่สกิลของคลาสที่มี'; if (skLv(id) >= (d.max || 10)) return 'เต็มแล้ว'; if (NC.skillLeft(p) <= 0) return 'แต้มหมด'; if (!reqMet(id)) return 'ยังขาดสกิลก่อนหน้า'; } catch (e) {} return 'เกมไม่ยอม'; };
  // เลื่อนขั้นอาชีพตามแผน (เท่ากับกดปุ่ม "เป็น…" ในแท็บเลื่อนคลาสของเกม) · ทำเฉพาะเมื่อแผนเลือกคลาสถัดไปไว้แล้ว
  const promoteNext = () => {
    const p = GM() && GM().player, J = p && JOBS()[p.job]; if (!p || !J || !cfg.plan || !cfg.plan.path) return null;
    const nj = cfg.plan.path[(J.tier || 0) + 1], N = nj && JOBS()[nj]; if (!N) return null;
    if ((J.tier || 0) === 0 ? N.tier !== 1 : N.from !== p.job) return null;
    let max = J.maxJob; try { max = NC.jobMax(p); } catch (e) {}
    const ready = p.jobLv >= max && (J.tier !== 2 || p.lv >= (NC.CLASS3_BASE_LV || 0));
    return { id: nj, ready, need: J.tier === 2 ? 'Job ' + max + ' + Base Lv' + (NC.CLASS3_BASE_LV || '?') : 'Job ' + max };
  };
  const tryPromote = () => {
    if (!cfg.autoPromote) return false;
    const pr = promoteNext(); if (!pr || !pr.ready || !NC.HUD || !NC.HUD.changeJob) return false;
    const p = GM().player, from = p.job;
    try { NC.HUD.changeJob(pr.id); } catch (e) { log('เลื่อนขั้น: ผิดพลาด ' + e.message); return false; }
    if (GM().player.job === pr.id) { saveGame(); log('⭐ เลื่อนขั้น: ' + jobName(from) + ' → ' + jobName(pr.id) + ' (ตามแผน)'); S.promoLv = ''; return true; }
    if (S.promoFail !== pr.id) { S.promoFail = pr.id; log('เลื่อนขั้น: เกมไม่ยอมเปลี่ยนเป็น ' + jobName(pr.id) + ' (อาจต้องทำเงื่อนไขเพิ่ม)'); }
    return false;
  };
  // ---- สเตตัสตามแผน: กฎเรียงลำดับ "STAT ถึง N" · ใช้คำสั่งเกม raiseStat ----
  const STATS = ['str', 'agi', 'vit', 'int', 'dex', 'luk'];
  const statMax = () => (window.NC && NC.STAT_MAX) || 99;
  const statCostOf = v => { try { return NC.statCost(v); } catch (e) { return Math.floor((v - 1) / 10) + 2; } };
  // โหมด seq = อัปตามลำดับทีละบรรทัด · ratio = อัปให้ค่าสเตตัสเป็นสัดส่วนตามน้ำหนัก (เช่น INT 3 : DEX 1 : VIT 1) ไม่เกินค่า "ถึง"
  // เพดานสเตตัสของเกม (STAT_INFO): แต้มที่เกิน 30 + 0.55 × เลเวล (ไม่เกิน 80) ได้ผลแค่ 40% → โหมดอัตราส่วนจะลดความสำคัญตัวที่เกินเพดานลงตามนั้น
  const statSoft = lv => Math.min(80, 30 + 0.55 * (+lv || 1));
  // สูตรแนะนำตามอาชีพ (ชั้น 2 · ชั้น 3 ใช้ของสายแม่ · ชั้น 1 ใช้ของสายหลัก) — ค่าหลักตามประเภทดาเมจของเกม: ประชิด=STR, ธนู/ปืน=DEX, เวท/ฮีล=INT
  const STAT_PRESET = {
    traveler: 'str2,vit1,agi1',
    knight: 'str2,vit2,agi1', paladin: 'vit3,str2,int1', dragonknight: 'str3,vit1,agi1', swordmaster: 'str3,agi1,vit1', berserker: 'str3,vit1,agi1',
    mage: 'int3,dex1,vit1', archmage: 'int3,dex1,vit1', firemage: 'int3,dex1,vit1', icemage: 'int3,dex1,vit1', warlock: 'int3,dex1,vit1',
    archer: 'dex3,agi1,vit1', ranger: 'dex3,luk1,agi1', wolfhunter: 'dex3,agi1,vit1', bard: 'dex3,vit1,int1', gunslinger: 'dex3,luk1,agi1',
    rogue: 'str2,agi2,luk1', assassin: 'str2,luk2,agi1', shinobi: 'str3,agi1,vit1', reaper: 'str3,vit1,agi1', puppeteer: 'str3,vit1,agi1',
    priest: 'int3,vit1,dex1', bishop: 'int3,vit1,dex1', monk: 'str3,agi1,vit1', lightkeeper: 'int2,str1,vit1', wisp: 'int3,vit1,dex1'
  };
  const presetFor = pl => { const ch = planChain(pl), p = GM() && GM().player; let j = ch[ch.length - 1] || (p && p.job) || 'traveler';
    for (let i = 0; i < 4 && j && !STAT_PRESET[j]; i++) j = (JOBS()[j] || {}).from;
    const id = STAT_PRESET[j] ? j : 'traveler'; return { id, rules: STAT_PRESET[id].split(',').map(x => ({ k: x.slice(0, 3), w: +x.slice(3), to: statMax() })) }; };
  const presetTxt = r => r.map(x => x.k.toUpperCase() + ' ' + x.w).join(' : ');
  const statNext = (base, rules, mode, lv) => {
    if (mode === 'ratio') { let best = null, bv = Infinity; const cap = statSoft(lv);
      for (const r of rules || []) { const k = r.k, to = Math.min(r.to || statMax(), statMax()), w = Math.max(0.1, +r.w || 1); if (!STATS.includes(k) || (base[k] || 0) >= to) continue; const b = base[k] || 0, v = b >= cap ? (cap + (b - cap) / 0.4) / w : b / w; if (v < bv - 1e-9) { bv = v; best = k; } }
      return best; }
    for (const r of rules || []) { const k = r.k, to = Math.min(r.to || statMax(), statMax()); if (STATS.includes(k) && (base[k] || 0) < to) return k; } return null; };
  const statSim = (base, left, rules, mode, lv) => { const b = Object.assign({}, base), add = {}; for (let i = 0; i < 400; i++) { const k = statNext(b, rules, mode, lv); if (!k) break; const c = statCostOf(b[k] || 1); if (left < c) break; left -= c; b[k] = (b[k] || 0) + 1; add[k] = (add[k] || 0) + 1; } return { add, left, base: b }; };
  // ไม่ได้ตั้งเงื่อนไขสเตตัสเอง = ใช้สูตรแนะนำของอาชีพในแผน (โหมดอัตราส่วน) อัตโนมัติ · ต้องบันทึกแผนก่อน บอทถึงจะลงแต้ม
  const statEff = pl => (pl && pl.stats && pl.stats.length) ? { rules: pl.stats, mode: pl.statMode, auto: false } : { rules: [], mode: pl && pl.statMode, auto: false };   /* ไม่ได้ตั้งสเตตัสในแผน = บอทไม่อัป (ไม่มีสูตรอัตโนมัติ) */
  const applyStats = () => {
    const g = GM(), p = g && g.player; if (!cfg.statLearn || !p || !cfg.plan || !NC.raiseStat || !NC.statusLeft) return false;
    const E2 = statEff(cfg.plan), rules = E2.rules;
    let n = 0; const add = {};
    for (let i = 0; i < 400; i++) { const left = NC.statusLeft(p), k = statNext(p.base || {}, rules, E2.mode, p.lv); if (!k || left < statCostOf((p.base || {})[k] || 1)) break; if (!NC.raiseStat(p, k, 1)) { log('สเตตัส: เกมไม่ยอมเพิ่ม ' + k.toUpperCase()); break; } n++; add[k] = (add[k] || 0) + 1; }
    if (n) log('สเตตัส' + (E2.auto ? ' (สูตรแนะนำ ' + jobName(E2.id) + ')' : '') + ': ' + Object.keys(add).map(k => k.toUpperCase() + ' +' + add[k] + ' (' + p.base[k] + ')').join(', ') + ' · เหลือ ' + NC.statusLeft(p));
    return n > 0;
  };
  const applyPlan = () => {
    const g = GM(), p = g && g.player; if (!p || !window.NC || !NC.raiseSkill || !NC.assignSlot || !NC.saveGame) return false;
    slotSeenInit();
    let changed = false;
    if (tryPromote()) changed = true;
    if (applyStats()) changed = true;
    if (cfg.skillLearn && !resetHold()) {
      const skip = new Set();
      for (let i = 0; i < 80; i++) {
        let left = 0; try { left = NC.skillLeft(p); } catch (e) {} if (left <= 0) break;
        const nx = planNext(skip); let id = nx && nx.id, why = nx ? (nx.id !== nx.for ? 'ปูทาง ' + skName(nx.for) : 'ตามแผน') : '';
        if (!id && false) { const best = (skillListDef() || []).filter(x => x.canLearn && !skip.has(x.id)).map(x => ({ x, gain: x.next - x.now })).sort((a, b) => b.gain - a.gain)[0]; if (best && best.gain > 0) { id = best.x.id; why = 'แรงสุด +' + Math.round(best.gain); } }
        if (!id) break;
        const lv0 = skLv(id);
        if (NC.raiseSkill(p, id)) { changed = true; log('อัปสกิล: ' + skName(id) + ' Lv' + lv0 + ' → ' + (lv0 + 1) + ' (' + why + ')'); }
        else { skip.add(id); if (!S.noLearn || S.noLearn[id] !== lv0) { S.noLearn = S.noLearn || {}; S.noLearn[id] = lv0; log('อัปสกิล: ข้าม ' + skName(id) + ' (' + whyNoLearn(id) + ') → ทำตัวถัดไป'); } }
      }
    }
    if (cfg.skillBar) {
      const KEYS = ['q', 'e', 'r', 'f', '3', '4', '5', '6'], hb = p.hotbar || {}, pbar = barOf(cfg.plan, p.job);
      const exact = KEYS.some(k => pbar[k]);   // เลือกสกิลในแผนแม้แต่ช่องเดียว = แถบเป็นแบบที่เลือกเป๊ะ ช่องอื่นว่าง · ไม่เลือกเลย = บอทจัดสกิลแรงสุดให้
      if (exact) {
        // ช่องที่เลือกสกิลซึ่งยังไม่ได้เรียน (เช่นสกิลคลาสถัดไป) → ระหว่างนี้ใช้สกิลที่มีอยู่แทน ไม่ปล่อยว่าง · ช่องที่ไม่ได้เลือก → ว่าง
        let have = []; try { have = NC.jobSkills(p); } catch (e) {}
        const usableNow = id => id && skLv(id) > 0 && (!have.length || have.includes(id));
        const reserved = new Set(KEYS.map(k => pbar[k]).filter(usableNow)), used = new Set();
        const fill = (skillListDef() || []).filter(x => x.lv > 0 && x.now > 0 && !reserved.has(x.id)).sort((a, b) => b.now - a.now).map(x => x.id);
        const plan = {};
        for (const k of KEYS) if (pbar[k] && usableNow(pbar[k])) { plan[k] = pbar[k]; used.add(pbar[k]); }
        for (const k of KEYS) if (pbar[k] && !plan[k]) { const cur = hb[k]; plan[k] = null;   /* สกิลในแผนยังไม่ได้เรียน → ช่องว่างไว้ (ไม่ใส่ตัวอื่นแทน) */ }
        for (const k of KEYS) { const want = plan[k] || null; if ((hb[k] || null) !== want) { NC.assignSlot(p, k, want); changed = true; log('แถบสกิล: ช่อง ' + k.toUpperCase() + ' → ' + (want ? skName(want) + (pbar[k] && pbar[k] !== want ? ' (แทน ' + skName(pbar[k]) + ' จนกว่าจะเรียน)' : '') : '(ว่าง)')); } }
      } else if (false) {
        const atk = (skillListDef() || []).filter(x => x.lv > 0 && x.now > 0).sort((a, b) => b.now - a.now), atkIds = new Set(atk.map(x => x.id));
        for (const sk of atk.slice(0, KEYS.length)) {
          const bar = p.hotbar || {}; if (KEYS.some(k => bar[k] === sk.id)) continue;
          let slot = KEYS.find(k => !bar[k]);
          if (!slot) { const weak = KEYS.filter(k => atkIds.has(bar[k])).map(k => ({ k, s: (atk.find(x => x.id === bar[k]) || {}).now || 0 })).sort((a, b) => a.s - b.s)[0]; if (weak && weak.s < sk.now) slot = weak.k; }
          if (!slot) continue; NC.assignSlot(p, slot, sk.id); changed = true; log('แถบสกิล: ใส่ ' + sk.name + ' ที่ช่อง ' + slot.toUpperCase() + ' (คะแนนแรง ' + Math.round(sk.now) + ')');
        }
        S.skillTop = atk.slice(0, 3).map(x => x.name + ' ' + Math.round(x.now)).join(' > ');
      }
    }
    if (changed) saveGame();
    if (cfg.skillBar) applyAutoSlots();
    applyBuffs();
    return true;
  };
  const saveGame = () => { const g = GM(); try { if (NC.applyGear) NC.applyGear(g); NC.saveGame(g); } catch (e) {} };
  const learnOne = async id => {
    try { if (NC.raiseSkill && NC.saveGame) { const lv0 = skLv(id); if (NC.raiseSkill(GM().player, id)) { saveGame(); return skLv(id) > lv0; } log('อัปสกิล: ' + skName(id) + ' ยังเรียนไม่ได้ (ขาดสกิลก่อนหน้า/แต้มไม่พอ)'); return false; } } catch (e) {}   // คำสั่งเกมตรง (ไม่ต้องเปิดหน้าต่าง)
    const w = await openSkills(); if (!w) return false;
    let r = w.querySelector('.sk[data-id="' + id + '"]');
    if (!r) for (const tb of [...w.querySelectorAll('button[data-tab]')].map(b => b.dataset.tab)) { const b = skillWin() && skillWin().querySelector('button[data-tab="' + tb + '"]'); if (b) { fire(b); await sleep(250); } r = skillWin() && skillWin().querySelector('.sk[data-id="' + id + '"]'); if (r) break; }
    if (!r) { log('อัปสกิล: ไม่เจอ ' + skName(id) + ' ในหน้าต่างสกิล'); return false; }
    r.click(); await waitFor(() => skillWin() && skillWin().querySelector('[data-f="card"][data-id="' + id + '"]'), 1500, 50);
    const lb = skillWin() && skillWin().querySelector('button[data-learn="' + id + '"]'); if (!lb) { log('อัปสกิล: ' + skName(id) + ' ยังเรียนไม่ได้'); return false; }
    const lv0 = skLv(id); fire(lb);
    if (!(await waitFor(() => skLv(id) > lv0, 3000, 100))) { log('อัปสกิล: กด ' + skName(id) + ' แล้วเลเวลไม่ขึ้น'); return false; }
    return true;
  };
  // ซ่อมของ: คืนสถานะ 'skip' (ไม่ต้อง/ปิดไว้) | 'ok' | 'walk' (เดินไปป๋าหมูหริ่งไม่ถึง) | 'money' (เหรียญไม่พอ) | 'fail'
  // ซ่อมแบบตรง (v1.47.191): เดินไปป๋าหมูหริ่งด้วยคำสั่งเดินของเกม → รอเกมบอกว่า "อยู่ใกล้" → เช็กเงินจากราคาที่เกมคำนวณ → ส่งคำสั่งซ่อมทั้งหมดตรง → อ่านความทนจากเกมซ้ำ (ไม่ถึงก็ซ่อมซ้ำ ≤3 รอบ)
  // ใช้ไม่ได้ (ไม่มีคำสั่งของเกม / ส่งแล้วไม่ตอบ) → ถอยไปวิธีกดปุ่มในหน้าต่างเดิม (doRepairUI) ไม่แย่กว่าเดิม
  const doRepair = async () => {
    if (!cfg.repair) return 'skip';
    const D = window.NC && NC.DurUI, CGO = window.NC && NC.CraftGo;
    if (!D || !D.repairAll || !D.near || !CGO || !CGO.walkForge) return await doRepairUI();
    const near = () => { try { return !!D.near(GM()); } catch (e) { return false; } };
    const d0 = durNow(); if (d0 != null) { S.dur = d0; S.lastDur = Date.now(); if (d0 >= 100) return 'skip'; }
    await closeAll();   // ซ่อมตรงไม่เปิดหน้าต่าง → ไม่รอพ้นการต่อสู้ล่วงหน้า (ถ้าเซิร์ฟบล็อกเพราะยังสู้อยู่ ค่อยรอในวงซ่อมด้านล่าง)
    for (let a = 0; a < 3 && !near(); a++) {   // เดินไปให้ถึง: คำสั่งเดินของเกม · ครั้งที่ 3 สั่งเดินตรงไปยืนใกล้ป๋าหมูหริ่ง
      try {
        if (a < 2) { log('ซ่อม: เดินไปหาป๋าหมูหริ่ง (ครั้งที่ ' + (a + 1) + '/3)'); CGO.walkForge('repair'); }
        else { const g = GM(), sm = NC.Forge && NC.Forge.npc; if (g && sm && NC.Travel && NC.Travel.go) { log('ซ่อม: สั่งเดินไปยืนใกล้ป๋าหมูหริ่งเอง (ครั้งที่ 3/3)'); NC.Travel.go(g, { map: 'camp', x: sm.x - 60, y: sm.y + 90, r: 150, name: 'ป๋าหมูหริ่ง' }); } }
      } catch (e) { }
      await waitFor(near, 30000, 250); await closeAll();
    }
    if (!near()) { log('ซ่อม: เดินไปไม่ถึงป๋าหมูหริ่ง (เกมยังไม่บอกว่าอยู่ใกล้) → ลองวิธีกดปุ่มในหน้าต่าง'); return await doRepairUI(); }
    let q = null; try { q = D.quote(); } catch (e) { }
    const gold = readState().gold;
    if (q && q.n > 0 && gold != null && q.coins > gold) { log('ซ่อม: ต้องใช้ ' + q.coins.toLocaleString() + ' เหรียญ มี ' + gold.toLocaleString() + ' → เงินไม่พอ (ขายของก่อนแล้วซ่อมซ้ำ)'); return 'money'; }
    const before = durNow(); let d2 = before;
    for (let i = 0; i < 3; i++) {
      try { D.repairAll(); } catch (e) { }
      await waitFor(() => { const x = durNow(); return x != null && (before == null || x > before || x >= 100); }, 3000, 150);
      d2 = durNow(); if (d2 != null && d2 >= 99) break;
      if (!(before == null || d2 > before)) { try { const st = CGO.state && CGO.state(GM()); if (st && st.code === 'fight') { log('ซ่อม: เกมยังนับว่าสู้อยู่ → รอพ้นการต่อสู้แล้วลองใหม่'); if (!(await waitQuiet('ซ่อม'))) break; } } catch (e) { } }
      await sleep(400);
    }
    S.dur = d2 != null ? d2 : S.dur;
    if (d2 != null && (before == null || d2 > before || d2 >= 99)) { log('ซ่อมอาวุธ ' + (before == null ? '?' : before) + '% → ' + d2 + '% ✅' + (q && q.coins ? ' (ราว ' + q.coins.toLocaleString() + ' เหรียญ)' : '')); return 'ok'; }
    log('ซ่อม: ส่งคำสั่งซ่อมตรงแล้วความทนไม่ขึ้น (' + before + '% → ' + d2 + '%) → ลองวิธีกดปุ่มในหน้าต่าง');
    return await doRepairUI();
  };
  const doRepairUI = async () => {
    if (!cfg.repair) return 'skip';
    { const d0 = durNow(); if (d0 != null) { S.dur = d0; S.lastDur = Date.now(); if (d0 >= 100) return 'skip'; } }   // ทนเต็ม 100% ไม่มีอะไรให้ซ่อม · นอกนั้นซ่อมทุกรอบที่กลับค่าย
    if (!(await waitQuiet('ซ่อม'))) return 'fail';
    const r = await readDur(); if (!r) { await closeAll(); log('ซ่อม: เปิดหน้าซ่อมของไม่ได้'); return 'fail'; }
    if (r.d >= 100) { await closeAll(); return 'skip'; }
    const WIN = () => winBy(/งานฝีมือ/), ALLB = () => btn(WIN(), /ซ่อมทั้งหมด/);
    let all = ALLB();
    for (let a = 0; a < 3 && !all; a++) {   // ไกลจากป๋าหมูหริ่ง: กดปุ่มพาเดิน · เดินโดนขัดจังหวะ/ไม่มีปุ่ม → เปิดหน้าใหม่แล้วลองอีก · ครั้งสุดท้ายสั่งเกมเดินเอง
      const w = WIN(), walk = w && btn(w, /พาเดิน.*ป๋าหมูหริ่ง/);
      if (walk) { log('ซ่อม: เดินไปหาป๋าหมูหริ่ง (ครั้งที่ ' + (a + 1) + '/3)'); fire(walk); await sleep(300); all = await waitFor(ALLB, 30000); }
      else if (a >= 1) {
        try { const g = GM(), sm = NC.Forge && NC.Forge.npc; if (g && sm && NC.Travel && NC.Travel.go) { log('ซ่อม: สั่งเกมเดินไปหาป๋าหมูหริ่งเอง (ครั้งที่ ' + (a + 1) + '/3)'); await closeAll(); NC.Travel.go(g, { map: 'camp', x: sm.x - 60, y: sm.y + 90, r: 150, name: 'ป๋าหมูหริ่ง' }); await waitFor(() => !(NC.Travel && NC.Travel.on), 30000, 250); } } catch (e) { }
      }
      if (!all) all = ALLB();
      if (!all && a < 2) { await closeAll(); await sleep(300); await openCraftPage('ซ่อมของ'); all = ALLB(); }
    }
    if (!all) { log('ซ่อม: เดินไปไม่ถึงป๋าหมูหริ่ง (ไม่เจอปุ่มซ่อมทั้งหมด) — ลอง 3 ครั้งแล้ว'); await closeAll(); return 'walk'; }
    const dnow = () => { const ps = [...txt(WIN() || document.body).matchAll(/(\d+)%/g)].map(m => +m[1]); return ps.length ? Math.min(...ps) : 100; };
    let d2 = r.d;
    for (let i = 0; i < 2 && (i === 0 || d2 < 90); i++) { const b = btn(WIN(), /ซ่อมทั้งหมด|กดอีกครั้ง|ยืนยัน/); if (b) { fire(b); await sleep(700); } await waitFor(() => dnow() >= 90, 1500, 100); d2 = dnow(); }
    const money = d2 < 90 && /ไม่พอ/.test(txt(WIN() || document.body));
    log('ซ่อมอาวุธ ' + r.d + '% → ' + d2 + '%' + (d2 < 90 ? (money ? ' (เหรียญไม่พอ → ขายของก่อนแล้วซ่อมซ้ำ)' : ' (ซ่อมไม่สำเร็จ!)') : '')); S.dur = d2;
    await closeAll();
    return d2 >= 90 ? 'ok' : money ? 'money' : 'fail';
  };
  // ปุ่ม "เมนู" บนแถบบน: เกมใส่ป้ายตัวเลขต่อท้ายข้อความ ("เมนู\n3") จึงจับด้วยข้อความตรงตัวไม่ได้ · ใช้ข้อความ+ตัวเลขท้าย หรือ title="เมนู" (จุดเดียว ใช้ทุกที่)
  const menuBtn = () => [...document.querySelectorAll('button')].find(b => /^เมนู(\s*\d+\+?)?$/.test(txt(b)) || (b.classList.contains('mi') && (b.getAttribute('title') || '') === 'เมนู')) || null;
  const openShop = async () => {
    await closeAll();
    const mb = menuBtn(); if (!mb) return null; fire(mb);
    const sb = await waitFor(() => [...document.querySelectorAll('button.mi')].find(b => /ร้านค้า/.test(txt(b))), 2500, 80); if (!sb) return null; fire(sb);
    return await waitFor(() => shopWin(), 4000);
  };
  // ซื้อยาส่วนที่ขาด (หลังต้มแล้วยังไม่ถึง "ต้มจนยอดรวมได้") ที่ร้านลุงโกโก้ — ต้องยืนใกล้ลุงแล้ว (เรียกจากในขั้นขาย)
  // ---------- โหมดเงินน้อย ----------
  // มอนไม่ดรอปเหรียญ (เงินได้จากขายของที่ค่ายอย่างเดียว) · เงินต่ำกว่า poorGold: กลับค่ายเมื่อยาเหลือ ≤ poorMin ขวด → ขายของ → ไม่ต้ม
  //   ซื้อยาแดงเล็ก+ยาฟ้าเล็กจำนวนเท่ากันจนเงินหมด (กันค่าวาร์ปกลับไว้ถ้าเงินพอ ไม่งั้นเดินกลับ) · เงินถึงเกณฑ์แล้วกลับไปใช้ค่าปกติ
  //  โหมดเลเวลน้อย (v1.47.230): เลเวล ≤ poorLv → ใช้กติกาเงินน้อยตลอดแม้เงินเกินเกณฑ์ · ใช้ยาขวดเล็กทั้งซื้อและต้ม · ต้มได้ (วัตถุดิบไม่พอค่อยซื้อ)
  const lowLv = () => { try { const p = GM() && GM().player, L = +cfg.poorLv; return !!(cfg.poorMode && L > 0 && p && +p.lv > 0 && +p.lv <= L); } catch (e) { return false; } };
  const potSz = c => lowLv() ? 'เล็ก' : cfg[c + 'Size'];
  const isPoor = g => cfg.poorMode && (lowLv() || ((g = g != null ? g : readState().gold) != null && g < (+cfg.poorGold || 1000)));
  const potMin = c => isPoor() ? (+(c === 'blue' && cfg.poorMinBlue != null && cfg.poorMinBlue !== '' ? cfg.poorMinBlue : cfg.poorMin) || 0) + 1 : +cfg[c + 'Min'];   // "น้อยกว่า" ค่านี้ → กลับค่าย
  // กลับค่ายแล้วยังซื้อ/ต้มยาไม่ได้ (เงินไม่พอ) → พักเงื่อนไขยาไว้จนกว่าเงินจะเพิ่ม (ขายของรอบหน้า/เปิดหีบ/เควส) กันวนวาร์ปไปมาเปล่าๆ
  //  มูลค่าของในกระเป๋าที่ขายได้ (ตัวกรองเดียวกับ sellMatsDirect · ราคาขายจริง NC.Econ.priceOf · ×0.9 กันคลาด · เก็บผลไว้ 5 วิ)
  let BVC = { t: 0, v: 0 };
  const bagVal = () => { if (Date.now() - BVC.t < 5000) return BVC.v; let v = 0; try { const g = GM(), p = g && g.player, Bq = NC.QUIBag, MAT = NC.MATERIALS;
      if (p && Bq && Bq.canSellMat && NC.matCount && MAT && NC.Econ && NC.Econ.priceOf) { const byHand = id => !!(NC.SellHand && NC.SellHand.is ? NC.SellHand.is(id) : (MAT[id] || {}).byHand);
        for (const id of Object.keys(MAT)) { const n = NC.matCount(p, id); if (!(n > 0) || !Bq.canSellMat(id) || MAT[id].keep || byHand(id)) continue; v += n * (+NC.Econ.priceOf(id, p) || 0); } } } catch (e) { v = 0; }
    BVC = { t: Date.now(), v: Math.floor(v * 0.9) }; return BVC.v; };
  //  พักเงื่อนไขยา (กลับไปแล้วซื้อไม่ได้) → กลับอีกครั้งเมื่อ "เงิน + ของที่ขายได้" เพิ่มจากตอนนั้นเกิน POOR_MARGIN (กันวาร์ปวนทุกครั้งที่ดรอป)
  const POOR_MARGIN = 60, poorMargin = () => { const v = +cfg.poorHold; return isPoor() && v >= 0 ? v : POOR_MARGIN; };   // v1.48.141: โหมดเงินน้อยใช้ค่าตั้งเอง (poorHold ค่าเริ่ม 100)
  const potWhy = s => { const w = potWhyRaw(s); if (w && S.potHold != null) { const g = readState().gold; if (g != null && g + bagVal() <= S.potHold + poorMargin()) return ''; S.potHold = null; } return w; };
  const potWhyRaw = s => (s.red != null && s.red < potMin('red')) ? 'ยาแดงเหลือ ' + s.red + (isPoor() ? ' (เงินน้อย)' : '') : (s.blue != null && s.blue < potMin('blue')) ? 'ยาฟ้าเหลือ ' + s.blue + (isPoor() ? ' (เงินน้อย)' : '') : '';
  // v1.48.145: เกมมีเวอร์ชันใหม่ (หน้าต่าง "อัปเดตตอนนี้" กดแล้วเกมรีโหลด) → กลับค่ายแล้วกดเอง · จดสถานะ "กำลังรัน" ไว้ให้เริ่มต่อเองหลังรีโหลด (ท้ายไฟล์)
  const RS_KEY = 'ncbot_resume_v1';
  let UBC = { t: 0, b: null };
  const updBtn = () => { if (Date.now() - UBC.t < 1500) return UBC.b; let r = null; try {
      const b = btn(document, /อัปเดตตอนนี้/); if (b && b.getClientRects().length) r = b;
      else if (/อัปเดตตอนนี้/.test(document.body.textContent || '')) { const el = [...document.querySelectorAll('div,span,a')].find(x => !x.children.length && (x.textContent || '').trim() === 'อัปเดตตอนนี้' && x.getClientRects().length); if (el) r = el.closest('button,[role=button],a') || el; }
    } catch (e) { r = null; } UBC = { t: Date.now(), b: r }; return r; };
  const resumeMark = () => { try { localStorage.setItem(RS_KEY, JSON.stringify({ t: Date.now(), ck: charKey() })); } catch (e) { } };
  const doUpdate = async () => {
    const b = updBtn(); if (!b) { log('🔄 อัปเดตเกม: หน้าต่างอัปเดตหายไปแล้ว'); return false; }
    S.updTry = Date.now(); resumeMark(); log('🔄 เกมมีเวอร์ชันใหม่ → กดอัปเดตตอนนี้ (เกมรีโหลด · บอทจะเริ่มต่อเองเมื่อเข้าตัวละครเดิมได้)'); fire(b); await sleep(4000); return true; };
  // เหตุผลกลับค่าย (ชุดเดียวกัน ใช้ทั้งตอนกดเริ่มและระหว่างฟาร์ม) · คืน '' ถ้าไม่ต้องกลับ · ความทน: ถ้าอ่านจากเกมไม่ได้ (null) ให้ผู้เรียกไปอ่านเองต่อ
  const botUpdDue = () => !!(S.newVer && S.bridge && (S.botUpdWant || (cfg.autoBotUpdate && cfg.resumeOn !== false)) && Date.now() - (S.botUpdTry || 0) > 120000);
  const retWhy = (s) => {
    if (botUpdDue()) return 'อัปเดตบอท';   // v1.48.154
    if (cfg.autoUpdate !== false && Date.now() - (S.updTry || 0) > 120000 && updBtn()) return 'อัปเดตเกม';   // กดแล้วไม่รีโหลด → พัก 2 นาทีค่อยลองใหม่
    const wp = s.wMax ? s.w / s.wMax * 100 : 0;
    if (S.wStuck && (wp < cfg.weightPct || S.wStuck !== cfg.weightPct)) S.wStuck = 0;
    if ((wp >= cfg.weightPct && (!S.wStuck || wp >= K.W_GATE)) || wp >= K.W_GATE) return 'น้ำหนัก ' + Math.round(wp) + '%';
    const pw = potWhy(s); if (pw) return pw;
    if ((S.buyQ && S.buyQ.length) || setBuyOn()) return (S.buyQ && S.buyQ.length) ? 'ซื้อของจากตลาด' : 'ใส่เซ็ต';
    if (S.reviewNow) return 'คัดกรองของในคลัง';
    if (S.sellNow) return 'ขายเดี๋ยวนี้';
    if (S.mkNow) return 'วางขายตลาด';
    if (cfg.autoReset && cfg.plan && cfg.plan.resetWant && cfg.plan.resetWant.kind === 'path' && Date.now() - (S.rsTry || 0) > 600e3) return 'รีเซ็ตสกิลฟรี (ไกด์ Lv39)';
    const dn = durNow();
    if (dn != null) { S.dur = dn; S.lastDur = Date.now(); if (cfg.repair && dn < cfg.repairBelow && !(S.rpBlockUntil > Date.now())) return 'ความทน ' + dn + '%'; }
    return '';
  };
  const warpFee = id => { try { const c = NC.Online.getState().lastSnapshot.self.travel.costs; return c && c[id] != null ? +c[id] : null; } catch (e) { return null; } };
  const setV = (el, v) => { const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  const shopRow = (w, c, size) => [...w.querySelectorAll('.it')].find(r => { const n = r.querySelector('.n'); return n && (n.textContent || '').trim() === 'ยา' + c + size; });
  const buyN = async (w, c, key, size, n) => {   // ใส่ตะกร้า n ขวด แล้วกดซื้อ
    const row = shopRow(w, c, size), add = row && row.querySelector('button[data-cart]'); if (!add) { log('ซื้อยา: ไม่เจอยา' + c + size + 'ในร้าน'); return 0; }
    const price = num((row.querySelector('.pr') || {}).textContent || '0') || 1;
    fire(add); const inp = await waitFor(() => w.querySelector('input[data-inp="cart:' + add.dataset.cart + '"]'), 1500, 60); if (!inp) { log('ซื้อยา: ใส่ตะกร้าไม่ได้'); return 0; }
    setV(inp, n); await sleep(250);
    const go = w.querySelector('button[data-cgo]'); if (!go) { log('ซื้อยา: ไม่เจอปุ่มยืนยันซื้อ'); return 0; }
    const h0 = readState()[key]; fire(go); await waitFor(() => readState()[key] !== h0, 3000, 100);
    const h1 = readState()[key]; if (S.st) S.st.spent += n * price; log('ซื้อยา' + c + size + ' ' + n + ' ขวด (~' + (n * price).toLocaleString() + ' เหรียญ) · ยา' + c + 'รวม ' + h0 + ' → ' + h1); return n;
  };
  // v1.48.140: แบ่งซื้อยาแดง/ฟ้า (โหมดเงินน้อย) ให้ "จำนวนรวมหลังซื้อ" เท่ากัน โดยนับของที่มีอยู่แล้ว · หาระดับ L สูงสุด (≤ เป้า T) ที่ทำให้ทั้งสองสีถึง L ด้วยงบ bud · สีที่มีเกิน L อยู่แล้วไม่ซื้อ
  //   เช่น มีแดง 30 ฟ้า 0 งบพอ → ฟ้าซื้อถึง 30 ก่อน แล้วถ้างบเหลือซื้อทั้งสองสีขึ้นไปพร้อมกัน · (เดิมซื้อ "อย่างละ n ขวด" เท่ากันที่จำนวนซื้อ ไม่ใช่จำนวนที่มี)
  const poorSplit = (R0, B0, pr, pb, bud, T) => { const cost = L => pr * Math.max(0, L - R0) + pb * Math.max(0, L - B0); let lo = 0, hi = Math.max(0, T | 0); while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (cost(mid) <= bud) lo = mid; else hi = mid - 1; } return { L: lo, nR: Math.max(0, lo - R0), nB: Math.max(0, lo - B0) }; };
  const buyPoor = async w => {
    const tb = btn(w, /^ซื้อ$/); if (tb) { fire(tb); await waitFor(() => w.querySelector('button[data-cart]'), 1500, 60); }
    const rr = shopRow(w, 'แดง', 'เล็ก'), rb = shopRow(w, 'ฟ้า', 'เล็ก'); if (!rr || !rb) { log('เงินน้อย: ไม่เจอยาเล็กในร้าน'); return; }
    const pr = num((rr.querySelector('.pr') || {}).textContent || '0') || 5, pb = num((rb.querySelector('.pr') || {}).textContent || '0') || 3, G = readState().gold || 0;
    const fee = cfg.farmMap ? warpFee(cfg.farmMap) : null, kp = fee != null ? fee : 20, keep = G > kp ? kp : 0;   // v1.48.141: กันค่าวาร์ปกลับไว้เสมอ (ไม่รู้ค่า → 20) · เงินไม่เกินค่าวาร์ปจริงๆ ถึงใช้หมดแล้วเดินกลับ
    const Tm = Math.max(0, Math.max(+cfg.redTarget, +cfg.blueTarget) || 200), s0 = readState(), R0 = s0.red || 0, B0 = s0.blue || 0, sp = poorSplit(R0, B0, pr, pb, Math.max(0, G - keep), Tm), nR = sp.nR, nB = sp.nB;   // ต้มมาแล้ว/มีอยู่แล้ว → นับรวมก่อน แล้วซื้อให้ทั้งสองสีเท่ากัน
    log('เงินน้อย (' + G.toLocaleString() + ' < ' + (+cfg.poorGold).toLocaleString() + '): ยาเล็ก มีอยู่ แดง ' + R0 + ' / ฟ้า ' + B0 + ' → ซื้อแดง ' + nR + ' · ฟ้า ' + nB + ' ให้เท่ากันที่ ' + sp.L + ' ขวด' + (keep ? ' · กันค่าวาร์ปกลับ ' + keep : ' · ใช้เงินหมด → เดินกลับแมพฟาร์ม'));
    if (nR + nB <= 0) return; S.poorWalk = !keep;
    // v1.48.150: ซื้อสีที่มีน้อยกว่าก่อน (เดิมแดงก่อนเสมอ ถ้าเงิน/ราคาคลาดฟ้าจะอดซื้อ) · ซื้อเสร็จอ่านเงิน+จำนวนจริงแล้วคิดใหม่ (สูงสุด 3 รอบ) เผื่อซื้อได้น้อยกว่าที่คิด
    for (let pass = 0; pass < 3; pass++) {
      const st = readState(), Rc = st.red || 0, Bc = st.blue || 0, pl = pass ? poorSplit(Rc, Bc, pr, pb, Math.max(0, (st.gold || 0) - keep), Tm) : sp;
      if (pl.nR + pl.nB <= 0) break; if (pass) log('เงินน้อย: ซื้อต่อรอบที่ ' + (pass + 1) + ' (มี แดง ' + Rc + ' / ฟ้า ' + Bc + ' → แดง +' + pl.nR + ' · ฟ้า +' + pl.nB + ')');
      const ord = Bc < Rc ? [['ฟ้า', 'blue', pl.nB], ['แดง', 'red', pl.nR]] : [['แดง', 'red', pl.nR], ['ฟ้า', 'blue', pl.nB]];
      for (const [c, key, n] of ord) if (n > 0) await buyN(w, c, key, 'เล็ก', n);
      const s2 = readState(); if ((s2.red || 0) + (s2.blue || 0) <= Rc + Bc) { log('เงินน้อย: ซื้อยาไม่เข้า (จำนวนยาไม่เพิ่ม) → หยุดซื้อรอบนี้'); break; }
    }
  };
  const buyPots = async w => {
    if (!cfg.buyPots || !w) return;
    if (isMarketWin(w) || !w.getClientRects().length) { w = shopWin(); if (!w) { log('ซื้อยา: ไม่เจอหน้าต่างร้านลุงโกโก้ → ข้าม (ไม่กดในหน้าอื่น)'); return; } }
    if (isPoor()) return await buyPoor(w);
    const tb = btn(w, /^ซื้อ$/); if (tb) { fire(tb); await waitFor(() => w.querySelector('button[data-cart]'), 1500, 60); }
    const PL = [['แดง', 'red', cfg.redSize, cfg.redTarget], ['ฟ้า', 'blue', cfg.blueSize, cfg.blueTarget]]; let cnt = PL.filter(x => { const h = readState()[x[1]]; return h != null && h < x[3]; }).length;   // แบ่งงบซื้อยาเท่าๆ กันระหว่างแดง/ฟ้าที่ขาด (เดิมแดงซื้อก่อนจนเงินหมด ฟ้าไม่ได้ซื้อ)
    for (const [c, key, size, target] of PL) {
      const have = readState()[key]; if (have == null || have >= target) continue;
      const share = Math.max(1, cnt--);
      const row = [...w.querySelectorAll('.it')].find(r => { const n = r.querySelector('.n'); return n && (n.textContent || '').trim() === 'ยา' + c + size; });
      const add = row && row.querySelector('button[data-cart]'); if (!add) { log('ซื้อยา: ไม่เจอยา' + c + size + 'ในร้าน'); continue; }
      const price = num((row.querySelector('.pr') || {}).textContent || '0') || 1, gold = readState().gold || 0;
      let n = Math.min(target - have, 9999, Math.floor(Math.max(0, gold - (cfg.poorMode ? Math.min(1000, +cfg.poorGold || 1000) : 1000)) / share / price));   // เหลือเงินติดตัวไว้ 1,000 เหรียญ (ถ้าตั้งเกณฑ์เงินน้อยต่ำกว่า ใช้เกณฑ์นั้น)
      if (n <= 0) { log('ซื้อยา: เงินไม่พอซื้อยา' + c + size); continue; }
      fire(add); const inp = await waitFor(() => w.querySelector('input[data-inp="cart:' + add.dataset.cart + '"]'), 1500, 60);
      if (!inp) { log('ซื้อยา: ใส่ตะกร้าไม่ได้'); continue; }
      setV(inp, n); await sleep(250);
      const go = w.querySelector('button[data-cgo]'); if (!go) { log('ซื้อยา: ไม่เจอปุ่มยืนยันซื้อ'); continue; }
      const h0 = readState()[key]; fire(go); await waitFor(() => readState()[key] !== h0, 3000, 100);
      const h1 = readState()[key]; if (S.st) S.st.spent += n * price;
      log('ซื้อยา' + c + size + ' ' + n + ' ขวด (~' + (n * price).toLocaleString() + ' เหรียญ) · ยา' + c + 'รวม ' + have + ' → ' + h1);
    }
  };
  // ---------- อุปกรณ์: ใส่ของที่ดีกว่าเอง (รวมโบนัสเซ็ต) + เก็บของมีราคาจากตลาด ----------
  const IT = () => (window.NC && NC.ITEMS) || {}, GR = () => (window.NC && NC.GEAR) || null;
  const LINE_OF = { knight: 'hv', mage: 'mg', priest: 'mg', archer: 'rg', rogue: 'lt', traveler: 'hv' }, LINE_TH = { hv: 'เกราะหนัก', mg: 'ผ้าเวท', rg: 'พราน', lt: 'หนังเบา' };
  const rootJob = j => { let c = j; for (let i = 0; i < 5 && c && JOBS()[c] && (JOBS()[c].tier || 0) > 1; i++) c = JOBS()[c].from; return c; };
  const myLine = p => LINE_OF[rootJob(p && p.job)] || '';
  const GSLOTS = ['weapon', 'shield', 'hat', 'top', 'pants', 'shoes', 'robe', 'cape', 'acc1', 'acc2'];
  const SLOT_TH = { weapon: 'อาวุธ', shield: 'โล่', hat: 'หมวก', top: 'เสื้อ', pants: 'กางเกง', shoes: 'รองเท้า', robe: 'ชุดคลุม', cape: 'ผ้าคลุม', acc1: 'เครื่องประดับ 1', acc2: 'เครื่องประดับ 2' };
  const SLOT_IC = { weapon: '🗡️', shield: '🛡️', hat: '🎩', top: '👕', pants: '👖', shoes: '👢', robe: '🥋', cape: '🧣', acc1: '💍', acc2: '💍' };
  const slotsOf = it => !it ? [] : it.slot === 'acc' ? ['acc1', 'acc2'] : GSLOTS.includes(it.slot) ? [it.slot] : [];
  const itName = id => (IT()[id] || {}).name || id || '-';
  // โบนัสเซ็ต: desc "… · ครบ 2 ชิ้น (เสื้อ กางเกง+รองเท้า): MATK +6% · SP +6% · ครบ 3 ชิ้น (…): …" → tiers [{ n, who, txt }] · ขั้นสูงสุด + พาสซีฟเซ็ต (NC.SET_PASSIVES)
  const setInfo = id => { const it = IT()[id], o = it && it.of; if (!o || !o.set) return null; const parts = String(it.desc || '').split('·').map(x => x.trim()), nm = parts.find(x => /ขั้น\s*\d/.test(x)) || '';
    const tiers = []; for (const x of parts) { const m = x.match(/^ครบ\s*(\d+)\s*ชิ้น\s*(?:\(([^)]*)\))?\s*:?\s*(.*)$/); if (m) tiers.push({ n: +m[1], who: (m[2] || '').trim(), txt: m[3] ? [m[3].trim()] : [] }); else if (tiers.length && x) tiers[tiers.length - 1].txt.push(x); }
    try { const ps = NC.SET_PASSIVES && NC.SET_PASSIVES[o.set], T = tiers[tiers.length - 1]; if (ps && ps[0] && T && !T.txt.includes(ps[0])) T.txt.push(ps[0]); } catch (e) { }
    for (const T of tiers) T.txt = T.txt.join(' · ');
    return { set: o.set, line: o.line, grade: o.grade, name: nm.replace(/\s*สาย.*$/, '') || o.set, tiers, bonus: tiers.map(T => 'ครบ ' + T.n + ' ชิ้น' + (T.who ? ' (' + T.who + ')' : '') + ': ' + T.txt) }; };
  const setPieces = set => Object.keys(IT()).filter(id => { const o = IT()[id].of; return o && o.set === set; });
  const stars = c => { try { const n = NC.ItemScore.starCount(c); return n > 0 ? '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n)) : ''; } catch (e) { return ''; } };
  // ประเมินทั้งชุดด้วยสูตรค่าพลังของเกมเอง (NC.derive) แบบชั่วคราว แล้วคืนค่าเดิมทันที (ไม่แตะเลือด/หน้าจอ/เซิร์ฟเวอร์)
  const gearEval0 = (p, eq, wu) => { const s0 = { equip: p.equip, wu: p.wu, stats: p.stats }; let d = null;
    try { p.equip = eq; p.wu = wu; p.stats = NC.gearStats(eq); d = NC.derive(p); } catch (e) { d = null; } finally { p.equip = s0.equip; p.wu = s0.wu; p.stats = s0.stats; }
    if (!d) return null; const avg = a => Array.isArray(a) ? (+a[0] + +a[1]) / 2 : (+a || 0);
    const dmg = (d.magic ? avg(d.matk) : (avg(d.batk) + avg(d.watk)) * (d.atkMul || 1) * (d.aspdMul || 1)) * (d.skillMul || 1) * (1 + Math.min(100, d.crit || 0) / 100 * (0.4 + (d.critDmg || 0) / 100));
    return { dmg: Math.max(1, dmg), ehp: Math.max(1, (d.maxHp || 1) * (1 + ((d.def || 0) + (d.mdef || 0)) / 200)) }; };
  // สกิลสำคัญ = ที่ติ๊กให้ออโต้กดบนแถบ + บัฟที่ตั้งคงไว้ · อาวุธผิดประเภท → เกมนับสกิลนั้นเป็น Lv0 (NC.WEAPON_RULES "n") = ร่ายไม่ได้
  const keySkills = p => { const AS = (NC.Auto && NC.Auto.set) || {}, hb = p.hotbar || {}, out = new Set(); if (AS.skills === false) return [];
    for (const k of ['q', 'e', 'r', 'f', '3', '4', '5', '6']) { const id = hb[k]; if (id && !(AS.slots && AS.slots[k] === false)) out.add(id); } for (const id of AS.keepBuffs || []) out.add(id); return [...out]; };
  const lockedBy = (p, eq) => { const lv = id => { try { return NC.skillLv(p, id) | 0; } catch (e) { return 0; } }; const base = keySkills(p).filter(id => lv(id) > 0); if (!base.length) return [];
    const sv = p.equip; try { p.equip = eq; return base.filter(id => lv(id) <= 0); } catch (e) { return []; } finally { p.equip = sv; } };
  // mid = แมพที่ใช้คิด DPS (สูตรเดียวกับแนะนำแมพ: สกิลที่ใช้จริง ร่ายอัตโนมัติ ธาตุ คูลดาวน์ โบนัสตามประเภทอาวุธ มอนในแมพ) · ไม่มี mid = สูตรค่าพื้นฐานแบบเดิม
  const gearEval = (p, eq, wu, mid) => { const r = gearEval0(p, eq, wu); if (!r) return null; r.locked = lockedBy(p, eq);
    if (mid) { const t = DPS.trial(p, eq, wu, mid); if (!t || !(t.dps > 0)) return null; r.dmg = t.dps; } return r; };
  const gearMap = () => { const g = GM(), id = cfg.farmMap || (g && g.mapId) || ''; return id && id !== cfg.campMap && id !== 'camp' && NC.MAPS && NC.MAPS[id] && NC.JobFit && NC.heroHit && NC.monsterStats && NC.derive ? id : null; };
  const gearBase = (p, eq, wu) => { let mid = gearMap(), b = mid ? gearEval(p, eq, wu, mid) : null; if (!b) { mid = null; b = gearEval(p, eq, wu); } return { b, mid }; };
  const gScore = (p, b, mid, memo) => h => { const key = JSON.stringify(h.eq) + JSON.stringify(h.wu); if (memo && key in memo) return memo[key];
    const r = gearEval(p, h.eq, h.wu, mid), v = !r ? 0 : r.locked.length ? -1 : 0.75 * r.dmg / b.dmg + 0.25 * r.ehp / b.ehp; if (memo) memo[key] = v; return v; };
  S.gearBad = new Set(); S.gearLog = [];
  // หาชุดที่ดีที่สุด: เปลี่ยนทีละช่อง + ลองใส่ทั้งเซ็ตพร้อมกัน (โบนัสเซ็ตติดเมื่อใส่ ≥ 2 ชิ้น) · คะแนน = ดาเมจ 75% + ความอึด 25% เทียบกับชุดปัจจุบัน
  // ฝาก/เบิกคลัง: ออนไลน์ต้องผ่าน NC.invAct('gb:put|take:<uid>') → เกมส่ง {action:'store'} ให้เซิร์ฟ (online gear: storeAct) แล้วของย้ายเมื่อเซิร์ฟตอบ
  //   (NC.GEAR.deposit/withdraw ย้ายแค่ในหน้าเว็บ → snapshot ถัดไปของเซิร์ฟคืนของกลับกระเป๋า: บั๊กก่อน v1.19.36) · ออฟไลน์ใช้ของเดิม · เซิร์ฟรับเขียน 4 ครั้ง/วิ → เว้นจังหวะ
  const storeMove = async (g, u, put) => { const G = GR(), p = g.player, inDst = () => (put ? G.store(p) : G.bag(p)).some(c => c.u === u);
    if (!(window.NC && NC.Online && NC.Online.enabled && NC.invAct)) return put ? G.deposit(g, u) : G.withdraw(g, u);
    if (!(put ? G.bag(p) : G.store(p)).some(c => c.u === u)) return 'gone';
    if (put && G.wornUids(p).has(u)) return 'worn'; if (put && G.store(p).length >= G.storeCap(p)) return 'storeFull'; if (!put && G.room && !G.room(p)) return 'bagFull';
    try { NC.invAct(g, 'gb:' + (put ? 'put' : 'take') + ':' + u, null); } catch (e) { return 'error'; }
    const ok = await waitFor(inDst, 4000, 100); await sleep(280); return ok ? null : 'noAnswer'; };
  const canWear = (p, id) => { try { return !NC.canWield || NC.canWield(p, id) !== false; } catch (e) { return true; } };   // เกมเช็กอาชีพ/ชนิดอาวุธ/เลเวล (NC.canWield) · มีดคู่ของโจร → จอมเวทใส่ไม่ได้
  const gearPlan = (g, withStore) => {
    const G = GR(), p = g && g.player; if (!G || !p || !p.equip || !NC.derive || !NC.gearStats) return null;
    const worn = G.wornUids(p), lv = +p.lv || 1, shieldOk = NC.jobShield ? !!NC.jobShield(p.job) : true;
    const pool = G.bag(p).filter(c => !worn.has(c.u)).map(c => ({ c, from: 'bag' })).concat(withStore ? G.store(p).map(c => ({ c, from: 'store' })) : [])
      .filter(x => { const it = IT()[x.c.id]; return it && !S.gearBad.has(x.c.u) && (it.lvReq || 1) <= lv && slotsOf(it).length && (it.slot !== 'shield' || shieldOk) && (!NC.itemReady || NC.itemReady(x.c.id)) && canWear(p, x.c.id); });
    const base0 = { eq: Object.assign({}, p.equip), wu: Object.assign({}, p.wu || {}) }, B0 = gearBase(p, base0.eq, base0.wu), b = B0.b; if (!b) return null;
    const score = gScore(p, b, B0.mid, {});
    const put = (h, k, c) => { const it = IT()[c.id], eq = Object.assign({}, h.eq), wu = Object.assign({}, h.wu);
      for (const o in wu) if (wu[o] === c.u && o !== k) return null;
      if (k === 'shield' && eq.weapon && (IT()[eq.weapon] || {}).twoHanded) return null;
      eq[k] = c.id; wu[k] = c.u; if (['top', 'pants', 'shoes'].includes(k)) eq.robe = null; if (k === 'robe') { eq.top = null; eq.pants = null; eq.shoes = null; } if (k === 'weapon' && it.twoHanded) eq.shield = null;
      return { eq, wu }; };
    let cur = base0, best = 1;
    for (let pass = 0; pass < 3; pass++) { let imp = false;
      for (const k of GSLOTS) for (const x of pool) { if (!slotsOf(IT()[x.c.id]).includes(k)) continue; const h = put(cur, k, x.c); if (!h) continue; const s = score(h); if (s > best + 0.002) { best = s; cur = h; imp = true; } }
      if (cfg.gearSets) { const fam = {}; for (const x of pool) { const si = setInfo(x.c.id); if (si) (fam[si.set] = fam[si.set] || []).push(x.c); }
        for (const set in fam) { let h = cur; const done = new Set(); for (const c of fam[set]) { const k = slotsOf(IT()[c.id]).find(s => !done.has(s)); if (!k) continue; const h2 = put(h, k, c); if (h2) { h = h2; done.add(k); } }
          if (done.size) { const s = score(h); if (s > best + 0.002) { best = s; cur = h; imp = true; } } } }
      if (!imp) break; }
    const from = {}; for (const x of pool) from[x.c.u] = x.from;
    const changes = GSLOTS.filter(k => cur.eq[k] && (cur.eq[k] !== p.equip[k] || (cur.wu[k] && cur.wu[k] !== (p.wu || {})[k]))).map(k => ({ k, id: cur.eq[k], u: cur.wu[k], old: p.equip[k], from: from[cur.wu[k]] || 'bag' }));
    return { gain: best - 1, changes };
  };
  // ของแจก (ชุดเริ่มต้น/ของติดตัว เก็บเป็นชนิดใน p.owned ไม่ใช่ชิ้นในกระเป๋า): ขายที่ลุงโกโก้ได้ชิ้นละ 1 เหรียญ ผ่าน NC.KitSale.sell (ออนไลน์ส่ง sellgear ให้เซิร์ฟ)
  //   เกมให้ขายเฉพาะที่ไม่ได้สวมและไม่อยู่ในเซ็ตอาวุธ (KitSale.can) · บอทเก็บไว้ถ้าใส่แล้วไม่แย่ลง (เผื่อเป็นของที่ดีกว่า) · ขายแล้วซื้อคืนไม่ได้
  // เมล็ดพันธุ์ (sd_): ปุ่ม "ขายวัสดุทั้งหมด" ของเกมไม่ขาย → ขายทีละชนิดแบบเดียวกับปุ่ม "ขายหมด" ในร้านลุง (1172491bd14d.js sell):
  //   NC.Econ.sell(g, id, n) คิดเงิน · ลด p.mats · เพิ่มเงิน · NC.saveGame → ตัวเชื่อมออนไลน์ส่ง {action:'sell', itemId, count} ให้เซิร์ฟเอง · ไม่ขายที่ล็อก/ผูกตัว/ลุงไม่รับ
  const sellSeeds = async g => { const p = g && g.player, M0 = (window.NC && NC.MATERIALS) || {}; if (!p || !p.mats || !(NC.Econ && NC.Econ.sell)) return 0; const done = [];
    for (const id of Object.keys(p.mats)) { const M = M0[id]; if (!/^sd_/.test(id) || !M || M.noNpc || M.bound || !(M.price > 0 || M.base > 0)) continue;
      try { if (NC.invLocked && NC.invLocked(id)) continue; } catch (e) { }
      let n = +p.mats[id] || 0; try { if (NC.Bound && NC.Bound.part) n -= +NC.Bound.part(p, 'mat:' + id, 'pouch') || 0; } catch (e) { } if (!(n > 0)) continue;
      let got = 0; try { got = +NC.Econ.sell(g, id, n) || 0; } catch (e) { got = 0; } if (!(got > 0)) continue;
      p.mats[id] = (+p.mats[id] || 0) - n; if (!(p.mats[id] > 0)) delete p.mats[id]; p.coins = (+p.coins || 0) + got;
      done.push((M.name || id) + ' ×' + n + ' (' + got + ')'); }
    if (!done.length) return 0; try { NC.saveGame(g); } catch (e) { } await sleep(600);
    log('💰 ขายเมล็ดพันธุ์: ' + done.join(', ')); return done.length; };
  const sellKits = async g => {
    const KS = window.NC && NC.KitSale, p = g && g.player; if (!KS || !KS.can || !KS.sell || !p || !p.owned) return 0;
    const sc = (eq, wu) => { const r = gearEval(p, eq, wu); return r ? r : null; }, b = sc(p.equip, p.wu || {}); let n = 0;
    for (const id of [...p.owned]) { const it = IT()[id]; if (!it || !KS.can(p, id)) continue;
      let keep = false; if (b && canWear(p, id)) for (const k of slotsOf(it)) { const eq = Object.assign({}, p.equip, { [k]: id }), wu = Object.assign({}, p.wu || {}); delete wu[k]; const r = sc(eq, wu); if (r && 0.75 * r.dmg / b.dmg + 0.25 * r.ehp / b.ehp >= 1 - 1e-6) { keep = true; break; } }
      if (keep) continue;
      let ok = false; try { ok = KS.sell(g, id) !== false; } catch (e) { ok = false; } if (!ok) continue;
      if (NC.Online && NC.Online.enabled) await waitFor(() => !p.owned.has(id), 3000, 100); await sleep(280);
      if (!p.owned.has(id)) { n++; log('💰 ขายของแจก: ' + itName(id)); } }
    return n; };
  const autoEquip = async (g, nearShop) => {
    if (!cfg.gearAuto) return 0; const G = GR(), p = g && g.player; if (!G || !G.use) return 0;
    const pl = gearPlan(g, nearShop); if (!pl || !pl.changes.length || pl.gain < 0.02) return 0;   // ดีขึ้นอย่างน้อย 2% ถึงเปลี่ยน (กันสลับไปมา)
    let n = 0; const fromStore = [];
    for (const ch of pl.changes) {
      if (ch.from === 'store') { const r = await storeMove(g, ch.u, false); if (r) { log('อุปกรณ์: เอา ' + itName(ch.id) + ' ออกจากคลังไม่ได้ (' + r + ')'); continue; } fromStore.push(ch); await sleep(150); }
      if (/^acc/.test(ch.k) && NC.EquipUI) NC.EquipUI.accPick = ch.k;
      try { G.use(g, ch.u); } catch (e) { } await sleep(150);
      if (p.equip[ch.k] === ch.id) { n++; const m = SLOT_TH[ch.k] + ': ' + (ch.old ? itName(ch.old) : 'ว่าง') + ' → ' + itName(ch.id); S.gearLog.unshift(new Date().toTimeString().slice(0, 5) + ' ' + m); log('⚔️ เปลี่ยน' + m); }
      else { S.gearBad.add(ch.u); log('อุปกรณ์: ใส่ ' + itName(ch.id) + ' ไม่ได้ (อาชีพ/เงื่อนไขไม่ผ่าน) → ข้ามชิ้นนี้'); }
    }
    if (NC.EquipUI) NC.EquipUI.accPick = null;
    // หยิบออกจากคลังแล้วไม่ได้ใส่ (เกมไม่ยอม/ถูกชิ้นอื่นแทน) → ฝากกลับทันที · ฝากไม่ได้ (คลังเต็ม) → ล็อกไว้ ไม่ให้ไปถึงขั้นขาย
    for (const ch of fromStore) { const wornNow = Object.keys(p.equip || {}).some(k => p.equip[k] === ch.id && (p.wu || {})[k] === ch.u); if (wornNow) continue;
      if (!G.bag(p).some(c => c.u === ch.u)) continue; const r = await storeMove(g, ch.u, true);
      if (!r) log('📦 ใส่ ' + itName(ch.id) + ' ไม่ได้ → ฝากกลับเข้าคลังแล้ว');
      else { try { if (NC.GearKeep && NC.GearKeep.many) NC.GearKeep.many(g, [ch.u], [], true); } catch (e) { } log('🔒 ใส่ ' + itName(ch.id) + ' ไม่ได้ และฝากกลับไม่ได้ (' + r + ') → ล็อกไว้ไม่ขาย'); } }
    if (n) { S.gearLog.length = Math.min(S.gearLog.length, 8); try { NC.applyGear(g); NC.saveGame(g); } catch (e) { } log('⚔️ จัดชุดใหม่ ' + n + ' ช่อง · ค่าพลังรวม +' + (pl.gain * 100).toFixed(1) + '%'); }
    return n;
  };
  // ราคาตลาด (คำสั่งเดียวกับหน้าตลาดกลางของเกม) · ราคาประเมิน = ต่ำสุดของ ราคากลาง 7 วัน / ขายล่าสุด / ถูกสุดที่วางขาย (ถ้าอยู่ในรายการขายดี)
  const PC = {}; S.hot = {}; S.hotT = 0;
  const rpcT = (body, ms) => Promise.race([NC.Online.rpc('nc_market', body), new Promise((_, rj) => setTimeout(() => rj(new Error('timeout')), ms || 5000))]);
  const fetchPrices = async keys => {
    if (!(window.NC && NC.Online && NC.Online.rpc)) return false; const now = Date.now(), want = [...new Set(keys)].filter(k => !(PC[k] && now - PC[k].t < 60000));
    try { if (now - S.hotT > 300000) { const r = await rpcT({ op: 'hot' }); S.hot = {}; for (const h of (r && r.rows) || []) if (h.open && h.open.cheapest > 0) S.hot[h.key] = +h.open.cheapest; S.hotT = now; } } catch (e) { }
    for (let i = 0; i < want.length; i += 80) { const ch = want.slice(i, i + 80);
      try { let r; try { r = await rpcT({ op: 'prices', keys: ch }, 10000); } catch (e1) { await new Promise(z => setTimeout(z, 1500)); r = await rpcT({ op: 'prices', keys: ch }, 10000); } for (const k of ch) PC[k] = { s: 0, t: now }; for (const x of (r && r.prices) || []) PC[x.key] = { med: +x.median || 0, last: +x.last || 0, s: +x.sales || 0, t: now }; }
      catch (e) { log('ราคาตลาด: ถามไม่สำเร็จ (' + (e && e.message) + ') → ข้ามการประเมินรอบนี้'); return false; } }
    return true;
  };
  // ราคาซื้อขายรายครั้ง (nc_market op 'sales': [{at, n, price}] ล่าสุดก่อน) · ถามทีละชิ้น เว้น 300 มิลลิวิ (ยิงถี่เซิร์ฟตัดซ็อกเก็ต) · จำ 10 นาที
  const SC = {};
  const fetchSales = async keys => { if (!(window.NC && NC.Online && NC.Online.rpc)) return; const now = Date.now();
    for (const k of [...new Set(keys)]) { if (SC[k] && now - SC[k].t < 600000) continue; if (!(PC[k] && PC[k].s > 0)) continue;   // ไม่มีการซื้อขาย 7 วัน = ไม่ต้องถาม
      try { const r = await rpcT({ op: 'sales', key: k }, 8000); SC[k] = { t: Date.now(), v: (r && r.sales) || [] }; } catch (e) { SC[k] = { t: Date.now() - 480000, v: (SC[k] || {}).v || [] }; }   // ถามไม่ได้ → ลองใหม่ใน 2 นาที
      await sleep(300); } };
  // ราคาจริงล่าสุด = ค่ากลางของ 7 ครั้งที่ขายล่าสุด (ภายใน 7 วัน · ใช้เฉพาะขายทีละ 1 ชิ้น ราคาไม่กำกวม) · ราคาแปลกครั้งเดียวไม่ดึงค่า
  const recentOf = k => { const c = SC[k]; if (!c || !c.v.length) return null; const wk = Date.now() - 7 * 864e5;
    const L = c.v.filter(x => +x.at >= wk && +x.price > 0 && (+x.n || 1) === 1).sort((a, b) => b.at - a.at).slice(0, 7).map(x => +x.price).sort((a, b) => a - b); if (!L.length) return null;
    const h = L.length >> 1; return { v: Math.round(L.length % 2 ? L[h] : (L[h - 1] + L[h]) / 2), n: L.length }; };
  // แนวโน้ม: ราคาช่วงหลัง เทียบราคากลาง 7 วัน · ลง/ขึ้นเกิน 10%
  const trendOf = k => { const R = recentOf(k), c = PC[k]; if (!R || !c || !(c.med > 0)) return 0; const r = R.v / c.med; return r < 0.9 ? -1 : r > 1.1 ? 1 : 0; };
  const trendTag = k => { const t = trendOf(k), R = recentOf(k), c = PC[k] || {}; if (!R) return ''; const tip = 'ค่ากลาง ' + R.n + ' ครั้งที่ขายล่าสุด' + (c.med > 0 ? ' · ราคากลาง 7 วัน ' + c.med.toLocaleString() : '');
    return t < 0 ? ' <span style="color:#ff8f8f" title="ราคากำลังลง · ' + tip + '">↓</span>' : t > 0 ? ' <span style="color:#5ed39a" title="ราคากำลังขึ้น · ' + tip + '">↑</span>' : ''; };
  // ราคาประเมิน: มีรายการขายรายครั้ง → ค่ากลาง 7 ครั้งล่าสุด (มีคนวางขายถูกกว่า → ใช้ราคาวางขาย) · ยังไม่มี → แบบเดิม (ต่ำสุดของ ราคากลาง 7 วัน / ขายล่าสุด / วางขายถูกสุด)
  const valOf = k => { const c = PC[k]; if (!c || !c.s) return null; const hot = S.hot[k] > 0 ? S.hot[k] : null, Lv = S.live && S.live[k], live = Lv && Date.now() - Lv.t < 600000 && Lv.v > 0 ? Lv.v : null;
    const R = recentOf(k); if (R) return Math.min(...[R.v, hot, live].filter(x => x > 0));
    const v = [c.med, c.last, hot].filter(x => x > 0); return v.length ? Math.min(...v) : null; };
  // จำนวนชิ้นที่ขายไปในช่วง (คำสั่ง chart เดียวกับหน้าตลาด: 24h = ช่องละ 1 ชม. · 7d = 6 ชม. · 30d = 1 วัน · แต่ละช่องมี n = ชิ้นที่ขาย) · จำ 10 นาที
  const CH = {}, RNG = { '24 ชม.': '24h', '7 วัน': '7d', '30 วัน': '30d' };
  const fetchChart = async (keys, range) => { if (!(window.NC && NC.Online && NC.Online.rpc)) return; const now = Date.now();
    for (const k of [...new Set(keys)]) { const ck = k + '|' + range; if (CH[ck] && now - CH[ck].t < 600000) continue;
      if (range !== '30d' && PC[k] && PC[k].t && !(PC[k].s > 0)) { CH[ck] = { t: now, n: 0 }; continue; }   // 7 วันไม่มีขาย → 24 ชม./7 วันก็ 0 ไม่ต้องถาม
      try { const r = await rpcT({ op: 'chart', key: k, range }, 8000); const bk = ((r && r.buckets) || []).filter(b => +b.n > 0).map(b => ({ t: +b.t, avg: +b.avg || 0, n: +b.n })); CH[ck] = { t: Date.now(), n: bk.reduce((a, b) => a + b.n, 0), bk }; } catch (e) { }
      if (S.hotScan) await new Promise(z => setTimeout(z, 300 + Math.random() * 500)); else await sleep(300 + Math.random() * 500); } };   // (สุ่ม 0.3-0.8 วิ ต่อชิ้น)
  // "ส่วนใหญ่ราว" แบบหน้าตลาด: ค่ากลางถ่วงตามจำนวนชิ้นของราคาเฉลี่ยแต่ละช่วง (24 ชม. = ช่วงละ 1 ชม.) · แนวโน้ม = ครึ่งหลังเทียบครึ่งแรก
  const typicalOf = (k, range) => { const c = CH[k + '|' + (range || '24h')]; if (!c || !c.bk || !c.bk.length) return null; const L = c.bk.slice().sort((a, b) => a.avg - b.avg), tot = c.n; let acc = 0;
    for (const b of L) { acc += b.n; if (acc * 2 >= tot) return { v: Math.round(b.avg), n: tot }; } return null; };
  const trendPct = (k, range) => { const c = CH[k + '|' + (range || '24h')]; if (!c || !c.bk || c.bk.length < 2) return null; const B = c.bk.slice().sort((a, b) => a.t - b.t), h = Math.floor(B.length / 2), av = L => { const n = L.reduce((a, b) => a + b.n, 0); return n ? L.reduce((a, b) => a + b.avg * b.n, 0) / n : 0; };
    const a = av(B.slice(0, h)), b = av(B.slice(h)); return a > 0 && b > 0 ? Math.round((b / a - 1) * 100) : null; };
  const soldIn = (k, range) => { const c = CH[k + '|' + range]; return c ? c.n : null; };   // null = ยังไม่รู้
  // ขายครบ n ชิ้นภายใน d วันไหม (จาก 12 ครั้งล่าสุดที่เซิร์ฟส่งมา) · null = ยังไม่รู้
  const salesOk = (k, n, d) => { const c = SC[k]; if (!c) return null; if (!(n > 0)) return true; const t = Date.now() - d * 864e5; let got = 0;
    for (const x of c.v.slice().sort((a, b) => b.at - a.at)) { if (+x.at < t) break; got += +x.n || 1; if (got >= n) return true; } return false; };
  // ต้องการสูง: 12 ครั้งล่าสุดอยู่ใน 24 ชม. ทั้งหมด (= ขายเกิน 12 ชิ้น/วัน) → คืนช่วงเวลาที่ 12 ครั้งนั้นขายหมด (มิลลิวิ)
  const demandOf = k => { const n = soldIn(k, '24h'); return n != null && n >= 24 ? n : null; };   // ขายดี: ≥ 24 ชิ้น/24 ชม. (🔥) · ≥ 100 (🔥🔥) · ≥ 300 (🔥🔥🔥 ระดับท็อป 20 ของตลาด)
  const demandTag = n => { const lv = n >= 300 ? 3 : n >= 100 ? 2 : 1, nm = ['ขายดี', 'ขายดีมาก', 'ขายดีมากๆ'][lv - 1]; return '<span title="' + nm + ' · ' + n.toLocaleString() + ' ชิ้น/24 ชม.">' + '🔥'.repeat(lv) + ' </span>'; };
  const spanTxt = ms => ms < 3600e3 ? Math.max(1, Math.round(ms / 60000)) + ' นาที' : (ms / 3600e3).toFixed(1).replace(/\.0$/, '') + ' ชม.';
  const sales24 = k => { const c = SC[k]; if (!c) return null; const t = Date.now() - 864e5; return c.v.filter(x => +x.at >= t).reduce((a, x) => a + (+x.n || 1), 0); };   // ขายไปกี่ชิ้นใน 24 ชม. (null = ยังไม่รู้)
  const confOf = k => { const R = recentOf(k); return R ? R.n : 0; };
  const salesOf = k => (PC[k] || {}).s || 0;
  // 🔄 คัดกรองอุปกรณ์ในคลัง: ไม่ผ่านเกณฑ์เก็บของแล้ว → เบิกออกมาขายร้าน · รอบอัตโนมัติวันละครั้ง = เฉพาะชิ้นที่บอทฝากเพราะราคา (cfg.botKept) · กดเอง = ทุกชิ้น
  // ไม่แตะ: ชิ้นในเซ็ต · ของบอส · แฟชั่น/ผม · เครื่องมือ · ของล็อก · ของผูกตัว · ชิ้นไม่มีออปชัน (ร้านไม่ได้ขายให้อยู่แล้ว)
  const revKey = () => cfg.charKey || '_';
  const markBotKept = u => { const all = (cfg.botKept = cfg.botKept || {}), L = all[revKey()] || (all[revKey()] = []); if (!L.includes(u)) L.push(u); if (L.length > 500) L.splice(0, L.length - 500); save(); };
  const unmarkBotKept = u => { const L = (cfg.botKept || {})[revKey()]; if (L) { const i = L.indexOf(u); if (i >= 0) L.splice(i, 1); } };
  // ---------- 🧹 ตัวกรองขายอุปกรณ์ (v1.48.39) · กฎเดียวกับ AUTO Premium ของเกม (NC.AutoPremium.gearToSell) แต่ทำในบอท ไม่ต้องมีแพ็ก ----------
  // fltKeep = เหตุผลที่ "ห้ามขาย" (ว่าง = ขายได้) · fltVerdict = { keep:เหตุผล } | { sell:เหตุผล } | {} (ไม่เข้ากฎ → ไม่ขาย) · ใช้ที่เดียว: ขายลุงโกโก้ + เบิกคลังมาขาย + แผงตั้งค่า
  const FLT_G = [['weapon', 'อาวุธ', ['weapon']], ['hat', 'หมวก', ['hat']], ['top', 'เสื้อ', ['top', 'robe']], ['pants', 'กางเกง / รองเท้า', ['pants', 'shoes']], ['cape', 'ผ้าคลุม', ['cape']], ['shield', 'โล่', ['shield']], ['acc', 'เครื่องประดับ', ['acc']], ['glasses', 'แว่น', ['glasses']]];
  const FLT_OF = {}; for (const [g, , ss] of FLT_G) for (const sl of ss) FLT_OF[sl] = g;
  const FLT_RK = { common: 0, rare: 1, epic: 2, legend: 3 }, FLT_KB = ['ธรรมดาขึ้นไป', 'หายากขึ้นไป', 'อีปิคขึ้นไป', 'ตำนานเท่านั้น'], FLT_RN = ['ธรรมดา', 'หายาก', 'อีปิค', 'ตำนาน'];
  const FLT_KO = ['ไม่ใช้'].concat(FLT_KB), fltKeepTop = g => { if (cfg['fltK_' + g] === 'ไม่ใช้') return -1; const i = FLT_KB.indexOf(cfg['fltK_' + g]); return i < 0 ? 3 : i; };   // ระดับต่ำสุดที่เก็บไว้ (1=หายาก 2=เอพิค 3=ตำนาน · -1 = ไม่เก็บตามระดับ)
  const FLT_GN = ['ด้าน', 'เงา', 'วาว', 'แวววาว', 'เจิดจ้า', 'ราตรี'];   // เกรดของชิ้น 0–5 (NC.Grade) · ไม่ใช่ระดับความหายาก
  const fltGradeOf = c => { try { if (c && c.g >= 0 && c.g <= 5) return c.g | 0; return NC.Grade && NC.Grade.derive ? NC.Grade.derive(c) | 0 : 0; } catch (e) { return 0; } };   // ไม่เรียก NC.Grade.of เพราะมันเขียน c.g ลงชิ้น
  const fltKeep = (p, c) => { try { const G = GR(), it = IT()[c.id]; if (!G || !it) return 'ไม่รู้จักชิ้นนี้';
    if (G.wornUids && G.wornUids(p).has(c.u)) return 'สวมอยู่';
    if (it.rarity === 'fashion' || it.slot === 'hair' || it.slot === 'tool' || !FLT_OF[it.slot]) return 'แฟชั่น/ทรงผม/เครื่องมือ';
    if (NC.SetKeep && NC.SetKeep.piece && NC.SetKeep.piece(p, c)) return 'ชิ้นในเซ็ตอาวุธ';
    if (c.ref > 0) return 'ตีบวกแล้ว'; if (c.sh) return 'แสงจันทร์'; if (c.bd || (NC.isBound && NC.isBound(c.id))) return 'ผูกตัว';
    if (c.lk || (G.kept && G.kept(c))) return 'ล็อกไว้'; if (G.noSale && G.noSale(c)) return 'ขายไม่ได้';
    /* v1.48.109 กฎคุณภาพตั้งแยกต่อประเภทชิ้น (8 ประเภท · FLT_G): ระดับ (fltK_) · ออปชันกี่แถว (fltR_ · 0=ไม่ใช้) · คะแนนชิ้น (fltS_ · 0=ไม่ใช้) · โชคท็อป (fltL_) · เกรด (fltG_ · 0=ไม่ใช้)
       ตรงข้อใดข้อหนึ่งที่เปิดไว้ของประเภทนั้น = เก็บ (ข้อแรกที่ตรงตามลำดับ) · ของยูนีค/ตีบวก/แสงจันทร์/ผูกตัว/ล็อก เก็บเสมอ (เช็คด้านบน/ล่าง) */
    { const g = FLT_OF[it.slot], lim = +cfg['fltR_' + g] || 0, mn = +cfg['fltS_' + g] || 0, gr = +cfg['fltG_' + g] || 0, n = (c.rows && c.rows.length) || 0, kt = fltKeepTop(g), r = FLT_RK[it.rarity], lk = ({ top: 2, mid: 1 })[cfg['fltL_' + g]] || 0;
      const Q = [
        { on: mn > 0, hit: () => { if (mn !== 90) return +c.sc >= mn; return !!(NC.ItemScore && NC.ItemScore.keeps && NC.ItemScore.keeps(c.sc)); }, why: () => 'คะแนนชิ้นสูง' },
        { on: lim > 0, hit: () => n >= lim, why: () => 'ออปชัน ' + n + ' แถวถึงเกณฑ์' },
        { on: lk > 0, hit: () => { const L = NC.ItemRoll && NC.ItemRoll.luck ? NC.ItemRoll.luck(it, c) : null; return !!(L && ({ low: 0, mid: 1, top: 2 })[L.key] >= lk); }, why: () => lk === 2 ? 'โชคท็อป' : 'โชคกลางขึ้นไป' },
        { on: kt >= 0 && r !== undefined, hit: () => r >= kt, why: () => 'ระดับ' + FLT_RN[r] + ' (ตั้งเก็บตั้งแต่' + FLT_RN[kt] + ')' },
        { on: gr > 0, hit: () => fltGradeOf(c) >= gr, why: () => 'เกรด' + FLT_GN[fltGradeOf(c)] + ' (ตั้งเก็บตั้งแต่' + FLT_GN[gr] + ')' }];
      if (cfg['fltM_' + g] === 'and') { const A = Q.filter(x => x.on); if (A.length && A.every(x => x.hit())) return A.map(x => x.why()).join(' + '); }   // 'and' = ตรงครบทุกข้อที่เปิดไว้ (ข้อที่ปิด/0 ไม่นับ)
      else for (const x of Q) if (x.on && x.hit()) return x.why(); }
    if (NC.UNIQUES && NC.UNIQUES.look && NC.UNIQUES.look(c.id)) return 'ของยูนีค';
    return ''; } catch (e) { return 'ตรวจไม่ได้'; } };
  const fltVerdict = (p, c) => { const k = fltKeep(p, c); if (k) return { keep: k }; if (!(c.rows && c.rows.length)) return {}; return { sell: 'ขายตามปกติ' }; };   // เก็บ = เข้าเงื่อนไขเก็บ · {} = ไม่มีออปชัน (ร้านลุงไม่รับขายรายชิ้น) · ที่เหลือขายตามปกติ
  const fltBag = p => { const G = GR(); const w = G && G.wornUids ? G.wornUids(p) : new Set(); return G ? G.bag(p).filter(c => !w.has(c.u)) : []; };
  const fltCount = p => { const o = { sell: 0, keep: 0, none: 0, why: {} }; for (const c of fltBag(p)) { const v = fltVerdict(p, c); if (v.sell) o.sell++; else if (v.keep) { o.keep++; o.why[v.keep] = (o.why[v.keep] || 0) + 1; } else o.none++; } return o; };
  const fltWhy = o => Object.keys(o.why).sort((a, b) => o.why[b] - o.why[a]).slice(0, 6).map(k => k + ' ' + o.why[k]).join(' · ');
  /* v1.48.69 🔒 ล็อกชิ้นที่เข้าเงื่อนไขเก็บ "ในเกม" (cfg.fltLock · ต้องเปิด fltOn ด้วย): ใช้คำสั่งล็อกของเกมเอง (NC.GearKeep.many = ปุ่ม Lock ในกระเป๋า · เซิร์ฟเวอร์จำให้) → ขาย/ทิ้ง/แลกไม่ได้ทุกทาง
     จดไว้ใน cfg.botLocked[ตัวละคร] ว่าชิ้นไหนบอทล็อกเอง · ไม่แตะที่ผู้เล่นล็อกเอง · ชิ้นที่บอทล็อกแล้วไม่เข้าเงื่อนไขแล้ว (แก้เกณฑ์) = ปลดให้ · ล็อกเฉพาะเหตุผลที่เป็น "เงื่อนไขที่ตั้ง" (ไม่ล็อกแฟชั่น/เซ็ต/ผูกตัว) */
  const FLT_LOCKABLE = /^(ตีบวกแล้ว|แสงจันทร์|คะแนนชิ้นสูง|ออปชัน|เลเวลชิ้น|โชค|ระดับ|เกรด|ของยูนีค)/;
  const GKo = () => (window.NC && NC.GearKeep && typeof NC.GearKeep.many === 'function') ? NC.GearKeep : null;
  const lockMine = () => { const a = (cfg.botLocked = cfg.botLocked || {}); return a[revKey()] || (a[revKey()] = []); };
  const lockWhy = (p, c) => { const r = fltKeep(p, Object.assign({}, c, { kp: false })); return FLT_LOCKABLE.test(r) ? r : ''; };
  const lockAll = p => [].concat((p && p.bag) || [], (p && p.store) || []).filter(Boolean);
  const lockCand = p => { const K = GKo(); return K ? fltBag(p).filter(c => !K.is(c) && lockWhy(p, c)) : []; };
  const fltUnlockMine = async (g, why) => { const K = GKo(), p = g && g.player; if (!K || !p) return 0; const mine = lockMine(), by = new Map(lockAll(p).map(c => [c.u, c])), off = [];
    for (const u of mine.slice()) { const c = by.get(u); if (!c || !c.kp) { mine.splice(mine.indexOf(u), 1); continue; } if (!why || why === 'all' || !lockWhy(p, c)) off.push(u); }
    if (!off.length) { save(); return 0; } if (!K.many(g, off, [], false)) { log('🔓 ปลดล็อกไม่สำเร็จ (ยังไม่เชื่อมต่อเซิร์ฟเวอร์?)'); return 0; }
    for (const u of off) { const i = mine.indexOf(u); if (i >= 0) mine.splice(i, 1); } save(); log('🔓 ปลดล็อกชิ้นที่บอทล็อกไว้ ' + off.length + ' ชิ้น' + (why === 'all' ? ' (ตามที่กด)' : ' (ไม่เข้าเงื่อนไขเก็บแล้ว)')); return off.length; };
  const fltLockPass = async (g, force) => { try {
      const K = GKo(), p = g && g.player; if (!K || !p) return 0;
      if (!force && !(cfg.fltOn && cfg.fltLock)) return 0;
      if (!force && Date.now() - (S.lockFailAt || 0) < 30 * 60000) return 0;
      if (cfg.fltOn) await fltUnlockMine(g, 'cond');
      const cand = lockCand(g.player).slice(0, 180); if (!cand.length) return 0;
      const uids = cand.map(c => c.u), why = {}; for (const c of cand) { const r = lockWhy(g.player, c).replace(/\s*\(.*$/, '').replace(/\s*\d+ แถว.*$/, ''); why[r] = (why[r] || 0) + 1; }
      if (!K.many(g, uids, [], true)) { log('🔒 ล็อกไม่ได้ (ยังไม่เชื่อมต่อเซิร์ฟเวอร์) → ลองใหม่รอบหน้า'); return 0; }
      await waitFor(() => { const cur = new Map(((GM() && GM().player.bag) || []).map(c => [c.u, c])); return uids.every(u => { const c = cur.get(u); return !c || c.kp; }); }, 5000, 250);
      const cur = new Map(((GM() && GM().player.bag) || []).map(c => [c.u, c])), ok = uids.filter(u => cur.get(u) && cur.get(u).kp), mine = lockMine();
      for (const u of ok) if (!mine.includes(u)) mine.push(u); if (mine.length > 800) mine.splice(0, mine.length - 800); save();
      log('🔒 ล็อกชิ้นที่เข้าเงื่อนไขเก็บ: ขอ ' + uids.length + ' ชิ้น · เซิร์ฟเวอร์ยืนยัน ' + ok.length + ' ชิ้น (' + Object.keys(why).map(k => k + ' ' + why[k]).join(' · ') + ')');
      if (ok.length < uids.length) { S.lockFailAt = Date.now(); log('⚠ ล็อกได้ไม่ครบ (' + (uids.length - ok.length) + ' ชิ้นไม่ติด · อาจเต็มโควตาล็อกของเกม) → พักการล็อกอัตโนมัติ 30 นาที · ชิ้นที่ไม่ติดยังถูกกันไม่ให้ขายด้วยตัวกรองเดิม'); }
      return ok.length;
    } catch (e) { log('🔒 ล็อก: ผิดพลาด ' + (e && e.message)); return 0; } };
  const revSkip = (G, c) => { const it = IT()[c.id] || {}; if (setInfo(c.id)) return '🧩 ชิ้นในเซ็ต'; if (it.bossGear) return '👑 ของบอส'; if (it.rarity === 'fashion' || it.slot === 'hair') return 'แฟชั่น'; if (it.slot === 'tool') return 'เครื่องมือ';
    try { if (G.kept && G.kept(c)) return '🔒 ล็อกไว้'; } catch (e) { } if (NC.isBound && NC.isBound(c.id)) return 'ผูกตัว'; if (!(c.rows && c.rows.length)) return 'ไม่มีออปชัน'; if (cfg.fltOn) { const k = fltKeep(GM().player, c); if (k) return '🧹 ' + k; } return ''; };
  const reviewList = async all => { const g = GM(), p = g && g.player, G = GR(); if (!p || !G) return null; const mine = new Set((cfg.botKept || {})[revKey()] || []);
    const out = { take: [], keep: [], skip: [], unknown: [] }, cand = [];
    for (const c of G.store(p)) { if (!all && !mine.has(c.u)) continue; const sk = revSkip(G, c); if (sk) out.skip.push({ c, why: sk }); else cand.push(c); }
    const keys = cand.map(c => 'item:' + c.id), rg = RNG[cfg.valRange] || '24h', sN = Math.max(0, +cfg.valSales || 0);
    if (keys.length) { if (!(await fetchPrices(keys))) return null; await fetchSales(keys); if (sN > 0) await fetchChart(keys, rg); }
    for (const c of cand) { const k = 'item:' + c.id, v = valOf(k), sold = sN > 0 ? soldIn(k, rg) : null;
      if (sN > 0 && sold == null && v != null) { out.unknown.push({ c, why: 'ดึงจำนวนที่ขายไม่ได้ (เก็บไว้ก่อน)' }); continue; }
      const okP = v != null && v >= +cfg.valMin, okS = sN <= 0 || sold >= sN;
      if (okP && okS) out.keep.push({ c, why: '~' + v.toLocaleString() + (sold != null ? ' · ขาย ' + sold.toLocaleString() + ' ชิ้น/' + cfg.valRange : '') });
      else out.take.push({ c, why: v == null ? 'ไม่มีราคา (ไม่มีซื้อขาย 7 วัน)' : !okP ? 'ราคา ~' + v.toLocaleString() + ' ต่ำกว่าเกณฑ์ ' + (+cfg.valMin).toLocaleString() : 'ขาย ' + sold.toLocaleString() + ' ชิ้น/' + cfg.valRange + ' ไม่ถึง ' + sN }); }
    return out; };
  const reviewRun = async (g, all) => { const R = await reviewList(all); if (!R) { log('🔄 คัดกรองของในคลัง: ดึงราคาไม่ได้ → ลองใหม่รอบหน้า'); return 0; }
    const G = GR(), p = g.player; let room = 99; try { if (NC.GEAR.bagCap) { const w = G.wornUids(p); room = NC.GEAR.bagCap(p) - G.bag(p).filter(c => !w.has(c.u)).length; } } catch (e) { }
    let n = 0; for (const x of R.take) { if (room <= 0) { log('🔄 กระเป๋าอุปกรณ์เต็ม → เบิกที่เหลือรอบหน้า'); break; }
      const r = await storeMove(g, x.c.u, false); if (!r) { n++; room--; unmarkBotKept(x.c.u); log('🔄 เบิกออกมาขาย: ' + itName(x.c.id) + ' (' + x.why + ')'); } else log('🔄 เบิกไม่ได้: ' + itName(x.c.id) + ' (' + r + ')'); }
    (cfg.reviewDay = cfg.reviewDay || {})[revKey()] = { day: bkkDay(), t: Date.now(), n, checked: R.take.length + R.keep.length + R.unknown.length, all: !!all }; save();
    if (S.rvPrev) { S.rvPrev = null; setTimeout(() => { if (S.rvBusy) return; S.rvBusy = 1; reviewList(true).then(X => { S.rvPrev = X || { err: 1 }; }).catch(() => { S.rvPrev = { err: 1 }; }).finally(() => { S.rvBusy = 0; ui(); }); }, 1500); }   // รายการที่เปิดค้าง → ดึงใหม่หลังคัดกรอง
    log('🔄 คัดกรองของในคลัง' + (all ? ' (ทุกชิ้น)' : '') + ': เช็ก ' + (R.take.length + R.keep.length + R.unknown.length) + ' ชิ้น · เบิกออกมาขาย ' + n + ' ชิ้น' + (R.skip.length ? ' · ข้าม ' + R.skip.length + ' ชิ้น (เซ็ต/บอส/แฟชั่น/ล็อก)' : '')); return n; };
  /* v1.48.130 📦 ฝากชิ้นที่เข้าเงื่อนไขตัวกรองเข้าคลัง (cfg.fltStash · ต้องเปิด fltOn) · ฝากเฉพาะเหตุผลที่เป็น "เงื่อนไขที่ตั้ง" (เหมือนที่ล็อกได้) · ชิ้นที่ผู้เล่นล็อกเองไม่แตะ · ชิ้นที่บอทล็อกไว้ → ปลดก่อนแล้วฝาก · คลังเต็ม = เก็บไว้ในกระเป๋าตามเดิม (ล็อกต่อถ้าเปิดล็อก) */
  const fltStashPass = async g => { try {
      if (!(cfg.fltOn && cfg.fltStash)) return 0;
      const G = GR(), p = g && g.player, K = GKo(); if (!G || !p) return 0;
      const mine = lockMine(), cand = fltBag(p).filter(c => lockWhy(p, c) && !(K && K.is(c) && !mine.includes(c.u)));
      if (!cand.length) return 0;
      const own = K ? cand.filter(c => K.is(c) && mine.includes(c.u)).map(c => c.u) : [];
      if (own.length && K.many(g, own, [], false)) { await waitFor(() => own.every(u => { const c = ((GM() && GM().player.bag) || []).find(z => z.u === u); return !c || !c.kp; }), 4000, 200); for (const u of own) { const i = mine.indexOf(u); if (i >= 0) mine.splice(i, 1); } save(); }
      let n = 0, bad = 0, full = false; const why = {};
      for (const c of cand.slice(0, 80)) { const w = lockWhy(p, c).replace(/\s*\(.*$/, '').replace(/\s*\d+ แถว.*$/, ''); const r = await storeMove(g, c.u, true);
        if (!r) { n++; why[w] = (why[w] || 0) + 1; continue; } if (r === 'storeFull') { full = true; break; } bad++; }
      if (n) log('📦 ฝากชิ้นที่เก็บตามเงื่อนไขเข้าคลัง ' + n + ' ชิ้น (' + Object.keys(why).map(k => k + ' ' + why[k]).join(' · ') + ')');
      if (full) log('📦 คลังเต็ม → ชิ้นที่เหลือเก็บไว้ในกระเป๋าตามเดิม' + (cfg.fltLock ? ' (ล็อกไว้ไม่ขาย)' : ''));
      if (bad) log('📦 ฝากไม่เข้า ' + bad + ' ชิ้น → เก็บไว้ในกระเป๋า');
      return n;
    } catch (e) { if (e && e.message === 'STOP') throw e; log('📦 ฝากชิ้นที่เก็บ: ผิดพลาด ' + (e && e.message)); return 0; } };
  const keepPass = async g => {   // ยืนใกล้ลุงโกโก้แล้วเท่านั้น (ฝากคลังต้องอยู่ใกล้ร้าน)
    const G = GR(), p = g && g.player; if (!G || !p || (!cfg.valKeep && !cfg.gearKeepSet && cfg.keepBoss === false)) return 0;
    const worn = G.wornUids(p), bag = G.bag(p).filter(c => !worn.has(c.u) && !G.kept(c)); if (!bag.length) return 0;
    const rg = RNG[cfg.valRange] || '24h';
    if (cfg.valKeep) { await fetchPrices(bag.map(c => 'item:' + c.id)); await fetchSales(bag.map(c => 'item:' + c.id)); if (+cfg.valSales > 0) await fetchChart(bag.map(c => 'item:' + c.id), rg); }   // ราคาซื้อขายรายครั้ง (ของที่เพิ่งดรอป) ก่อนตัดสินว่าเก็บหรือขาย
    // ชิ้นเซ็ต: เก็บเข้าคลังได้ทั้งชิ้นแรก · ตัวซ้ำเก็บแค่ตัวที่ดีที่สุด (คะแนนดาว/ออปชันของเกม) · ตัวในคลังที่แย่กว่า เอาออกมาขาย
    const line = myLine(p), lv = +p.lv || 1, sc = c => { try { const v = NC.ItemScore.raw(IT()[c.id], c); return isFinite(v) ? v : (+c.sc || 0); } catch (e) { return +c.sc || 0; } };
    const wornIds = new Set(Object.values(p.equip || {})), stored = {}; for (const c of G.store(p)) if (!stored[c.id] || sc(c) > sc(stored[c.id])) stored[c.id] = c;
    const setOk = si => si && cfg.gearKeepSet && (cfg.gearKeepAllLines || si.line === line);
    const best = {}; for (const c of bag) { const si = setInfo(c.id); if (setOk(si) && (!best[c.id] || sc(c) > sc(best[c.id]))) best[c.id] = c; }
    let n = 0; const out = [];
    for (const c of bag) {
      const k = 'item:' + c.id, v = cfg.valKeep ? valOf(k) : null, si = setInfo(c.id); let why = '';
      const sN = Math.max(0, +cfg.valSales || 0), sold = sN > 0 ? soldIn(k, rg) : null, sOk = sN > 0 ? (sold == null ? null : sold >= sN) : true;
      if (cfg.keepBoss !== false && (IT()[c.id] || {}).bossGear) why = '👑 ของบอส (เก็บเสมอ)';   // ของบอส: หายาก ขายน้อยแต่ราคาสูง → ไม่ดูเกณฑ์ราคา/จำนวน
      else if (v != null && v >= +cfg.valMin && sOk !== false) why = 'ราคาตลาด ~' + v.toLocaleString() + (sold != null ? ' · ขาย ' + sold.toLocaleString() + ' ชิ้น/' + cfg.valRange : sN > 0 ? ' · ยังไม่รู้จำนวนที่ขาย (เก็บไว้ก่อน)' : '');   // ถามรายการขายไม่ได้ → เก็บไว้ก่อน (ไม่ขายของแพงทิ้ง)
      else if (setOk(si) && best[c.id] === c && !wornIds.has(c.id) && (IT()[c.id].lvReq || 1) >= lv - 30) {
        const old = stored[c.id];
        if (!old) why = 'เก็บเซ็ต ' + si.name;
        else if (sc(c) > sc(old) + 1e-6) { why = 'เก็บเซ็ต ' + si.name + ' (ดีกว่าตัวในคลัง)'; out.push(old); }
      }
      if (!why) continue;
      const r = await storeMove(g, c.u, true);
      if (!r) { n++; stored[c.id] = c; if (/^ราคาตลาด/.test(why)) markBotKept(c.u); log('📦 ฝากคลัง: ' + itName(c.id) + ' (' + why + ')'); continue; }
      if (r === 'storeFull' && NC.GearKeep && NC.GearKeep.many) { try { NC.GearKeep.many(g, [c.u], [], true); n++; log('🔒 คลังเต็ม → ล็อก ' + itName(c.id) + ' ไว้ไม่ขาย (' + why + ')'); } catch (e) { } }
      else log('ฝากคลังไม่ได้: ' + itName(c.id) + ' (' + r + ')');
    }
    for (const o of out) { const r = await storeMove(g, o.u, false); if (!r) { n++; log('📤 เอาออกจากคลัง: ' + itName(o.id) + ' (มีตัวที่ดีกว่าแล้ว → ขาย)'); } }
    return n;
  };
  // มูลค่าประเมิน: อุปกรณ์ในคลัง + การ์ด/รูนในกระเป๋า (แสดงในแท็บสถิติ ไม่รวมกับเงินสุทธิ)
  const valScan = async force => {
    const g = GM(), p = g && g.player, G = GR(); if (!p || !G || (!force && Date.now() - (S.valT || 0) < 300000) || S.valBusy) return; S.valBusy = true;
    try { const M = NC.MATERIALS || {}, isRune = id => (NC.BL && NC.BL.isRune ? NC.BL.isRune(id) : false) || (M[id] || {}).kindTh === 'รูนจารึก';
      const st = {}; for (const c of G.store(p)) st[c.id] = (st[c.id] || 0) + 1;
      const sb = (() => { try { return (NC.Online.getState().lastSnapshot.self || {}).bound || {}; } catch (e) { return {}; } })();   // ของผูกตัว (ขายไม่ได้) เช่น {'mat:gx_drop': 7, 'potion:red': 10}
      const cr = {}, nm = {}; for (const id in (p.mats || {})) { const m = M[id] || {}; const n = (NC.matCount ? NC.matCount(p, id) : +p.mats[id]) - (+sb['mat:' + id] || 0); if (!(n > 0)) continue; if (m.kindTh === 'การ์ดวิชา') cr['mat:' + id] = n; else if (isRune(id)) cr['rune:' + id] = n; }
      // รูนอยู่ในถุงรูน (NC.RunePouch) ไม่ได้อยู่ในวัสดุ · ราคาตลาดคิดตามชนิด+ขั้น (rune:bl_rune_<ชนิด>_<ขั้น>)
      try { for (const r of (NC.RunePouch && NC.RunePouch.list ? NC.RunePouch.list() : []) || []) { if (!r || !r.kind) continue; const k = 'rune:bl_rune_' + r.kind + '_' + r.tier; cr[k] = (cr[k] || 0) + 1; if (!nm[k]) nm[k] = NC.RunePouch.name ? NC.RunePouch.name(r) : k; } } catch (e) { }
      // 💎 มูลค่าไอดี: ของที่สวม / กระเป๋า / คลัง (ไม่นับของผูกตัว/ชุดเริ่มต้น)
      const sell = id => IT()[id] && !(NC.isBound && NC.isBound(id)) && !(NC.isKitPiece && NC.isKitPiece(id)), wornU = G.wornUids(p);
      const wornL = GSLOTS.map(k => (p.equip || {})[k]).filter(Boolean), bagL = G.bag(p).filter(c => !wornU.has(c.u)).map(c => c.id), storeL = G.store(p).map(c => c.id);
      await fetchPrices([...new Set(wornL.concat(bagL, storeL))].filter(sell).map(id => 'item:' + id).concat(Object.keys(st).map(id => 'item:' + id), Object.keys(cr)));
      { const ks = [...new Set([...new Set(wornL.concat(bagL, storeL))].filter(sell).map(id => 'item:' + id).concat(Object.keys(st).map(id => 'item:' + id), Object.keys(cr)))]; await fetchSales(ks); await fetchChart(ks, '24h'); }   // ราคาซื้อขายรายครั้ง + จำนวนที่ขายใน 24 ชม. (🔥) (ของที่มีการซื้อขายเท่านั้น)
      const prev = cfg.valPrev || {}, row = (k, n, nm, ic) => { const v = valOf(k), o = { k, n, nm, ic, v, d: trendOf(k), c: confOf(k), hot: demandOf(k) }; if (v != null) prev[k] = v; return o; };
      S.valStore = Object.keys(st).map(id => { const o = row('item:' + id, st[id], itName(id), SLOT_IC[slotsOf(IT()[id])[0]] || '📦'), si = setInfo(id); if (si) o.set = si.name; if ((IT()[id] || {}).bossGear) o.boss = 1; return o; }).sort((a, b) => (b.v || 0) * b.n - (a.v || 0) * a.n);   // 🧩 = ชิ้นในเซ็ต (เก็บไว้รวมเซ็ต)
      const srt = (a, b) => (b.v || 0) * b.n - (a.v || 0) * a.n, all = Object.keys(cr).map(k => row(k, cr[k], nm[k] || (M[k.split(':')[1]] || {}).name || k, k.startsWith('rune:') ? '🔮' : '🃏'));
      S.valCard = all.filter(r => r.k.startsWith('mat:')).sort(srt); S.valRune = all.filter(r => r.k.startsWith('rune:')).sort(srt);
      const sumI = L => { let v = 0, miss = 0, n = 0, bound = 0; for (const id of L) { if (!sell(id)) { bound++; continue; } const x = valOf('item:' + id); n++; if (x == null) miss++; else v += x; } return { v, n, miss, bound }; };
      const sumR = R => R.reduce((t, r) => ({ v: t.v + (r.v || 0) * r.n, miss: t.miss + (r.v == null ? r.n : 0) }), { v: 0, miss: 0 });
      // ยา + วัสดุ: ขายในตลาดไม่ได้ → วัสดุคิดราคาที่ร้านลุงโกโก้รับซื้อ (NC.Econ.priceOf) · ยาคิดราคาซื้อในร้าน (NC.POT.DEF)
      let misc = 0; try { const mm = Object.assign({}, p.matStore || {}); for (const id in (p.mats || {})) mm[id] = (mm[id] || 0) + (NC.matCount ? NC.matCount(p, id) : +p.mats[id]);
        for (const id in mm) { const m = M[id] || {}; if (m.kindTh === 'การ์ดวิชา' || isRune(id)) continue; const n = (+mm[id] || 0) - (+sb['mat:' + id] || 0); if (n > 0) misc += n * (NC.Econ && NC.Econ.priceOf ? +NC.Econ.priceOf(id, p) || 0 : 0); }
        const PD = (NC.POT && NC.POT.DEF) || {}; for (const id in PD) { const q = PD[id], n = (+p[q.key] || 0) - (+sb['potion:' + id] || 0); if (n > 0) misc += n * (+q.price || 0); } } catch (e) { }
      const wv = sumI(wornL), bv = sumI(bagL.concat(storeL)), cv = sumR(S.valCard), rv = sumR(S.valRune), assets = wv.v + bv.v + cv.v + rv.v + misc;
      S.valAll = { worn: wv, items: bv, cards: cv, runes: rv, misc, assets, miss: wv.miss + bv.miss + cv.miss + rv.miss, bound: wv.bound + bv.bound, t: Date.now() };
      if (cfg.valHist) delete cfg.valHist;   // เลิกเก็บยอดรายวัน (v1.27.6)
      cfg.valPrev = prev; save(); S.valT = Date.now();
    } catch (e) { } finally { S.valBusy = false; ui(); }
  };
  // ===== วัสดุเกินโควตาราคาเต็ม → ฝากคลังวัสดุ (ไม่คิดน้ำหนัก) ไว้ขายหลังเที่ยงคืน =====
  // ราคาชิ้นถัดไป = 1 − (ขายไปแล้ววันนี้ − 400) ÷ 5000 · ขายได้ถึงชิ้นที่ราคายัง ≥ cfg.matKeepPct% → ที่เหลือฝาก NC.MatStore.send('put', id, n) (ออนไลน์เท่านั้น)
  // วันใหม่ (เที่ยงคืนไทย) กลับค่ายรอบแรก: เบิกของที่บอทฝากไว้คืน ('take') แล้วขายตามกฎเดิม · ยังไม่ทำระบบสำรองกรณีฝากไม่เข้า (ผู้ใช้ขอดูหน้างานก่อน)
  const bkkDay = () => { const d = new Date(Date.now() + 7 * 3600000); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); };
  const matSoldToday = id => { try { const st = NC.Online.getState(), self = st && st.lastSnapshot && st.lastSnapshot.self; if (self) return (self.econ && self.market && self.econ.day === self.market.day ? (self.econ.sold || {})[id] : 0) || 0; } catch (e) { } return 0; };
  const matHoldable = (p, id) => { const M = (NC.MATERIALS || {})[id]; if (!M || !(M.base > 0) || M.keep || M.byHand || M.bound || M.noNpc || /^sd_/.test(id)) return false; try { if (NC.BL && NC.BL.isRune && NC.BL.isRune(id)) return false; } catch (e) { } return true; };
  const matNm = id => ((NC.MATERIALS || {})[id] || {}).name || id;
  // คำปฏิเสธจากเซิร์ฟ (เช่น ฝากไม่สำเร็จ) · เกมส่ง event type 'error' พร้อมข้อความ → จำล่าสุดไว้ใส่ประวัติ
  const srvErrHook = () => { try { if (S.errHook || !(NC.OnlineWorld && NC.OnlineWorld.eventHooks)) return; S.errHook = true; NC.OnlineWorld.eventHooks.push(ev => { if (ev && ev.type === 'error' && ev.message) S.srvErr = { t: Date.now(), m: String(ev.message) }; }); } catch (e) { } };
  const srvErrSince = t => (S.srvErr && S.srvErr.t >= t ? S.srvErr.m : '');
  const wPct = () => { const x = readState(); return x.wMax ? x.w / x.wMax * 100 : null; };
  // 5 อย่างที่หนักสุดในกระเป๋า (น้ำหนักตามกฎเกม NC.Weight: วัสดุ 1–2/ชิ้น · ยา 1/ขวด)
  const heavyTop = () => { try { const p = GM() && GM().player, WT = window.NC && NC.Weight; if (!p || !WT) return ''; const L = [];
    for (const id in p.mats || {}) { const n = +p.mats[id] || 0; if (n > 0) L.push([matNm(id), n * (WT.matUnit ? WT.matUnit(id) : 1)]); }
    for (const q of (NC.POT && NC.POT.LIST) || []) { const n = +p[q.key] || 0; if (n > 0) L.push([q.name || q.key, n * ((WT.RULES && WT.RULES.potion) || 1)]); }
    return L.sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0] + ' ' + Math.round(x[1]).toLocaleString()).join(', '); } catch (e) { return ''; } };
  const matCtx = g => { const pct = +cfg.matKeepPct || 0, p = g && g.player, MSd = window.NC && NC.MatStore;
    if (!(pct > 0 && pct <= 100) || !p || !MSd || !(NC.Online && NC.Online.enabled)) return null;
    const ck = cfg.charKey || '_', all = (cfg.matHeld = cfg.matHeld || {}), H = all[ck] || (all[ck] = { day: '', ids: {} });
    const cap = pct <= 40 ? 1e9 : Math.round(K.MAT_FULL + (100 - pct) * K.MAT_DROP / 100);   // v1.48.128: ราคาวัสดุของเกมลดต่ำสุด 40% (ขายถึง 3,400 ชิ้น/ชนิด/วัน แล้วราคาแบน) → ตั้ง ≤40 = ไม่มีเพดานโควตา ฝากไม่เลย เบิกคลังมาขายตามน้ำหนักที่ไหว
    return { pct, p, MSd, H, cap, today: bkkDay(), room: id => Math.max(0, cap - matSoldToday(id) - (+(p.mats || {})[id] || 0)) }; };   // room = ขายวันนี้ได้อีกกี่ชิ้น (หักที่อยู่ในกระเป๋าแล้ว)
  // ก่อนขาย: วัสดุที่ขายวันนี้แล้วราคาจะต่ำกว่าเกณฑ์ → ฝากส่วนเกิน
  const matPut = async g => { const X = matCtx(g); if (!X) return false; const { p, MSd, H, cap, today, pct } = X, put = [], bad = [], putIdsNow = []; srvErrHook();
    for (const id of Object.keys(p.mats || {})) { const have = +p.mats[id] || 0; if (have <= 0 || !matHoldable(p, id)) continue;
      const extra = have - Math.max(0, cap - matSoldToday(id)); if (extra <= 0) continue;
      const t0 = Date.now(); MSd.send('put', id, extra); const ok = await waitFor(() => ((p.mats || {})[id] || 0) < have, 4000, 100); await sleep(280);
      if (!ok) { bad.push(matNm(id) + ' ' + extra.toLocaleString() + (srvErrSince(t0) ? ' (' + srvErrSince(t0) + ')' : '')); continue; }   // ฝากไม่เข้า = ไม่กันไว้ → ขายวันนี้เลย (กันกระเป๋าเต็มสำคัญกว่าราคา)
      putIdsNow.push(id); put.push(matNm(id) + ' ' + extra.toLocaleString()); H.ids[id] = (+H.ids[id] || 0) + extra; H.day = today; }   // วันที่ = ฝากล่าสุด → พรุ่งนี้เบิกได้ (ของค้างเก่าก็เบิกพร้อมกัน)
    if (put.length) { S.putIds = S.putIds || {}; for (const q of putIdsNow) S.putIds[q] = Date.now(); save(); log('📦 ฝากคลังวัสดุ (ขายตอนนี้ราคาจะต่ำกว่า ' + pct + '%): ' + put.join(', ') + ' → เบิกมาขายเมื่อโควตายังรับได้'); }
    if (bad.length) log('⚠ ฝากวัสดุไม่เข้า: ' + bad.join(', ') + ' → ขายวันนี้แทน (กันกระเป๋าเต็ม)');
    return put.length + bad.length > 0; };
  // หลังขาย (กระเป๋าโล่งแล้ว): วันใหม่ → เบิกของที่บอทฝากไว้ เท่าที่วันนี้ยังขายได้ราคา ≥ เกณฑ์ และกระเป๋ายังไม่เกินเกณฑ์น้ำหนัก แล้วขายอีกรอบ · ที่เหลือรอรอบ/วันต่อไป
  // เบิกจากคลังมาขาย: ดูทั้งคลัง (ไม่ใช่แค่ที่บอทฝาก) · ชนิดที่ขายร้านได้ เรียงราคาสูงก่อน · จำนวนต่อชนิด = น้อยสุดของ (ในคลัง, โควตาวันนี้ที่ยังขายได้ราคา ≥ เกณฑ์, ที่ว่างในกระเป๋าใต้เกณฑ์น้ำหนัก)
  // ชนิดที่เพิ่งฝากเมื่อ <5 นาที ข้าม (ยอดขายวันนี้จากเซิร์ฟอาจยังไม่อัปเดต → กันฝาก/เบิกวน)
  const matTake = async g => { const X = matCtx(g); if (!X) return false; const { p, MSd, H, room } = X; const MS0 = p.matStore || {};
    const st0 = readState(); let free = st0.wMax ? Math.floor((st0.wMax * Math.min(+cfg.weightPct || 70, 85) / 100 - (st0.w || 0)) / 2) : 0;   // วัสดุคิดชิ้นละ 2 หน่วย (หนักสุดในเกม) เผื่อไว้
    const now = Date.now(), PI = S.putIds || {};
    const cand = Object.keys(MS0).filter(id => (+MS0[id] || 0) > 0 && matHoldable(p, id) && !(now - (PI[id] || 0) < 300000) && room(id) > 0).map(id => ({ id, u: +NC.Econ.quote(id, 1, p) || 0 })).filter(x => x.u > 0).sort((a, b) => b.u - a.u);
    if (!cand.length) return false;   // ไม่มีชนิดไหนที่วันนี้ยังขายได้ราคา ≥ เกณฑ์ → ข้ามเงียบๆ
    if (!(free > 0)) { if (now - (S.takeFullLog || 0) > 600000) { S.takeFullLog = now; log('📦 มีวัสดุในคลังที่ขายได้ แต่กระเป๋ายังหนัก → รอรอบหน้า'); } return false; }
    const back = [], before = {};
    for (const { id } of cand) { if (free <= 0) break; const n = Math.min(+MS0[id] || 0, room(id), free); if (!(n > 0)) continue;
      free -= n; before[id] = matSoldToday(id); const b0 = (p.mats || {})[id] || 0; MSd.send('take', id, n); await waitFor(() => ((p.mats || {})[id] || 0) > b0, 4000, 100); await sleep(280); back.push(matNm(id) + ' ' + n.toLocaleString());
      if (H.ids[id]) { const left = Math.max(0, (+H.ids[id] || 0) - n); if (left > 0) H.ids[id] = left; else delete H.ids[id]; } }
    S.takeBefore = before; if (!Object.keys(H.ids).length) H.day = ''; save();
    if (back.length) log('📦 เบิกวัสดุจากคลังมาขาย (โควตายังรับได้ราคา ≥ ' + X.pct + '%): ' + back.join(', '));
    return back.length > 0; };
  // ===== 🛒 ซื้อจากตลาดกลาง (ต้องยืนที่ร้านลุงโกโก้: เซิร์ฟ errMarketFar) =====
  // รายการขาย: NC.CMarket.view(key) → state().list (ถูกสุดก่อน) · กฎการซื้อของเกม NC.CMarket.buyRule(l) → {ok, maxN}
  // ซื้อ: NC.OnlineWorld.send({action:'cmarket', kind:'buy', listingId, count:1}) → ของเข้ากระเป๋า (ขายหมดแล้ว = เซิร์ฟปฏิเสธ ไม่เสียเงิน → ลองรายการถัดไป)
  const mktDayRec = () => { const ck = cfg.charKey || '_', all = (cfg.mktSpent = cfg.mktSpent || {}), d = bkkDay(); if (!all[ck] || all[ck].day !== d) all[ck] = { day: d, v: 0 }; return all[ck]; };
  const mktListings = async key => { try { NC.CMarket.view(key); } catch (e) { return null; }
    for (let i = 0; i < 25; i++) { await sleep(300); let st = null; try { st = NC.CMarket.state(); } catch (e) { return null; }
      if (st && st.sheet && st.sheet.key === key && Array.isArray(st.list)) return st.list.filter(l => l && !l.mine && +l.price > 0 && l.id != null).sort((a, b) => a.price - b.price); }
    return null; };
  const mktBuyOne = async (g, id, maxPrice, why) => {   // → { ok, price } · ลองรายการถูกสุดที่ผ่านกฎ สูงสุด 3 รายการ
    const G = GR(), p = g && g.player, W = window.NC && NC.OnlineWorld; if (!G || !p || !W || !W.send) return { ok: false, msg: 'ใช้ได้ตอนออนไลน์' };
    if (S.mktReload && Date.now() - S.mktReload < 600000) return { ok: false, msg: 'เกมบอกให้โหลดเกมใหม่ (เงื่อนไขตลาดเปลี่ยน) → กดรีเฟรชหน้าเกมแล้วลองใหม่', reload: true };
    const ls = await mktListings('item:' + id); if (!ls) return { ok: false, msg: 'เปิดตลาดไม่ได้' }; if (!ls.length) return { ok: false, msg: 'ไม่มีคนวางขาย' };
    let tried = 0; if (!(maxPrice > 0)) { const md = (PC['item:' + id] || {}).med || 0; if (md > 0) maxPrice = md * 1.25; }   // v1.48.191: ไม่มีเพดาน → ใช้ราคากลาง +25% แทน "ไม่จำกัด"
    for (const l of ls) { if (tried >= 3) break; if (maxPrice > 0 && l.price > maxPrice) return { ok: false, msg: 'ถูกสุด ' + l.price.toLocaleString() + ' เกินที่ตั้งไว้ ' + Math.round(maxPrice).toLocaleString() };
      let rule = { ok: true, maxN: 1 }; try { rule = NC.CMarket.buyRule(l) || rule; } catch (e) { } if (!rule.ok || !(rule.maxN >= 1)) { let rj = ''; try { rj = JSON.stringify(rule).slice(0, 160); } catch (e) { } log('🛒 ' + itName(id) + ' รายการราคา ' + (+l.price).toLocaleString() + ' ซื้อไม่ได้ตามกฎตลาดของเกม ' + rj); continue; }   // v1.48.173: บอกเหตุผลที่ข้ามรายการ
      const gold = +readState().gold || 0; if (gold < l.price) return { ok: false, msg: 'เงินไม่พอ (มี ' + gold.toLocaleString() + ')' };
      tried++; srvErrHook(); const tS = Date.now(), before = new Set(G.bag(p).map(c => c.u)), g0 = gold;
      try { W.send({ action: 'cmarket', kind: 'buy', listingId: l.id, count: 1, market: { v: 1, requestId: Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join(''), currency: l.currency || 'coin', expectedUnit: +l.price, expectedSales: 0, gateVersion: l.gateVersion || 1 } }); } catch (e) { return { ok: false, msg: 'ส่งคำสั่งไม่ได้' }; }   // v1.48.191: เกมใหม่ต้องแนบ market{...} (ดูจากคำสั่งซื้อจริงของเกม) ไม่งั้นตอบ "เงื่อนไขตลาดกลางเปลี่ยนแล้ว"
      const got = await waitFor(() => G.bag(p).find(c => c.id === id && !before.has(c.u)), 5000, 150);
      if (got) { const r = mktDayRec(); r.v += l.price; save(); log('🛒 ซื้อ ' + itName(id) + ' ' + l.price.toLocaleString() + ' เหรียญ (' + why + ')'); return { ok: true, price: l.price, u: got.u }; }
      await sleep(400); const g1 = +readState().gold || 0, se = srvErrSince(tS); log('🛒 ' + itName(id) + ' ส่งคำสั่งซื้อราคา ' + (+l.price).toLocaleString() + ' แล้วแต่ของไม่เข้ากระเป๋าใน 5 วิ · เงิน ' + g0.toLocaleString() + ' → ' + g1.toLocaleString() + (se ? ' · เกมตอบ: ' + se.slice(0, 80) : '')); if (g1 < g0 - 1) return { ok: false, msg: 'เงินหักแล้วแต่ยังไม่เห็นของ (ดูกระเป๋า/จดหมาย)' }; if (/โหลดเกมใหม่|เงื่อนไขตลาดกลางเปลี่ยน/.test(se)) { S.mktReload = Date.now(); log('🛒 ⚠ เกมบอกให้โหลดเกมใหม่ → หยุดลองซื้อ (ไม่ไล่รายการอื่น) · กดรีเฟรชหน้าเกมแล้วลองใหม่'); return { ok: false, msg: 'เกมบอกให้โหลดเกมใหม่ (เงื่อนไขตลาดเปลี่ยน)', reload: true }; }
      if (/ถี่|เร็วเกิน|รอสักครู่|ช้าลง/.test(se)) return { ok: false, msg: 'เกมบอกว่าทำรายการถี่เกินไป', rate: true };
      if (se && !/หมด|ขายไปแล้ว|ถูกซื้อ|ไม่พบ|ไม่มีรายการ|ถูกถอน|ยกเลิก/.test(se)) return { ok: false, msg: 'เกมตอบ: ' + se.slice(0, 60) }; }   // v1.48.191: error อื่นที่ไม่ใช่ขายหมด → ไม่ไล่รายการที่แพงกว่า   // v1.48.174: ตลาดจำกัดความถี่ → ไม่ไล่ลองรายการอื่นรัวๆ (จะโดนซ้ำ) ให้ผู้เรียกรอแล้วค่อยลองใหม่
    return { ok: false, msg: 'รายการที่ซื้อได้หมดแล้ว/โดนตัดหน้า' }; };
  // v1.48.164: ซื้อครบเซ็ต + ใส่ทีเดียว · S.setBuy = { name, n, pcs:[{id,k}], t } · ซื้อเฉพาะชิ้นที่ยังไม่มี (ที่สวม/กระเป๋า/คลัง ข้ามหมด) ผ่านคิวซื้อเดิม (S.buyQ · เพดานราคา +10%) แล้วใส่ครบทุกชิ้นของขั้นนั้น
  const ownLive = id => { const g = GM(), p = g && g.player, G = GR(); if (!p || !G || !id) return false; return Object.values(p.equip || {}).includes(id) || G.bag(p).some(c => c.id === id) || G.store(p).some(c => c.id === id); };
  const setBuyOn = () => !!(S.setBuy && Date.now() - S.setBuy.t < 600000);
  const wearSetPass = async g => { const sb = S.setBuy; S.setBuy = null; if (!sb) return 0; const G = GR(), p = g && g.player; if (!G || !G.use || !p) return 0;
    const miss = sb.pcs.filter(x => !ownLive(x.id));
    if (miss.length) { log('🧩 ใส่เซ็ต ' + sb.name + ': ยังขาด ' + miss.map(x => itName(x.id)).join(', ') + ' (ซื้อไม่ได้/โดนตัดหน้า) → ไม่ใส่ (ใส่ไม่ครบโบนัสไม่ติด)'); return 0; }
    const isWorn = x => /^acc/.test(x.k) ? ['acc1', 'acc2'].some(k => p.equip[k] === x.id) : p.equip[x.k] === x.id; let n = 0; const took = []; S.gearBusy = Date.now();
    try { for (const x of sb.pcs) { if (isWorn(x)) continue; const worn = G.wornUids(p); let c = G.bag(p).find(q => q.id === x.id && !worn.has(q.u));
        if (!c) { const sc = G.store(p).find(q => q.id === x.id); if (sc) { const r = await storeMove(g, sc.u, false); if (r) { log('🧩 ใส่เซ็ต: เอา ' + itName(x.id) + ' ออกจากคลังไม่ได้ (' + r + ')'); continue; } took.push(sc.u); await sleep(150); c = G.bag(p).find(q => q.u === sc.u); } }
        if (!c) { log('🧩 ใส่เซ็ต: หา ' + itName(x.id) + ' ไม่เจอในกระเป๋า'); continue; }
        if (/^acc/.test(x.k) && NC.EquipUI) NC.EquipUI.accPick = x.k; try { G.use(g, c.u); } catch (e) { } await sleep(200);
        if (isWorn(x)) { n++; S.gearLog.unshift(new Date().toTimeString().slice(0, 5) + ' ' + (SLOT_TH[x.k] || x.k) + ' → ' + itName(x.id)); }
        else { S.gearBad.add(c.u); log('🧩 ใส่เซ็ต: ใส่ ' + itName(x.id) + ' ไม่ได้ (อาชีพ/เงื่อนไขไม่ผ่าน)'); } }
    } finally { if (NC.EquipUI) NC.EquipUI.accPick = null; S.gearBusy = 0; }
    for (const u of took) { const wornNow = G.wornUids(p).has(u); if (!wornNow && G.bag(p).some(c => c.u === u)) { try { await storeMove(g, u, true); } catch (e) { } } }   // หยิบออกจากคลังแล้วไม่ได้ใส่ → ฝากกลับ
    S.gearLog.length = Math.min(S.gearLog.length, 8); try { NC.applyGear(g); NC.saveGame(g); } catch (e) { }
    log('🧩 ใส่เซ็ต ' + sb.name + ' (' + sb.n + ' ชิ้น): ใส่ ' + n + ' ช่อง' + (n < sb.pcs.length && sb.pcs.some(x => !isWorn(x)) ? ' · ยังไม่ครบ ' + sb.pcs.filter(x => !isWorn(x)).map(x => itName(x.id)).join(', ') : ' ✓')); return n; };
  const mktBuyPass = async g => {   // ในวงจรค่าย หน้าร้านลุงโกโก้ หลังขายของ
    const G = GR(), p = g && g.player; if (!G || !p || !(NC.CMarket && NC.CMarket.view)) return 0; let n = 0; const bought = [];
    // 1) ที่กดสั่งเอง (ไม่ติดงบอัตโนมัติ แต่ไม่ซื้อถ้าราคาขึ้นเกิน 10% จากที่เห็นตอนกด)
    const q = (S.buyQ || []).splice(0);
    for (const o of q) { let r = await mktBuyOne(g, o.id, o.seen > 0 ? o.seen * 1.1 : 0, 'กดสั่งเอง');
      // v1.48.169: ซื้อครบเซ็ต → ชิ้นที่พลาด (โดนตัดหน้า/ราคาขยับ) อ่านตลาดใหม่แล้วลองซ้ำอีก 2 ครั้ง (ครั้งที่ 2 ยอมแพงขึ้นได้ถึง +25% จากที่เห็นตอนกด) · ไม่มีคนขาย/เงินไม่พอ/ออฟไลน์ = ไม่ลองซ้ำ
      if (!r.ok && setBuyOn() && (S.setBuy.pcs || []).some(x => x.id === o.id) && !/ไม่มีคนวางขาย|เงินไม่พอ|ใช้ได้ตอนออนไลน์|เปิดตลาดไม่ได้|เงินหักแล้ว|โหลดเกมใหม่|เกมตอบ:/.test(r.msg || '')) {
        for (let k = 1; k <= 2 && !r.ok; k++) { log('🛒 ' + itName(o.id) + ' ซื้อไม่ได้ (' + r.msg + ') → ลองใหม่ครั้งที่ ' + k + '/2 (อ่านราคาตลาดใหม่' + (k === 2 ? ' · ยอมแพงขึ้นได้ถึง +25%' : '') + ')'); await sleep(k === 1 ? 4000 : 8000); r = await mktBuyOne(g, o.id, o.seen > 0 ? o.seen * (k === 2 ? 1.25 : 1.1) : 0, 'ซื้อครบเซ็ต ลองใหม่'); } }
      (S.buyRes = S.buyRes || {})[o.id] = r.ok ? { t: Date.now(), ok: true, price: r.price } : { t: Date.now(), ok: false, msg: r.msg };   // v1.48.177: จดผลไว้โชว์ที่กล่องแนะนำจากตลาด
      if (r.ok) { n++; bought.push(r); } else log('🛒 ไม่ได้ซื้อ ' + itName(o.id) + ': ' + r.msg);
      if (q.length > 1 && o !== q[q.length - 1]) await sleep(3000); }   // v1.48.174: เว้น 3 วิระหว่างชิ้น (ซื้อรัวๆ 3 ชิ้นติดกันโดนจำกัดความถี่ ชิ้นที่ 3 ซื้อไม่ติด)
    // 2) อัตโนมัติ: แรงขึ้น ≥ mktGain% · ≤ งบต่อชิ้น · ไม่แพงกว่าราคาซื้อขายล่าสุดเกิน 20% · เหลือเงินสด ≥ mktKeep · รวมวันนี้ ≤ mktDay · ช่องละชิ้น · รอบละ ≤ 3
    if (cfg.mktAuto) { if (!S.mkt || Date.now() - S.mkt.t > 600000) { try { await mktScan(); } catch (e) { } }
      const M = S.mkt, taken = {}; let left = 3;
      for (const x of ((M && M.rows) || []).slice().sort((a, b) => b.gain - a.gain)) { if (left <= 0) break; if (x.gain * 100 < (+cfg.mktGain || 5)) continue;
        const sk = /^acc/.test(x.k) ? 'acc' : x.k; if (taken[sk]) continue; if (G.bag(p).some(c => c.id === x.id)) continue;
        await fetchSales(['item:' + x.id]); const R0 = recentOf('item:' + x.id), med = (R0 && R0.v) || (PC['item:' + x.id] || {}).med || 0, B = +cfg.mktBudget || 0, gold = +readState().gold || 0, rec = mktDayRec();
        let cap = Math.min(B > 0 ? B : Infinity, med > 0 ? med * 1.2 : Infinity, gold - (+cfg.mktKeep || 0), (+cfg.mktDay || 0) - rec.v);
        if (!(cap > 0)) continue; if (!isFinite(cap)) cap = 0;
        const r = await mktBuyOne(g, x.id, cap, 'อัตโนมัติ +' + (x.gain * 100).toFixed(1) + '%'); if (r.ok) { (S.buyRes = S.buyRes || {})[x.id] = { t: Date.now(), ok: true, price: r.price, auto: 1 }; n++; left--; taken[sk] = 1; bought.push(r); } }
      }
    try { await closeAll(); } catch (e) { }
    // 3) ใส่ทันที: ของที่ซื้อแล้วแรงขึ้นจริง (ระบบใส่ของเดิม · ถ้าปิดอยู่ ใส่ชิ้นที่ซื้อตรงๆ)
    if (setBuyOn()) { try { await wearSetPass(g); } catch (e) { if (e && e.message === 'STOP') throw e; log('🧩 ใส่เซ็ต: ผิดพลาด ' + (e && e.message)); } S.mkt = S.mkt ? Object.assign({}, S.mkt, { t: 0 }) : null; }
    else if (bought.length) { let k = 0; if (cfg.gearAuto) { try { k = await autoEquip(g, true); } catch (e) { } }
      if (!k) for (const b of bought) { try { G.use(g, b.u); await sleep(200); } catch (e) { } }
      S.mkt = S.mkt ? Object.assign({}, S.mkt, { t: 0 }) : null; }   // ค้นใหม่รอบหน้า (ของที่ใส่เปลี่ยนแล้ว)
    try { const pe = Object.values(((GM() || {}).player || {}).equip || {}); for (const id in (S.buyRes || {})) { const R = S.buyRes[id]; if (R && R.ok && Date.now() - R.t < 600000) R.worn = pe.includes(id); } } catch (e) { }
    return n; };
  // ขายวัสดุทั้งหมดแบบส่งตรง: รายการ + ตัวกรองเดียวกับปุ่ม "ขายวัสดุทั้งหมด" ของร้าน (js/sq shop: canSellMat · ไม่ใช่ของเก็บ/ขายด้วยมือ (การ์ด หินออปชัน เมล็ด) ·
  // รูน/ของล็อกเกมตัดเองใน canSellMat · ช่องผูกตัวตัดใน canSellCell) แล้วเรียก NC.QUIBag.sellGoods ตัวเดียวกับที่ปุ่มเรียก
  // หาฟังก์ชันเกมไม่ครบ / ขายไม่ออก / เซิร์ฟคืนของ → กลับไปกดปุ่มแบบเดิม
  const sellMatsDirect = async () => { try { const g = GM(), p = g && g.player, Bq = NC.QUIBag, MAT = NC.MATERIALS;
      if (!p || !Bq || !Bq.sellGoods || !Bq.canSellMat || !NC.matCount || !NC.invEntryAt || !(NC.Inv && NC.Inv.cells) || !MAT) return null;
      const byHand = id => !!(NC.SellHand && NC.SellHand.is ? NC.SellHand.is(id) : (MAT[id] || {}).byHand);
      const ids = Object.keys(MAT).filter(id => NC.matCount(p, id) > 0 && Bq.canSellMat(id) && !MAT[id].keep && !byHand(id));
      const list = [].concat(...ids.map(id => (NC.Inv.cells(p, 'mat', id, 'pouch') || []).map(c => Object.assign({ id, kind: 'mat' }, c)).filter(c => !Bq.canSellCell || Bq.canSellCell(c)).map(c => NC.invEntryAt(c.k)))).filter(Boolean);
      if (!list.length) return { n: 0, empty: true };
      const cnt = () => ids.reduce((a, id) => a + (NC.matCount(p, id) || 0), 0), n0 = cnt(), g0 = readState().gold;
      Bq.sellGoods(list); const n1 = cnt(); if (!(n1 < n0)) return { n: 0 };
      await sleep(2500); const n2 = cnt(), g2 = readState().gold;   // เซิร์ฟปฏิเสธ = snapshot คืนของกลับมา
      if (n2 >= n0 && !(g2 > g0)) return { n: 0, back: true };
      return { n: n0 - n2, kinds: new Set(list.map(e => e.id)).size }; } catch (e) { return null; } };
  // ⚖️ ฝากขายตลาดกลางอัตโนมัติ (ตอนยืนใกล้ลุงโกโก้) · คำสั่งเกม: cmarket list {price, thing:{k:'item',id,u} | {k:'mat',id,n}} · unlist {listingId} (ไม่คืนมัดจำส่วนที่ยังไม่ขาย) · mine → state().mine
  // กติกาตลาด (NC.Premium.RULES.market): ทั่วไป 3 ช่อง ภาษี 15% · Premium 20 ช่อง ภาษี 10% · มัดจำ 2% · 7 วัน · เงินขาย/ของหมดอายุ ส่งทางจดหมาย (บอทไม่กดรับจดหมายให้)
  const MKR = () => Object.assign({ listings: 20, listingsFree: 3, days: 7, taxPct: 10, taxPctFree: 15, depositPct: 2, countMax: 999, priceMax: 9999999 }, (NC.Premium && NC.Premium.RULES && NC.Premium.RULES.market) || {});
  const mkPrem = () => { try { return !!(NC.PremiumOnline && NC.PremiumOnline.has()); } catch (e) { return false; } };
  const mkLimit = () => mkPrem() ? MKR().listings : MKR().listingsFree, mkTax = () => (mkPrem() ? MKR().taxPct : MKR().taxPctFree) / 100;
  const mkManual = () => { const all = (cfg.mkManual = cfg.mkManual || {}); return all[revKey()] || (all[revKey()] = {}); };   // ราคาที่ตั้งเอง: 'u:<uid>' (อุปกรณ์) / 'mat:<id>' (การ์ด/หิน)
  // รายการที่บอทวางเอง (เลขรายการ) · บอทตัดราคา/ถอนคืนเฉพาะรายการพวกนี้ · ของที่ผู้เล่นวางเองไม่แตะ (แต่นับว่ากินช่อง)
  const mkOwn = () => { const all = (cfg.mkOwn = cfg.mkOwn || {}); return all[revKey()] || (all[revKey()] = []); };
  const mkOwnAdd = id => { const L = mkOwn(); if (id != null && !L.includes(id)) { L.push(id); save(); } };
  const lName = l => l.k === 'item' ? itName(l.itemId) : matNm(l.itemId);
  // อุปกรณ์ผ่านเกณฑ์เก็บของไหม (ใช้ตอนถอนคืนแล้วไม่ได้ช่อง): ของบอส/ชิ้นเซ็ต = ผ่าน · ปิดเก็บของมีราคา = ไม่ผ่าน
  const keepOk = id => { const it = IT()[id] || {}; if (cfg.keepBoss !== false && it.bossGear) return true; if (setInfo(id) && cfg.gearKeepSet) return true; if (!cfg.valKeep) return false;
    const k = 'item:' + id, v = valOf(k), sN = Math.max(0, +cfg.valSales || 0), sold = sN > 0 ? soldIn(k, RNG[cfg.valRange] || '24h') : null; return v != null && v >= +cfg.valMin && (sN <= 0 || sold == null || sold >= sN); };
  const isCard = id => ((NC.MATERIALS || {})[id] || {}).kindTh === 'การ์ดวิชา';
  const isStone = id => !isCard(id) && !/^sd_/.test(id) && !!(NC.SellHand && NC.SellHand.is && NC.SellHand.is(id));
  // ฟังคำตอบตลาดจากเซิร์ฟเอง (ไม่พึ่งหน้าต่างตลาดของเกม): S.mkEv[kind] = { t, ls }
  const mkHook = () => { try { if (S.mkHook || !(NC.OnlineWorld && NC.OnlineWorld.eventHooks)) return; S.mkHook = true;
    NC.OnlineWorld.eventHooks.push(ev => { if (ev && ev.type === 'cmarket' && ev.kind) (S.mkEv = S.mkEv || {})[ev.kind] = { t: Date.now(), ls: ev.listings }; }); } catch (e) { } };
  const mkEvSince = (k, t) => { const e = (S.mkEv || {})[k]; return e && e.t >= t ? e : null; };
  // ชั้นของเรา: ต้องได้คำตอบใหม่จากเซิร์ฟเท่านั้น · ไม่ได้ = null (ข้ามรอบ ไม่เดาว่าชั้นว่าง) · S.mkMineErr = เหตุผล
  const mkMine = async () => { const W = NC.OnlineWorld, C = NC.CMarket; S.mkMineErr = ''; if (!W || !W.send) { S.mkMineErr = 'ยังไม่ออนไลน์'; return null; }
    mkHook(); srvErrHook(); const t0 = Date.now(), m0 = C && C.state ? (C.state() || {}).mine : undefined;
    try { W.send({ action: 'cmarket', kind: 'mine' }); } catch (e) { S.mkMineErr = 'ส่งคำสั่งไม่ได้'; return null; }
    for (let i = 0; i < 30; i++) { await sleep(200); const e = mkEvSince('mine', t0); if (e) return Array.isArray(e.ls) ? e.ls : [];
      const st = C && C.state ? C.state() : null; if (st && st.mine !== m0 && Array.isArray(st.mine)) return st.mine; }
    S.mkMineErr = srvErrSince(t0) || 'เซิร์ฟไม่ตอบใน 6 วิ'; return null; };
  // ของที่วางขายได้ (ตามหมวดที่ติ๊ก) → [{ key, mk, thing, name, n, shop, from: 'bag'|'store', c }]
  const mkCands = () => { const g = GM(), p = g && g.player, G = GR(); if (!p || !G) return []; const C = cfg.mkCats || {}, man = mkManual(), out = [];
    const wornU = G.wornUids(p); const gearOk = c => { const it = IT()[c.id] || {}; if (!it.inst || it.rarity === 'fashion' || it.slot === 'hair' || it.slot === 'tool') return false; if (NC.isBound && NC.isBound(c.id)) return false; try { if (G.kept && G.kept(c)) return false; } catch (e) { } if (setInfo(c.id)) return false; return true; };
    const shopG = c => { try { return +NC.GEAR.salePrice(c) || 0; } catch (e) { return 0; } };
    for (const [L, from] of [[G.bag(p).filter(c => !wornU.has(c.u)), 'bag'], [G.store(p), 'store']]) for (const c of L) { if (!gearOk(c)) continue; const boss = !!(IT()[c.id] || {}).bossGear, mk = 'u:' + c.u;
      if (!(man[mk] > 0) && !(boss ? C.boss : C.item)) continue; out.push({ key: 'item:' + c.id, mk, thing: { k: 'item', id: c.id, u: c.u }, name: itName(c.id) + (boss ? ' 👑' : ''), n: 1, shop: shopG(c), from, c, boss }); }
    for (const id in (p.mats || {})) { const n = Math.min(MKR().countMax, (NC.matCount ? NC.matCount(p, id) : +p.mats[id]) || 0); if (!(n > 0)) continue; const mk = 'mat:' + id;
      const ok = man[mk] > 0 || (isCard(id) && C.card) || (isStone(id) && C.stone); if (!ok) continue; if (NC.invLocked && NC.invLocked(id)) continue;
      const sh = (NC.Econ && NC.Econ.priceOf ? +NC.Econ.priceOf(id, p) || 0 : 0) || +((NC.MATERIALS[id] || {}).handPrice || 0); out.push({ key: 'mat:' + id, mk, thing: { k: 'mat', id, n }, name: matNm(id), n, shop: sh * n, from: 'bag' }); }
    return out; };
  // ราคาที่จะวาง: ตั้งเอง → ใช้เลย · ไม่งั้น ถูกกว่าคนอื่นที่ถูกสุด mkUnder เหรียญ (ไม่มีคนวาง → ราคาซื้อขายล่าสุด) · ต่ำกว่าเพดาน mkFloor% ของราคาซื้อขาย → ไม่วาง
  // ตัดราคาปัจจุบัน: เลือกเป็น % หรือเหรียญ (ใช้ทั้งตอนวาง/มีคนตัดราคา และตอนขายไม่ออกแล้วลดเอง) · ต่ำกว่าเดิมอย่างน้อย 1 เหรียญ
  const mkCutFrom = v => { const c = Math.max(0, +cfg.mkCut || 0), r = cfg.mkCutMode === 'เหรียญ' ? v - c : Math.floor(v * (1 - c / 100)); return Math.min(v - 1, Math.round(r)); };
  const mkFloorOf = ref => (+cfg.mkFloor || 0) > 0 ? Math.ceil(ref * (+cfg.mkFloor) / 100) : 0;   // 0 = ไม่มีเพดาน
  // ด่านเลเวลตลาด: ใช้ของเกม (NC.FreeTrade.marketLock/marketLevel) · หาไม่เจอ = Lv31 · Premium ผ่านเสมอ
  const mkGate = p => { if (mkPrem()) return ''; const F = NC.FreeTrade; try { const m = F && F.marketLock && F.marketLock(); if (m) return m; } catch (e) { }
    let lv = 31; try { const x = F && F.marketLevel && F.marketLevel(); if (x >= 1) lv = x; } catch (e) { } return (+p.lv || 0) < lv ? 'วางขายได้ตั้งแต่ Lv' + lv + ' หรือ Premium (ตอนนี้ Lv' + (+p.lv || 0) + ')' : ''; };
  const mkRef = k => { const T = typicalOf(k, '24h'); if (T && T.n >= 3) return T.v; const R = recentOf(k); return (R && R.v) || ((PC[k] || {}).med) || 0; };   // ราคาตลาด: 24 ชม. ขาย ≥ 3 ชิ้น → "ส่วนใหญ่ราว" ของเกม · ไม่งั้น ค่ากลาง 7 ครั้งล่าสุด
  const mkPrice = (x, cheapest) => { const man = mkManual()[x.mk]; if (man > 0) return { price: Math.round(man), manual: true };
    const ref = mkRef(x.key); if (!(ref > 0)) return { price: 0, why: 'ไม่มีราคาอ้างอิง' }; const floor = mkFloorOf(ref);
    const pr = cheapest > 0 ? mkCutFrom(cheapest) : ref; if (!(pr >= 1)) return { price: 0, why: 'ราคาตัดแล้วต่ำเกินไป' }; if (pr < floor) return { price: 0, why: 'คนอื่นวาง ' + cheapest.toLocaleString() + ' ตัดแล้วต่ำกว่าราคาต่ำสุดที่ยอมขาย ' + floor.toLocaleString() };
    return { price: Math.min(MKR().priceMax, pr) }; };
  const mkPlan = async () => { const xs = mkCands(); if (!xs.length) return [];
    const keys = [...new Set(xs.map(x => x.key))]; await fetchPrices(keys); await fetchSales(keys); await fetchChart(keys, '24h');
    for (const x of xs) { const ref = mkRef(x.key), man = mkManual()[x.mk]; const p0 = man > 0 ? man : ref; x.est = p0 > 0 ? Math.floor(p0 * x.n * (1 - mkTax())) - x.shop : -1; }   // ได้เพิ่มคร่าวๆ (ก่อนดูคนวางขาย)
    return xs.filter(x => mkManual()[x.mk] > 0 || x.est > 0).sort((a, b) => (mkManual()[b.mk] > 0) - (mkManual()[a.mk] > 0) || b.est - a.est); };
  // 👁 จำลองรอบวางขาย (ไม่ทำอะไรกับของ): 🟢 ได้ช่องรอบนี้ (ราคาที่จะวาง) · ⚪ รอช่องว่าง · 🔴 ไม่วาง (เหตุผล) · ชิ้นซ้ำ (ชื่อเดียวกัน ที่อยู่เดียวกัน ไม่ได้ตั้งราคาเอง) รวมแถวเดียว
  const mkPreview = async () => { const mine = await mkMine(), open = (mine || []).filter(l => l.state === 'open');
    const listed = new Set(open.map(l => l.k === 'item' ? 'u:' + ((l.copy || {}).u || '') : 'mat:' + l.itemId)), plan = (await mkPlan()).filter(x => !listed.has(x.mk));
    let free = mkLimit() - open.length; const rows = [], grp = {}, cheapC = {};
    for (const x of plan) { const man = mkManual()[x.mk] > 0, gk = man ? x.mk : x.key + '|' + x.from;
      if (grp[gk]) { grp[gk].n++; grp[gk].mks.push(x.mk); if (grp[gk].st === '🟢' && free > 0) { free--; grp[gk].slots++; } continue; }
      if (!(x.key in cheapC)) cheapC[x.key] = await mkCheapest(x.key); const cheap = cheapC[x.key], P = mkPrice(x, cheap), ref = mkRef(x.key), tp = trendPct(x.key, '24h');
      const o = { x, n: 1, mks: [x.mk], ref, cheap, tp, price: P.price, slots: 0 }; grp[gk] = o; rows.push(o);
      if (!(P.price > 0)) { o.st = '🔴'; o.why = P.why; continue; }
      const gross = P.price * x.n, dep = Math.max(1, Math.floor(gross * MKR().depositPct / 100)), gain = Math.floor(gross * (1 - mkTax())) - x.shop;
      if (!P.manual && gain < dep * 3) { o.st = '🔴'; o.why = 'ได้เพิ่มแค่ ' + gain.toLocaleString() + ' ไม่คุ้มมัดจำ'; continue; }
      if (free > 0) { free--; o.st = '🟢'; o.slots = 1; } else o.st = '⚪'; }
    try { await closeAll(); } catch (e) { }
    return { rows, open: open.length, limit: mkLimit(), err: !mine, onShelf: open.map(l => ({ id: l.id, nm: lName(l), n: l.n, price: +l.price, own: mkOwn().includes(l.id), at: +l.at })) }; };
  const mkCheapest = async key => { const ls = await mktListings(key); return ls && ls.length ? +ls[0].price : 0; };
  const mkList = async (g, x, price) => { const W = NC.OnlineWorld, G = GR(), p = g.player; srvErrHook(); const t0 = Date.now();
    if (x.from === 'store') { const r = await storeMove(g, x.c.u, false); if (r) return 'เบิกจากคลังไม่ได้ (' + r + ')'; }
    const mc = () => (NC.matCount ? NC.matCount(p, x.thing.id) : +p.mats[x.thing.id]) || 0, b0 = x.thing.k === 'mat' ? mc() : 0;
    const gone2 = () => x.thing.k === 'item' ? !G.bag(p).some(c => c.u === x.thing.u) : mc() < b0;
    try { W.send({ action: 'cmarket', kind: 'list', price, thing: x.thing }); } catch (e) { return 'ส่งคำสั่งไม่ได้'; }
    mkHook(); if (await waitFor(() => gone2() || !!mkEvSince('list', t0), 5000, 150)) return ''; const why = srvErrSince(t0) || 'เซิร์ฟไม่ตอบ';
    if (x.from === 'store') { try { await storeMove(g, x.c.u, true); } catch (e) { } }   // วางไม่สำเร็จ → คืนเข้าคลัง (กันโดนขายร้าน)
    return why; };
  const mkPass = async (g, force) => { const W = NC.OnlineWorld, p = g && g.player; if (!W || !W.send || !p) return 0;
    { const gt = mkGate(p); if (gt) { if (force) log('⚖️ วางขายตลาด: ' + gt); return 0; } }
    const mine = await mkMine(); if (!mine) { log('⚖️ วางขายตลาด: อ่านชั้นของเราไม่ได้ (' + S.mkMineErr + ') → ข้ามรอบนี้ ไม่เบิกของ'); try { await closeAll(); } catch (e) { } return 0; }
    const meta = ((cfg.mkMeta = cfg.mkMeta || {})[revKey()] = (cfg.mkMeta || {})[revKey()] || {}); let n = 0;
    const open = mine.filter(l => l.state === 'open'), soldN = mine.filter(l => l.n0 > l.n).length; S.mkSold = soldN;
    const lAt = l => +l.at || (+l.expires ? +l.expires - MKR().days * 86400e3 : 0), dueH = Math.max(0, +cfg.mkRelistH || 0) * 3600e3;
    log('⚖️ ชั้น ' + open.length + '/' + mkLimit() + ' · ถึงเวลาตัดราคา ' + open.filter(l => (cfg.mkAll || mkOwn().includes(l.id)) && Date.now() - lAt(l) >= dueH).length + ' ชิ้น');
    { const ids = new Set(open.map(l => l.id)), L = mkOwn(); for (let i = L.length - 1; i >= 0; i--) if (!ids.has(L[i])) L.splice(i, 1); }   // ขายหมด/หมดอายุ/ถอนแล้ว → ลบออกจากรายการของบอท
    // 1) ถึงรอบตัดราคา (ครบชั่วโมงที่ตั้ง · ไม่ใช่ราคาตั้งเอง) → ถอนคืน แล้วเอาไปแข่งกับของรอวางทั้งหมด (ราคาใหม่ = ตัดจากราคาปัจจุบัน)
    const pulled = {}; let stillOpen = open.length;
    for (const l of open) { const age = Date.now() - lAt(l), mk = l.k === 'item' ? 'u:' + ((l.copy || {}).u || '') : 'mat:' + l.itemId; const own = cfg.mkAll || mkOwn().includes(l.id);   // ของที่ผู้เล่นวางเอง → ไม่แตะ (เว้นแต่เปิด "ให้บอทดูแลของที่วางเองด้วย")
      if (!own || age < dueH) continue; const lnm = (l.k === 'item' ? itName(l.itemId) : matNm(l.itemId)) + ' ' + (+l.price).toLocaleString(), skip = w => log('⚖️ ไม่ถอน ' + lnm + ': ' + w);
      if (mkManual()[mk] > 0) { skip('ตั้งราคาเอง (✎)'); continue; }
      const key = l.k + ':' + l.itemId; await fetchPrices([key]); await fetchSales([key]); await fetchChart([key], '24h');
      const ref = mkRef(key), floor = mkFloorOf(ref); if (!(ref > 0)) { skip('ไม่มีราคาอ้างอิงในตลาด'); continue; }
      const ls = await mktListings(key), other = ls && ls.length ? +ls[0].price : 0;
      const np = mkCutFrom(other > 0 && other < l.price ? other : l.price), mk$ = ' (ตลาด ~' + Math.round(ref).toLocaleString() + (other > 0 ? ' · ถูกสุดคนอื่น ' + other.toLocaleString() : '') + ')';
      if (!(np >= 1) || !(np < l.price)) { skip('ตัดแล้วไม่ต่ำกว่าเดิม' + mk$); continue; }
      const out = np < floor;   // ตัดแล้วต่ำกว่าเพดาน → ถอนคืนอยู่ดี (ไม่วางซ้ำ) แล้วไปตามเกณฑ์เก็บของ: ผ่าน = ฝากคลัง · ไม่ผ่าน = ขายให้ลุง
      if (out) log('⚖️ ถอน ' + lnm + ': ตัดแล้ว ' + np.toLocaleString() + ' ต่ำกว่าราคาต่ำสุดที่ยอมขาย ' + floor.toLocaleString() + mk$ + ' → ไม่วางซ้ำ');
      const left = l.deposit ? l.deposit - Math.floor(l.deposit * (l.n0 - l.n) / l.n0) : 0;
      const t1 = Date.now(), mc0 = l.k === 'item' ? 0 : ((NC.matCount ? NC.matCount(p, l.itemId) : +(p.mats || {})[l.itemId]) || 0);
      try { W.send({ action: 'cmarket', kind: 'unlist', listingId: l.id }); } catch (e) { continue; }
      const back = await waitFor(() => !!mkEvSince('unlist', t1) || (l.k === 'item' ? GR().bag(p).some(c => c.u === (l.copy || {}).u) : ((NC.matCount ? NC.matCount(p, l.itemId) : +(p.mats || {})[l.itemId]) || 0) > mc0), 5000, 150); await sleep(400);
      if (!back) { log('⚖️ ถอนคืนไม่สำเร็จ: ' + (l.k === 'item' ? itName(l.itemId) : matNm(l.itemId)) + ' (' + (srvErrSince(t1) || 'เซิร์ฟไม่ตอบ') + ') → หยุดรอบนี้'); break; }
      stillOpen--; pulled[mk] = { np: out ? 0 : np, out, old: +l.price, left, other: other > 0 && other < l.price ? other : 0, nm: l.k === 'item' ? itName(l.itemId) : matNm(l.itemId), k: l.k, u: (l.copy || {}).u }; }
    // 2) เติมช่องว่าง (รวมช่องที่เพิ่งถอน): ตั้งราคาเองก่อน → ได้เพิ่มมากสุด · ต้องได้เพิ่มเกินมัดจำ 3 เท่า · ชิ้นที่ถอนใช้ราคาที่ตัดแล้ว
    let free = mkLimit() - stillOpen;
    const listed = new Set(open.map(l => l.k === 'item' ? 'u:' + ((l.copy || {}).u || '') : 'mat:' + l.itemId).filter(mk => !pulled[mk]));
    const plan = free > 0 ? (await mkPlan()).filter(x => !listed.has(x.mk) && !(pulled[x.mk] && pulled[x.mk].out)) : [];
    for (const x of plan) { const q = pulled[x.mk]; if (q) x.est = Math.floor(q.np * x.n * (1 - mkTax())) - x.shop; }
    plan.sort((a, b) => (mkManual()[b.mk] > 0) - (mkManual()[a.mk] > 0) || b.est - a.est);
    const placed = new Set(), newOnes = [];
    for (const x of plan) { if (free <= 0) break; const q = pulled[x.mk];
      const cheap = q ? 0 : await mkCheapest(x.key), P = q ? { price: q.np } : mkPrice(x, cheap); if (!(P.price > 0)) { if (force) log('⚖️ ไม่วาง ' + x.name + ': ' + P.why); continue; }
      const gross = P.price * x.n, dep = Math.max(1, Math.floor(gross * MKR().depositPct / 100)), gain = Math.floor(gross * (1 - mkTax())) - x.shop;
      if (!P.manual && gain < dep * 3) { if (force) log('⚖️ ไม่วาง ' + x.name + ': ได้เพิ่มแค่ ' + gain.toLocaleString() + ' ไม่คุ้มมัดจำ'); continue; }
      if ((+readState().gold || 0) < dep) { log('⚖️ เงินไม่พอจ่ายมัดจำ ' + dep.toLocaleString()); break; }
      const er = await mkList(g, x, P.price); if (er) { log('⚖️ วางขายไม่สำเร็จ: ' + x.name + ' (' + er + ') → หยุดวางรอบนี้'); break; }
      free--; n++; placed.add(x.mk); newOnes.push(x.thing);
      if (q) log('⚖️ ตัดราคา ' + q.nm + ' ' + q.old.toLocaleString() + ' → ' + q.np.toLocaleString() + (q.other ? ' (มีคนวาง ' + q.other.toLocaleString() + ')' : ' (ไม่มีคนซื้อ · ตัดราคาตัวเอง)') + ' · เสียมัดจำ ' + q.left.toLocaleString());
      else log('⚖️ วางขาย ' + x.name + (x.n > 1 ? ' ×' + x.n : '') + ' ' + P.price.toLocaleString() + '/ชิ้น' + (P.manual ? ' (✎ ตั้งเอง)' : cheap > 0 ? ' (ตัดจากถูกสุด ' + cheap.toLocaleString() + ')' : ' (ราคาตลาด)') + ' · ได้สุทธิ ~' + Math.floor(gross * (1 - mkTax())).toLocaleString() + ' · มัดจำ ' + dep.toLocaleString()); }
    // 3) ชิ้นที่ถอนแล้วไม่ได้ช่อง (มีของที่ได้เพิ่มมากกว่า) → ฝากเข้าคลัง ไม่ให้หลุดไปขายให้ลุง (การ์ด/หินไม่ต้อง ลุงไม่รับขายรวมอยู่แล้ว)
    for (const mk in pulled) { if (placed.has(mk)) continue; const q = pulled[mk];
      if (q.k === 'item' && q.u) { const id = mk === 'u:' + q.u ? (GR().bag(p).find(c => c.u === q.u) || {}).id : null;
        if (id && !keepOk(id)) { log('⚖️ ' + q.nm + ': ' + (q.out ? 'ถอนแล้ว (ต่ำกว่าเพดาน)' : 'ถอนแล้วไม่ได้ช่อง') + ' · ไม่ผ่านเกณฑ์เก็บของ → ขายให้ลุงรอบนี้ · เสียมัดจำ ' + q.left.toLocaleString()); continue; }
        const r = await storeMove(g, q.u, true); log('⚖️ ' + q.nm + ': ' + (q.out ? 'ถอนแล้ว (ต่ำกว่าเพดาน)' : 'ถอนแล้วไม่ได้ช่อง') + ' · ผ่านเกณฑ์เก็บของ → ' + (r ? 'ฝากคลังไม่ได้ (' + r + ')' : 'ฝากเข้าคลัง') + ' · เสียมัดจำ ' + q.left.toLocaleString()); if (!r) markBotKept(q.u); }
      else log('⚖️ ' + q.nm + ': ' + (q.out ? 'ถอนแล้ว (ต่ำกว่าเพดาน)' : 'ถอนแล้วไม่ได้ช่อง') + ' → เก็บไว้ในกระเป๋า · เสียมัดจำ ' + q.left.toLocaleString()); }
    if (newOnes.length) { await sleep(600); const m2 = await mkMine(); if (m2) { const known = new Set(open.map(l => l.id));
        for (const t of newOnes) { const l = m2.find(l => l.state === 'open' && !known.has(l.id) && !mkOwn().includes(l.id) && (t.k === 'item' ? (l.copy || {}).u === t.u : l.itemId === t.id)); if (l) mkOwnAdd(l.id); } } }
    try { await closeAll(); } catch (e) { } return n; };
  const doSell = async () => {
    if (!cfg.sellMats && !cfg.sellEquip && !cfg.buyPots && !cfg.mktAuto && !(S.buyQ && S.buyQ.length) && !setBuyOn() && !S.reviewNow && !cfg.storeReview && !cfg.mktSell && !S.mkNow && !(cfg.plan && cfg.plan.resetWant)) return;
    const wt = () => { const x = readState(); return x.wMax ? Math.round(x.w / x.wMax * 100) + '%' : '?'; };
    const act = t => { S.status = 'ค่าย · ' + t; ui(); };   // บอกว่ากำลังทำอะไรอยู่ละเอียดๆ
    log('ขาย: เริ่ม (น้ำหนัก ' + wt() + ')'); act('เปิดร้านลุงโกโก้');
    let w = await openShop(); if (!w) { log('ขาย: เปิดร้านไม่ได้ (ไม่เจอปุ่มเมนู/ร้านค้า)'); return; }
    const walk = btn(w, /พาเดินไปหาลุงโกโก้/); if (walk && /ต้องยืนใกล้/.test(txt(w))) { log('ขาย: เดินไปหาลุงโกโก้'); fire(walk); await waitFor(() => !/ต้องยืนใกล้/.test(txt(shopWin() || w)), 25000, 500); await sleep(500); }
    w = shopWin(); const g0 = readState().gold;
    try { const ls = (w ? w.innerText : '').split('\n').map(x => x.trim()).filter(Boolean); const mp = cfg.matPrice || {}; let nP = 0;   // จำราคาขายวัสดุ (ชิ้นละ X) ไว้ใช้ตัดสินว่าต้มยาคุ้มไหม
      ls.forEach((l, k) => { const m = l.match(/^ชิ้นละ\s*([\d,.]+)/); if (m && k > 0 && !/^\d/.test(ls[k - 1])) { mp[ls[k - 1]] = parseFloat(m[1].replace(/,/g, '')); nP++; } });
      if (nP) { cfg.matPrice = mp; save(); } } catch (e) { }
    if (!w) { log('ขาย: หน้าต่างร้านหายไประหว่างเดิน → เปิดใหม่'); w = await openShop(); }
    if (!w || /ต้องยืนใกล้/.test(txt(w))) { log('ขาย: ยังเดินไม่ถึงลุงโกโก้ → ขายไม่ได้รอบนี้'); await closeAll(); return; }
    if (cfg.plan && cfg.plan.resetWant && cfg.autoReset) { S.rsTry = Date.now(); try { if (await freeResetPass()) { await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; } } } catch (e) { if (e && e.message === 'STOP') throw e; log('🔁 รีเซ็ตฟรี: ผิดพลาด ' + (e && e.message)); } }
    { act('ตรวจ/สวมอุปกรณ์'); const g = GM(); let ch = 0; S.gearBusy = Date.now(); try { ch += await autoEquip(g, true); ch += await keepPass(g); ch += await fltStashPass(g); await fltLockPass(g); } catch (e) { if (e && e.message === 'STOP') throw e; log('อุปกรณ์: ผิดพลาด ' + (e && e.message)); } finally { S.gearBusy = 0; }
      if (ch) { await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; } }   // รายการในร้านต้องอัปเดตหลังฝาก/ใส่ของ
      valScan(true); }
    { const RD = (cfg.reviewDay || {})[revKey()]; if (S.reviewNow || (cfg.storeReview && (!RD || RD.day !== bkkDay()))) { const all = !!S.reviewNow; S.reviewNow = 0;
        try { act('คัดกรองของในคลัง'); if (await reviewRun(GM(), all)) { await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; } } } catch (e) { if (e && e.message === 'STOP') throw e; log('คัดกรองคลัง: ผิดพลาด ' + (e && e.message)); } } }   // ก่อนขายอุปกรณ์ → ชิ้นที่เบิกออกมาขายในรอบนี้เลย
    if (cfg.mktSell || S.mkNow) { const f = !!S.mkNow; S.mkNow = 0; try { act('วางขายของในตลาด'); await mkPass(GM(), f); } catch (e) { if (e && e.message === 'STOP') throw e; log('วางขายตลาด: ผิดพลาด ' + (e && e.message)); }
      await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; } }   // หน้าตลาดปิดร้านลุงไปด้วยเสมอ → เปิดร้านลุงใหม่ทุกครั้ง   // ก่อนขายอุปกรณ์ให้ร้าน
    if (cfg.sellEquip) { try { act('ขายเมล็ด'); await sellSeeds(GM()); } catch (e) { if (e && e.message === 'STOP') throw e; log('ขายเมล็ด: ผิดพลาด ' + (e && e.message)); } }
    if (cfg.sellMats) { try { await waitFor(() => { const g = GM(), n = window.NC && NC.Shop && NC.Shop.npc; if (!g || !g.player || !n) return true; return Math.hypot(g.player.x - n.x, g.player.y - (n.y + 90)) < 170; }, 15000, 300);   // ฝากวัสดุต้องยืนใกล้ลุงโกโก้จริง (ไม่ใช่แค่หน้าต่างร้านเปิด)
        if ((act('ฝากวัสดุเข้าคลัง'), await matPut(GM()))) { await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; }
        const wk = btn(w, /พาเดินไปหาลุงโกโก้/); if (wk && /ต้องยืนใกล้/.test(txt(w))) { log('ขาย: เดินกลับไปหาลุงโกโก้'); fire(wk); await waitFor(() => !/ต้องยืนใกล้/.test(txt(shopWin() || w)), 25000, 500); await sleep(500); w = shopWin() || w; } } } catch (e) { if (e && e.message === 'STOP') throw e; log('ฝากวัสดุ: ผิดพลาด ' + (e && e.message)); } }
    const sellMatsNow = async quiet => { act('ขายวัสดุให้ลุงโกโก้'); const sell = () => btn(w, /ขายวัสดุทั้งหมด|กดอีกครั้ง/);
      { const r = await sellMatsDirect(); if (r && r.n > 0) { log('ขาย: ส่งคำสั่งขายวัสดุตรง ' + r.n.toLocaleString() + ' ชิ้น (' + r.kinds + ' ชนิด)'); return; }
        if (r && r.empty) { if (!quiet) log('ขาย: ไม่มีวัสดุที่ขายได้'); return; }
        if (r) log('ขาย: ส่งตรงไม่สำเร็จ' + (r.back ? ' (เซิร์ฟคืนของ)' : '') + ' → กดปุ่มแบบเดิม'); }
      if (!sell()) { if (!quiet) log('ขาย: ไม่เจอปุ่ม "ขายวัสดุทั้งหมด" (ไม่มีวัสดุที่ขายได้?)'); return; }
      log('ขาย: กด ' + txt(sell()).replace(/\s+/g, ' ')); fire(sell()); await waitFor(() => /กดอีกครั้ง/.test(txt(sell() || w)), 1500, 50); fire(sell()); await sleep(500); };
    if (cfg.sellMats) {
      await sellMatsNow(false);
      try { const maxIt = (+cfg.matKeepPct > 0 && +cfg.matKeepPct <= 40) ? 40 : 8; for (let it = 0; it < maxIt; it++) {   // เช็กคลัง → เบิก → ขาย วนจนไม่เหลืออะไรที่เข้าเกณฑ์ (เพดาน 8 รอบ · v1.48.129: ตั้ง 1–40 = ขายหมดคลัง เพดาน 40 รอบ)
          act('เช็กคลัง/เบิกวัสดุมาขาย (รอบ ' + (it + 1) + ')'); if (!(await matTake(GM()))) break;
          await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; } await sellMatsNow(true);
          const bf = S.takeBefore || {}; if (!(await waitFor(() => Object.keys(bf).some(id => matSoldToday(id) > bf[id]), 6000, 200))) { log('📦 ยอดขายวันนี้จากเซิร์ฟยังไม่อัปเดต → หยุดเช็กคลังรอบนี้ (กันขายเกินเกณฑ์)'); break; } } } catch (e) { if (e && e.message === 'STOP') throw e; log('เบิกวัสดุ: ผิดพลาด ' + (e && e.message)); }
    }
    if (cfg.sellEquip) {
      act('ขายอุปกรณ์ให้ลุงโกโก้'); const cat = btn(w, /^อุปกรณ์\s*\d+/); if (cat) { fire(cat); await waitFor(() => [...w.querySelectorAll('button')].some(b => txt(b) === 'ขาย'), 1200, 80); }
      let fltOk = () => true;   // 🧹 ตัวกรอง (เปิดอยู่เท่านั้น) · ปุ่มที่ไม่ใช่อุปกรณ์ในกระเป๋า (ไม่มี data-sellg) ใช้กติกาเดิม
      if (cfg.fltOn) { try { const pp = GM().player, G = GR(), bagBy = {}; for (const c of G.bag(pp)) bagBy[String(c.u)] = c; const memo = {};
          fltOk = b => { const u = b.dataset && b.dataset.sellg; if (u == null || u === '' || !bagBy[String(u)]) return true; return !(memo[u] || (memo[u] = fltVerdict(pp, bagBy[String(u)]))).keep; };
          const cnt = { sell: 0, none: 0, why: {} }; for (const b of [...w.querySelectorAll('button')].filter(b => txt(b) === 'ขาย')) { const u = b.dataset && b.dataset.sellg; if (u == null || !bagBy[String(u)]) continue; const v = fltVerdict(pp, bagBy[String(u)]); memo[u] = v; if (v.sell) cnt.sell++; else if (v.keep) cnt.why[v.keep] = (cnt.why[v.keep] || 0) + 1; else cnt.none++; }
          log('🧹 เก็บอุปกรณ์ตามเงื่อนไข: ขาย ' + cnt.sell + ' ชิ้น · เก็บไว้ ' + Object.values(cnt.why).reduce((a, x) => a + x, 0) + ' ชิ้น' + (Object.keys(cnt.why).length ? ' (' + fltWhy(cnt) + ')' : '') + (cnt.none ? ' · ไม่มีออปชัน ' + cnt.none + ' ชิ้น' : ''));
        } catch (e) { fltOk = () => true; log('🧹 ตัวกรอง: ผิดพลาด ' + (e && e.message) + ' → ใช้กติกาเดิมรอบนี้'); } }
      for (let i = 0; i < 40; i++) {
        const bs = [...w.querySelectorAll('button')].filter(b => txt(b) === 'ขาย');
        const okB = b => { let e = b; for (let k = 0; k < 5 && e.parentElement; k++) { e = e.parentElement; const t = txt(e); if (t.length > 12) return /ออปชัน/.test(t) && !/ของแจก/.test(t); } return false; };
        // ขายชิ้นแพงก่อน: วันละ 15 ชิ้นแรกได้ราคาเต็ม แล้วลดลง → ชิ้นแพงควรได้ราคาเต็ม · ราคา = NC.GEAR.salePrice ของเกม (ตัวเดียวกับที่ร้านโชว์) · หาไม่ได้ → อ่านเลขในแถว
        const priceOf = b => { try { const u = b.dataset && b.dataset.sellg, p = GM().player, c = u && GR() && GR().bag(p).find(x => String(x.u) === String(u)); if (c && NC.GEAR && NC.GEAR.salePrice) { const v = +NC.GEAR.salePrice(c); if (isFinite(v)) return v; } } catch (e) { }
          const r = b.parentElement && b.parentElement.querySelector('.pr'); return r ? +(txt(r).replace(/[^\d]/g, '') || 0) : 0; };
        const target = bs.filter(okB).filter(fltOk).map(b => ({ b, v: priceOf(b) })).sort((x, y) => y.v - x.v).map(x => x.b)[0];
        if (!target) break; const n0 = bs.length; fire(target); await waitFor(() => [...w.querySelectorAll('button')].filter(b => txt(b) === 'ขาย').length < n0, 1800, 60);
      }
    }
    if (cfg.sellEquip) { try { act('ขายของแจกที่ไม่ได้ใช้'); const k = await sellKits(GM()); if (k) { log('💰 ขายของแจกที่ไม่ได้ใช้ ' + k + ' ชิ้น (ขายท้ายสุด หลังอุปกรณ์)'); await closeAll(); w = await openShop(); if (!w) { log('ขาย: เปิดร้านใหม่ไม่ได้'); return; } } } catch (e) { if (e && e.message === 'STOP') throw e; log('ขายของแจก: ผิดพลาด ' + (e && e.message)); } }
    // เงินจากการขายมาจากเซิร์ฟ (ออนไลน์) อาจมาช้ากว่าที่กด → รอให้เงินนิ่งก่อนนับ (สูงสุด 6 วิ) + เฝ้าต่ออีก 30 วิ (stSample) เงินที่มาทีหลังยังนับเป็น "ขายของ" ไม่ตกไปอยู่ "หีบ/เควส/รางวัล"
    act('รอเงินจากการขายเข้า'); let g1 = readState().gold; { const t0 = Date.now(); let st0 = Date.now(); while (Date.now() - t0 < 6000) { await sleep(400); const g = readState().gold; if (g !== g1) { g1 = g; st0 = Date.now(); } else if (Date.now() - st0 > 1500) break; } }
    if (g0 != null && g1 != null) { S.sold += Math.max(0, g1 - g0); log('ขายของ +' + Math.max(0, g1 - g0).toLocaleString() + ' (น้ำหนักเหลือ ' + wt() + ')'); S.sellTail = { until: Date.now() + 30000, g: g1 }; }
    try { if ((S.buyQ && S.buyQ.length) || cfg.mktAuto || setBuyOn()) { act('เช็กตลาด/ซื้อของที่ตั้งไว้'); await mktBuyPass(GM()); w = await openShop(); } } catch (e) { if (e && e.message === 'STOP') throw e; log('ซื้อจากตลาด: ผิดพลาด ' + (e && e.message)); }
    try { act('ซื้อยา'); await buyPots(shopWin() || w); } catch (e) { if (e && e.message === 'STOP') throw e; log('ซื้อยา: ผิดพลาด ' + (e && e.message)); }
    await closeAll();
  };
  // หยุดบอทในค่าย (ด่านตรวจไม่ผ่าน) · ไม่ออกไปวนชนกับเกม
  const stopInCamp = (st, msg, title) => { S.running = false; S.lastRun = Date.now() - (S.runAt || Date.now()); S.status = 'หยุด: ' + st; document.title = '⚠ ' + title + ' - NightCamp'; log('⛔ หยุดบอทในค่าย: ' + msg); ui(); };
  // ลำดับ: วาร์ปค่าย → ต้มยา (ใช้วัสดุขยะ 2 ชิ้น → ยา 1 ขวด = เบาลง ต้องทำก่อนขาย ไม่งั้นวัสดุต้มยาโดนขาย) → ซ่อม → ฝาก/ขาย/ถอน/ขาย → ซื้อของตลาด → ซื้อยาส่วนที่ขาด → สกิล
  //       → ด่านตรวจน้ำหนัก (< 85% ถึงออกได้ · เกมหยุดออโต้ที่ 90%) → เลือกแมพ → ไปฟาร์ม
  const campCycle = async why => {
    S.campSince = 0; S.status = 'กลับค่าย: ' + why; log('เข้าวงจรค่าย (' + why + ')'); ui();
    const STEP = { 'วาร์ป': 'กลับค่าย (วาร์ป/เดิน)', 'ต้มยา': 'ต้มยา', 'ซ่อม': 'ซ่อมอุปกรณ์', 'ซ่อมซ้ำ': 'ซ่อมอุปกรณ์ (รอบสอง)', 'ขาย/ซื้อ': 'เข้าร้านลุงโกโก้', 'สกิล': 'ตรวจ/ตั้งสกิล', 'ฝากทั้งหมด': 'ฝากวัสดุเข้าคลัง (น้ำหนักเกิน)' };
    const T = {}, T0 = Date.now(), tm = async (k, f) => { const t = Date.now(); S.status = 'ค่าย · ' + (STEP[k] || k); ui(); try { return await f(); } finally { T[k] = (T[k] || 0) + (Date.now() - t) / 1000; } };
    const tLog = () => { const L = Object.keys(T).filter(k => T[k] >= 0.1).map(k => k + ' ' + T[k].toFixed(1)); log('⏱ วงจรค่าย ' + ((Date.now() - T0) / 1000).toFixed(1) + ' วิ' + (L.length ? ' (' + L.join(' · ') + ')' : '')); };
    if (!(await tm('วาร์ป', async () => {
      const id = cfg.campMap, fee = warpFee(id), g = readState().gold;
      if (cfg.walkMaps && gameMap() !== id && fee != null && g != null && g < fee) {   // เงินไม่พอค่าวาร์ป → เดินกลับค่ายเลย ไม่เสียเวลาลองวาร์ป
        log('เงิน ' + g.toLocaleString() + ' ไม่พอค่าวาร์ป ' + fee.toLocaleString() + ' → เดินกลับค่าย');
        const r = await travel(id); if (r === true) return true; if (r === 'dead') return false;
      }
      return await warp(id);
    }))) { log('วาร์ปกลับค่ายไม่สำเร็จ' + (cfg.walkMaps ? '' : ' (ปิด "เดินไปเอง" ไว้ เลยเดินกลับไม่ได้)')); return false; }
    if (why === 'อัปเดตเกม') { await doUpdate(); return true; }
    if (why === 'อัปเดตบอท') { S.botUpdTry = Date.now(); S.botUpdWant = false; if (botReload()) await sleep(15000); return true; }   // ถึงค่ายแล้วโหลดส่วนขยายใหม่ + รีเฟรชหน้าทันที (บอทเริ่มต่อเองหลังรีเฟรช)   // ถึงค่ายแล้วกดอัปเดตทันที ไม่ทำธุระค่ายก่อน (หลังรีโหลดเริ่มบอทใหม่ ธุระค่ายจะทำตามปกติ)
    await closeAll();
    { const w0 = wPct(); if (false) { }   // เลิกข้ามวงจร: เช็กทุกอย่างทุกครั้งที่กลับค่าย ทำเฉพาะที่ขาด (v1.47.191)
    else { S.poorWalk = false; if (S.sellNow) { S.sellNow = 0; await tm('ขาย/ซื้อ', () => doSell()); } else { if (isPoor() && !lowLv()) { log('เงินน้อย (' + (readState().gold || 0).toLocaleString() + ') → ไม่ต้มยา ขายของแล้วซื้อยาเล็กแทน'); } else { if (lowLv()) log('เลเวลน้อย (Lv ' + ((GM() && GM().player && GM().player.lv) || '?') + ' ≤ ' + cfg.poorLv + ') → ต้มยาเล็กก่อน ไม่พอค่อยซื้อยาเล็ก'); await tm('ต้มยา', () => spend(doBrew)); } let rp = await tm('ซ่อม', () => spend(doRepair)); await tm('ขาย/ซื้อ', () => doSell());
      if (rp === 'money' || rp === 'walk' || rp === 'fail') { log('ซ่อมรอบแรกไม่สำเร็จ (' + rp + ') → ลองซ่อมซ้ำหลังขายของ'); rp = await tm('ซ่อมซ้ำ', () => spend(doRepair)); }
      if (rp === 'ok' || rp === 'skip') S.rpFails = 0; else { S.rpFails = (S.rpFails || 0) + 1; if (S.rpFails >= 2) { S.rpBlockUntil = Date.now() + 10 * 60000; log('⚠ ซ่อมไม่สำเร็จ ' + S.rpFails + ' รอบติด (' + rp + ') → ฟาร์มต่อ ไม่กลับค่ายเพราะความทนอีก 10 นาที · เช็กเหรียญ/ทางเดินไปป๋าหมูหริ่ง'); } } try { await tm('สกิล', () => doSkills()); } catch (e) { if (e && e.message === 'STOP') throw e; log('สกิล: ผิดพลาด ' + (e && e.message)); } S.campDoneAt = Date.now(); } } }
    // ด่านตรวจก่อนออกค่าย: น้ำหนักยังเกิน 85% → ลองฝากวัสดุทั้งหมดเข้าคลัง (ไม่มีน้ำหนัก) → ยังเกิน = หยุดบอทในค่าย บอกของที่หนักสุด
    { let w = wPct(); if (w != null && w >= K.W_GATE) {
        log('⚠ น้ำหนัก ' + Math.round(w) + '% (ต้องต่ำกว่า ' + K.W_GATE + '% ถึงออกฟาร์ม) → ฝากวัสดุทั้งหมดเข้าคลัง'); srvErrHook(); const t0 = Date.now();
        await tm('ฝากทั้งหมด', async () => { try { if (NC.MatStore) NC.MatStore.send('putall'); } catch (e) { } await waitFor(() => { const x = wPct(); return x != null && x < K.W_GATE; }, 5000, 200); });
        w = wPct();
        if (w != null && w >= K.W_GATE) { const er = srvErrSince(t0), hv = heavyTop(); tLog(); stopInCamp('กระเป๋าหนัก', 'น้ำหนัก ' + Math.round(w) + '% (ออกฟาร์มได้เมื่อต่ำกว่า ' + K.W_GATE + '%)' + (er ? ' · ฝากไม่สำเร็จ: ' + er : '') + (hv ? ' · หนักสุด: ' + hv : '') + ' → ขาย/ฝากของเองแล้วกดเริ่มใหม่', 'กระเป๋าเต็ม'); return false; }
        log('📦 ฝากวัสดุทั้งหมดแล้ว น้ำหนักเหลือ ' + Math.round(w) + '% (ของอยู่ในคลัง ถอนเองเมื่อต้องการ)'); } }
    tLog();
    // v1.48.158: ทำธุระค่ายเสร็จแล้ว ก่อนออกไปฟาร์ม — ถ้ามีอัปเดตบอท/เกมค้างอยู่ ทำตรงนี้เลย (ไม่ต้องออกไปแล้วเดินกลับมาใหม่)
    if (botUpdDue()) { S.botUpdTry = Date.now(); S.botUpdWant = false; if (botReload()) { await sleep(15000); return true; } }
    if (cfg.autoUpdate !== false && Date.now() - (S.updTry || 0) > 120000 && updBtn()) { await doUpdate(); return true; }
    { const s1 = readState(); if (potWhyRaw(s1)) { S.potHold = (s1.gold || 0) + bagVal(); log('ยายังต่ำกว่าเกณฑ์ (เงินไม่พอซื้อ) → ฟาร์มต่อ ไม่กลับเพราะยาจนกว่าเงินจะเพิ่ม (กลับอีกทีตอนกระเป๋าเต็ม/ความทนต่ำ)'); } else S.potHold = null; }
    if (S.campStay && !S.running) { S.status = 'อยู่ค่าย (บอทไม่ได้รัน)'; log('🏕 ทำธุระค่ายเสร็จ → อยู่ในค่ายต่อ (บอทไม่ได้รัน ไม่ออกไปฟาร์มเอง)'); return true; }   // v1.48.170: กดซื้อ/ใส่เซ็ต/ทดสอบรอบค่ายตอนบอทหยุด = ทำธุระแล้วจบ ไม่ออกฟาร์ม
    huntCheck();
    if (AM()) {   // ตรวจแมพที่เหมาะกับเราที่สุดทุกครั้งที่ทำธุระค่ายเสร็จ ก่อนออกไปฟาร์ม (ถ้าเจอแมพที่ดีกว่า จะวาร์ปไปแมพใหม่เลย)
      S.status = 'หาแมพที่เหมาะกับเราที่สุด'; ui(); try { await mapSwitch(); } catch (er) { if (er && er.message === 'STOP') throw er; log('ตรวจแมพ: ผิดพลาด ' + (er && er.message)); }
      if (readState().dead) return false;
      if (cfg.farmMap && gameMap() === cfg.farmMap) { await ensureAuto(); return true; }
    }
    if (!cfg.farmMap) { log('ยังไม่ได้ตั้งแมพฟาร์ม'); return false; }
    { const v = readVitals().hp; if (v && v.max && v.v / v.max < 0.85) { key('1', 'Digit1'); log('HP ' + Math.round(v.v / v.max * 100) + '% → กินยาแดง 1 ขวดก่อนออกฟาร์ม (ไม่รอ)'); await sleep(300); } }   // ยาเด้ง HP ทันที ไม่ต้องรอฟื้น
    if (S.bossHold > Date.now() && !AM()) { log('👑 รอบอสหมดเวลาก่อน ค่อยออกไปฟาร์ม'); S.status = '👑 หนีบอส · รอ'; return true; }
    S.status = 'กลับแมพฟาร์ม';
    if (!(await goFarm(cfg.farmMap))) {
      log('ไปแมพฟาร์มไม่สำเร็จ' + (cfg.walkMaps ? '' : ' (วาร์ปไม่ได้ และปิด "เดินไปเอง" ไว้)'));
      if (!AM()) return false;
      const was = cfg.farmMap; S.bad[was] = Date.now(); (S.badWhy = S.badWhy || {})[was] = cfg.walkMaps ? 'ไปแมพฟาร์มไม่สำเร็จ' : 'วาร์ปไม่ได้ และปิด "เดินไปเอง" ไว้'; log('→ เลือกแมพอื่นแทนทันที');   // โหมดอัตโนมัติ: ไม่รอ ลองแมพถัดไปเลย
      await mapSwitch();
      if (cfg.farmMap === was || !(await goFarm(cfg.farmMap))) return false;
    }
    await ensureAuto(); return true;
  };
  const ensureAuto = async () => { await closeAll(); if (readState().auto) return true; { const w = wPct(); if (w != null && w >= K.W_AUTO) { if (Date.now() - (S.wAutoLog || 0) > 30000) { S.wAutoLog = Date.now(); log('น้ำหนัก ' + Math.round(w) + '% (เกมหยุดออโต้ที่ ' + K.W_AUTO + '%) → ไม่กดออโต้ กลับค่ายแทน'); } return false; } } return await quickAuto(20000); };


  // ---------- ย้ายแมพอัตโนมัติ + เดินพร้อมกินยา ----------
  // อ่าน HP/SP จากแถบมุมซ้ายบน (ตัวเลขรูปแบบ 412 / 412 สองแถวแรก: HP แล้ว SP)
  const readVitals = () => {
    { const g = GM(); if (g && g.player.maxHp) { const p = g.player; return { hp: { v: +p.hp, max: +p.maxHp }, sp: { v: +p.sp, max: +p.maxSp }, n: 2 }; } }
    const s0 = readState();
    const els = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && !e.closest('#ncbot,#ncbot-side') && /^\s*[\d,]+\s*\/\s*[\d,]+\s*$/.test(e.textContent || ''))
      .map(e => ({ r: e.getBoundingClientRect(), t: e.textContent.trim() }))
      .filter(o => o.r.width > 0 && o.r.left < 320 && o.r.top < 110 && !(s0.w != null && num(o.t.split('/')[0]) === s0.w && num(o.t.split('/')[1]) === s0.wMax))
      .sort((a, b) => a.r.top - b.r.top);
    const p = o => { if (!o) return null; const m = o.t.match(/([\d,]+)\s*\/\s*([\d,]+)/); return { v: num(m[1]), max: num(m[2]) }; };
    return { hp: p(els[0]), sp: p(els[1]), n: els.length };
  };
  // โหลดรายชื่อแมพทั้งหมดจากหน้าต่างแผนที่ (ชื่อ + ช่วงเลเวล) เก็บไว้ในตัวเลือกเลือกแมพ
  // แมพขุดแร่: ต้องมีเลเวลขุดแร่ถึง + ตอนเข้าเกมให้เลือกห้องขุด · ย้ายแมพอัตโนมัติข้ามเสมอ ส่วนรายการเลือกเองโชว์พร้อมบอกเลเวลขุดที่ต้องใช้
  const myMineLv = () => { try { const self = NC.Online && NC.Online.getState ? (NC.Online.getState().lastSnapshot || {}).self : null, L = (self && self.life) || (GM() && GM().player.life) || {}; return +((L.mine || {}).lv) || 1; } catch (e) { return 1; } };
  // เหมืองหินริมทุ่ง (quarry) = ไม่มีมอน + ต้องเลือกห้องขุด + โควตาวันละ 3 รอบ → ข้ามเสมอ · ปล่องเงิน/ดาวตก = ชั้นดันมีมอนปกติ แค่ต้องมีเลเวลขุดแร่ถึง
  const isQuarry = id => { try { const d = ((window.NC && NC.MAPS) || {})[id] || {}; return d.mine === 'quarry' || !!(NC.QuarryNet && NC.QuarryNet.onFloor && NC.QuarryNet.onFloor(id)); } catch (e) { return false; } };
  const mineInfo = id => { const d = ((window.NC && NC.MAPS) || {})[id]; if (!d || !(+d.mineLv > 0 || (d.dungeon || {}).veins)) return null; return { need: +d.mineLv || 0, me: myMineLv(), quarry: isQuarry(id) }; };
  const mineTag = id => { const m = mineInfo(id); return m ? (m.quarry ? ' · ไม่มีมอน' : '') + ' · ขุดแร่' + (m.need ? ' Lv' + m.need : '') + (m.need > m.me ? ' (มี ' + m.me + ')' : '') : ''; };
  // ชั้นดันเจี้ยนไม่มีหมุดบนแผนที่ (เกมใส่ไว้ใน "ดันเจี้ยนที่นี่" ของแมพแม่) → ดึงจากข้อมูลเกม NC.MAPS[id].parent มาต่อท้ายรายการ (อยู่ภูมิภาคเดียวกับแมพแม่) · รวมเหมืองขุดแร่ด้วย (เลือกเองได้)
  const withDungeons = list => {
    try { const M = (window.NC && NC.MAPS) || {}, have = new Set(list.map(m => m.id)), vis = visitedMaps() || {}, out = list.filter(m => !m.d);
      const top = id => { let c = id; for (let i = 0; i < 8 && c && M[c] && M[c].parent; i++) { const pr = M[c].parent, hit = out.find(m => m.id === pr); if (hit) return hit; c = pr; } return null; };
      for (const id of Object.keys(M)) { const d = M[id]; if (!d || !d.parent || have.has(id) && !(list.find(m => m.id === id) || {}).d) continue;
        const lv = mapLvRange(id); if (!lv) continue; const t = top(id);
        out.push({ id, region: t ? t.region : 'ดันเจี้ยน', name: '⤷ ' + (d.name || id), lv, seen: !!vis[id], unknown: false, d: true }); }
      return out; } catch (e) { return list; } };
  // รายชื่อแมพจากข้อมูลเกมโดยตรง (ครบทุกแมพที่มีมอน รวมชั้นดัน/เหมือง/ห้องบอส · ไม่ต้องเปิดแผนที่ไล่แท็บ)
  // ภูมิภาค = NC.MapWin.regOf · เรียง: ภูมิภาคตามเกม → แมพตามเลเวล → ชั้นดันต่อใต้แมพแม่ (⤷)
  const buildMapList = () => { try {
    const M = NC.MAPS, MW = NC.MapWin, R = NC.WORLD_REGIONS; if (!M || !MW || !MW.regOf || !Array.isArray(R) || !R.length) return null;
    const regName = {}; R.forEach((r, i) => { regName[r.id] = { n: r.name, i }; });
    const vis = visitedMaps() || {}, kids = {}; for (const id in M) { const p = M[id] && M[id].parent; if (p) (kids[p] = kids[p] || []).push(id); }
    const minLv = (id, dp) => { const l = mapLvRange(id); let m = l ? l[0] : 999; if ((dp || 0) < 10) for (const c of kids[id] || []) m = Math.min(m, minLv(c, (dp || 0) + 1)); return m; };
    const ri = id => { let r = null; try { r = MW.regOf(id); } catch (e) {} return regName[r] || { n: 'อื่นๆ', i: 99 }; };
    const out = [];
    const emit = (id, depth, entry) => { const d = M[id]; if (!d || depth > 10) return; const lv = mapLvRange(id);
      if (lv) { const par = d.parent && out.some(x => x.id === d.parent);
        out.push({ id, region: ri(id).n, name: (depth ? '⤷ ' : '') + (d.name || id) + (depth && !par ? ' · ทางเข้า ' + ((M[entry] || {}).name || entry) : ''), lv, seen: id === 'camp' || !!vis[id], unknown: false, d: depth > 0 }); }
      for (const c of (kids[id] || []).sort((a, b) => minLv(a) - minLv(b))) emit(c, depth + 1, entry); };
    for (const r of Object.keys(M).filter(id => M[id] && !M[id].parent).sort((a, b) => ri(a).i - ri(b).i || minLv(a) - minLv(b))) emit(r, 0, r);
    out.forEach((x, i) => { x.o = i; }); return out.length ? out : null; } catch (e) { return null; } };
  const scanAllMaps = async () => {
    { const L = buildMapList(); if (L) { log('รายชื่อแมพจากข้อมูลเกม: ' + L.length + ' แมพ (ชั้นดัน/เหมือง ' + L.filter(x => x.d).length + ' ชั้น)'); return L; } }   // ทางหลัก · ไม่ได้ค่อยไล่หมุดบนแผนที่แบบเดิม
    // หมุดแต่ละภูมิภาค (แท็บ ป่ากองไฟ/แดนใต้สีแดง/…) มีชื่อ (title) และเลเวล (.mw-lv) อยู่ใน DOM แล้ว อ่านตรงๆ ไม่ต้องคลิกหมุด
    await closeAll(); if (!(await openMap())) return null;
    let mw = mapWin(); if (!mw) return null;
    const tabs = regionTabs(mw).length ? regionTabs(mw) : [...mw.querySelectorAll('button')].filter(b => { const t = txt(b); return t.length < 20 && /ป่า|แดน|ที่ราบ|ดินแดน|เมือง/.test(t) && !/^ไป|นำทาง|วาร์ป/.test(t); });
    const out = [], seen = {};
    const tabsNow = () => { const m = mapWin(); return regionTabs(m).length ? regionTabs(m) : tabs; };   // แท็บถูกสร้างใหม่หลังกด → หาใหม่ทุกรอบ
    for (let ti = 0; ti < tabs.length; ti++) {
      const tb = tabsNow()[ti] || tabs[ti]; const region = (tb.textContent || '').trim(); fire(tb); await sleep(450);
      mw = mapWin(); if (!mw) break;
      S.status = 'โหลดแมพ ' + region + ' (เจอ ' + out.length + ')'; ui();
      for (const p of mw.querySelectorAll('.mw-pin')) {
        const id = p.dataset.map; if (!id || seen[id]) continue;
        const lvEl = p.querySelector('.mw-lv'), m = ((lvEl && lvEl.textContent) || '').match(/Lv\s*(\d+)\s*[–-]\s*(\d+)/);
        if (!m) continue;                                  // ค่าย/เขตปลอดภัยไม่มีเลเวล
        seen[id] = 1; const nb = p.querySelector('.mw-tag b');
        out.push({ id, region, name: (p.getAttribute('title') || (nb && nb.textContent) || id).trim(), lv: [+m[1], +m[2]], seen: p.classList.contains('seen'), unknown: false });
      }
    }
    const all = withDungeons(out); S.scanSkipped = 0; log('อ่านรายชื่อแมพได้ ' + out.length + ' แมพ จาก ' + tabs.length + ' ภูมิภาค + ชั้นดันเจี้ยน ' + (all.length - out.length) + ' ชั้น');
    await closeAll(); return all;
  };
  // เดินไปแมพที่วาร์ปไม่ได้ พร้อมเช็กเลือดแล้วกดยาแดง (ปุ่ม 1) ตลอดทาง
  // v1.48.187: ตายระหว่างเดินไปแมพ X (โหมดเลือกแมพออโต้) → พักแมพ X 30 นาที รอบหน้าเลือกแมพอื่น (เดิมแมพปลายทางไม่ถูกจำ เลือกซ้ำแล้วเดินตายวนทุกรอบ) · ไม่ใช้กับการเดินกลับค่าย
  const travelDied = id => { try { if (!AM() || !id || id === cfg.campMap || id === 'camp') return; S.bad[id] = Date.now() - 30 * 60000; (S.badWhy = S.badWhy || {})[id] = 'เดินไปแล้วตายระหว่างทาง (พัก 30 นาที)'; log('☠ ตายระหว่างเดินไป ' + (mapNameOf(id) || id) + ' → พักแมพนี้ 30 นาที เลือกแมพอื่นแทน'); } catch (e) { } };
  const travel = async id => {
    if (cfg.walkMaps !== false) { await stageWarp(id); if (readState().dead) return 'dead'; }   // v1.48.89: เดินไกล → วาร์ปไปแมพที่เคยไปใกล้เป้าหมายก่อน (ทุกจุดที่เรียกเดินใช้ร่วมกัน)
    const T = window.NC && NC.Travel, g0 = GM();
    if (T && T.go && g0 && NC.MAPS && NC.MAPS[id]) {   // เดินด้วยระบบเดินอัตโนมัติของเกมโดยตรง (ไม่ต้องเปิดแผนที่)
      await closeAll();
      const go = () => { try { return T.go(GM(), { map: id, x: 0, y: 0, r: 1e9, name: NC.MAPS[id].name, done: () => {} }); } catch (e) { return false; } };
      if (!go()) { log('เดิน: สั่งเดินไม่ได้ (ตายอยู่?)'); return readState().dead ? 'dead' : false; }
      const t0 = Date.now(), maxMs = Math.max(30, cfg.walkMax || 300) * 1000; let lastDrink = 0, drinks = 0, minHp = 100, lastWarp = 0, reGo = 0;
      log('เดินไปแมพ ' + (mapNameOf(id) || id) + ' (กินยาแดงเมื่อ HP < ' + cfg.hpPct + '%)');
      while (Date.now() - t0 < maxMs) {
        S.walkAt = Date.now();   // บอกฮุกแดชว่าบอทกำลังเดินอยู่
        if (S.abort) { try { if (T.on) T.stop('abort'); } catch (e) {} log('เดิน: หยุดตามคำสั่ง'); return false; }
        if ((S.userAct || 0) > t0 + 300) { try { if (T.on) T.stop('user'); } catch (e) {} log('เดิน: คุณกดควบคุมเกมเอง → บอทหยุดเดินให้ (ไม่แย่งควบคุม)'); return false; }
        if (readState().dead) { log('ตายระหว่างเดิน (กินยา ' + drinks + ' ครั้ง)'); travelDied(id); return 'dead'; }
        if (gameMap() === id) { try { if (T.on) T.stop('arrived'); } catch (e) {} log('ถึงแล้ว (กินยา ' + drinks + ' ครั้ง, HP ต่ำสุด ' + Math.round(minHp) + '%)'); return true; }
        const v = readVitals();
        if (v.hp && v.hp.max) { const pct = v.hp.v / v.hp.max * 100; minHp = Math.min(minHp, pct); if (pct < cfg.hpPct && Date.now() - lastDrink > 1500) { key('1', 'Digit1'); lastDrink = Date.now(); drinks++; } }
        if (Date.now() - lastWarp > 5000) {   // ระหว่างเดิน: ถ้าแมพเป้าหมายวาร์ปได้แล้ว วาร์ปเลย
          lastWarp = Date.now(); const vis = visitedMaps();
          if (vis && vis[id] && NC.Econ && NC.Econ.warp) { let a = null; try { a = NC.Econ.warp(GM(), id, { auto: true }); } catch (e) {} if (a && await waitFor(() => gameMap() === id || readState().dead, 6000, 60) && gameMap() === id) { log('เดินอยู่ แต่วาร์ปได้แล้ว → ถึง ' + (mapNameOf(id) || id) + ' (กินยา ' + drinks + ' ครั้ง)'); return true; } }
        }
        if (!T.on && Date.now() - reGo > 3000) { reGo = Date.now(); go(); }   // ระบบเดินหยุดเอง (เช่นโดนมอนขวาง) → สั่งเดินต่อ
        await sleep(400);
      }
      try { if (T.on) T.stop('timeout'); } catch (e) {}
      log('เดินไม่ถึงในเวลา → ยกเลิก (กินยา ' + drinks + ' ครั้ง)'); return false;
    }
    await closeAll(); if (!(await openMap())) return false;
    if (!(await selectPin(id))) { await closeAll(); log('เดิน: ไม่เจอหมุดแมพ ' + id); return false; }
    // ปุ่ม "ให้บอทล่าตัวนี้" (แท็บ มอน & ดรอป) = เดินไปแมพนั้นเอง แล้วเปิดออโต้ให้เมื่อถึง
    // ต้องกด "ดูมอน & ของดรอปทั้งแมพ" ในแผงข้อมูลของหมุดที่เลือกก่อน ปุ่ม "ให้บอทล่าตัวนี้" ถึงจะโผล่ของแมพนั้น
    const viewB = await waitFor(() => btn(mapWin(), /ดูมอน/), 2500); let hunt = null;
    if (viewB) { fire(viewB); hunt = await waitFor(() => btn(mapWin(), /ให้บอทล่าตัวนี้/), 3000); }
    if (!hunt) log('เดิน: ยังไม่เจอปุ่ม "ให้บอทล่าตัวนี้" (' + (viewB ? 'กดดูมอนแล้ว' : 'ไม่เจอปุ่มดูมอน') + ')');
    if (hunt) { fire(hunt); log('กด "ให้บอทล่าตัวนี้" เดินไปแมพ ' + id); await sleep(400); await closeAll(); }
    else {
      const sel = mapWin(); const pn = sel && btn(sel, /^แมพนี้/); if (pn) { fire(pn); await sleep(300); }
      const go = await waitFor(() => btn(mapWin(), /^นำทางไปที่นี่/), 3000);
      if (!go) { await closeAll(); log('เดิน: ไม่เจอปุ่มนำทาง'); return false; }
      fire(go); await sleep(400); await closeAll();
    }
    const t0 = Date.now(), maxMs = Math.max(30, cfg.walkMax || 300) * 1000;
    let lastDrink = 0, drinks = 0, lastChk = Date.now(), lastRe = Date.now(), minHp = 100, noHp = 0;
    log('เดินไปแมพ ' + id + ' (กินยาแดงเมื่อ HP < ' + cfg.hpPct + '%)');
    while (Date.now() - t0 < maxMs) {
      if (readState().dead) { log('ตายระหว่างเดิน (กินยา ' + drinks + ' ครั้ง)'); travelDied(id); return 'dead'; }
      const v = readVitals();
      if (v.hp && v.hp.max) {
        const pct = v.hp.v / v.hp.max * 100; minHp = Math.min(minHp, pct);
        if (pct < cfg.hpPct && Date.now() - lastDrink > 1500) { key('1', 'Digit1'); lastDrink = Date.now(); drinks++; }
      } else if (++noHp === 6) log('เดิน: อ่าน HP ไม่ได้ (เจอตัวเลข ' + v.n + ' ช่อง)');
      if (Date.now() - lastChk > 5000) { lastChk = Date.now(); const h = await here(); if (h === id) { log('ถึงแล้ว (กินยา ' + drinks + ' ครั้ง, HP ต่ำสุด ' + Math.round(minHp) + '%)'); return true; } }
      if (Date.now() - lastRe > 15000) {   // ระหว่างเดิน: ทุก 15 วิ ถ้ามีปุ่มวาร์ปไปแมพเป้าหมายให้วาร์ปเลย (ไม่งั้นสั่งนำทางซ้ำ)
        lastRe = Date.now(); await closeAll();
        if (await openMap() && await selectPin(id)) {
          const wb = btn(mapWin(), /^วาร์ป/);
          if (wb) { fire(wb); if (await waitFor(() => gameMap() === id || readState().dead, 8000, 80) && gameMap() === id) { await closeAll(); await dismissStory(); log('เดินอยู่ แต่วาร์ปติดแล้ว → ถึง ' + (mapNameOf(id) || id) + ' (กินยา ' + drinks + ' ครั้ง)'); return true; } await closeAll(); if (await openMap()) await selectPin(id); }
          const g2 = btn(mapWin(), /^นำทางไปที่นี่/); if (g2) fire(g2);
        }
        await closeAll();
      }
      await sleep(500);
    }
    log('เดินไม่ถึงในเวลา → ยกเลิก (กินยา ' + drinks + ' ครั้ง)'); return false;
  };
  // ไปแมพฟาร์ม: วาร์ปก่อน ถ้าวาร์ปไม่ได้และเปิด "เดินไปเอง" ไว้ ให้เดินไป (กินยาแดงระหว่างทาง) แล้วเปิดออโต้
  // v1.48.89: วาร์ปไปแมพฟาร์มไม่ได้ (ยังไม่เคยไป/เงินไม่พอ) → วาร์ปไปแมพที่เคยไปซึ่งเดินไปแมพเป้าหมายสั้นสุดก่อน (ถ้าเงินพอค่าวาร์ปแมพนั้น) แล้วค่อยเดินต่อ
  // เลือกจากแมพที่เคยไป + ค่าย · ทางเดินผ่านแมพมอนแรงเกินเลเวล/เหมืองที่ยังขุดไม่ได้ → ข้าม (เกณฑ์เดียวกับโหมดเลือกแมพอัตโนมัติ) · ต้องสั้นกว่าเดินจากที่ยืนอยู่ ไม่งั้นไม่วาร์ป
  const stageWarp = async id => { try {
      const MR = window.NC && NC.MapRoute; if (!MR || !MR.pathTo) { log('ไม่วาร์ปไปแมพใกล้ก่อน: อ่านระบบเส้นทางของเกมไม่ได้'); return false; } if (!id) return false; const cur = gameMap(); if (!cur || cur === id) return false;
      const C = rankCtx(), okLv = m => C.lvOk(mapLvRange(m)) && C.mineOk(m), vis = visitedMaps() || {}, gold = readState().gold;
      const hereP = MR.pathTo(cur, id), hereN = hereP ? hereP.length : Infinity, cands = [];
      const no = { noPath: 0, unsafe: 0, far: 0, fee: 0 }, sts = new Set([cfg.campMap || 'camp', 'camp', ...Object.keys(vis)]);
      for (const st of sts) { if (!st || st === cur || st === id) continue;
        const pth = MR.pathTo(st, id); if (!pth) { no.noPath++; continue; } if (pth.length >= hereN) { no.far++; continue; } if (!pth.slice(0, -1).every(okLv)) { no.unsafe++; continue; }
        const fee = warpFee(st); if (fee != null && gold != null && gold < fee) { no.fee++; continue; } cands.push({ st, n: pth.length, fee }); }
      cands.sort((a, b) => a.n - b.n); const best = cands[0];
      if (!best) { log('ไม่วาร์ปไปแมพใกล้ก่อน: ดูแล้ว ' + sts.size + ' แมพ (เคยไป ' + Object.keys(vis).length + ') · ไม่ใกล้กว่าที่ยืนอยู่ ' + no.far + ' · เส้นทางผ่านมอนแรง/เหมืองที่ขุดไม่ได้ ' + no.unsafe + ' · เงินไม่พอค่าวาร์ป ' + no.fee + ' · ไม่มีเส้นทาง ' + no.noPath + ' · (เดินจากที่นี่ ' + (hereN === Infinity ? 'หาทางไม่เจอ' : (hereN - 1) + ' แมพ') + ')'); return false; }
      log('ไปแมพฟาร์ม: วาร์ปไม่ได้ → วาร์ปไป ' + (mapNameOf(best.st) || best.st) + (best.fee != null ? ' (ค่าวาร์ป ' + best.fee.toLocaleString() + ')' : '') + ' แล้วเดินต่อ ' + (best.n - 1) + ' แมพ (เดินจากที่นี่ ' + (hereN === Infinity ? 'หาทางไม่เจอ' : (hereN - 1) + ' แมพ') + ')');
      const ok = await warp(best.st, true); if (!ok && gameMap() !== best.st) { log('วาร์ปไปจุดเริ่มไม่ได้ → เดินจากที่นี่เลย'); return false; } return true;
    } catch (e) { return false; } };
  const goFarm = async id => {
    { const fee = warpFee(id), g = readState().gold; if (cfg.walkMaps && gameMap() !== id && fee != null && g != null && g < fee) { log('เงิน ' + g.toLocaleString() + ' ไม่พอค่าวาร์ป ' + fee.toLocaleString() + ' → เดินไปแมพฟาร์ม'); const r = await travel(id); if (r === 'dead') return false; if (r === true) { await autoCfg(true); await ensureAuto(); return true; } } }
    let ok = await warp(id);
    for (let i = 0; i < 2 && !ok && S.warpWhy === 'noarrive' && !readState().dead; i++) { log('วาร์ปไม่ติด (มีปุ่มวาร์ป) → ลองวาร์ปใหม่ใน 3 วิ แทนการเดิน'); await sleep(3000); ok = await warp(id); }
    if (!ok && readState().dead) return false;
    if (!ok && cfg.walkMaps) {
      const r = await travel(id); if (r === 'dead') return false; ok = r === true;
      if (ok) { await autoCfg(true); await ensureAuto(); }
    }
    return ok;
  };
  // อ่านรายการ "แมพที่เหมาะกับเรา" ที่เกมจัดอันดับให้เอง (เรียงตาม EXP% + บอกว่าเหมาะกับอาชีพไหม)
  const readBest = async () => {
    await closeAll(); if (!(await openMap())) return null;
    const mw = mapWin(); if (!mw) return null;
    { let ch = false; for (const p of mw.querySelectorAll('.mw-pin[data-map]')) { const m = (cfg.mapList || []).find(x => x.id === p.dataset.map); const sn = p.classList.contains('seen') || p.classList.contains('here'); if (m && sn && !m.seen) { m.seen = true; ch = true; } } if (ch) save(); }   // อัปเดตว่าแมพไหนเคยไปแล้ว (วาร์ปได้)
    const head = mw.querySelector('.mw-bhead'); if (!head) return null;
    if (head.getAttribute('aria-expanded') !== 'true') fire(head);
    await waitFor(() => mw.querySelector('.mw-brow'), 2500, 80);
    const rows = [...mw.querySelectorAll('.mw-brow')].map(r => {
      const lv = (txt(r.querySelector('small')).match(/Lv\s*(\d+)\s*[–-]\s*(\d+)/) || []).slice(1, 3).map(Number);
      const ex = txt(r.querySelector('.mw-exp')).match(/(\d+)\s*%/), jf = txt(r.querySelector('.mw-jfv'));
      return { id: r.dataset.map, name: txt(r.querySelector('b')), lv: lv.length === 2 ? lv : null, exp: ex ? +ex[1] : 0, jf };
    });
    if (head.getAttribute('aria-expanded') === 'true') fire(head);
    await closeAll(); return rows;
  };
  const mapSwitch = async why => {   // why: 'lv' = เลเวลอัพกลางแมพ (ย้ายเมื่อดีกว่าชัดๆ) · อื่นๆ = ค่าย/เริ่ม (ยังไงก็วาร์ปอยู่แล้ว)
    S.mapScan = Date.now(); ui();
    try { return await mapSwitchInner(why); } finally { S.mapScan = 0; S.mapLast = Date.now(); ui(); }
  };
  // อ่านอันดับแมพจากสูตรของเกมเองโดยตรง (NC.JobFit.best = ตัวเดียวกับที่สร้างรายการ "แมพที่เหมาะกับเรา") — ได้ครบทุกแมพ ไม่ต้องเปิดหน้าต่างแผนที่
  const visitedMaps = () => { try { const o = NC.Online, s = o && o.enabled && o.getState ? (o.getState().lastSnapshot || {}).self : null; return (s ? (s.econ && s.econ.visited) : (NC.Econ && NC.Econ.state && NC.Econ.state.visited)) || null; } catch (e) { return null; } };
  const mapLvRange = id => { const M = (window.NC && NC.MAPS || {})[id]; if (!M || !M.lv || M.lifeSafe || (Array.isArray(M.spawns) && !M.spawns.length)) return null; /* ไม่มีมอนเกิด (เช่นฟาร์มหิ่งห้อย ที่ข้อมูลเลเวลค้างอยู่) = ไม่มีมอน */ const sp = (M.spawns || []).map(x => x[0]); let lo = 999, hi = 0; for (const [k, r] of Object.entries(M.lv)) { if (/^chest/.test(k) || (sp.length && !sp.includes(k)) || !Array.isArray(r)) continue; lo = Math.min(lo, r[0]); hi = Math.max(hi, r[1]); } return hi ? [lo, hi] : null; };
  const gameRank = () => {
    try { const p = GM() && GM().player, J = window.NC && NC.JobFit; if (!p || !J || !J.best || !J.web) return null; const src = J.web(); if (!src) return null;
      const vis = visitedMaps();
      return J.best(src, p.job, p.lv, 999).map(b => ({ id: b.map, name: (NC.MAPS[b.map] || {}).name || b.map, lv: mapLvRange(b.map), exp: Math.round(b.exp * 100), val: b.value, verdict: b.verdict, jf: (J.VERDICT || {})[b.verdict] || '', seen: vis ? (b.map === 'camp' || !!vis[b.map]) : null }));
    } catch (e) { return null; }
  };
  // ---------- ธาตุ: ชุดที่ใส่อยู่ (สกิลบนแถบ + อาวุธ) เทียบมอนในแมพ ----------
  // เกมคิดธาตุตอนตี = o.element || d.atkElement → สกิลที่มีธาตุใช้ธาตุสกิล (ได้โบนัสธาตุติดตัว) · สกิลไม่มีธาตุ/ตีธรรมดาใช้ธาตุอาวุธ (รวมน้ำมันเคลือบ)
  // สัดส่วนมอนแต่ละธาตุในแมพ = NC.JobFit.digest (ตัวเดียวกับที่เกมใช้จัด "แมพที่เหมาะกับเรา")
  const EL_IC = { neutral: '⚪', water: '💧', earth: '🌱', fire: '🔥', wind: '🌪️', poison: '☠️', holy: '✨', shadow: '🌑', ghost: '👻', undead: '💀' };
  const elTh = el => { try { return (NC.JobFit.EL_TH || {})[el] || el; } catch (e) { return el; } };
  const BASIC_W = K.BASIC_W;   // น้ำหนักตีธรรมดา ≈ 100% ATK ต่อวินาที (หน่วยเดียวกับคะแนนสกิล) · ค่าประมาณ
  const PROC_W = K.PROC_W;   // ค่ากลางของดาเมจเสริมที่ไม่ได้กดเอง (ติดตามโอกาส/ออร่า/ตอนฆ่า) ≈ 30% ของตีธรรมดา · ใช้เท่ากันทุกคลาส
  const EL_WIN = K.EL_WIN, EL_LOSE = 0.85;   // เขียว = ฆ่าเร็วขึ้น ~17% · แดง = ฆ่าช้าลง ~15% (สมดุลสองฝั่ง)
  const ORB_SK = { am_orbfire: 'fireball', am_orbwater: 'frostdiver', am_orbwind: 'thunder' };   // ลูกแก้วของอาร์คเมจ: ร่ายอัตโนมัติวนใช้สกิลนี้
  // ดาเมจเสริมที่ข้อมูลเกมไม่ได้ใส่ธาตุไว้ที่ตัวสกิล: learn = เรียนแล้ว · keep = ตั้งคงบัฟไว้ในออโต้ · bar = อยู่บนแถบและติ๊กให้ออโต้กด
  const EXTRA = { rg_fearbreeze: { el: 'wind', need: 'learn', label: 'ลูกธนูเพิ่ม' }, pal_zeal: { el: 'holy', need: 'keep', label: 'ออร่าศรัทธา' }, magnum: { el: 'fire', need: 'bar', label: 'อาวุธติดไฟ' } };
  const ELEM_OVR = { wh_blitz: lv => lv >= 10 ? 'wind' : 'neutral' };   // สกิลที่ธาตุขึ้นกับเลเวล (เหยี่ยวโฉบล่า Lv10 = ลม)
  // ธาตุอาวุธที่ "นิ่ง": บัฟเปลี่ยนธาตุที่ตั้งคงไว้ในออโต้ > น้ำมันเคลือบที่ติดอยู่ > ธาตุอาวุธตอนนี้ (ถ้าเป็นบัฟชั่วคราวที่ไม่ได้คงไว้ ใช้ธาตุอาวุธเดิม)
  const weaponEl = p => { const SK = NC.SKILLS || {}, d = p.d || {}, ench = id => (SK[id] || {}).enchant, base = (((NC.ITEMS || {})[(p.equip || {}).weapon]) || {}).element || 'neutral';
    const A = NC.Auto, kept = ((A && A.set && A.set.skills !== false && A.set.keepBuffs) || []).filter(id => ench(id) && skLv(id) > 0);
    const act = Object.keys(p.buffs || {}).filter(id => p.buffs[id] > 0 && ench(id)), oil = act.find(id => /^bl_oil_/.test(id)), cur = d.atkElement || base;
    if (kept.length) return { el: ench(kept[0]), src: 'บัฟ' + skName(kept[0]), base };
    if (oil) return { el: ench(oil), src: skName(oil), base };
    if (act.length && act.some(id => ench(id) === cur)) return { el: base, src: '', base, temp: skName(act[0]) };
    return { el: cur, src: '', base }; };
  const myAtk = () => { const g = GM(), p = g && g.player; if (!p || !window.NC || !NC.SKILLS) return null; return (typeof DPS !== 'undefined' && DPS.std) ? DPS.std(p, () => myAtkIn(p)) : myAtkIn(p); };   // อ่านในสถานะมาตรฐาน (บัฟติดๆ ดับๆ ไม่ทำให้ธาตุ/ค่าสวิง)
  const myAtkIn = p => {
    let W = { el: 'neutral', src: '', base: 'neutral' }; try { W = weaponEl(p); } catch (e) {}
    const d = p.d || {}, elDmg = d.elDmg || {}, mods = d.mods || {}, hb = p.hotbar || {}, seen = new Set(), src = [], skip = [], onBar = new Set();
    const AS = (NC.Auto && NC.Auto.set) || {}, useSk = AS.skills !== false, slots = AS.slots || null, keep = (useSk && AS.keepBuffs) || [];   // ออโต้ของเกม: ใช้สกิลไหม + ติ๊กช่องไหนให้กด + บัฟค้างไว้
    const add = (o) => { const b = +elDmg[o.el] || 0; o.bonus = b; o.w = o.w * (1 + b / 100); src.push(o); };   // พาสซีฟเพิ่มดาเมจธาตุ (เช่น ใจเพลิง) → สกิลธาตุนั้นแรงขึ้น
    for (const k of ['q', 'e', 'r', 'f', '3', '4', '5', '6']) { const id = hb[k]; if (!id || seen.has(id)) continue; seen.add(id); const s = NC.SKILLS[id]; if (!s || !(s.active || s.ult) || s.kind === 'buff' || s.type === 'buff') continue;
      let w = skScoreDef(id, skLv(id)); if (!(w > 0)) { if ((s.type === 'phys' || s.type === 'magic') && skLv(id) > 0) w = BASIC_W; else continue; }   // อ่านความแรงไม่ออกแต่เป็นสกิลดาเมจ → ค่ากลาง
      const el = ELEM_OVR[id] ? ELEM_OVR[id](skLv(id)) : (s.element || W.el);
      if (!useSk || (slots && slots[k] === false)) { skip.push({ name: s.name || id, el }); continue; }   // เอาติ๊กออก (เกมนับว่าปิดเมื่อเป็น false เท่านั้น ช่องที่ไม่เคยตั้ง = ออโต้กด) → ไม่นับ
      onBar.add(id); add({ id, name: s.name || id, el, innate: !!s.element, w }); }
    for (const ob of keep) { const sid = ORB_SK[ob]; if (!sid || skLv(ob) <= 0 || !NC.SKILLS[sid] || skLv(sid) <= 0) continue; const w = (skScoreDef(sid, skLv(sid)) || BASIC_W) * 0.5;   // ร่ายอัตโนมัติ: ค่าประมาณครึ่งหนึ่งของสกิลที่กดเอง
      add({ id: ob, name: (NC.SKILLS[sid].name || sid), el: NC.SKILLS[sid].element || W.el, innate: !!NC.SKILLS[sid].element, w, tag: 'orb', src: skName(ob) }); }
    let mine = []; try { mine = NC.jobSkills ? NC.jobSkills(p) || [] : []; } catch (e) {}
    for (const id of mine) { const s = NC.SKILLS[id]; if (!s || s.active || s.ult || !s.element || !(s.type === 'phys' || s.type === 'magic') || skLv(id) <= 0) continue;   // พาสซีฟที่ทำดาเมจเองและมีธาตุ (ทุกคลาส)
      add({ id, name: s.name || id, el: s.element, innate: true, w: PROC_W, tag: 'proc', src: 'พาสซีฟ' }); }
    for (const id in EXTRA) { const X = EXTRA[id]; if (skLv(id) <= 0) continue; if (X.need === 'keep' && !keep.includes(id)) continue; if (X.need === 'bar' && !onBar.has(id)) continue;
      add({ id: 'x_' + id, name: X.label, el: X.el, innate: false, w: PROC_W, tag: 'proc', src: skName(id) }); }
    if (!AS.skillOnly || !src.length) add({ id: '', name: 'ตีธรรมดา', el: W.el, innate: false, w: BASIC_W, basic: true });   // "ไม่ตีธรรมดา รอสกิลอย่างเดียว" → ไม่นับตีธรรมดา
    const valve = {}; for (const el of ['fire', 'water', 'wind']) if (mods['valve_' + el]) valve[el] = 1;   // คีย์สโตนธาตุ: ตีมอนที่ต้านได้อย่างน้อย 75%
    return { W, src, skip, valve, AS, key: W.el + W.src + '|' + JSON.stringify(elDmg) + '|' + Object.keys(valve) + '|' + src.map(x => x.id + ':' + Math.round(x.w)).join(',') + '|' + skip.map(x => x.name).join(',') }; };
  // ===== ดาเมจจริงต่อวินาที (คำนวณจากสูตรเกม ไม่ต้องฟาร์มก่อน) =====
  // ทอยดาเมจผ่าน NC.heroHit ตัวจริงของเกม (ฮุกทุกตัว: คริ ธาตุ ใจธาตุ ตัวคูณจังหวะ ลูกแก้ว ...) ใส่มอนจำลองจาก NC.monsterStats
  // ระหว่างทอย: ปิดผลข้างเคียง (สถานะ/ดาเมจจริง/โปรคตีปกติ) + สุ่มแบบตายตัว → ตัวเลขนิ่ง ไม่กระพริบ
  // เวลา: ท่าตี 3 จังหวะจากคลิปอนิเมชันของเกม ÷ ความเร็วโจมตี + พักหลังท่าจบ (W.cd) · สกิล: คูลดาวน์/เวลาร่าย/ดีเลย์หลังร่ายของเกม
  let DPS_ERR = '';
  /* เร่งการค้นหา: คัดอาวุธครึ่งทาง · จำผลถอดสกิลอ่อน · ตัดจุดเริ่มที่ตามหลังชัด (ปิดได้ทีละอย่างตอนทดสอบ) */
  const FAST = { on: true, memo: true, minW: 4, drop: 0.85, quick: false };
  let DBGX = null;   /* 🔬 ดูที่มาของตัวเลข: เปิดตอนกดตรวจเท่านั้น เก็บสกิล/อัตรา/ดาเมจของรอบคิดล่าสุด */
  const DPS = (() => {
    const N = 24, BASIC_PROCS = ['kn_cleave', 'pal_holyblade', 'pal_faithblade', 'dk_tail', 'rg_fearbreeze', 'gs_rapid', 'pr_duple', 'ws_call', 'sh_throwing', 'mo_triple', 'wl_swing'];
    const HEARTS = [['mg_fireheart', 'fireball'], ['mg_iceheart', 'frostdiver'], ['mg_stormheart', 'thunder']];
    const FUS = { 'fire+water': [['fire', 1, 0.5], ['water', 1, 0.5]], 'fire+wind': [['fire', 0.2, 6 * 0.6], ['wind', 0.2, 6 * 0.4]], 'water+wind': [['wind', 0.25, 3], ['water', 0.25, 2]] };   // [ธาตุ, ตัวคูณต่อฮิต, จำนวนฮิตเฉลี่ยใส่ตัวเดียว] (jobs3_archmage.js fusion)
    const ELS3 = ['fire', 'water', 'wind'];
    // โดนกี่ตัวต่อครั้ง (ใช้คิด ฆ่า/นาที เท่านั้น · DPS/เวลาฆ่าต่อตัวยังคิดทีละตัว): สกิลที่เกมระบุจำนวนตัว (S.n เช่น สายฟ้าฟาด 3 + lv/3) หรือคำอธิบายเป็นวง/แนว/พื้นที่
    //   ไม่เกิน AOE_MID = ค่ากลางของมอนที่อยู่ในระยะจริง (วัดจริง 📏: เฉลี่ย 1.5–1.7 ตัว/ครั้ง รวมตีธรรมดา) · ข้อมูลความหนาแน่นมอนต่างกันไม่มากทุกแมพ → ใช้ค่าเดียว
    const AOE_MID = K.AOE_MID;
    let DUMMY = null;   // 🎯 หุ่นซ้อม (วางแผน): { buffSp } · นับ SP จำกัด / ดาเมจต่อเนื่อง / ไม่ใช้บัฟสดของตัวจริง · null = คำนวณแมพจริงแบบเดิม
    const spCostOf = (p, id) => { try { return Math.max(0, +NC.skillCost(p, id) || 0); } catch (e) { try { const S = NC.SKILLS[id]; return Math.max(0, typeof S.sp === 'function' ? +S.sp(Math.max(1, lvOf(p, id))) || 0 : +S.sp || 0); } catch (x) { return 0; } } };
    let AOE_N = 0;   // โหมดวางแผน "หมู่ N ตัว": สกิลหมู่โดนได้ถึง N ตัว (แทนค่ากลางของแมพ)
    // ===== รูปแบบการโดนของสกิล (จากโค้ด/คำอธิบายเกม) =====
    //   ฮิตต่อครั้ง (hpc): "N ครั้ง/รอบ/ระลอก/ลูก/ดอก/เล่ม … ละ m%" = ทุกฮิตแรง m% (เกมตีจริงทีละฮิต · ก่อน v1.37 บอทนับ 1 ฮิต)
    //   หลายเป้า: "ศัตรู N ตัว" · ชิ่ง: "เด้ง/กระโดด N ตัว" ไปตัวใหม่ทุกครั้ง ดาเมจลดต่อการกระโดด (am_chain fall 0.92 · K.chain) · วง: รัศมีจากโค้ดร่าย (K.around/nova/zone/rain/cone · × NC.skillScale)
    //   (เดิม ≤ v1.46) หุ่นซ้อมหมู่ N ตัว = N ตัวในวงมาตรฐาน R0 · v1.47 แทนด้วยฝูงจำลอง (ดูด้านล่าง) (รัศมีเฉลี่ยของสกิลวงทั้งเกม) → วงรัศมี r โดน N×(r/R0)² (อย่างน้อย 1 ไม่เกิน 2N) · หลายเป้า/ชิ่ง ไม่เกิน 2N · ไม่ทราบระยะ = N
    const RAD = { dk_wyvern: 70, wh_wolf: 90, mo_palms: 94, mg_quake: 95, wp_pillar: 95, mo_combo: 96, wl_soulfire: 100, fm_pillar: 100, gs_kick: 101, lk_swing: 102, sh_kunai: 110, ar_snare: 110, pal_heaven: 110, am_firepillar: 110, pp_stretch: 120, bk_smash: 123, fireball: 125, wp_spore: 130, gs_stars: 130, pal_strike: 133, dk_breath: 136, im_breath: 138, wp_breath: 140, rg_freezetrap: 140, sh_raiton: 150, bi_lexdivina: 150, wp_holy: 150, rg_piercer: 150, bd_noterain: 150, pp_control: 150, as_splasher: 160, wl_chains: 170, fm_ring: 170, am_glacial: 170, pp_dance: 170, mo_asura: 180, kn_bowling: 190, rp_ghost: 190, rp_storm: 190, ro_raid: 200, fm_vent: 200, bk_leap: 200, wp_meteor: 200, sh_smoke: 200, dk_leap: 210, as_meteor: 220, bi_heal: 220, gs_smoke: 220, pal_sacrifice: 230, mg_frostnova: 240, bk_whirlwind: 250, lk_flash: 300, fm_meteor: 300, bd_festival: 320, dk_roar: 340, bi_miracle: 420,
      b_hellfire: 390, b_quake: 380, bd_twirl: 150, bk_roar: 320, magnum: 250, rp_sweep: 200, starfall: 480, gs_spin: 110, im_burst: 120, am_eclipse: 300, am_inferno: 225, am_lordthunder: 260, pp_theatre: 420, rg_storm: 300, meteor: 280, pal_cross: 185, sh_shuriken: 230, sh_windblade: 230, im_iceage: 500, rg_trap: 160 };   // + ชุด 2 (7 ธ.ค. บ่าย): ดึงจากโค้ดร่ายเพิ่ม · pal_cross กากบาท = รัศมีพื้นที่เท่ากัน
    // สกิลแนว [ยาว, กว้าง] จากโค้ดร่าย: แนวหนาม/พุ่งทะลุ/พุ่งตัว (กว้าง = 2×(รัศมีโดน + ตัวมอน ~25))
    const LINE = { frostdiver: [540, 120], as_grimtooth: [370, 120], gale: [1100, 100], im_lance: [900, 138], mo_chi: [700, 100], as_twin: [190, 100], dk_charge: [420, 120], dk_thrust: [380, 120], wh_pack: [700, 120], kn_pierce: [320, 100] };   // ดึงจากโค้ดเกม 7 ธ.ค. 2026 (กรวย = รัศมีที่พื้นที่เท่ากัน)
    const CH_FALL = { am_chain: 0.92 };
    // รูนก้อง (bl_runes.js): ร่ายสกิลซ้ำเองหลัง 0.6 วิ ไม่เสีย SP/คูลดาวน์ ฮิตทั้งชุดแรง k (30–55% + ค่าทอย) → สกิลนั้นได้ดาเมจรวม ×(1+k) · v1.47.225
    const runeEcho = id => { try { const B = window.NC && NC.BL; if (!B || !B.runeOn || !B.vr || !NC.SKILL_RUN || !NC.SKILL_RUN[id]) return 0; if (!B.runeOn(id, 'echo')) return 0; const k = +B.vr(id, 'echo', 'k'); return k > 0 && k < 2 ? k : 0; } catch (e) { return 0; } };
    // วงรอบตัวเอง (โค้ดเกม around(game, p.x, p.y) · ที่เหลือ = วงตกที่เป้า)
    const SELF_R = ['im_iceage', 'kn_bowling', 'mg_frostnova', 'ro_raid', 'bi_heal', 'bi_miracle', 'wp_holy', 'as_meteor', 'lk_flash', 'fm_ring', 'fm_vent', 'pal_sacrifice', 'dk_leap', 'dk_roar', 'magnum', 'b_quake', 'b_hellfire', 'bk_whirlwind', 'bk_leap', 'bk_roar', 'bd_noterain', 'bd_twirl', 'rp_ghost', 'rp_storm', 'rp_sweep', 'sh_shuriken', 'sh_windblade', 'starfall', 'wh_wolf'];
    const SH_SKIP = ['sm_float', 'sm_thousand'];   // ดาบลอยตามตีปกติ (ไม่ใช่ฮิตต่อการร่าย) → ไม่นับซ้ำ
    // ===== สกิลยิงกระจาย/ลูกตก/หนามรอบตัว (v1.47.1 · อ่านจากโค้ดร่ายในเกม 7 ธ.ค. 2026) =====
    //   fan = ยิงเป็นพัด n ลูก ห่างกัน st เรเดียน ระยะ L รัศมีลูก r (pc = ทะลุ · x2 = ขาไป+ขากลับ) · beam = ลำแสงทั้งแนว (กว้าง w) · drops = ลูกตกกระจายในวง R แต่ละลูกโดนรอบ hr · radial = เศษพุ่งออกรอบตัว n ชิ้น
    //   ฮิตต่อการร่าย (ตีตัวเดียว) และจำนวนที่โดนในฝูง คิดจากฝูงจำลองชุดเดียวกัน
    /* v1.47.235 (อ่านจากโค้ดเกม RUN.shower + วัดในเกม 9 ธ.ค. 2026): ห่าฝนธนู 20 ลูก ลูกละ mul×0.6 (PJK) · วงตกอยู่ที่ "จุดข้างหน้าตายตัว" ≈ 357px จากตัว (K.ground: ออโต้ไม่มีเมาส์ → p + cos(aim)·420·0.85) ไม่ใช่ที่ตัวเป้า
       ระยะที่ธนูยืนจริง ~180–440 (กลาง 335) → วงเยื้องจากเป้า ~0–330 (กลางที่โดนจริง ~176) · วัดจริง: ฮิตต่อการร่าย 3.7 (สูตรเดิมคิดวงตรงเป้า = ~8) → off = เยื้องสุ่ม 0..330 (PROJ.off) */
    const PJK = { shower: 0.6 };
    const PROJ = { shower: { k: 'drops', n: 20, R: 150, hr: 55, off: 330 }, starshot: { k: 'beam', L: 1300, w: 150 }, rg_snipe: { k: 'beam', L: 1300, w: 60 },
      ar_multishot: { k: 'fan', n: 5, st: 0.17, L: 850, r: 34 }, rg_triple: { k: 'fan', n: 3, st: 0.14, L: 900, r: 34, pc: 1 }, as_knives: { k: 'fan', n: 5, st: 0.16, L: 700, r: 34 },
      sm_wave: { k: 'fan', n: lv => lv >= 10 ? 3 : 1, st: 0.3, L: 500, r: 56, pc: lv => lv >= 5 ? 1 : 0 }, gs_buckshot: { k: 'fan', n: 9, st: 0.085, L: 350, r: 13, pc: 1 },
      sh_fan: { k: 'fan', n: lv => lv >= 5 ? 7 : 5, st: lv => lv >= 5 ? 1.24 / 6 : 1 / 4, L: 326, r: 38, pc: 1, x2: 1 }, r: { k: 'radial', n: 18, L: 370, r: 42 } };
    const ONE_SK = ['am_trinity', 'wl_wisps', 'mo_impact', 'as_deathmark', 'ws_night', 'ws_mark', 'lk_dawn'];   // ยิง/ฟันทีละตัว (ลูกแก้วหา/วิญญาณยิง/ฝ่ามือ/วาร์ปฟันรอบเป้า)
    const SPLASH = { ws_rush: { r: 150, k: 0.7 } };   // ดวงไฟชนเป้า แล้วระเบิดรอบ 150 ตัวอื่นโดน 70% (jobs3 ultbuff.js ตัวหลังสุด · เดิม 80/50%)
    // สกิลที่ "กดแล้วไม่มีดาเมจเอง" (โค้ด RUN.* แค่วางสถานะ) → ไม่นับฮิตตอนกด · ดาเมจจริงคิดจากผลที่ตามมาแยกต่างหาก (คืนหิ่งห้อย/ดวงไฟติดศัตรู) · รุ่งอรุณ = เผาเฉพาะผี/อมตะ/มืด หุ่นซ้อมธาตุกลาง = 0
    const NODIRECT = ['ws_night', 'ws_mark', 'lk_dawn'];
    const WN = { reach: 1000, dur: 10, tick: 0.5, mark: 2.5, markEvery: 0.5, rain: 9, rainEvery: 2, splashR: 130, splashK: 0.6, splashMost: 6 };   // ultbuff.js NT
    const WM = { r: 200, sec: 6, blast: 100, splash: 0.5, every: 0.3 };   // jobs3_skills_c.js WS_MARK
    const HPC_FIX = { im_iceage: 8,
      am_lordthunder: lv => Math.floor(3 / (lv >= 5 ? 0.18 : 0.26)),   /* skills_v21.js RUN.am_lordthunder: 3 วิ ฟ้าผ่าทุก 0.18 วิ (Lv5+) / 0.26 วิ · ลูกละ 1 ตัว (สุ่มในวง 260) → รวมฮิตไม่ขึ้นกับจำนวนมอน */
      am_trinity: 10,   /* jobs3_archmage.js RUN.am_trinity: 6 วิ ยิงลูกแก้วทุก 0.6 วิ ใส่ตัวใกล้สุด */
      mg_firewall: 3 };   /* กำแพงไฟ: ติ๊กทุก 0.3 วิ 5 วิ แต่ผลักศัตรูออก → ประมาณโดนตัวละ 3 ครั้ง (ประมาณการ ไม่ได้วัด) */
    const HPC_ONE = ['am_lordthunder'];   // ฮิตแยกกันไปทีละตัว (ไม่ใช่วงที่โดนทุกตัว)   // หนาวจัด 8 วิ ตีทุกวิ
    const R0 = (() => { const v = Object.values(RAD); return v.reduce((t, x) => t + x, 0) / v.length; })();
    const PUP_R = 110;   // หุ่นรบแบบขวาน: ฟาดโดนรอบเป้า 110 (jobs3 puppetHit · แบบโล่/หน้าไม้ = ตัวเดียว)
    const SHC = {};
    const shapeOf = (id, lv, p) => { lv = Math.max(1, lv | 0); const key = id + '|' + lv; let o = SHC[key];
      if (!o) { const S = NC.SKILLS[id] || {}; let d = ''; try { d = typeof S.desc === 'function' ? String(S.desc(lv, 100)) : String(S.desc || ''); } catch (e) { }
        o = { hpc: 1, kind: 'one', n: 0, fall: 1, self: SELF_R.includes(id) || /รอบตัว/.test(d), r: RAD[id] || 0, L: (LINE[id] || [])[0] || 0, W: (LINE[id] || [])[1] || 0 };
        const m = SH_SKIP.includes(id) ? null : d.match(/(\d+)\s*(ครั้ง|รอบ|ระลอก|ลูก|ดอก|นัด|ตัว|เล่ม)([^·]*?)\2ละ/);
        if (m) { const k = +m[1];
          if (m[2] === 'ตัว' && /เด้ง|กระโดด|ชิ่ง/.test(d)) { o.kind = 'chain'; o.n = k; o.fall = CH_FALL[id] || 1; }
          else if (m[2] === 'ตัว' && /ศัตรู\s*\d+\s*ตัว/.test(d)) { o.kind = 'targets'; o.n = k; }
          else { o.hpc = k; if (/ต่อวิ/.test(d)) { const t = d.match(/([\d.]+)\s*วิ/); if (t) o.hpc = k * +t[1]; } } }
        else if (typeof S.n === 'function' && /ศัตรู\s*\d+\s*ตัว/.test(d)) { o.kind = 'targets'; try { o.n = Math.round(+S.n(lv) || 1); } catch (e) { o.n = 1; } }
        // ฝนลูกตก/พัด (หลายลูกกระจาย): แต่ละลูกโดนราว 1 ตัว → หมู่ = ทุกลูกลงตัวใดตัวหนึ่ง · ตีเดี่ยว ≈ 1 ใน 3 ลูก (สมมติฐานเดียวกันทุกสกิล)
        if (o.hpc > 1 && /ถล่ม|ตก|ร่วง|พัด|กระจาย/.test(d)) { o.kind = 'rain'; o.n = o.hpc; o.hpc = Math.max(1, o.n / 3); }
        if (o.kind === 'one' && o.L) o.kind = 'line';
        if (o.kind === 'one') { if (o.r) o.kind = 'circle'; else if (/เป็นวง|รอบตัว|พื้นที่|ทุกตัว|แนว|ทะลุ|พัด|กรวย|ฝูง/.test(d)) o.kind = 'area'; }
        if (HPC_FIX[id]) { const hf = HPC_FIX[id]; o.hpc = typeof hf === 'function' ? hf(lv) : hf; } if (HPC_ONE.includes(id)) o.kind = 'one';
        if (ONE_SK.includes(id)) o.kind = 'one';
        if (SPLASH[id]) Object.assign(o, { kind: 'splash', r: SPLASH[id].r, k: SPLASH[id].k });
        const PJ = PROJ[id]; if (PJ) { const ev = v => typeof v === 'function' ? v(lv) : v; o.kind = 'proj'; o.hpc = 1; o.pj = { k: PJ.k, n: ev(PJ.n) || 1, st: ev(PJ.st) || 0, L: PJ.L || 0, r: PJ.r || 0, w: PJ.w || 0, R: PJ.R || 0, hr: PJ.hr || 0, off: PJ.off || 0, pc: !!ev(PJ.pc), x2: !!PJ.x2 }; }
        SHC[key] = o; }
      let sc = 1; try { sc = p && NC.skillScale ? +NC.skillScale(p, id) || 1 : 1; } catch (e) { }
      let rk = 0, reach = 1; try { if (p && NC.C3) { rk = NC.C3.rehitK ? +NC.C3.rehitK(p, id) || 0 : 0; reach = NC.C3.reachK ? +NC.C3.reachK(p, id) || 1 : 1; } } catch (e) { }   // คลาส 3 แบบแลก: ชิ่งกลับตัวเดิม (rehitK) / ระยะไกลขึ้น (reachK)
      if (o.kind === 'proj') return sc === 1 ? o : Object.assign({}, o, { pj: Object.assign({}, o.pj, { r: o.pj.r * sc, w: o.pj.w * sc, hr: o.pj.hr * sc }) });
      if (o.kind === 'splash') return Object.assign({}, o, { r: o.r * sc });
      return o.kind === 'circle' ? Object.assign({}, o, { r: o.r * sc }) : o.kind === 'line' ? Object.assign({}, o, { L: o.L * reach, W: o.W * sc }) : o.kind === 'chain' && rk > 0 ? Object.assign({}, o, { rehit: rk }) : o; };
    // โดนกี่ตัวต่อฮิต (โหมดหมู่) · ชิ่ง: รวมดาเมจที่ลดลงต่อการกระโดด
    // ===== ฝูงจำลอง (v1.47 · แนวคิดจาก wikimer lab แต่เช็กกับโค้ดเกมแล้ว) =====
    //   เกมเช็กโดน: (dx)² + (dy/0.62)² < (r + ตัวมอน)² (พื้นเอียง) · ตัวมอน ~26 · แนว: dy/0.62 แล้วเทียบยาว/กว้าง
    //   ฝูง: จำนวน = 1 + สุ่มปัวซง (สูงสุด N) · ประชิด: มอนห่าง 80–120 (λ 3.25×(N−1)/4) · ระยะไกล: ห่าง 0–340 (λ 2×(N−1)/4) · เป้า = ตัวใกล้สุด
    //   สุ่ม 600 ฉากแบบตายตัว (เมล็ดเดิมทุกครั้ง) → ได้ "ค่ากลาง" คงที่ ไม่ต้องวัดในเกม
    const SQ = 0.62, ER = 26, SFIT = { melee: { lam: 3.25, a: 80, b: 120, J: 0.4 }, ranged: { lam: 2, a: 0, b: 340, J: 1 } }, SCN = {}, GEOM = {};
    let SG_KIND = 'melee';
    const KOP = {}; const kindOfP = p => { const wid = ((p && p.equip) || {}).weapon || '-'; if (KOP[wid]) return KOP[wid]; try { const w = NC.weaponDef(p) || {}; return KOP[wid] = ['arrow', 'bolt', 'throw'].includes(w.style) ? 'ranged' : 'melee'; } catch (e) { return SG_KIND; } };
    const sceneOf = (kind, N) => { N = Math.max(1, Math.round(N)); const key = kind + N; if (SCN[key]) return SCN[key];
      const F = SFIT[kind] || SFIT.melee, lam = F.lam * (N - 1) / 4, out = []; let sd = 7, sd2 = 91; const rnd = () => (sd = (sd * 1103515245 + 12345) & 2147483647, sd / 2147483647);
      for (let i = 0; i < 600; i++) { let k = 0, q = Math.exp(-lam), c = q; const u = rnd(); while (u > c && k < 60) { k++; q *= lam / k; c += q; } k = Math.min(N, 1 + k);
        const ms = [], th0 = rnd() * 2 * Math.PI; for (let j = 0; j < k; j++) { const d = F.a + (F.b - F.a) * rnd(), th = th0 + 2 * Math.PI * (j + F.J * (rnd() - 0.5) * 2) / k; ms.push({ x: d * Math.cos(th), y: d * Math.sin(th) }); }
        let t = ms[0]; for (const e of ms) if (Math.hypot(e.x, e.y) < Math.hypot(t.x, t.y)) t = e; sd2 = (sd2 * 1103515245 + 12345) & 2147483647; const u1 = sd2 / 2147483647; sd2 = (sd2 * 1103515245 + 12345) & 2147483647; const u2 = sd2 / 2147483647; out.push({ ms, t, ou: u1, oa: u2 * 2 * Math.PI }); }
      return SCN[key] = out; };
    const ringN = (cx, cy, r, ms) => { let c = 0; for (const e of ms) { const dx = e.x - cx, dy = (e.y - cy) / SQ; if (dx * dx + dy * dy < (r + ER) * (r + ER)) c++; } return c; };
    const laneN = (sc, L, W) => { const a = Math.atan2(sc.t.y / SQ, sc.t.x), ca = Math.cos(a), sa = Math.sin(a); let c = 0; for (const e of sc.ms) { const dx = e.x, dy = e.y / SQ, al = dx * ca + dy * sa, ac = -dx * sa + dy * ca; if (al > -ER && al < L && Math.abs(ac) < W / 2) c++; } return Math.max(1, c); };
    // ฮิตรวมต่อการร่าย ของสกิลยิง (นับซ้ำได้ถ้าหลายลูกโดนตัวเดียวกัน) · พิกัดตรง (เกมเช็กระยะลูกยิงแบบไม่เอียง)
    const projHits = (x, P) => { const ms = x.ms, t = x.t, aim = Math.atan2(t.y, t.x); let tot = 0;
      if (P.k === 'fan' || P.k === 'beam') { const n = P.k === 'beam' ? 1 : P.n, hw = P.k === 'beam' ? P.w / 2 + ER : P.r + ER;
        for (let i = 0; i < n; i++) { const a = aim + (i - (n - 1) / 2) * P.st, c = Math.cos(a), s2 = Math.sin(a); let got = 0, best = 1e9;
          for (const e of ms) { const al = e.x * c + e.y * s2, sd = Math.abs(-e.x * s2 + e.y * c); if (al > -20 && al < P.L && sd < hw) { if (P.pc || P.k === 'beam') got++; else if (al < best) { best = al; got = 1; } } }
          tot += got * (P.x2 ? 2 : 1); } }
      else if (P.k === 'drops') { const om = (P.off || 0) * (x.ou || 0), ox = Math.cos(x.oa || 0) * om, oy = Math.sin(x.oa || 0) * om * SQ; for (let j = 0; j < P.n; j++) { const d = P.R * Math.sqrt((j + 0.5) / P.n), a = j * 2.39996 + 0.3, px = t.x + ox + Math.cos(a) * d, py = t.y + oy + Math.sin(a) * d * SQ; tot += ringN(px, py, P.hr, ms); } }
      else if (P.k === 'radial') { for (let j = 0; j < P.n; j++) { const a = (j / P.n) * 2 * Math.PI + 0.1, ex = Math.cos(a) * P.L, ey = Math.sin(a) * P.L * 0.72, l2 = ex * ex + ey * ey;
          for (const e of ms) { const u = Math.max(0, Math.min(1, (e.x * ex + e.y * ey) / l2)), qx = e.x - ex * u, qy = e.y - ey * u; if (qx * qx + qy * qy < (P.r + ER) * (P.r + ER)) tot++; } } }
      return tot; };
    const pjKey = P => P.k + P.n + '_' + P.st + '_' + P.L + '_' + Math.round(P.r) + '_' + Math.round(P.w) + '_' + P.R + '_' + Math.round(P.hr) + '_' + (P.off || 0) + (P.pc ? 'p' : '') + (P.x2 ? 'x' : '');
    const pjOne = P => Math.max(1, geoAvg('P1' + pjKey(P), 1, x => projHits(x, P)));   // ตีตัวเดียว: โดนกี่ลูกต่อการร่าย
    const geoAvg = (key, N, f) => { const kd = SG_KIND, k2 = kd + Math.round(N) + '|' + key; if (GEOM[k2] !== undefined) return GEOM[k2]; const sc = sceneOf(kd, N); let s = 0; for (const x of sc) s += f(x); return GEOM[k2] = s / sc.length; };
    // โดนกี่ตัวต่อฮิต (เฉลี่ยจากฝูงจำลอง) · ชิ่ง: รวมดาเมจที่ลดลงต่อการกระโดด (กระโดดได้เท่าที่มีมอน · ชิ่งกลับ ×0.5 ต่อครั้งซ้ำ)
    const tgOfShape = (o, N) => { N = Math.max(1, Math.round(N || 1));
      if (o.kind === 'circle') return Math.max(1, geoAvg((o.self ? 's' : 't') + Math.round(o.r), N, x => o.self ? ringN(0, 0, o.r, x.ms) : ringN(x.t.x, x.t.y, o.r, x.ms)));
      if (o.kind === 'line') return geoAvg('l' + Math.round(o.L) + 'x' + Math.round(o.W), N, x => laneN(x, o.L, o.W));
      if (o.kind === 'area') return Math.max(1, geoAvg('m', N, x => x.ms.length) / 2);   // ไม่ทราบระยะ: ครึ่งหนึ่งของฝูงจริง (ไม่ให้เกินจริง)
      if (o.kind === 'proj') { const one = pjOne(o.pj); return Math.max(1, geoAvg('P' + pjKey(o.pj), N, x => projHits(x, o.pj)) / one); }
      if (o.kind === 'splash') return 1 + o.k * Math.max(0, geoAvg('t' + Math.round(o.r), N, x => ringN(x.t.x, x.t.y, o.r, x.ms)) - 1);
      if (o.kind === 'rain') return o.n / o.hpc;
      if (o.kind === 'targets') return Math.max(1, geoAvg('n' + o.n, N, x => Math.min(o.n, x.ms.length)));
      if (o.kind === 'chain') return geoAvg('c' + o.n + '_' + o.fall + '_' + (o.rehit || 0), N, x => { const m = x.ms.length, t = Math.max(1, Math.min(o.n, m)); let s = 0; for (let k = 0; k < t; k++) s += o.fall ** k; if (o.rehit && m >= 2) for (let k = t; k < o.n; k++) s += (o.fall ** k) * 0.5; return s; });   /* ชิ่งกลับ: ครั้งที่ซ้ำแรง ×0.5 (โค้ดเกม ax_chain) */
      return 1; };
    // ฝูงจำลอง: จำนวนมอนในฉาก / เพื่อนบ้านในรัศมี (ไม่เกิน cap ตัว) / ชุดที่ติดตรา (วงรอบเป้า) + ตัวรอบข้างของแต่ละตัว
    const poolN = N => Math.max(1, geoAvg('m', N, x => x.ms.length));
    const nbrSum = (N, R, cap) => geoAvg('nb' + Math.round(R) + '_' + cap, N, x => { let t = 0; for (const e of x.ms) t += Math.min(cap, ringN(e.x, e.y, R, x.ms) - 1); return t; });
    const markSet = (N, R, B) => ({ n: Math.max(1, geoAvg('mk' + Math.round(R), N, x => ringN(x.t.x, x.t.y, R, x.ms))),
      s: geoAvg('ms' + Math.round(R) + '_' + Math.round(B), N, x => { let t = 0; const R2 = (R + ER) * (R + ER); for (const e of x.ms) { const dx = e.x - x.t.x, dy = (e.y - x.t.y) / SQ; if (dx * dx + dy * dy < R2) t += ringN(e.x, e.y, B, x.ms) - 1; } return t; }) });
    const aoeOf = (id, lv, p) => { try { if (p) SG_KIND = kindOfP(p); return tgOfShape(shapeOf(id, lv, p), AOE_N || AOE_MID); } catch (e) { return 1; } };
    const hpcOf = (id, lv, p) => { try { if (p) SG_KIND = kindOfP(p); const o = shapeOf(id, lv, p); return o.kind === 'proj' ? pjOne(o.pj) : o.hpc || 1; } catch (e) { return 1; } };
    const shapeTxt = (id, lv, p, N) => { const o = shapeOf(id, lv, p), t = tgOfShape(o, N || 3), f = x => (Math.round(x * 10) / 10) + '';
      const h = o.kind === 'rain' ? '🌧 ' + o.n + ' ลูก กระจาย' : o.hpc > 1 ? '×' + f(o.hpc) + ' ฮิต' : ''; let a = '';
      if (o.kind === 'circle') a = '👥 วง' + (o.self ? 'รอบตัว ' : 'ที่เป้า ') + Math.round(o.r) + ' ~' + f(t) + ' ตัว'; else if (o.kind === 'line') a = '📏 แนว ' + Math.round(o.L) + '×' + Math.round(o.W) + ' ~' + f(t) + ' ตัว'; else if (o.kind === 'area') a = '👥 วง (ไม่ทราบระยะ) ~' + f(t) + ' ตัว';
      else if (o.kind === 'proj') { const P = o.pj; a = (P.k === 'fan' ? '🏹 พัด ' + P.n + ' ลูก' + (P.pc ? ' ทะลุ' : '') + (P.x2 ? ' ไป-กลับ' : '') : P.k === 'beam' ? '📏 ลำแสง ' + P.L : P.k === 'drops' ? '🌧 ' + P.n + ' ลูกในวง ' + P.R : '❄ ' + P.n + ' ชิ้นรอบตัว') + ' · ตัวเดียว ×' + f(pjOne(P)) + ' · ฝูง ~' + f(t) + ' ตัว'; }
      else if (o.kind === 'splash') a = '💥 ชนเป้า + ระเบิด ' + Math.round(o.r) + ' (ตัวอื่น ' + Math.round(o.k * 100) + '%) ~' + f(t) + ' ตัว';
      else if (o.kind === 'targets') a = '🎯 ' + o.n + ' เป้า'; else if (o.kind === 'chain') a = '⚡ ชิ่ง ' + o.n + (o.fall < 1 ? ' (ลด ' + Math.round((1 - o.fall) * 100) + '%/ครั้ง)' : '');
      return [h, a].filter(Boolean).join(' · ') || null; };
    let C = { key: '', plan: null, mon: {}, map: {}, todo: [], done: false };
    const NN = () => C.n || N;
    const prng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const lvOf = (p, id) => { try { return NC.skillLv(p, id) | 0; } catch (e) { return 0; } };
    // ===== สถานะมาตรฐานตอนคำนวณ (ทุกคลาส): ค่าที่ขยับระหว่างฟาร์ม (HP, SP, บัฟที่ติดๆ ดับๆ) ทำให้สูตรสวิง → ตั้งค่าเดิมทุกครั้ง =====
    //   HP เต็ม · SP = ระดับที่ "ปกติ" ระหว่างฟาร์ม (spHiShare: สัดส่วนเวลาที่ SP > 80% ปัดทีละ 0.1 · ยังไม่มีข้อมูล = 0.5)
    //   บัฟ: บัฟสกิลที่ตั้งคงไว้ในออโต้ = ติดตลอด · บัฟที่เหลือ > 5 นาที (อาหาร/ยา) = ติด · ที่เหลือ (ติดๆ ดับๆ) = ไม่นับ · p.d คำนวณใหม่ด้วย NC.derive
    let PLAN_FULL = false;   /* คำนวณแผน/เทียบคลาส: เลือด-มานาเต็มตลอดเวลา (SP > 80% เสมอ) */
    const spShare = () => { if (PLAN_FULL) return 1; if (DUMMY) return 0.5; const h = S.spHi; return h && h.n >= 30 ? Math.round(h.hi / h.n * 10) / 10 : 0.5; };
    let STD = { t: 0, d: null, k: '' };
    const stdBuffs = p => { const out = {}, AS = (NC.Auto && NC.Auto.set) || {}, keep = (AS.skills !== false && AS.keepBuffs) || [], b = p.buffs || {};
      if (!DUMMY) for (const id in b) if (+b[id] > 300) out[id] = b[id];   // หุ่นซ้อม: ไม่นับอาหาร/ยาที่ตัวจริงกินอยู่ (แฟร์ทุกคลาส)
      for (const id of keep) if (lvOf(p, id) > 0) out[id] = Math.max(+out[id] || 0, 999);
      return out; };
    const withStd = (p, fn) => { const sv = { hp: p.hp, sp: p.sp, buffs: p.buffs, d: p.d }, sh = spShare();
      try { p.hp = p.maxHp || p.hp; p.sp = (p.maxSp || 0) * (PLAN_FULL ? 1 : sh >= 0.5 ? 0.9 : 0.5); p.buffs = stdBuffs(p);
        const k = JSON.stringify(p.buffs) + '|' + sh + '|' + (p.maxHp | 0) + '|' + (p.maxSp | 0) + '|' + JSON.stringify(p.equip) + JSON.stringify(p.wu || {}) + JSON.stringify(p.skills || {}) + JSON.stringify(p.base || {}) + '|' + p.job + '|' + JSON.stringify(p.hotbar || {});
        if (STD.d && STD.k === k && Date.now() - STD.t < 3000) p.d = STD.d;
        else { let d = null; try { d = NC.derive ? NC.derive(p) : null; } catch (e) { d = null; } if (d && typeof d === 'object') { STD = { t: Date.now(), d, k }; p.d = d; } }
        return fn(); }
      finally { p.hp = sv.hp; p.sp = sv.sp; p.buffs = sv.buffs; p.d = sv.d; } };
    // ทอยในกล่องปิด: ไม่มีอะไรหลุดไปโดนเกมจริง
    const sandbox = (p, fn) => {
      const c3sv = p.c3; try { if (p.c3) p.c3 = JSON.parse(JSON.stringify(p.c3)); } catch (x) { }   // C3.setOff ระหว่างทอยเขียนสถานะคลาส 3 → ใช้สำเนา
      const G = NC.game || {}, sv = { rnd: Math.random, as: NC.addStatus, se: NC.statusEnemy, de: NC.damageEnemy, ac: G.autoCast, bh: (NC.basicHits || []).splice(0), bl: (NC.basicHitLooks || []).splice(0), conv: p.amConv, last: p.amLast, el: p.d && p.d.atkElement, bd: p.bdCrit, sw: p.smSwap };
      Math.random = prng(12345); NC.addStatus = () => {}; NC.statusEnemy = () => {}; NC.damageEnemy = () => {};
      try { return fn(G); } finally {
        Math.random = sv.rnd; NC.addStatus = sv.as; NC.statusEnemy = sv.se; NC.damageEnemy = sv.de; G.autoCast = sv.ac;
        if (NC.basicHits) NC.basicHits.push(...sv.bh); if (NC.basicHitLooks) NC.basicHitLooks.push(...sv.bl);
        p.amConv = sv.conv; p.amLast = sv.last; if (p.d) p.d.atkElement = sv.el; p.bdCrit = sv.bd; p.smSwap = sv.sw; p.c3 = c3sv; } };
    // มอนจำลอง (ตัวแปรเดียวกับที่เกมใช้ทอย) · เลือด 50% = ค่ากลางของการต่อสู้
    const fakeMon = (sp, lv) => { const s = NC.monsterStats(sp, lv); if (!s || !(s.maxHp > 0)) return null; return Object.assign({ kind: 'enemy', type: sp, x: -1e6, y: -1e6, r: 1, st: {}, dead: false, hp: s.maxHp * 0.5, lookOnly: false, online: false, _sim: 1 }, s); };
    // แผนการตี: อะไรออกบ่อยแค่ไหน (ต่อวินาที) + สร้างตัวเลือกการทอย
    const plan = (p, atk) => {
      const W = (NC.weaponDef && NC.weaponDef(p)) || NC.ITEMS[(p.equip || {}).weapon] || {}, d = p.d || {}, A = NC.Anim, AS = atk.AS;
      const spd = Math.max(0.2, +NC.atkSpeed(p, W) || 1), amul = d.aspdMul || 1;
      // --- ตีปกติ: 3 จังหวะ ---
      let combo = []; try { combo = A.setOf(A.movesFor(p.moves, W)).combo(W.style) || []; } catch (e) {}
      const STEP = [1, 1.15, 1.8], steps = []; let cyc = 0;
      combo.slice(0, 3).forEach((nm, i) => { const c = A.CLIPS[nm] || {}, fin = i === 2, hits = ((c.ev || []).filter(x => x[1] === 'hit').length) || 1;
        cyc += ((i < 2 && c.cancel) ? c.cancel : (c.dur || 0.4)) / spd;
        let n = 1, each = 1; if (W.style === 'bolt' || W.style === 'arrow') { if (c.hitShape === 'nova') each = 0.6; else if (c.hitShape === 'fan') each = Math.min(1, 1.5 / ((c.fan || [1])[0] || 1)); else if (fin) { n = 3; each = 0.5; } }
        steps.push({ i, n: n * hits, mul: STEP[i] * (c.hitMul || 1) * each }); });
      cyc += (W.cd || 0) / amul;
      const fire = (p.buffs || {}).fireblade > 0 ? 'fire' : undefined, hk = W.hitK || 1, flat = W.dmg ? (W.dmg[0] + W.dmg[1]) / 2 : 0;
      const basicO = (s, rel) => W.magic ? { kind: 'magic', mul: s.mul * hk * (W.matkMul || 0.45), flat: flat * STEP[s.i], element: rel || fire } : { kind: 'phys', mul: s.mul * hk, element: fire, crit: (p.buffs || {}).shadow > 0 };   // rel: ลูกเวทตีปกติของอาร์คเมจที่เปิดลูกแก้ว = ธาตุเวทร่ายอัตโนมัติล่าสุด
      // ไม้เวท (เมจ): ลูกเวทเสริมจากเชี่ยวชาญคทา Lv10 / ร่ายคู่ (skills_v21.js) = ดาเมจลูกเดิม × 0.4 / × 1
      const staff = W.magic && /staff|orb|wand/.test(W.type || W.wtype || W.style || '') || lvOf(p, 'mg_staffmastery') > 0;
      const sm10 = staff && lvOf(p, 'mg_staffmastery') >= 10 ? 1 : 0, dcP = staff ? Math.min(1, lvOf(p, 'am_doublecast') / 100) : 0;
      const boltExtra = sm10 ? 0.4 + dcP * 1 : dcP * 0.4;
      // --- สกิลที่ติ๊กให้ออโต้กด ---
      const sk = [];
      for (const x of atk.src.filter(x => !x.basic && !x.tag)) { const S = NC.SKILLS[x.id]; if (!S) continue; try { if (NC.weaponOk && !NC.weaponOk(p, x.id)) continue; } catch (e) { } const lv = lvOf(p, x.id);   // ถืออาวุธไม่ตรง = เกมไม่ยอมให้กด
        const cd = +NC.skillCdFull(p, x.id) || 0, ct = +NC.castTime(p, x.id, lv) || 0, acd = +(NC.skillAcdOf ? NC.skillAcdOf(p, x.id) : 0) || 0;
        const per = Math.max(cd, ct + acd, 0.2), kind = S.type === 'best' ? ((d.matk && d.matk[1] > (d.batk || 0) + ((d.watk || [0, 0])[1])) ? 'magic' : 'phys') : S.type === 'buff' ? 'phys' : S.type;
        const el = x.el || S.element;
        sk.push({ id: x.id, name: x.name, el, per, cd, cdOf: +(NC.skillCdOf ? NC.skillCdOf(S, lv) : cd) || 0, prio: S.roClass ? ['B', 'z', 'm', 'u', 'd', 'h'].includes(S.roClass) && !(['B', 'z', 'm'].includes(S.roClass) && NC.freeSkillLv && lv <= NC.freeSkillLv(x.id)) : (+(NC.skillCdOf ? NC.skillCdOf(S, lv) : cd) || 0) > 0, cast: ct, busy: ct + acd, tg: aoeOf(x.id, lv, p), hpc: hpcOf(x.id, lv, p), o: () => ({ kind, mul: S.mul(lv) * (PJK[x.id] || 1), skill: true, sid: x.id, element: S.element || (ELEM_OVR[x.id] ? x.el : undefined), hitBonus: 10, sure: !!S.ult }) }); }
      // ดีเลย์หลังร่ายกันแค่สกิล (rotiming.js: "no skill can be used for a while") → ระหว่างดีเลย์ตีธรรมดาได้ · เวลาที่ตีธรรมดาไม่ได้ = เวลาร่ายเท่านั้น
      /* ลำดับกดของออโต้เกม (ใช้ฟังก์ชัน keyOrderOf ของเกม): สกิลที่มีคูลดาวน์กดก่อน (ยาวสุดก่อน) เต็มอัตรา · สกิลไม่มีคูลดาวน์เติมเวลาที่เหลือ:
         กลุ่มนำ (แรงต่อเวลาร่าย ≥ 80% ของตัวดีสุด) ผลัดกันกดจำนวนครั้งเท่ากัน · ตัวอื่นได้แค่รอบลอง 1 ครั้ง/60 วิ (ครบ 3 ครั้งแรกแล้ว) · ตีธรรมดาได้เมื่อไม่ได้ร่าย */
      let avail = 1;
      const bigs = sk.filter(x => x.prio).sort((a, b) => b.cdOf - a.cdOf), fills = sk.filter(x => !x.prio);   /* big = รหัสชนิดสกิลของเกม (roClass B z m u d h) หรือไม่มีรหัสแต่มีคูลดาวน์จริง · สกิลโจมตีทั่วไป (a s ฯลฯ) อยู่กลุ่มเติม */
      for (const x of bigs) { const need = x.busy / x.per, f = need > 0 ? Math.min(1, avail / need) : 1; x.rate = f / x.per; avail = Math.max(0, avail - need * f); }
      if (fills.length) { const wv = x => { const S = NC.SKILLS[x.id] || {}; return ((S.mul ? +S.mul(lvOf(p, x.id)) : 1) || 1) * (PJK[x.id] || 1) * (x.hpc || 1) * ((NC.RO_DMG && NC.RO_DMG[x.id]) || 1) * (1 + 0.7 * Math.max(0, (x.tg || 1) - 1)) / Math.max(0.3, x.busy); };   /* น้ำหนักตัวอื่น 0.7 · แถบนำ 0.8 = A.pickW ของเกม */
        fills.forEach(x => x.w = wv(x)); const top = Math.max(...fills.map(x => x.w)), lead = fills.filter(x => x.w >= top * 0.8), rest = fills.filter(x => !lead.includes(x));
        for (const x of rest) { x.rate = Math.min(1 / 60, 1 / x.per); avail = Math.max(0, avail - x.rate * x.busy); }
        const sumB = lead.reduce((t, x) => t + x.busy, 0), c = sumB > 0 ? avail / sumB : 0; for (const x of lead) x.rate = Math.min(c, 1 / x.per); }
      // หุ่นซ้อม: SP จำกัด (60 วิ เริ่ม SP เต็ม · ฟื้นระหว่างสู้ครึ่งเดียวตามเกม) · ไม่พอ → กดสกิลได้น้อยลง เวลาที่เหลือตีธรรมดา
      const potSp = d0 => { try { const q = NC.POT.DEF.blue_l; return (+q.amt || 390) * (1 + (+d0.int || 0) / 100) / 0.8; } catch (e) { return 390 / 0.8; } };   /* SP ต่อวินาทีที่ยาฟ้าใหญ่เติมได้ (ยาฟ้าเล็ก 60 · กลาง 200 · ใหญ่ 390 +1%/INT · คูลดาวน์ 0.8 วิ) */
      let spF = 1; if (false && DUMMY && sk.length) {   /* ตัดโมเดล SP ออกตามสั่ง: หุ่นซ้อมวัดดาเมจตรงๆ จำกัดแค่คูลดาวน์/เวลาร่าย */ const need = sk.reduce((t, s) => t + s.rate * spCostOf(p, s.id), 0), bsp = DUMMY.buffSp || 0, have = (+d.spRegen || 0) * 0.5 + (+d.maxSp || +p.maxSp || 0) / 60 + potSp(d);   /* ดื่มยาฟ้าตลอด (ปุ่ม 2 · ขวดละ 0.8 วิ ตามเกม) */
        if (need > 0 && need + bsp > have) { spF = Math.max(0, Math.min(1, (have - bsp) / need)); sk.forEach(s => s.rate *= spF); } }
      const castT = sk.reduce((t, s) => t + s.cast * s.rate, 0);
      const beta = AS.skillOnly && sk.length ? 0 : Math.max(0, 1 - Math.min(1, castT));
      const cps = cyc > 0 ? beta / cyc : 0, boltsPerCyc = steps.reduce((t, s) => t + s.n, 0);
      // --- ร่ายอัตโนมัติ (เมจ/อาร์คเมจ) ---
      const R = NC.OrbRing, OB = { fire: 'am_orbfire', water: 'am_orbwater', wind: 'am_orbwind' }, kept = (AS.skills !== false && AS.keepBuffs) || [];
      const ring = (R && R.els ? (R.els(p) || []) : []).slice(); for (const el of ['water', 'wind', 'fire']) if (!ring.includes(el) && kept.includes(OB[el]) && lvOf(p, OB[el]) > 0) ring.push(el);   // ลูกแก้วที่ตั้งคงไว้ = นับว่าเปิด
      const orbLv = el => (R && R.lv ? R.lv(p, el) : 0) || (ring.includes(el) ? lvOf(p, OB[el]) : 0), La = lvOf(p, 'mg_autospell');
      let auto = null;
      if (La > 0 && cps > 0) {
        const wind = orbLv('wind'), fireL = orbLv('fire'), share = spShare(), full = share >= 0.5;   // SP > 80% ได้ ×1.3: คิดตามสัดส่วนเวลาที่ SP เกือบเต็มระหว่างฟาร์ม (ไม่ใช้ SP ณ ตอนนี้ ตัวเลขจะสวิง)
        const ch = (La * 1.5 + wind * 0.5) * (La >= 5 ? 1 + 0.3 * share : 1) * (NC.weaponBonus && NC.weaponBonus(p, 'mg_autospell') ? 1.5 : 1) / 100;
        const h = cps * boltsPerCyc, tau = wind >= 5 ? 0.6 : 0.8, dt = 1 / h, I = Math.ceil(tau / dt - 1e-9) * dt + (1 / Math.max(1e-6, ch) - 1) * dt;
        let spells; if (ring.length) spells = ring.map(el => ({ water: 'frostdiver', wind: 'thunder', fire: 'fireball' })[el]); else { let best = null, bl = 0; for (const [hh, sid] of HEARTS) { const l = lvOf(p, hh); if (l > bl) { bl = l; best = sid; } } spells = [best || 'fireball']; }
        const dc = lvOf(p, 'am_doublecast'), per = (1 + (La >= 10 ? 0.3 : 0)) + dc / 100;   // เวทต่อการร่ายอัตโนมัติ 1 ครั้ง (Lv10 สองธาตุ 30% + ร่ายคู่)
        const cap = Math.ceil(La * 0.7);
        auto = { rate: ch > 0 ? 1 / I : 0, per, fireL, chance: ch, full, spells: spells.map(sid => { const S = NC.SKILLS[sid] || {}, own = lvOf(p, sid), lv = fireL >= 5 ? Math.max(own, 1) : Math.max(1, Math.min(own || cap, cap));
          return { sid, name: S.name || sid, el: S.element, lv, tg: aoeOf(sid, lv, p), hpc: hpcOf(sid, lv, p), o: () => ({ kind: 'magic', mul: S.mul ? S.mul(lv) : 1, skill: true, sid, element: S.element, hitBonus: 10, sure: false }) }; }) };
      }
      // --- ลำดับธาตุของเวท → เวทผสม + หลอมรวมธาตุ (อาร์คเมจ) ---
      let fus = null, conv = 0;
      const isAM = NC.isJob && NC.isJob(p, 'archmage');
      if (isAM) {
        const ev = {}; let Rt = 0; const addEv = (el, r) => { if (!ELS3.includes(el) || !(r > 0)) return; ev[el] = (ev[el] || 0) + r; Rt += r; };
        sk.forEach(s => addEv(s.el, s.rate)); if (auto) auto.spells.forEach(s => addEv(s.el, auto.rate * auto.per / auto.spells.length));
        let q = 1; for (const el in ev) q -= (ev[el] / Rt) ** 2;
        if (Rt > 0 && q > 0.001) {
          const form = (1 + 1 / q) / Rt, I = Math.max(1.5, form) + (form < 1.5 ? 0.5 / Rt : 0);
          const pairs = []; const els = Object.keys(ev); for (let a = 0; a < els.length; a++) for (let b = a + 1; b < els.length; b++) pairs.push([els[a], els[b], 2 * ev[els[a]] * ev[els[b]] / (Rt * Rt)]);
          const ps = pairs.reduce((t, x) => t + x[2], 0) || 1;
          fus = { rate: 1 / I, pairs: pairs.map(([a, b, w]) => { const k = [a, b].sort().join('+');
            return { k, w: w / ps, kk: NC.fusionK ? NC.fusionK(p, b) : 1, hits: FUS[k] || [] }; }) };
          if (lvOf(p, 'am_convergence') >= 1) conv = Math.min(3, Rt * q * 6);   // สลับธาตุ/วิ × 6 วิ (ซ้อนสูงสุด 3)
        }
      }
      // --- สิ่งที่ยังไม่นับ (ไม่เดาตัวเลขให้) ---
      const miss = [];
      for (const id of BASIC_PROCS) if (lvOf(p, id) > 0) miss.push((NC.SKILLS[id] || {}).name || id);
      let mine = []; try { mine = NC.jobSkills ? NC.jobSkills(p) || [] : []; } catch (e) {}
      for (const id of mine) { const s = NC.SKILLS[id]; if (!s || s.active || s.ult || !s.element || !(s.type === 'phys' || s.type === 'magic') || lvOf(p, id) <= 0 || BASIC_PROCS.includes(id)) continue; miss.push(s.name || id); }
      for (const id in EXTRA) if (lvOf(p, id) > 0 && !miss.includes(EXTRA[id].label)) miss.push(EXTRA[id].label);
      return { W, spd, cyc, steps, basicO, boltExtra, beta, cps, sk, auto, fus, conv, ring, busy, spF, miss: [...new Set(miss)], single: true };
    };
    // ทอยค่าเฉลี่ยของการตี 1 ครั้ง (ต่อมอน 1 ตัว) → { dmg, base (ก่อนธาตุ), el }
    /* วาล์วธาตุของเกม (ประจุล้น = ลม · ปรมาจารย์เพลิง Lv3 = ไฟ · ศูนย์สัมบูรณ์ Lv3 = น้ำ): ถ้าธาตุโจมตีของเรา ตีมอนแล้วได้ต่ำกว่า 75% (0<mod<0.75) จะถูกดันเป็น 75% · หุ่นเป็นมอนธาตุกลาง (mod=1) เลยมองไม่เห็น → ใช้ "ค่ากลาง": เฉลี่ยตัวคูณธาตุจริงทั้งรายชื่อมอนของเกม (นับมอนละ 1) แล้วเทียบมี/ไม่มีวาล์ว · เลขเดียวทุกอาชีพ ไม่ขึ้นกับแมพ */
    let EM_REAL = null; const VLC = {};
    const valveLift = el => { const M = NC.MONSTERS || {}, k = el + '|' + Object.keys(M).length; if (VLC[k] != null) return VLC[k]; let num = 0, den = 0; const f = EM_REAL || NC.elementMod;
      for (const id in M) { let m = 1; try { m = +f(el, M[id].element || 'neutral'); } catch (e) { m = 1; } if (!(m > 0)) continue; den += m; num += m < 0.75 ? 0.75 : m; }
      return (VLC[k] = den > 0 ? num / den : 1); };
    // ตารางค่าที่เซิร์ฟเวอร์ส่งมา (NC.Online.snap.self.derived) · เซิร์ฟเวอร์คือผู้คิดดาเมจจริง: คลาสใหม่บางคลาสตัวคูณพลังคลาส powK หน้าเกมไม่รู้ (astral: หน้าเกม ×1 / เซิร์ฟเวอร์ ×2.16) → ทอยสูตรด้วยค่าของเซิร์ฟเวอร์ ใช้ได้ทุกคลาส · ไม่มีค่า = ใช้ของหน้าเกมเหมือนเดิม · v1.47.225
    const srvPowK = () => { try { const sf = NC.Online && NC.Online.snap && NC.Online.snap.self, k = sf && sf.derived ? +sf.derived.powK : 0; return k > 0 && k < 10 ? k : 0; } catch (e) { return 0; } };
    // รูนก้อง (bl_runes.js): ร่ายซ้ำหลัง 0.6 วิ แล้ว ECHO.until = +1.2 วิ → ทุกฮิตของสกิลนั้นที่ตกในหน้าต่าง [0.6, 1.8] วิหลังร่าย (ทั้งฮิตของรอบซ้ำ ฮิตท้ายของชุดแรก และชุดร่ายใหม่ที่มาก่อนหน้าต่างเก่าหมด) ถูกคูณ k
    // ตัวทอยฮิตของเกมจึง "กระโดด" ตามจังหวะจริง (เชนไลท์นิง 10k ↔ 33k) → วัดค่าฐานนอกหน้าต่าง (เลื่อนนาฬิกาเกม +3 วิชั่วคราว · heroHit ไม่เขียนสถานะถาวร ตรวจแล้ว) แล้วคูณ k ตามจังหวะร่ายในแถวสกิลเอง (echoMul)
    const echoShift = o => { try { return o && o.sid && runeEcho(o.sid) > 0 ? 3 : 0; } catch (x) { return 0; } };
    const heroHitS = (d, e, o) => {
      const G0 = GM(), sh = echoShift(o), k = srvPowK(), old = d ? d.powK : 0, t0 = G0 ? G0.time : 0;
      if (sh && G0) G0.time = t0 + sh;
      if (k && d && d.powK !== k) d.powK = k;
      try { return NC.heroHit(d, e, o); } finally { if (d && d.powK !== old) d.powK = old; if (sh && G0) G0.time = t0; }
    };
    // ตัวคูณจำนวนฮิตเมื่อมีรูนก้อง (เทียบกับค่าฐาน): ร่ายห่างกัน ≥ 1.8 วิ → ชุดแรกเต็ม + ชุดซ้ำ ×k = 1+k · ถี่กว่านั้น หน้าต่างเก่ายังไม่หมดตอนชุดใหม่ออก → ทุกชุดและชุดซ้ำ ×k = 2k
    const echoMul = (id, rate) => { const k = runeEcho(id); if (!(k > 0)) return 1; return rate > 0 && 1 / rate < 1.8 ? 2 * k : 1 + k; };
    const roll = (p, G, e, mk, n, post) => { let dmg = 0, raw = 0, el = null;
      for (let i = 0; i < n; i++) { const o = mk(i); let r; try { r = heroHitS(p.d, e, o); } catch (x) { r = null; } if (!r) continue;
        let v = +r.dmg || 0; if (DUMMY) { const e0 = o.element || p.d.atkElement || 'neutral'; if (((p.d.mods || {})['valve_' + e0])) v *= valveLift(e0); } if (post) v = post(v, r); const m = r.mod != null ? r.mod : 1; dmg += v; raw += m > 0 ? v / m : v; el = o.element || p.d.atkElement || 'neutral'; }
      return { dmg: dmg / n, raw: raw / n, el }; };
    const vsMon = (p, P, atk, sp, lv) => {
      const key = sp + '@' + lv; if (key in C.mon) return C.mon[key];
      const e = fakeMon(sp, lv); if (!e) return (C.mon[key] = null);
      const rows = [], DT = { burn: { a: 0, ad: 0, k: 1, tg: 0 }, poison: { a: 0, ad: 0, tg: 0 } };
      // หุ่นซ้อม: โอกาสติดสถานะต่อฮิต ตามสูตรเกม (stats.js หลัง heroHit): สกิลที่มี S.st ใช้ของมัน · ไม่งั้นธาตุไฟ = เผา (NC.STATUS) · ธาตุพิษ = พิษ (NC.POISON_EL) · ตีธรรมดาโอกาสครึ่งเดียว + stBonus
      const dotAdd = (el, src, tg) => { const ST = NC.STATUS || {}, PE = NC.POISON_EL, dd = p.d || {}, bon = k => +((dd.stBonus || {})[k]) || 0, S = src.sid && NC.SKILLS[src.sid], st = S && S.st, hps = src.hps || 0; if (!(hps > 0)) return;
        if (st ? st[0] === 'burn' : el === 'fire') { const B = ST.burn || {}; let ch = st ? +st[1] : +B.chance || 0; if (!src.skill) ch *= 0.5; ch += bon('burn'); if (src.bolt) ch = 100;   /* ลูกเวทตีปกติ/ลูกแก้วของสายอาร์คเมจ: ใส่สถานะตามธาตุร่ายอัตโนมัติล่าสุด 100% (jobs3_archmage.js) */ const a = hps * Math.max(0, Math.min(100, ch)) / 100; DT.burn.a += a; DT.burn.ad += a * (st ? +st[2] : +B.dur || 4); DT.burn.tg += a * (tg || 1); if (st && st[3]) DT.burn.k = Math.max(DT.burn.k, +st[3]); }
        else if (PE && el === PE.el && !st) { let ch = +PE.chance || 0; if (!src.skill) ch *= 0.5; ch += bon('poison'); const a = hps * Math.max(0, Math.min(100, ch)) / 100; DT.poison.a += a; DT.poison.ad += a * (+PE.dur || 6); DT.poison.tg += a * (tg || 1); } };
      const ELH = {}, STA = {}, OF_EL = { fire: 'burn', water: 'chill', wind: 'shock', earth: 'crack', shadow: 'curse', holy: 'purify' };
      // หุ่นซ้อม: ฮิตต่อวิแยกธาตุ (ใช้คิดปฏิกิริยา) + อัตราติดสถานะต่อตัว (สูตรเดียวกับเกม: S.st หรือธาตุ → สถานะ · ตีธรรมดาครึ่ง · + stBonus)
      const elAdd = (el, src, tg, R) => { const hps = src.hps || 0; if (!(hps > 0)) return; const x = ELH[el] || (ELH[el] = { h: 0, d: 0, tg: 0 }); x.h += hps; x.d += hps * (R.raw || 0); x.tg += hps * (tg || 1);
        const S = src.sid && NC.SKILLS[src.sid], st = S && S.st, kind = st ? st[0] : OF_EL[el], STD = (NC.STATUS || {})[kind]; if (!kind || !STD) return; let ch = st ? +st[1] : +STD.chance || 0; if (!src.skill) ch *= 0.5; ch += +(((p.d || {}).stBonus || {})[kind]) || 0; if (src.bolt) ch = 100;
        const a = hps * Math.max(0, Math.min(100, ch)) / 100, y = STA[kind] || (STA[kind] = { a: 0, ad: 0 }); y.a += a; y.ad += a * (st ? +st[2] : +STD.dur || 4); };
      const push = (name, el, rate, R, tag, tg, rShow, src) => { if (!(rate > 0) || !R) return; rows.push({ name, el: R.el || el, dps: rate * R.dmg, raw: rate * R.raw, tag, tg: tg || 1, rate: rShow != null ? rShow : rate, hps: (src && src.hps) || 0, sid: src && src.sid, extra: !!(src && src.extra), rx: (src && src.rx) || 0 }); if (DUMMY && src) { dotAdd(R.el || el, src, tg || 1); elAdd(R.el || el, src, tg || 1, R); } };
      const BOOSTED = []; let ALIGN3 = 0, ALIGN2 = 0, ALIGN_LV = 0, ALIGN_ROW = -1, AWU = 0, AWL = 0;
      sandbox(p, G => {
        if (p.d) p.d.atkElement = atk.W.el; const W0el = atk.W.el;
        const ringEls = P.ring.length ? P.ring : [null];
        if (P.cps > 0) {
          const byEl = {};
          for (const rel of ringEls) {   // ลูกเวทตีปกติ = ธาตุเวทร่ายอัตโนมัติครั้งล่าสุด (วนตามลูกแก้ว)
            if (rel) p.amLast = rel;
            for (const s of P.steps) { const R0 = roll(p, G, e, () => P.basicO(s, rel && P.W.magic ? rel : undefined), NN()); const k = s.n * (1 + (P.boltExtra || 0)) / ringEls.length;
              const b = byEl[R0.el] || (byEl[R0.el] = { dmg: 0, raw: 0, el: R0.el }); b.dmg += R0.dmg * k; b.raw += R0.raw * k; } }
          const nEl = Object.keys(byEl).length || 1, rel0 = ringEls.some(x => x) && NC.isJob && NC.isJob(p, 'archmage'); const hps = P.cps * P.steps.reduce((t, s) => t + s.n, 0) * (1 + (P.boltExtra || 0)) / nEl; for (const el in byEl) push('ตีธรรมดา', el, P.cps, byEl[el], 'basic', 1, P.cps * P.steps.length / nEl, { skill: false, hps, bolt: !!(rel0 && P.W.magic) });   // ครั้ง/วิ ที่โชว์ = จังหวะตี (ท่าละครั้ง) ให้นับแบบเดียวกับของจริง
        }
        const cv = P.conv > 0 ? { n: Math.round(P.conv), until: (G.time || 0) + 999, prev: null } : null;
        for (const s of P.sk) { if (NODIRECT.includes(s.id)) continue; if (cv) p.amConv = Object.assign({}, cv); const ex = echoMul(s.id, s.rate); push(s.name, s.el, s.rate * ex * (s.hpc || 1), roll(p, G, e, s.o, NN()), 'skill', s.tg, s.rate * ex, { sid: s.id, skill: true, hps: s.rate * ex * (s.hpc || 1), rx: runeEcho(s.id) > 0 ? ex : 0 }); }
        if (P.auto && P.auto.rate > 0) { G.autoCast = true; const per = P.auto.rate * P.auto.per / P.auto.spells.length;
          for (const s of P.auto.spells) { if (cv) p.amConv = Object.assign({}, cv); const fk = (1 + P.auto.fireL * 0.03) * (s.sid === 'fireball' && P.auto.fireL >= 10 ? 1.5 : 1);
            push(s.name, s.el, per * (s.hpc || 1), roll(p, G, e, s.o, NN(), (v, r) => v / (r._rk || 1) * (NC.basicCarry ? NC.basicCarry(p) : 1) * fk), 'auto', s.tg, per, { sid: s.sid, skill: true, hps: per * (s.hpc || 1) }); }
          G.autoCast = false; }
        // หุ่นรบของนักเชิดหุ่น (สร้างหุ่นรบ: ตีทุก 1.1 วิ แบบขวาน = โดนรอบเป้า · ชักใยหุ่น: ถือไม้เชิด ตีปกติแล้วหุ่นฟาดตาม แรง +3%/เลเวล) · ตัวคูณ petK ของเกม (js/jobs3 puppetHit)
        { const pl = lvOf(p, 'pp_puppet'), S0 = NC.SKILLS.pp_puppet; if (pl > 0 && S0 && (!DUMMY || (((NC.Auto && NC.Auto.set) || {}).keepBuffs || []).includes('pp_puppet'))) {   /* หุ่นซ้อม: ต้องตั้ง "สร้างหุ่นรบ" ไว้ในบัฟที่คงไว้ ถึงมีหุ่น */ const pk = (p.d && p.d.petK) || 1, tg = (!DUMMY && p.ppBuild && p.ppBuild !== 'axe') ? 1 : tgOfShape({ kind: 'circle', r: PUP_R }, AOE_N || AOE_MID), mk = k => () => ({ kind: 'phys', mul: (typeof S0.mul === 'function' ? S0.mul(pl) : 0.95) * k * pk, skill: true, sid: 'pp_puppet', hitBonus: 10, sure: false });
            push('หุ่นรบ', W0el, 1 / 1.1, roll(p, G, e, mk(1), NN()), 'pet', tg, null, { sid: 'pp_puppet', skill: true, hps: 1 / 1.1 });
            const sl = lvOf(p, 'pp_strings'), wtp = (IT()[(p.equip || {}).weapon] || {}).wtype; if (sl > 0 && wtp === 'puppet' && P.cps > 0) push('ชักใยหุ่น', W0el, P.cps, roll(p, G, e, mk(1 + sl * 0.03), NN()), 'pet', tg, null, { sid: 'pp_puppet', skill: true, hps: P.cps }); } }
        // คลาส 3 (class3_core.js NC.C3): สกิลคลาส 2 ที่ "ปลุกพลัง" แล้ว → แรงขึ้น lv×2.5% (heroHit คูณให้เอง) + เอฟเฟกต์ตาม (setOff) 1/2/3 ครั้งต่อการใช้ (Lv1/5/10)
        //   แรง = สกิลปลุกพลังเอง (SK[E].mul) · nova/shards = วง (ไม่ทราบระยะ) · chain = กระโดด 3–4 ตัว · pillar = ตัวเดียว · ท่าประจำคลาส (sig): ใช้สกิลครบ 3 ครั้ง/6 วิ → ระเบิดวง 240 · ยังไม่นับ: ร่างตื่น
        /* ประกายเวท Lv10 (บัฟคงไว้ + คทา/ออร์บ): วงเวทยิงลูกแก้วใส่ศัตรูทุก 1.5 วิ (ตัวเดียว) */
        { const lf = lvOf(p, 'am_arcaneflux'), SF = NC.SKILLS.am_arcaneflux, keep = (((NC.Auto && NC.Auto.set) || {}).keepBuffs || []); if (lf >= 10 && SF && (!DUMMY || keep.includes('am_arcaneflux')) && P.W && P.W.magic) { let m = 0.6; try { m = +SF.mul(lf) || 0.6; } catch (x) { } const R1 = roll(p, G, e, () => ({ kind: 'magic', mul: m, skill: true, sid: 'am_arcaneflux', hitBonus: 10, sure: false }), 6); push('✨ประกายเวท (ลูกแก้ว)', R1.el, 1 / 1.5, R1, 'skill', 1, 1 / 1.5, { skill: true, hps: 1 / 1.5, bolt: ringEls.some(x => x) }); } }
        /* ร่างตื่น (class3_core.js): ใช้สกิลที่ปลุกพลัง +10 (อัลติ +25) · เรียงดาว +15 · เต็ม 100 ตื่น 8+2×Lv วิ แล้วพัก 5 วิ → สัดส่วนเวลาตื่น AWU */
        { const C3a = NC.C3, J3a = C3a && C3a.jobOf ? C3a.jobOf(p) : null, aw = J3a && J3a.awaken; AWL = aw ? lvOf(p, aw.id) : 0;
          if (AWL > 0) { let fill = 0; for (const s of P.sk) { let E = null; try { E = C3a.boosterOf(p, s.id); } catch (x) { } if (E && !((J3a.enh || []).find(x => x.id === E) || {}).onCast) fill += s.rate * ((NC.SKILLS[s.id] || {}).ult ? 25 : 10); }
            if (J3a.sig && J3a.sig.id === 'ax_planets' && lvOf(p, 'ax_planets') > 0) { const PL = { fire: 1, water: 1, wind: 1, earth: 1 }, er = {}; for (const s of P.sk) { const el = (NC.SKILLS[s.id] || {}).element; if (PL[el] && s.rate > 0) er[el] = (er[el] || 0) + s.rate; } const r = Object.values(er).sort((a, b) => b - a), R = r.reduce((t, x) => t + x, 0); if (r.length >= 3) fill += 15 * Math.min(R / 3, (R - r[0]) / 2, R - r[0] - r[1]); }
            if (fill > 0) { const D = 8 + 2 * AWL; AWU = D / (D + 5 + 100 / fill); } } }
        { const C3 = NC.C3, J3 = C3 && C3.jobOf ? C3.jobOf(p) : null; if (J3) { const N3 = AOE_N || AOE_MID;
            for (const s of P.sk) { let E = null; try { E = C3.boosterOf(p, s.id); } catch (x) { } if (!E) continue; const lvE = lvOf(p, E), D = (J3.enh || []).find(x => x.id === E) || {}, SE = NC.SKILLS[E] || {}; if (!(lvE > 0)) continue;
              const cap = (lvE >= 10 ? 3 : lvE >= 5 ? 2 : 1) + AWU, tg = D.fx === 'chain' ? Math.min(3.5, 2 * N3) : (D.fx === 'nova' || D.fx === 'shards') ? N3 : 1, kind = SE.type === 'magic' ? 'magic' : 'phys';
              if (D.onCast) continue;   /* ลูกแก้วดาวเคราะห์/ธาราจักรวาล: ระเบิดแค่ตอนเปิดลูกแก้ว (ไม่ใช่ทุกการใช้) */
              /* แรงเอฟเฟกต์ตามเกม (class3_core.js C3.setOff): max(แรงฮิตที่ปลุก × (0.15 + 0.015×Lv), 0.4 + 0.04×Lv) */
              let m = 1; try { const sm = +NC.SKILLS[s.id].mul(lvOf(p, s.id)) || 1; m = Math.max(sm * (0.15 + 0.015 * lvE), 0.4 + 0.04 * lvE); } catch (x) { try { m = +SE.mul(lvE) || 1; } catch (y) { } }
              BOOSTED.push({ sid: s.id, E, lvE, rate: s.rate, ult: !!(NC.SKILLS[s.id] || {}).ult });
              push('✨' + (SE.name || E), s.el, s.rate * cap, roll(p, G, e, () => ({ kind, mul: m, skill: true, sid: E, element: (NC.SKILLS[s.id] || {}).element, hitBonus: 10, sure: false }), NN()), 'c3', tg, s.rate * cap, { sid: E, skill: true, hps: s.rate * cap }); }
            const SG = J3.sig;
            if (SG && SG.id === 'ax_planets' && lvOf(p, SG.id) > 0) {   /* จอมเวทดาราจักร (class3_skills_a.js): ร่ายเวทเอง (ไม่นับร่ายอัตโนมัติ) ธาตุ ไฟ/น้ำ/ลม/ดิน = ดาว 1 ดวง · ธาตุซ้ำแทนดวงเดิม · ครบ 3 ธาตุต่างกัน → เรียงดาว ระเบิดวง 190 ที่เป้า (ร่างตื่น + Lv5: 2 ธาตุ) */
              const PL = { fire: 1, water: 1, wind: 1, earth: 1 }, er = {}; for (const s of P.sk) { const el = (NC.SKILLS[s.id] || {}).element; if (PL[el] && s.rate > 0) er[el] = (er[el] || 0) + s.rate; }
              const r = Object.values(er).sort((a, b) => b - a), R = r.reduce((t, x) => t + x, 0), al = k => { if (r.length < k) return 0; let v = R / k, top = 0; for (let j = 0; j < k - 1; j++) { top += r[j]; v = Math.min(v, (R - top) / (k - 1 - j)); } return v; };
              const lvP = lvOf(p, SG.id); ALIGN3 = al(3); ALIGN2 = lvP >= 5 ? al(2) : ALIGN3; ALIGN_LV = lvP;
              let m = 1; try { m = +SG.mul(lvP) || 1; } catch (x) { }
              ALIGN_ROW = rows.length; push('✨เรียงดาว', undefined, ALIGN3, roll(p, G, e, () => ({ kind: 'magic', mul: m, skill: true, sid: SG.id, hitBonus: 10, sure: false }), NN()), 'c3', tgOfShape({ kind: 'circle', r: 190 }, N3), ALIGN3, { sid: SG.id, skill: true, hps: ALIGN3 }); }
            else if (SG && SG.id && lvOf(p, SG.id) > 0 && SG.mul) { const cr = P.sk.reduce((t, s) => t + s.rate, 0); if (cr >= 0.5) { let m = 1; try { m = +SG.mul(lvOf(p, SG.id)) || 1; } catch (x) { }
                push('✨' + (SG.name || SG.id), SG.element, cr / 3, roll(p, G, e, () => ({ kind: SG.type === 'magic' ? 'magic' : 'phys', mul: m, skill: true, sid: SG.id, element: SG.element, hitBonus: 10, sure: false }), NN()), 'c3', tgOfShape({ kind: 'circle', r: 240 }, N3), cr / 3, { sid: SG.id, skill: true, hps: cr / 3 }); } } } }
        if (P.fus) for (const f of P.fus.pairs) { if (!(f.w > 0)) continue;
          for (const [el, mul, hits] of f.hits) push('เวทผสม', el, P.fus.rate * f.w * hits, roll(p, G, e, () => ({ kind: 'magic', mul: mul * f.kk, skill: true, sid: 'am_weave', element: el, hitBonus: 10, sure: false }), 12), 'fusion'); }
        // ผู้เลี้ยงดวงไฟ (โค้ดเกม ultbuff.js / jobs3_skills_c.js): คืนหิ่งห้อยพันดวง + ดวงไฟติดศัตรู · กดแล้วไม่มีดาเมจเอง → คิดจากผลที่ตามมา
        //   คืนหิ่งห้อย (10 วิ รัศมี 1000 = ทั้งฝูง): ทุก 0.5 วิ รุมทุกตัว ×m · ดวงไฟระเบิด ×2.5m เมื่อตัวนั้นโดนตี (ถี่สุด 0.5 วิ/ตัว) · ทุก 2 วิ ฝนดวงไฟ ×9m + ลามตัวใกล้สุด ≤6 ตัว (รัศมี 130) ×60% · m = SK.mul(lv)
        //   ดวงไฟติดศัตรู: ติดทุกตัวในวง 200 รอบเป้า 6 วิ · ทุกฮิตที่โดนตัวติด (ไม่นับดวงไฟของตัวมันเอง) ระเบิด ×mul ถี่สุด 0.3 วิ/ตัว · ตัวรอบข้าง (100) ×50%
        { const N4 = AOE_N || AOE_MID, poolV = poolN(N4), wn = P.sk.find(s => s.id === 'ws_night'), wm = P.sk.find(s => s.id === 'ws_mark');
          const SN = NC.SKILLS.ws_night, SM = NC.SKILLS.ws_mark, lN = wn ? lvOf(p, 'ws_night') : 0, lM = wm ? lvOf(p, 'ws_mark') : 0, mO = (S0, id, mul, sure) => () => ({ kind: 'magic', mul, skill: true, sid: id, element: S0.element, hitBonus: 10, sure });
          if (wn && SN && lN > 0) { let m = 0; try { m = +SN.mul(lN) || 0; } catch (x) { }
            const u = Math.min(1, WN.dur * wn.rate), nb = nbrSum(N4, WN.splashR, WN.splashMost);
            if (m > 0 && u > 0) {
              push('คืนหิ่งห้อย · ดวงไฟรุม', SN.element, u / WN.tick, roll(p, G, e, mO(SN, 'ws_night', m, true), NN()), 'ws_night', poolV, u / WN.tick, { sid: 'ws_night', skill: true, hps: u / WN.tick });
              push('คืนหิ่งห้อย · ดวงไฟระเบิด', SN.element, u / WN.markEvery, roll(p, G, e, mO(SN, 'ws_night', m * WN.mark, true), NN()), 'ws_night', poolV, u / WN.markEvery, { sid: 'ws_night', skill: true, hps: u / WN.markEvery });
              push('คืนหิ่งห้อย · ฝนดวงไฟ', SN.element, u / WN.rainEvery, roll(p, G, e, mO(SN, 'ws_night', m * WN.rain, true), NN()), 'ws_night', poolV, u / WN.rainEvery, { sid: 'ws_night', skill: true, hps: u / WN.rainEvery });
              if (nb > 0) push('คืนหิ่งห้อย · ฝนลามตัวข้าง', SN.element, u / WN.rainEvery, roll(p, G, e, mO(SN, 'ws_night', m * WN.rain * WN.splashK, true), NN()), 'ws_night', nb, u / WN.rainEvery, { sid: 'ws_night', skill: true, hps: 0, extra: true }); } }
          if (wm && SM && lM > 0) { let m = 0; try { m = +SM.mul(lM) || 0; } catch (x) { }
            let sc = 1; try { sc = NC.skillScale ? +NC.skillScale(p, 'ws_mark') || 1 : 1; } catch (x) { }
            let lam = 0; for (const r of rows) if (r.hps > 0 && r.sid !== 'ws_mark') lam += r.hps * Math.min(1, (r.tg || 1) / poolV);   // ฮิตต่อวิที่ตัวหนึ่งโดน (ไม่นับดวงไฟของตัวมันเอง)
            const trig = lam / (1 + WM.every * lam), u = Math.min(1, WM.sec * wm.rate), ms = markSet(N4, WM.r * sc, WM.blast * sc);
            if (m > 0 && u > 0 && trig > 0) {
              push('ดวงไฟติดศัตรู · ระเบิด', SM.element, trig * u, roll(p, G, e, mO(SM, 'ws_mark', m, false), NN()), 'ws_mark', ms.n, trig * u, { sid: 'ws_mark', skill: true, hps: trig * u });
              if (ms.s > 0) push('ดวงไฟติดศัตรู · ตัวรอบข้าง', SM.element, trig * u, roll(p, G, e, mO(SM, 'ws_mark', m * WM.splash, false), NN()), 'ws_mark', ms.s, trig * u, { sid: 'ws_mark', skill: true, hps: 0, extra: true }); } } }
      });
      // หุ่นซ้อม: ดาเมจต่อเนื่อง (ทุก 0.5 วิ ไม่หักเกราะ: tick ของเกม) · ติดซ้ำ = ต่อเวลา · เผาซ้อนได้ถึง NC.STATUS.burn.max
      if (DUMMY) { const dd = p.d || {}, base = Math.max(+dd.batk || 0, +((dd.matk || [0, 0])[1]) || 0), BS = NC.BURN_SHARE || { all: 0.36, firemage: 0.12 }, B = DT.burn, Q = DT.poison;
        if (B.a > 0) { const x = B.ad, mx = +((NC.STATUS || {}).burn || {}).max || 5, b2 = (dd.mods || {}).burn2 ? 2 : 1, tick = Math.max(1, Math.round(base * (NC.isJob && NC.isJob(p, 'firemage') ? BS.firemage : BS.all) * B.k));
          let u = 1 - Math.exp(-x), n = Math.min(mx, b2 * Math.max(1, x)), tgB = B.tg / B.a;
          /* ไฟลามทุ่ง (statuses.js reaction): ลมโดนมอนที่ติดไฟ → ไฟ (n สแตก · เวลาที่เหลือของตัวต้นทาง) ลามไปทุกตัวในวง 160 · ต่อมอน 1 ครั้ง/0.4 วิ → ติดไฟทั้งฝูงได้ถึงเพดาน */
          const Wd = ELH.wind, N3b = AOE_N || AOE_MID; if (Wd && Wd.tg > 0 && N3b > 1) { const dur = x / B.a, w = Math.min(2.5, Wd.tg / N3b), nb = Math.max(0, tgOfShape({ kind: 'circle', r: 160 }, N3b) - 1);
            for (let it = 0; it < 30; it++) { const rin = u * w * nb, xx = B.a * dur + rin * n * dur * 0.5; u = 1 - Math.exp(-(B.a + rin) * dur); n = Math.min(mx, b2 * Math.max(1, xx)); }
            tgB = Math.max(tgB, Math.min(N3b, 1 + nb)); }
          const v = u * n * tick / 0.5; rows.push({ name: 'เผาไหม้', el: 'fire', dps: v, raw: v, tag: 'dot', tg: tgB, rate: 2 * u }); }
        if (Q.a > 0 && NC.POISON_EL) { const u = 1 - Math.exp(-Q.ad), tick = Math.max(1, Math.round(base * (+NC.POISON_EL.share || 0.25))), v = u * tick / 0.5; rows.push({ name: 'พิษ', el: 'poison', dps: v, raw: v, tag: 'dot', tg: Q.tg / Q.a, rate: 2 * u }); } }
      // หุ่นซ้อม: ปฏิกิริยาธาตุ (statuses.js reaction: ต่อมอน 1 ครั้ง/0.4 วิ · boost = 1 + mods.react%) · สถานะถูกใช้หมดเมื่อเกิดปฏิกิริยา → ติด = a/(a + ตัวกระตุ้น + 1/ระยะเวลา)
      //   ไฟ + ช็อต = โอเวอร์โหลด 80% วง 150 · ลม + เย็นเฉียบ = ช็อตน้ำแข็ง 60% ตัวอื่น ≤ 3 · ไฟ + พิษ = พิษลุกไหม้ (ติ๊กพิษ × 8) วง 140 · แสง + คำสาป = ×(1 + boost)
      //   คำสาป: รับดาเมจ ×1.15 ตลอดที่ติด · ไฟลามทุ่ง นับในแถวเผาไหม้แล้ว (v1.47.191) · ยังไม่นับ: ไอน้ำระเบิด (ไฟ + แช่แข็ง), ของอาร์คเมจ Lv5 (หมอกเดือด/กระแสนำไฟ), รอยแตก (ลด DEF)
      if (DUMMY) { const N3 = AOE_N || AOE_MID, boost = 1 + (+(((p.d || {}).mods || {}).react) || 0) / 100; let bud = 2.5;
        const per = el => { const x = ELH[el]; return x && x.h > 0 ? { h: x.h, d: x.d / x.h, tg: x.tg / x.h } : null; };
        const up = (kind, cons) => { const y = STA[kind]; if (!y || !(y.a > 0)) return 0; const dur = y.ad / y.a; return y.a / (y.a + cons + 1 / Math.max(0.5, dur)); };
        const add = (name, el, r, dmg, tg) => { r = Math.min(bud, r); if (!(r > 0) || !(dmg > 0)) return; bud -= r; rows.push({ name, el, dps: r * dmg, raw: r * dmg, tag: 'react', tg: tg || 1, rate: r }); };
        const F = per('fire'), Wd = per('wind'), Hy = per('holy');
        if (F && STA.shock) add('⚡โอเวอร์โหลด', 'fire', F.h * up('shock', F.h), 0.8 * boost * F.d, F.tg * tgOfShape({ kind: 'circle', r: 150 }, N3));
        if (Wd && STA.chill && N3 > 1) add('❄ช็อตน้ำแข็ง', 'wind', Wd.h * up('chill', Wd.h), 0.6 * boost * Wd.d, Wd.tg * Math.min(3, N3 - 1));
        if (F && DT.poison.a > 0 && NC.POISON_EL) { const dd = p.d || {}, pd = Math.max(1, Math.round(Math.max(+dd.batk || 0, +((dd.matk || [0, 0])[1]) || 0) * (+NC.POISON_EL.share || 0.25))), u = DT.poison.a / (DT.poison.a + F.h + 1 / (+NC.POISON_EL.dur || 6));
          add('☣พิษลุกไหม้', 'fire', F.h * u, pd * 8 * boost, F.tg * tgOfShape({ kind: 'circle', r: 140 }, N3)); }
        if (Hy && STA.curse) add('✨ชำระล้าง', 'holy', Hy.h * up('curse', Hy.h), boost * Hy.d, Hy.tg);
        if (STA.curse) { const y = STA.curse, u = 1 - Math.exp(-y.ad), base0 = rows.filter(r => r.tag !== 'react').reduce((t, r) => t + r.raw, 0); if (u > 0 && base0 > 0) { const bt = rows.filter(r => r.tag !== 'react').reduce((t, r) => t + r.raw * (r.tg || 1), 0) / base0; rows.push({ name: '☠คำสาป (รับดาเมจ +15%)', el: 'shadow', dps: base0 * 0.15 * u, raw: base0 * 0.15 * u, tag: 'react', tg: bt, rate: 0 }); } } }
      if (DUMMY) { const N5 = AOE_N || AOE_MID, boost = 1 + (+(((p.d || {}).mods || {}).react) || 0) / 100;
        /* ไอน้ำระเบิด (statuses.js): ไฟโดนตัวที่แข็งอยู่ → ฮิตนั้น ×(1 + boost) และกระเด็นรอบ 130 ×0.6×boost · แข็งมาจากหอกน้ำแข็ง/วงน้ำแข็ง (S.freeze) · ละลายแล้วต้านทาน 4 วิ (entities.js FREEZE_RESIST) */
        { const FZ = rows.filter(r => r.sid && NC.SKILLS[r.sid] && NC.SKILLS[r.sid].freeze && r.hps > 0), fr = rows.filter(r => r.el === 'fire' && r.tag !== 'react' && r.hps > 0);
          const a = FZ.reduce((t, r) => t + r.hps, 0), fh = fr.reduce((t, r) => t + r.hps, 0), fd = fh > 0 ? fr.reduce((t, r) => t + r.raw, 0) / fh : 0, ftg = fh > 0 ? fr.reduce((t, r) => t + r.hps * (r.tg || 1), 0) / fh : 1;
          if (a > 0 && fh > 0 && fd > 0) { const rS = 1 / ((+NC.FREEZE_RESIST || 4) + 1 / a + 1 / fh); rows.push({ name: '💨ไอน้ำระเบิด', el: 'fire', dps: rS * fd * boost * (1 + 0.6 * Math.max(0, tgOfShape({ kind: 'circle', r: 130 }, N5) - 1)), raw: rS * fd * boost * (1 + 0.6 * Math.max(0, tgOfShape({ kind: 'circle', r: 130 }, N5) - 1)), tag: 'react', tg: ftg, rate: rS }); } }
        /* ปฏิกิริยาลูกโซ่ Lv3 (อาร์คเมจ/ดาราจักร): ปฏิกิริยาแพร่ตัวข้าง ๆ 3 ตัว (ระยะ 200) 35% */
        if (lvOf(p, 'am_chainreact') >= 3 && N5 > 1) { const nb = Math.min(3, tgOfShape({ kind: 'circle', r: 200 }, N5) - 1); if (nb > 0) for (const r of rows) if (r.tag === 'react') { r.dps *= 1 + 0.35 * nb; r.raw *= 1 + 0.35 * nb; } }
        /* ร่างตื่น: สัดส่วนเวลาตื่น AWU → สกิลที่ปลุกพลังแรงขึ้น (10 + 2×Lv)% (เทียบกับที่ปลุกอยู่แล้ว) · MATK +15% ทุกฮิต · เรียงดาวใช้ 2 ธาตุ */
        if (AWU > 0) { const aw = 0.1 + 0.02 * AWL, bz = {}; for (const b of BOOSTED) bz[b.sid] = b.lvE;
          if (ALIGN_ROW >= 0 && rows[ALIGN_ROW] && ALIGN3 > 0) { const k = ((1 - AWU) * ALIGN3 + AWU * ALIGN2) / ALIGN3; rows[ALIGN_ROW].dps *= k; rows[ALIGN_ROW].raw *= k; }
          const cdb = {}; for (const x of P.sk) if ((x.cd || 0) > (x.busy || 0) + 1e-6) cdb[x.id] = 1; for (const b of BOOSTED) if (cdb[b.sid]) cdb[b.E] = 1;   /* คูลดาวน์ −10% ตอนตื่น: สกิลที่ติดคูลดาวน์ (ไม่ใช่ติดเวลาร่าย) กดถี่ขึ้น ×1/0.9 */
          for (const r of rows) { let k = 1 + 0.15 * AWU; if (r.sid && bz[r.sid] != null && r.tag === 'skill') k *= 1 + AWU * aw / (1 + 0.025 * bz[r.sid]); if (r.sid && cdb[r.sid] && (r.tag === 'skill' || r.tag === 'c3')) k *= 1 + AWU * (1 / 0.9 - 1); r.dps *= k; r.raw *= k; }
          rows.push({ name: '🌙ร่างตื่น (ตื่น ' + Math.round(AWU * 100) + '% ของเวลา · รวมในแถวอื่นแล้ว)', el: 'neutral', dps: 0, raw: 0, tag: 'info', tg: 1, rate: 0 }); } }
      const dps = rows.reduce((t, r) => t + r.dps, 0), aoe = dps > 0 ? rows.reduce((t, r) => t + r.dps * r.tg, 0) / dps : 1;
      return (C.mon[key] = { aoe, sp, lv, hp: e.maxHp, exp: e.exp || 0, el: e.element, dps, ttk: dps > 0 ? e.maxHp / dps : Infinity, rows }); };
    const gapMul = (diff) => { let t = []; try { t = NC.JobFit.web().levelGap || []; if (typeof t === 'function') t = t(); } catch (e) {} for (const [m, k] of t) if (diff <= m) return k; return 1; };
    /* v1.47.240: ตัวคูณ EXP ตามส่วนต่างเลเวลเฉลี่ยทั้งช่วงเลเวลมอนของแมพ (มอนเกิดสุ่มทุกเลเวลในช่วง) · เดิมใช้เลเวลกลางตัวเดียว ซึ่งตารางเป็นขั้นบันได (±3/8/14/20 → 1/.7/.4/.2/.05) เลยพลาดมากเมื่อช่วงคร่อมขั้น
       (ไร่ฟักทอง Lv3–10 vs ฮีโร่ Lv18: กลาง 6–7 → ×0.4 แต่จริงมีทั้ง .7/.4/.2) · ถ่วงด้วย NC.monsterExpBudget(เลเวลมอน) เพราะ EXP ต่อตัวโตตามเลเวลมอน */
    const gapAvg = (a, b, mid, hl) => { const bud = typeof NC.monsterExpBudget === 'function' ? NC.monsterExpBudget : null; if (!(b >= a) || b - a > 200) return gapMul(Math.abs(mid - hl)); let sum = 0, n = 0; for (let L = a; L <= b; L++) { sum += gapMul(Math.abs(L - hl)) * (bud ? bud(L) : 1); n++; } const base = bud ? bud(mid) : 1; return n && base > 0 ? sum / n / base : gapMul(Math.abs(mid - hl)); };
    const mkKey = (p, atk) => atk.key + '|' + [p.lv, (p.d.matk || []).join('-'), p.d.batk, (p.d.watk || []).join('-'), p.d.crit, p.d.aspdMul, p.d.skillMul, p.d.atkMul, p.d.dbl, p.d.critDmg, JSON.stringify(p.d.elDmg || {})].join(',');
    // ทั้งแมพ: เวลาฆ่าเฉลี่ย, EXP/นาที (ตอนกำลังตี ไม่นับเดิน), ตัวคูณธาตุรวม, ดาเมจแยกที่มา
    const calc = (id, p, atk) => withStd(p, () => calcIn(id, p, atk));
    const calcIn = (id, p, atk) => {
      const J = NC.JobFit; if (!C.plan) C.plan = plan(p, atk);
      const D = J.digest(J.web(), id); if (!D || !D.total || !D.mons) return (C.map[id] = null);
      let W = 0, T = 0, X = 0, dmg = 0, raw = 0, AO = 0; const src = {}, els = {};
      for (const [sp, m] of (C.top ? [...D.mons].sort((a, b) => (b[1].w || 0) - (a[1].w || 0)).slice(0, C.top) : D.mons)) { const lv = m.lv || D.lv; if (!lv) continue; const mid = Math.round((lv[0] + lv[1]) / 2);
        const R = vsMon(p, C.plan, atk, sp, mid); if (!R || !(R.dps > 0)) continue;
        W += m.w; T += m.w * R.ttk; AO += m.w * (R.aoe || 1); X += m.w * R.exp * gapAvg(Math.round(lv[0]), Math.round(lv[1]), mid, p.lv);
        for (const r of R.rows) { dmg += m.w * r.dps; raw += m.w * r.raw; const k = r.tag + '|' + r.name + '|' + r.el, s = src[k] || (src[k] = { name: r.name, el: r.el, tag: r.tag, sid: r.sid, rx: r.rx || 0, tgs: 0, dps: 0, raw: 0, rate: 0 }); s.tgs += m.w * r.dps * (r.tg || 1); s.dps += m.w * r.dps; s.raw += m.w * r.raw; s.rate += m.w * (r.rate || 0); els[r.el] = (els[r.el] || 0) + m.w * r.raw; } }
      if (!W) return (C.map[id] = null);
      const ttk = T / W, rows = Object.values(src).map(s => Object.assign(s, { tg: s.dps > 0 ? s.tgs / s.dps : 1, dps: s.dps / W, raw: s.raw / W, rate: s.rate / W, m: s.raw > 0 ? s.dps / s.raw : 1 })).sort((a, b) => b.raw - a.raw);
      const tot = rows.reduce((t, r) => t + r.raw, 0) || 1; rows.forEach(r => r.share = r.raw / tot);
      for (const k in els) els[k] /= raw || 1;
      return (C.map[id] = { aoe: AO / W, k: raw > 0 ? dmg / raw : 1, ttk, expMin: ttk > 0 ? 60 * (X / W) / ttk : 0, dps: dmg / W, rows, els, share: D.share || {}, plan: C.plan }); };
    // คำนวณทุกแมพเบื้องหลัง (ทีละนิด ไม่ให้เกมกระตุก) · ระหว่างรอใช้ผลชุดก่อน
    let OLD = null, ver = 0, busy = false;
    const pump = () => { if (busy) return; busy = true;
      const step = () => { const g = GM(), p = g && g.player; if (!p || !p.d || !C.atk) { busy = false; return; }
        { let fz = false; try { fz = !cfg.autoMap && farmingNow() && !calcOpen(); } catch (e) { } if (fz) { setTimeout(step, 1500); return; } }   // กำลังฟาร์ม (ไม่ได้ใช้ย้ายแมพอัตโนมัติ) → พักคำนวณทุกแมพ
        const t0 = performance.now(), ids = C.todo;
        try { while (ids.length && performance.now() - t0 < 8) { const id = ids.shift(); if (!(id in C.map)) calc(id, p, C.atk); } } catch (e) { ids.length = 0; }
        if (ids.length) setTimeout(step, 30); else { busy = false; C.done = true; ver++; } };
      setTimeout(step, 0); };
    const ensure = (atk) => { const g = GM(), p = g && g.player; if (!p || !p.d || !window.NC || !NC.JobFit || !NC.monsterStats || !NC.heroHit) return null;
      const key = withStd(p, () => mkKey(p, atk)) + '|sp' + spShare(); if (C.key !== key) { if (C.key && C.done) OLD = C; C = { key, atk, plan: null, mon: {}, map: {}, todo: Object.keys(NC.MAPS || {}), done: false }; pump(); } else C.atk = atk;
      return p; };
    // sync = คำนวณแมพนี้ทันที (แมพเดียว ไม่กี่มิลลิวินาที)
    const get = (id, atk, sync) => { const p = ensure(atk); if (!p) return null; if (id in C.map) return C.map[id];
      if (sync) { let r = null; try { r = calc(id, p, atk); } catch (e) {} return r; }
      return OLD && OLD.map[id] || null; };
    const wait = async (atk, ms) => { const t = Date.now(); ensure(atk); while (!C.done && Date.now() - t < ms) await new Promise(r => setTimeout(r, 100)); return C.done; };
    // ลองใส่ของ (แนะนำจากตลาด/เปลี่ยนชุด): สลับชุดชั่วคราว → DPS ในแมพ mid ด้วยแคชแยก (ไม่ยุ่งผลแนะนำแมพ) · ทอย 8 ครั้ง สุ่มตายตัว → เทียบกันนิ่ง · คืนชุดเดิมเสมอ
    const trial = (p, eq, wu, mid) => { const sv = { equip: p.equip, wu: p.wu, stats: p.stats }, svC = C;
      try { p.equip = eq; p.wu = wu; try { p.stats = NC.gearStats(eq); } catch (e) { }
        return withStd(p, () => { const atk = myAtkIn(p); C = { key: 'trial', atk, plan: null, mon: {}, map: {}, todo: [], done: true, n: 8 }; const r = calcIn(mid, p, atk); return r ? { dps: r.dps } : null; }); }
      catch (e) { return null; } finally { C = svC; p.equip = sv.equip; p.wu = sv.wu; p.stats = sv.stats; } };
    // ===== วางแผน: จำลองตัวละครแบบชั่วคราว (อาชีพ/อาวุธ/เลเวลสกิล/สเตตัส) → ค่าต่อแมพ ตามเป้าหมาย · คืนค่าเดิมเสมอ =====
    //   เป้า = มอนมาตรฐาน (ธาตุกลาง ค่าพลังกลางๆ จากข้อมูลมอนของเกม) ที่เลเวลใน ctx.mids · ระหว่างคิด ตัวคูณธาตุ (NC.elementMod) = 1.0 ทุกคู่ (โบนัสธาตุของเราเองยังนับ)
    let STD_SP = null; const stdSp = () => { if (STD_SP && (NC.MONSTERS || {})[STD_SP]) return STD_SP; const M = NC.MONSTERS || {}, k = x => (x == null ? 1 : +x);
      const L = Object.keys(M).filter(s => (M[s].element || 'neutral') === 'neutral' && k(M[s].agiK) > 0 && k(M[s].dexK) > 0).map(s => ({ s, d: Math.abs(k(M[s].hpK) - 1) + Math.abs(k(M[s].defK) - 1) + Math.abs(k(M[s].mdefK) - 1) + Math.abs(k(M[s].agiK) - 1) + Math.abs(k(M[s].dexK) - 1) })).sort((a, b) => a.d - b.d);
      return (STD_SP = (L[0] || {}).s || Object.keys(M)[0]); };
    //   ctx = { mids: [เลเวลเป้า], mode: 'aoe'|'single', job?, weapon? } · add = เลเวลสกิลที่บวก · st = สเตตัสที่บวก
    //   map = ฆ่า/นาที (ตัดดาเมจเกินเลือด · โดนกี่ตัวตามค่ากลาง) · single = DPS ใส่ตัวเดียว ไม่ตัด · aoeN = DPS รวมใส่ N ตัว
    //   แถบสกิล: สกิลดาเมจที่มีทั้งหมด เรียงแรงสุด 8 ช่อง (แบบ "จัดแถบสกิลเอง" ทุกช่องอัตโนมัติ) · บัฟที่มี = เปิดค้าง
    //   ctx.snap = สำเนาตัวละครตอนกด ✨ ({ skills, base, equip, wu, lv }) → ใช้แทนค่าสด กันตัวละครเปลี่ยนระหว่างคิด · ctx.weapon = id (อาวุธเริ่มต้น) หรือ { id, u } (ชิ้นที่มีจริง)
    /* แคชผลจำลอง: บิลด์+สถานะ+โหมดเดียวกัน = ผลเดิมเป๊ะ (ทอยสุ่มตรึง seed 12345 อยู่แล้ว) · ล้างเมื่อตัวละครจริงเปลี่ยน / เกิน 10 นาที · เก็บสูงสุด 4000 รายการ (ทิ้งตัวเก่าสุด) · อยู่ในหน่วยความจำเท่านั้น */
    const EV_C = new Map(), PR_M = new Map(); let EV_SIG = '', EV_T = 0;
    const evalCtx = (p, ctx, add, st) => { const o0 = PLAN_FULL; PLAN_FULL = true; try { return evalCtx0(p, ctx, add, st); } finally { PLAN_FULL = o0; } };
    const evalCtx0 = (p, ctx, add, st) => { const AS = (NC.Auto && NC.Auto.set) || null, sn = ctx.snap || {};
      try { const sg = JSON.stringify([p.skills, p.base, p.lv, p.job, p.equip, p.wu, AS ? [AS.skills, AS.keepBuffs] : 0]), now = Date.now(); if (sg !== EV_SIG || now - EV_T > 600000) { EV_C.clear(); PR_M.clear(); EV_SIG = sg; EV_T = now; } } catch (e) { EV_C.clear(); PR_M.clear(); }
      const sv = { skills: p.skills, base: p.base, lv: p.lv, job: p.job, equip: p.equip, wu: p.wu, stats: p.stats, hotbar: p.hotbar, as: AS ? { skills: AS.skills, slots: AS.slots, keepBuffs: AS.keepBuffs } : null }, svC = C;
      try { if (ctx.job) p.job = ctx.job; if (sn.lv) p.lv = sn.lv;
        p.skills = Object.assign({}, sn.skills || sv.skills || {}); p.base = Object.assign({}, sn.base || sv.base || {});
        for (const id in add || {}) p.skills[id] = (p.skills[id] | 0) + add[id]; for (const k in st || {}) p.base[k] = (p.base[k] | 0) + st[k];
        let eq = Object.assign({}, sn.equip || sv.equip), wu = Object.assign({}, sn.wu || sv.wu || {});
        if (ctx.weapon) { const w = typeof ctx.weapon === 'object' ? ctx.weapon : { id: ctx.weapon }; eq.weapon = w.id; if (w.u) wu.weapon = w.u; else delete wu.weapon; if (w.shield) { eq.shield = w.shield; delete wu.shield; } if ((IT()[w.id] || {}).twoHanded) delete eq.shield; }   // w.shield = ใส่โล่เริ่มต้นคู่กับอาวุธมือเดียว (แผนสายโล่)
        p.equip = eq; p.wu = wu; try { p.stats = NC.gearStats(eq); } catch (e) { }
        let ckey = null; try { const sk2 = {}; for (const id in p.skills) if (p.skills[id] > 0) sk2[id] = p.skills[id]; ckey = JSON.stringify([ctx.job || '', p.lv, p.job, ctx.mode, ctx.n, ctx.n2, ctx.exact || 0, ctx.dbg || 0, ctx.mids, ctx.bar || 0, ctx.keep || 0, sk2, p.base, eq, wu, AS ? [AS.skills, AS.keepBuffs] : 0, Object.keys(p.buffs || {}).filter(k => p.buffs[k] > 0)]); } catch (e) { ckey = null; }
        if (ckey && EV_C.has(ckey) && (!ctx.out || EV_C.get(ckey).out)) { const h = EV_C.get(ckey); if (ctx.out && h.out) { ctx.out.bar = h.out.bar.slice(); ctx.out.buffs = h.out.buffs.slice(); } return h.r.slice(); }
        SG_KIND = kindOfP(p);   // ประชิด/ระยะไกล → ฝูงจำลองคนละแบบ
        // สกิลที่ต้องถืออาวุธบางประเภท (NC.WEAPON_RULES n: เช่น ระบำหุ่น = หุ่นเชิด · มัดด้าย = ด้าย) ถืออย่างอื่น = ไม่มีผล/กดไม่ได้ → นับเป็นเลเวลเริ่มต้น
        if (NC.weaponWorks) for (const id in p.skills) { if (!(p.skills[id] > 0)) continue; let ok = true; try { ok = NC.weaponWorks(p, id) !== false; } catch (e) { } if (!ok) p.skills[id] = +((NC.SKILLS[id] || {}).free) || 0; }
        let mine = []; try { mine = NC.jobSkills(p) || []; } catch (e) { }
        const dmgAll = mine.filter(id => { const s = NC.SKILLS[id]; return s && (s.active || s.ult) && s.kind !== 'buff' && s.type !== 'buff' && lvOf(p, id) > 0 && id !== 'lk_dawn'; }).sort((a, b) => (skScoreDef(b, lvOf(p, b)) || 1) - (skScoreDef(a, lvOf(p, a)) || 1));   // รุ่งอรุณ: ไม่มีดาเมจต่อหุ่นธาตุกลาง → ไม่ขึ้นแถบ
        const FORCE_BAR = ['ws_night', 'ws_mark'].filter(id => dmgAll.includes(id));   // ดาเมจมาจากผลที่ตามมา (คะแนนสกิลทั่วไปมองไม่เห็น) → ต้องขึ้นแถบเสมอถ้าเรียนแล้ว
        const dmg = dmgAll.filter(id => !FORCE_BAR.includes(id)).slice(0, 8 - FORCE_BAR.length).concat(FORCE_BAR);
        if (ctx.out) { ctx.out.bar = dmg.slice(); ctx.out.buffs = mine.filter(id => { const s = NC.SKILLS[id]; return s && (s.kind === 'buff' || s.type === 'buff') && lvOf(p, id) > 0; }); }
        const barL = Array.isArray(ctx.bar) ? ctx.bar.filter(id => lvOf(p, id) > 0).slice(0, 8) : dmg;   // ctx.bar = แถบที่กำหนดเอง (แผนรายช่วง)
        const setBar = L => { const hb = {}; ['q', 'e', 'r', 'f', '3', '4', '5', '6'].forEach((k, i) => { if (L[i]) hb[k] = L[i]; }); p.hotbar = hb; }; setBar(barL);
        // หุ่นซ้อม: บัฟที่เรียนแล้ว = ออโต้กดค้าง · ติดจริงเท่าที่ระยะเวลา/คูลดาวน์ให้ (ติด ÷ max(ติด, คูลดาวน์)) · SP ของบัฟหักจากงบ SP
        const learnedB = mine.filter(id => { const s = NC.SKILLS[id]; return s && (s.kind === 'buff' || s.type === 'buff') && lvOf(p, id) > 0; }), keepAll = Array.isArray(ctx.keep) ? ctx.keep.filter(id => lvOf(p, id) > 0) : [...new Set((AS ? (sv.as.keepBuffs || []) : []).concat(learnedB))];
        AOE_N = ctx.mode === 'aoe' ? Math.max(2, Math.min(10, Math.round(+ctx.n || 3))) : ctx.mode === 'aoe3' ? 3 : ctx.mode === 'aoe5' ? 5 : 0;
        let BI = null;
        const run = keep => { if (AS) { AS.skills = true; AS.slots = null; AS.keepBuffs = keep; }
          return withStd(p, () => { const atk = myAtkIn(p); C = { key: 'trial', atk, plan: null, mon: {}, map: {}, todo: [], done: true, n: ctx.n2 || 4, top: 3 };   // วางแผน: ทอย 4 ครั้ง
            if (!BI) { BI = []; for (const id of keepAll) { const S = NC.SKILLS[id] || {}, lv = lvOf(p, id); if (!(lv > 0)) continue; let dur = 0, cd = 0; try { dur = typeof S.dur === 'function' ? +S.dur(lv, p) || 0 : +S.dur || 0; } catch (e) { } try { cd = +NC.skillCdFull(p, id) || +S.cd || 0; } catch (e) { cd = +S.cd || 0; }
              if (dur > 0) { const per = Math.max(dur, cd, 1); BI.push({ id, u: Math.min(1, dur / per), sp: spCostOf(p, id) / per }); } } }
            DUMMY = { buffSp: BI.filter(b => keep.includes(b.id)).reduce((t, b) => t + b.sp, 0) };
            const em = NC.elementMod; EM_REAL = em; NC.elementMod = () => 1; try { if (!C.plan) C.plan = plan(p, atk); const sp = stdSp();
              return ctx.mids.map(lv => { const r = vsMon(p, C.plan, atk, sp, Math.max(1, Math.round(+lv || 1))); if (!r) return 0; if (DBGX) { try { const P = C.plan || {}, dd = p.d || {}; DBGX.last = { lv, job: p.job, plv: p.lv, aoe: r.aoe, rows: (r.rows || []).map(x => ({ name: x.name, el: x.el, dps: x.dps, raw: x.raw, rate: x.rate, tg: x.tg, tag: x.tag, extra: x.extra })), P: { cps: P.cps, beta: P.beta, spF: P.spF, cyc: P.cyc, wmagic: !!(P.W && P.W.magic), wname: P.W && (P.W.type || P.W.wtype || P.W.style), sk: (P.sk || []).map(x => ({ id: x.id, name: x.name, rate: x.rate, per: x.per, cast: x.cast, prio: x.prio })), auto: P.auto ? { rate: P.auto.rate, per: P.auto.per, chance: P.auto.chance } : null }, d: { matk: dd.matk, batk: dd.batk, watk: dd.watk, atkMul: dd.atkMul, skillMul: dd.skillMul, crit: dd.crit, aspdMul: dd.aspdMul, maxSp: dd.maxSp, spRegen: dd.spRegen, int: dd.int, str: dd.str, dex: dd.dex, vit: dd.vit, agi: dd.agi, luk: dd.luk, magic: dd.magic } }; } catch (e) { } } const raw = (r.rows || []).reduce((t, x) => t + (x.extra ? 0 : (x.raw || 0)), 0);
                return ctx.mode === 'single' ? raw : raw * (r.aoe || 1); }); } finally { NC.elementMod = em; DUMMY = null; } }); };
        let full = null, mem = null; const PK = FAST.memo && !ctx.exact && !Array.isArray(ctx.bar) && dmg.length > 1 ? JSON.stringify([ctx.job || '', p.job, ctx.mode, ctx.n, ctx.n2, ctx.mids, eq, wu, dmg.slice().sort(), keepAll.slice().sort(), (() => { const L = {}; for (const id in (p.skills || {})) if (p.skills[id] > 0) L[id] = p.skills[id]; return L; })(), p.base, p.lv]) : null, hit = PK && PR_M.get(PK);   /* เลเวลสกิล/สเตตัส/เลเวลตัวต้องอยู่ในคีย์: เดิมไม่มี → ตัวที่ถูกตัดตอนเลเวลต่ำ ถูกตัดตลอดแม้อัปเต็มแล้ว (บั๊กจาก v1.47.17) */
        if (hit) { const t = dmg.filter(id => hit.has(id)); if (t.length) { if (t.length < dmg.length) setBar(t); const r0 = run(keepAll); if (r0) { full = r0; mem = t; if (ctx.out) ctx.out.bar = t.slice(); } else setBar(barL); } }   /* ชุดสกิลที่เรียนเหมือนเดิม → ใช้ผลถอดสกิลอ่อนที่เคยคิดไว้ (ขั้นตัดสินสุดท้ายคิดใหม่เต็มเสมอ: ctx.exact) */
        if (!full) { full = run(keepAll); if (!full) return full; }
        /* แถบอัตโนมัติ: คนจริงไม่เอาสกิลที่ทำให้ดาเมจรวมตกขึ้นแถบ (เช่น สกิลทางผ่านที่อ่อน แย่งเวลาร่ายจากตัวแรง) → ลองถอดตัวคะแนนต่ำทีละตัว (อ่อนสุดก่อน) เก็บไว้ถ้าดาเมจรวมไม่ลด · หยุดที่ตัวแรกที่ถอดแล้วไม่ดีขึ้น */
        if (!mem && !Array.isArray(ctx.bar) && dmg.length > 1) { const sc = id => skScoreDef(id, lvOf(p, id)) || 1, topS = sc(dmg[0]), mean = a => a.reduce((t, x) => t + x, 0) / Math.max(1, a.length);
          let cur = dmg.slice(), bestR = full; const cand = cur.filter(id => !FORCE_BAR.includes(id) && id !== coreId() && sc(id) < topS * 0.6).sort((a, b) => sc(a) - sc(b));
          for (const id of cand) { if (cur.length < 2) break; const t = cur.filter(x => x !== id); setBar(t); const r = run(keepAll); if (r && mean(r) >= mean(bestR) * 1.0005) { cur = t; bestR = r; } else { setBar(cur); break; } }
          if (cur.length !== dmg.length) { full = bestR; if (ctx.out) ctx.out.bar = cur.slice(); } if (PK) { if (PR_M.size >= 4000) PR_M.delete(PR_M.keys().next().value); PR_M.set(PK, new Set(cur)); } }
        const F0 = full.slice(); const finish = () => { if (ckey && full.every(x => isFinite(x))) { if (EV_C.size >= 4000) EV_C.delete(EV_C.keys().next().value); EV_C.set(ckey, { r: full.slice(), out: ctx.out ? { bar: (ctx.out.bar || []).slice(), buffs: (ctx.out.buffs || []).slice() } : null }); } return full; };
        for (const b of BI || []) { if (!(b.u < 0.995)) continue; const off = run(keepAll.filter(x => x !== b.id)); if (!off) continue; for (let i = 0; i < full.length; i++) full[i] -= (1 - b.u) * Math.max(0, F0[i] - (off[i] || 0)); }
        return finish(); }
      catch (e) { DPS_ERR = (e && e.message) || String(e); return null; }
      finally { AOE_N = 0; DUMMY = null; C = svC; p.job = sv.job; p.lv = sv.lv; p.skills = sv.skills; p.base = sv.base; p.equip = sv.equip; p.wu = sv.wu; p.stats = sv.stats; p.hotbar = sv.hotbar; if (AS && sv.as) Object.assign(AS, sv.as); } };
    // 🔬 ตรวจ: ฮิตแรกของสกิลต่อมอนชนิดนี้ ตามสูตร (ผ่าน NC.heroHit ตัวจริง) · ใส่ sid / ไม่ใส่ sid (ต่างกัน = ตัวคูณจังหวะคลาสสิก RO_DMG) · v1.47.225
    const probe = (sid, sp, lv) => { try { const g = GM(), p = g && g.player, P = C.plan, s0 = P && (P.sk || []).concat(P.auto && P.auto.spells ? P.auto.spells : []).find(x => (x.id || x.sid) === sid); if (!p || !p.d || !s0 || !s0.o) return null; const e = fakeMon(sp, lv); if (!e) return null; const avg = o => { let t = 0, n = 30; for (let i = 0; i < n; i++) { const r = heroHitS(p.d, e, Object.assign({}, o)); t += r ? +r.dmg || 0 : 0; } return t / n; }; const o = s0.o(), o2 = Object.assign({}, o); delete o2.sid; return { a: avg(o), b: avg(o2), mul: o.mul, ro: (NC.RO_DMG && NC.RO_DMG[sid]) || 1 }; } catch (x) { return null; } };
    const monVs = (sp, lv, atk) => { try { const p = ensure(atk); if (!p) return null; return withStd(p, () => { if (!C.plan) C.plan = plan(p, atk); return vsMon(p, C.plan, atk, sp, lv); }); } catch (e) { return null; } };   // เทียบกับมอน/บอสตัวเดียว (ใช้ประเมินบอส)
    return { kindOf: kindOfP, monVs, probe, shapeOf, shapeTxt, R0: () => R0, std: withStd, trial, evalCtx, valveLift, get, wait, ver: () => ver, ready: () => C.done, plan: () => C.plan, reset: () => { C = { key: '', plan: null, mon: {}, map: {} }; OLD = null; } };
  })();
  // ===== วางแผนสกิล/สเตตัสด้วยการจำลอง (สูตรเกม) =====
  //   ลอง +1 ทีละตัว → เทียบค่าตามเป้าหมาย (เฉลี่ย % ต่อแมพ เท่าๆ กัน) · สกิลที่ล็อก = เฉลี่ยต่อแต้มรวมปูทาง (1 ชั้น) · สเตตัส = % ต่อแต้มที่จ่าย (เพดาน 40% + ค่าแต้มแพงขึ้นอยู่ในสูตรเกม)
  //   ทุกอย่างคิดจาก "สำเนา" (snap) ที่ถ่ายตอนกด ✨ · from = 'now' (ต่อจากที่อัปแล้ว) | 'zero' (สกิลของคลาสนั้นเป็น 0 แบบรีเซ็ต) · wsrc = 'starter' (อาวุธเริ่มต้นของเกม) | 'own' (ชิ้นที่มีจริง)
  // พักให้เบราว์เซอร์วาดจอทุก ~25ms + หยุดคิดได้ (⏹)
  let PL_STOP = false, PL_T = 0, PL_N = 0; const PL_MC = (() => { try { const c = new MessageChannel(); let q = []; c.port1.onmessage = () => { const f = q; q = []; f.forEach(r => r()); }; return () => new Promise(r => { q.push(r); c.port2.postMessage(0); }); } catch (e) { return null; } })();
  /* คิดครั้งละ ~50ms แล้วพักทางลัด (MessageChannel: ไม่โดนหน่วง 4ms/16ms และไม่โดนเบราว์เซอร์หน่วงตอนแท็บถูกบัง) · ทุก 4 ครั้งพักจริง 4ms ให้หน้าจอวาด/รับคลิก (หยุดคิดได้ ⏹) · ผลคำนวณเหมือนเดิมทุกตัวเลข */
  const plYield = async () => { if (PL_STOP) throw new Error('STOP'); if (performance.now() - PL_T > 50) { if (PL_MC && ++PL_N % 4) await PL_MC(); else await new Promise(r => setTimeout(r, 4)); PL_T = performance.now(); if (PL_STOP) throw new Error('STOP'); } };
  const etaTxt = (t0, f) => { if (!(f > 0.03)) return ''; const sec = (performance.now() - t0) / 1000 * (1 - f) / f; return ' · เหลือ ~' + (sec >= 90 ? Math.round(sec / 60) + ' นาที' : Math.max(1, Math.round(sec)) + ' วิ'); };
  const PL_MODES = { aoe: '👥 หมู่', single: '🎯 ตีเดี่ยว' };
  const aoeNOf = n => Math.max(2, Math.min(10, Math.round(+n || 3)));
  /* บิ้วฟาร์มของไกด์ดาราจักร: ฝูงเต็ม (10 ตัว) = ทุกสกิลโดนได้เต็มที่ตามโค้ด (ชิ่ง/กระโดดครบ · วงนับตามโอกาสจากการสุ่มตำแหน่งมอน) ไม่ต้องกรอก */
  const FARM_N = 10, gN = () => (guideOk() ? FARM_N : PD.aoeN);
  const normMode = m => PL_MODES[m] ? m : 'aoe';   // แผนเก่า (ตามแมพจริง / หมู่ 3/5) → หมู่ N
  const modeName = (m, n) => (m = normMode(m)) === 'aoe' ? '👥 หมู่ ' + aoeNOf(n) + ' ตัว' : PL_MODES[m];
  const PL_FROM = { now: 'ต่อจากที่อัปแล้ว', zero: 'ศูนย์ (รีเซ็ต)' }, PL_WSRC = { starter: 'เริ่มต้นของเกม', own: 'ของที่มีจริง' };
  const PL_UNIT = (m, v, n) => !(v > 0) ? '-' : (m === 'single' ? 'DPS ~' : 'DPS รวม ' + aoeNOf(n) + ' ตัว ~') + Math.round(v).toLocaleString();
  const SURV = ['body', 'mind'];   // ร่างกายแข็งแกร่ง (HP) / สมาธิแน่วแน่ (SP): ไม่เพิ่มดาเมจ → เลือกเมื่อตายบ่อย หรือไม่มีอะไรคุ้มกว่า
  const SK_MIN = 0.002;   // ต่ำกว่า +0.2%/แต้ม = ไม่คุ้ม → สกิลเอาตัวรอดแทน
  const WT_TH = { sword: 'ดาบ', gsword: 'ดาบใหญ่', spear: 'หอก', lance: 'หอกยาว', axe: 'ขวาน', gaxe: 'ขวานยักษ์', hammer: 'ค้อนยักษ์', mace: 'กระบอง', dagger: 'มีดคู่', katar: 'คาทาร์', bow: 'ธนู', xbow: 'หน้าไม้', staff: 'คทา', orb: 'ออร์บ', lantern: 'ตะเกียง', book: 'คัมภีร์', knuckle: 'สนับมือ', qstaff: 'ไม้พลอง', huuma: 'ดาวยักษ์', dsword: 'ดาบคู่', bell: 'กระดิ่งวิญญาณ', instrument: 'เครื่องดนตรี', whip: 'แส้', pistol: 'ปืนพกคู่', shotgun: 'ลูกซอง', scythe: 'เคียวใหญ่', sickle: 'เคียวคู่', puppet: 'ไม้เชิดหุ่น', wire: 'ด้ายเหล็ก', torch: 'คบเพลิง' };   // ชื่อประเภทอาวุธตามเกม (WT ใน weapons.js)
  const wtOf = id => (IT()[id] || {}).wtype || '';
  const gainOf = (v, b) => { if (!v || !b) return 0; let s = 0, n = 0; for (let i = 0; i < b.length; i++) { if (b[i] > 0) { s += (v[i] || 0) / b[i] - 1; n++; } else if ((v[i] || 0) > 0) { s += 1 + (v[i] || 0); n++; } else n++; } return n ? s / n : 0; };   // ฐาน 0 (ยังตีไม่ได้เลย) → อะไรที่ทำให้ตีได้ = คุ้มมาก
  const meanOf = v => { const a = (v || []).filter(x => x > 0); return a.length ? a.reduce((t, x) => t + x, 0) / a.length : 0; };
  const withJob = (p, job, fn) => { const j0 = p.job; try { if (job) p.job = job; return fn(); } finally { p.job = j0; } };
  const skillsOfJob = (p, job) => withJob(p, job, () => { try { return NC.jobSkills(p) || []; } catch (e) { return []; } });
  // สำเนาตัวละคร ณ ตอนนี้ · zero = สกิลของคลาส zeroJob กลับเป็นค่าเริ่ม (เลเวลฟรีของเกม)
  const makeSnap = (p, zeroJob) => { let skL = 0, stL = 0; try { skL = Math.max(0, NC.skillLeft(p) | 0); } catch (e) { } try { stL = Math.max(0, NC.statusLeft(p) | 0); } catch (e) { }
    const sn = { skills: JSON.parse(JSON.stringify(p.skills || {})), base: JSON.parse(JSON.stringify(p.base || {})), equip: JSON.parse(JSON.stringify(p.equip || {})), wu: JSON.parse(JSON.stringify(p.wu || {})), lv: +p.lv || 1, jobLv: +p.jobLv || 0, job: p.job, skLeft: skL, stLeft: stL, zero: zeroJob || null };
    if (zeroJob) for (const id of ((JOBS()[zeroJob] || {}).skills || [])) { const d = SKD()[id]; if (d) sn.skills[id] = (+d.free || 0); }
    /* คลาสในเส้นทางที่ยังไม่ถึง: เกมให้สกิลฟรี Lv1 ตั้งแต่เปลี่ยนคลาส (เช่น ลูกไฟ/หอกน้ำแข็ง) → จำลองให้เริ่มที่ Lv ฟรี ไม่ใช่ 0 (ไม่งั้นนับแต้มเกินไป 1 ต่อตัว) */
    try { const ch = PD ? planChain(PD) : []; for (const j of ch) for (const id of ((JOBS()[j] || {}).skills || [])) { const f = +((SKD()[id] || {}).free) || 0; if (f > 0 && !((sn.skills[id] | 0) >= f)) sn.skills[id] = f; } } catch (e) { }
    return sn; };
  const snapSig = sn => JSON.stringify([sn.skills, sn.base, sn.equip, sn.wu, sn.lv]);
  const liveSig = p => JSON.stringify([p.skills || {}, p.base || {}, p.equip || {}, p.wu || {}, +p.lv || 1]);
  const skLvS = (sn, add, id) => ((sn.skills || {})[id] | 0) + ((add || {})[id] || 0);
  /* เรียงแต้มทีละแต้มให้สกิลที่ต้องมีสกิลก่อน (req) ถูกลงหลังตัวก่อนหน้าเสมอ · ตัวที่ยังไม่ปลดล็อกจะเลื่อนไปหลังตัวที่ปลดให้ (คงลำดับเดิมเท่าที่ทำได้) */
  let REQ_MOVED = 0;
  const reqSort = (sn, seq, base) => { const D = SKD(), q = seq.slice(), out = [], lv = {};
    const L = id => skLvS(sn, base, id) + (lv[id] || 0);
    const ok = id => { const r = (D[id] || {}).req || []; if (!r.length) return true; const got = ([x, y]) => L(x) >= y || !q.includes(x); return D[id].reqAny ? r.some(got) : r.every(got); };   /* ตัวก่อนหน้าที่ไม่มีเหลือในลำดับนี้ = ได้มาจากช่วงก่อนแล้ว ไม่ต้องรอ */
    while (q.length) { let k = q.findIndex(ok); if (k < 0) k = 0; if (k > 0) REQ_MOVED++; const id = q.splice(k, 1)[0]; out.push(id); lv[id] = (lv[id] || 0) + 1; }
    return out; };
  // เลเวลที่ควรเป็น: ประมาณจากอัตรา Base เลเวลต่อ Job เลเวลที่ผ่านมา (Job ของคลาสก่อนหน้านับเต็ม) · LV_MAX ของเกม
  const lvMax = () => +((window.NC && NC.LV_MAX) || 99);
  const lvRate = p => { const ch = myChain(); let jobs = +p.jobLv || 0; for (const j of ch) if (j !== p.job) jobs += +((JOBS()[j] || {}).maxJob) || 50; return Math.max(0.5, Math.min(3, ((+p.lv || 1) - 1) / Math.max(1, jobs))); };
  const lvAfter = (p, jobs) => Math.min(lvMax(), Math.round((+p.lv || 1) + lvRate(p) * jobs));
  // โหมดคลาสนี้: กลางช่วง เลเวลตอนนี้ → ตอนจบคลาสนี้ (Job เต็ม)
  const classLv = p => { const end = lvAfter(p, Math.max(0, (+((JOBS()[p.job] || {}).maxJob) || 50) - (+p.jobLv || 0))); return { now: +p.lv || 1, end, lv: Math.round(((+p.lv || 1) + end) / 2) }; };
  const planMids = p => [classLv(p).lv];
  // สำเนาที่เลเวล lv: แต้มสเตตัสเพิ่มตามเลเวลที่ขึ้น (NC.statusPointsAt)
  const snapAt = (sn, lv) => { const pa = L => { try { return NC.statusPointsAt ? +NC.statusPointsAt(L) || 0 : 0; } catch (e) { return 0; } }; return lv > sn.lv ? Object.assign({}, sn, { lv, stLeft: (sn.stLeft || 0) + Math.max(0, pa(lv) - pa(sn.lv)) }) : sn; };
  // ประเภทอาวุธที่อาชีพนี้ใช้ได้ (ไม่ดูเลเวล) → { wt: [id] }
  const wieldTypes = (p, job) => { const by = {}; withJob(p, job, () => { const lv0 = p.lv; try { p.lv = 999; for (const id of Object.keys(IT())) { const it = IT()[id]; if (it.slot !== 'weapon' || !it.wtype || it.gacha || it.bossGear) continue; let ok = false; try { ok = NC.canWield ? NC.canWield(p, id) !== false : true; } catch (e) { } if (ok) (by[it.wtype] = by[it.wtype] || []).push(id); } } finally { p.lv = lv0; } }); return by; };
  // อาวุธเริ่มต้นของเกม (NC.STARTER_WEAPONS) ต่อประเภท · ไม่มี → ชิ้นธรรมดาเลเวลสูงสุดที่ไม่เกินเรา
  const baseWeapons = (p, job) => { const lv = +p.lv || 1, by = wieldTypes(p, job), rk = { common: 0, rare: 1, epic: 2, legend: 3 }, out = [], SW = (window.NC && NC.STARTER_WEAPONS) || {};
    for (const wt in by) { if (SW[wt] && IT()[SW[wt]]) { out.push({ wt, id: SW[wt], w: SW[wt], label: itName(SW[wt]) + ' (เริ่มต้น)' }); continue; }
      const L = by[wt].map(id => ({ id, r: (IT()[id].lvReq || 1), q: rk[IT()[id].rarity] != null ? rk[IT()[id].rarity] : 4 })); const ok = L.filter(x => x.r <= lv).sort((a, b) => a.q - b.q || b.r - a.r); const id = (ok[0] || L.sort((a, b) => a.r - b.r)[0]).id; out.push({ wt, id, w: id, label: itName(id) }); }
    return out; };
  // ชื่ออาวุธที่แนะนำของประเภทนั้น ณ เลเวลหนึ่ง: โบนัสสกิล (stats.skill) สูงสุดที่ใส่ได้ → หายากน้อยสุดก่อน → ดาเมจอาวุธสูงสุด · ไม่เอาของกาชา/บอส (ค่าดาเมจอาวุธไม่เข้าสกิล จึงดูโบนัสสกิลเป็นหลัก)
  const wpnPick = (wt, lv) => { const I = IT(), rk = { common: 0, rare: 1, epic: 2, legend: 3 }; let best = null; const cnt = {}; for (const id of Object.keys(I)) { const it = I[id]; if (it.slot === 'weapon' && it.wtype === wt && it.wc && !it.gacha && !it.bossGear) { const v = (it.stats || {}).skill || 0; cnt[v] = (cnt[v] || 0) + 1; } }
    const std = +Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || 0;   // โบนัสสกิลมาตรฐานของชนิดนี้ (ชิ้นพิเศษที่โบนัสสูงกว่า เช่น ของอีเวนต์/เควสต์ ไม่แนะนำเพราะไม่รู้ว่าหามาได้ไหม)
    for (const id of Object.keys(I)) { const it = I[id]; if (it.slot !== 'weapon' || it.wtype !== wt || !it.wc || it.gacha || it.bossGear || ((it.stats || {}).skill || 0) !== std || (it.lvReq || 1) > lv) continue;
      const k = [-((it.stats || {}).skill || 0), rk[it.rarity] != null ? rk[it.rarity] : 4, -((it.dmg || [0, 0])[0] + (it.dmg || [0, 0])[1])]; if (!best || k[0] < best.k[0] || (k[0] === best.k[0] && (k[1] < best.k[1] || (k[1] === best.k[1] && k[2] < best.k[2])))) best = { id, k, sk: (it.stats || {}).skill || 0, lv: it.lvReq || 1 }; }
    return best; };
  const wpnTip = (wt, lo, hi) => { if (!wt || !(window.NC && NC.ITEMS)) return ''; const a = wpnPick(wt, Math.max(1, lo || 1)), b = wpnPick(wt, Math.max(lo || 1, hi || lo || 1)); if (!a) return '';
    const f = x => itName(x.id) + ' Lv' + x.lv + ' (+' + Math.round(x.sk * 100) + '% สกิล)'; return f(a) + (b && b.id !== a.id ? ' → เมื่อใส่ได้: ' + f(b) : ''); };
  // บันไดอาวุธทั้งสาย: ชิ้นแนะนำที่ใส่ได้ตามเลเวล (ตัดชิ้นซ้ำ) · แสดงในหน้าลำดับอัปของแต่ละคลาส
  const wpnLadder = (wt, lo, hi) => { if (!wt || !(window.NC && NC.ITEMS)) return []; lo = Math.max(1, Math.round(lo || 1)); hi = Math.max(lo, Math.round(hi || 99)); const out = [], seen = new Set();
    for (const lv of [lo, Math.round((lo + hi) / 2), hi]) { const b = wpnPick(wt, lv); if (b && !seen.has(b.id)) { seen.add(b.id); out.push(b); } } return out; };
  // ช่วงเลเวลฐานโดยประมาณของแต่ละคลาส (ใช้เมื่อยังไม่มีเฟสที่คำนวณ): จอมเวทดาราจักรเริ่มได้ที่ Lv80 (กฎเกม) ส่วนที่เหลือประมาณ
  const JOB_LV_GUESS = { traveler: [1, 12], mage: [10, 50], archmage: [40, 79], astral: [80, 99] };
  // อาวุธที่มีจริง (ที่ใส่อยู่ · กระเป๋า · คลัง) ที่อาชีพนี้ใช้ได้ → ชิ้นที่แรงสุดของแต่ละประเภท (วัดด้วยเป้าหมายเดียวกัน)
  const ownWeapons = async (p, job, ctx0) => { const G = GR(), by = wieldTypes(p, job), types = new Set(Object.keys(by)), C3 = [];
    const cw = (ctx0.snap.equip || {}).weapon; if (cw && types.has(wtOf(cw))) C3.push({ id: cw, u: (ctx0.snap.wu || {}).weapon, where: 'ใส่อยู่' });
    try { for (const c of G.bag(p)) if ((IT()[c.id] || {}).slot === 'weapon' && types.has(wtOf(c.id)) && c.u !== (ctx0.snap.wu || {}).weapon) C3.push({ id: c.id, u: c.u, where: 'กระเป๋า' }); } catch (e) { }
    try { for (const c of G.store(p)) if ((IT()[c.id] || {}).slot === 'weapon' && types.has(wtOf(c.id))) C3.push({ id: c.id, u: c.u, where: 'คลัง' }); } catch (e) { }
    const best = {}; for (const c of C3) { await plYield(); const v = meanOf(DPS.evalCtx(p, Object.assign({}, ctx0, { weapon: { id: c.id, u: c.u } }), {})); const wt = wtOf(c.id); if (!best[wt] || v > best[wt].v) best[wt] = Object.assign({ v }, c); }
    return Object.keys(best).map(wt => { const c = best[wt]; return { wt, id: c.id, w: { id: c.id, u: c.u }, label: itName(c.id) + ' (' + c.where + ')' }; }); };
  // สกิลที่ดีที่สุดต่อ 1 แต้ม · only = คิดใหม่เฉพาะตัวในชุดนี้ (ที่เหลือใช้ค่าเดิม prev)
  const skBest = async (p, ctx, add, base, only, prev, allow) => { add = add || {}; const D = SKD(), sn = ctx.snap || { skills: p.skills }, lvA = id => skLvS(sn, add, id);
    base = base || DPS.evalCtx(p, ctx, add); if (!base) return null;
    const reqOk = id => { const r = (D[id] || {}).req || []; if (!r.length) return true; return D[id].reqAny ? r.some(([q, l]) => lvA(q) >= l) : r.every(([q, l]) => lvA(q) >= l); };
    const ids = skillsOfJob(p, ctx.job).filter(id => D[id] && lvA(id) < (D[id].max || 10) && !SURV.includes(id) && (!allow || allow(id))), out = [], old = {}; for (const c of prev || []) old[c.res ? 'res:' + c.res : c.ms ? 'ms:' + c.id : c.for || c.id] = c;
    for (const id of ids) {
      if (only && !only.has(id) && old[id]) { const o = old[id]; if (reqOk(o.id) && lvA(o.id) < (D[o.id].max || 10)) { out.push(o); continue; } }
      await plYield();
      if (reqOk(id)) { const a = Object.assign({}, add); a[id] = (a[id] || 0) + 1; const g = gainOf(DPS.evalCtx(p, ctx, a), base); out.push({ id, gain: g, per: g, n: 1 }); continue; }
      if (D[id].reqAny) continue; const need = (D[id].req || []).filter(([q, l]) => lvA(q) < l); if (!need.every(([q]) => ids.includes(q) && reqOk(q))) continue;
      const a = Object.assign({}, add); let pts = 1; for (const [q, l] of need) { pts += l - lvA(q); a[q] = (a[q] || 0) + (l - lvA(q)); } a[id] = (a[id] || 0) + 1;
      const g = gainOf(DPS.evalCtx(p, ctx, a), base); out.push({ id: need[0][0], for: id, gain: g, per: g / pts, n: pts }); }
    // เติมสายให้ถึงขั้นเรโซแนนซ์ถัดไป (เป็นตัวเลือกหนึ่ง ไม่บังคับ): ลงสกิลในสายนั้น/สายแม่ที่คุ้มสุดทีละแต้มจนถึงขั้น → เฉลี่ยต่อแต้ม · ข้อมูลสาย/ขั้นจากเกม (NC.lineInfo, RES_STEPS)
    const LI = lineAt(p, ctx, add), single = {}; for (const c of out) if (!c.for) single[c.id] = c.gain;
    if (LI && LI.lineRes && NC.RES_STEPS) for (const key in LI.lineRes) { const n0 = +LI.lineRes[key] || 0, [lj, ll] = key.split(':');
      if (only && old['res:' + key] && !only.has('res:' + key)) { const o = old['res:' + key]; if (o.resTo > n0 && ids.includes(o.id)) { out.push(o); continue; } }
      let cap = 0; try { cap = NC.lineResCap(p, lj, ll); } catch (e) { } const to = NC.RES_STEPS.find(x => n0 < x && (!cap || x <= cap)); if (!to || to - n0 > 20) continue;
      const par = (((JOBS()[lj] || {}).lines || []).find(L => L.id === ll) || {}).parent, keys = new Set([key]); if (par) keys.add(((JOBS()[lj] || {}).from || '') + ':' + par);
      for (const L of Object.keys(JOBS())) for (const X of (JOBS()[L].lines || [])) if (X.parent === ll && JOBS()[L].from === lj) keys.add(L + ':' + X.id);
      const pool = ids.filter(id => { let j = ''; try { j = NC.skillJob(id); } catch (e) { } return keys.has(j + ':' + D[id].line); }); if (!pool.length) continue;
      const a = Object.assign({}, add); let first = null, pts = 0, ok = false;
      for (let k = 0; k < 25; k++) { const reqA = id => { const r = D[id].req || []; const lv2 = q => skLvS(sn, a, q); return !r.length || (D[id].reqAny ? r.some(([q, l]) => lv2(q) >= l) : r.every(([q, l]) => lv2(q) >= l)); };
        const pick = pool.filter(id => skLvS(sn, a, id) < (D[id].max || 10) && reqA(id)).sort((x, y) => (single[y] || 0) - (single[x] || 0))[0]; if (!pick) break;
        a[pick] = (a[pick] || 0) + 1; pts++; if (!first) first = pick; const L2 = lineAt(p, ctx, a); if (L2 && (+L2.lineRes[key] || 0) >= to) { ok = true; break; } }
      if (!ok || !first) continue; await plYield(); const g = gainOf(DPS.evalCtx(p, ctx, a), base); out.push({ id: first, res: key, resTo: to, gain: g, per: g / pts, n: pts }); }
    // ดันถึงเลเวลโบนัสถัดไป (S.grow "Lv5 … · Lv10 …" ของเกม): คิดผลทั้งก้อน หารต่อแต้ม (เป็นตัวเลือกหนึ่ง ไม่บังคับ) · ระหว่างรอบเร็ว (only) ใช้ค่าเดิม
    for (const id of ids) { const M = msOf(id), lv0 = lvA(id), m = M.find(x => x.lv > lv0 + 1 && x.lv - lv0 <= 5); if (!m || !reqOk(id)) continue;
      if (only && old['ms:' + id] && old['ms:' + id].ms === m.lv) { out.push(old['ms:' + id]); continue; } if (only) continue;
      await plYield(); const a = Object.assign({}, add); a[id] = (a[id] || 0) + (m.lv - lv0); const g = gainOf(DPS.evalCtx(p, ctx, a), base), pts = m.lv - lv0; out.push({ id, ms: m.lv, msT: m.t, gain: g, per: g / pts, n: pts }); }
    out.sort((x, y) => y.per - x.per); return { base, list: out }; };
  // เลเวลโบนัสของสกิล (ข้อความ grow ของเกม เช่น "Lv5 ศัตรูข้างในแข็ง · Lv10 …")
  const MSC = {}; const msOf = id => { if (MSC[id]) return MSC[id]; const S = SKD()[id] || {}; let t = ''; try { t = typeof S.grow === 'function' ? String(S.grow(10)) : String(S.grow || ''); } catch (e) { }
    const out = []; for (const m of t.matchAll(/Lv\s?(\d+)\s*([^·]+)/g)) { const lv = +m[1]; if (lv > 1 && lv <= ((S.max || 10))) out.push({ lv, t: m[2].trim() }); } out.sort((a, b) => a.lv - b.lv); return (MSC[id] = out); };
  // เรโซแนนซ์ของตัวละคร (สำเนา + แต้มที่บวก) ด้วยสูตรเกม → { lineRes, lineTier, lineLv } คีย์ 'อาชีพ:สาย'
  const lineAt = (p, ctx, add) => { const sv = { skills: p.skills, job: p.job }, sn = (ctx && ctx.snap) || {}; try { if (ctx && ctx.job) p.job = ctx.job; p.skills = Object.assign({}, sn.skills || sv.skills || {}); for (const id in add || {}) p.skills[id] = (p.skills[id] | 0) + add[id]; return NC.lineInfo ? NC.lineInfo(p) : null; } catch (e) { return null; } finally { p.skills = sv.skills; p.job = sv.job; } };
  const ROMN = ['', 'I', 'II', 'III', 'IV'];
  const lineName = key => { const [j, l] = String(key).split(':'), L = ((JOBS()[j] || {}).lines || []).find(x => x.id === l); return L ? L.name : l; };
  const resBars = LI => { if (!LI || !LI.lineRes) return '<span style="font-size:13px;color:#9aa3d1">-</span>'; const top = (NC.RES_STEPS || [15, 30, 45]).slice(-1)[0] || 45, COL = ['#5b6386', '#4fb3ff', '#3ecf8e', '#ffd873'];
    const ks = Object.keys(LI.lineRes).filter(k => LI.lineRes[k] > 0).sort((a, b) => LI.lineRes[b] - LI.lineRes[a]); if (!ks.length) return '<span style="font-size:13px;color:#9aa3d1">-</span>';
    return ks.map(k => { const n = LI.lineRes[k], t = LI.lineTier[k] || 0; return '<div style="display:flex;align-items:center;gap:7px;margin:2px 0;font-size:13px"><span style="flex:none;width:74px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + lineName(k) + '</span>' +
      '<span style="flex:1;height:8px;border-radius:4px;background:#2a2f4f;overflow:hidden"><i style="display:block;height:100%;width:' + Math.min(100, n / top * 100).toFixed(1) + '%;background:' + COL[Math.min(3, t)] + '"></i></span><b style="flex:none;width:24px;text-align:right">' + n + '</b>' +
      '<span style="flex:none;width:88px;font-size:12px;color:' + (t ? COL[Math.min(3, t)] : '#6b748c') + '">' + (t ? 'ขั้น ' + (ROMN[t] || t) + ' +' + ((NC.RES_DMG || [])[t] || 0) + '%' : '') + '</span></div>'; }).join(''); };
  const resTxt = LI => { if (!LI || !LI.lineRes) return ''; return Object.keys(LI.lineRes).filter(k => LI.lineRes[k] > 0).sort((a, b) => LI.lineRes[b] - LI.lineRes[a]).map(k => lineName(k) + ' ' + LI.lineRes[k] + (LI.lineTier[k] ? ' (ขั้น ' + (ROMN[LI.lineTier[k]] || LI.lineTier[k]) + ' +' + ((NC.RES_DMG || [])[LI.lineTier[k]] || 0) + '%)' : '')).join(' · '); };
  const survPick = (p, add, job, forceBody, sn) => { add = add || {}; sn = sn || { skills: p.skills }; const D = SKD(), ids = skillsOfJob(p, job), lvA = id => skLvS(sn, add, id);
    const ok = id => ids.includes(id) && D[id] && lvA(id) < (D[id].max || 10); if (forceBody && ok('body')) return 'body'; return SURV.filter(ok).sort((a, b) => lvA(a) - lvA(b))[0] || null; };
  const skWhy = c => c.ms ? 'ดันถึง Lv' + c.ms + ' (โบนัส: ' + c.msT + ') · เฉลี่ย +' + (c.per * 100).toFixed(1) + '%/แต้ม' : c.res ? 'เติมสาย' + lineName(c.res) + ' ถึงเรโซแนนซ์ ' + c.resTo + ' · เฉลี่ย +' + (c.per * 100).toFixed(1) + '%/แต้ม' : c.for ? 'ปูทาง ' + skName(c.for) + ' · เฉลี่ย +' + (c.per * 100).toFixed(1) + '%/แต้ม' : '+' + (c.gain * 100).toFixed(1) + '%';
  // โหมด "ที่เหลือ · อัตโนมัติ": แมพฟาร์มตอนนี้ + เป้าหมายที่เลือกในแผน · ตาย ≥ 2 ใน 1 ชม. → HP ก่อน
  const skAuto = async p => { if (!p) return null; const mode = normMode(cfg.plan && cfg.plan.mode), n = aoeNOf(cfg.plan && cfg.plan.aoeN);
    const hr = (S.deaths || []).filter(t => Date.now() - t < 3600e3).length; if (hr >= 2) { const b = survPick(p, null, null, true); if (b === 'body') return { id: b, why: 'ตาย ' + hr + ' ครั้งใน 1 ชม. → เพิ่ม HP' }; }
    const B = await skBest(p, { mids: [+p.lv || 1], mode, n }); if (!B) return null; const c = B.list[0];
    if (!c || c.per < SK_MIN) { const sv = survPick(p); return sv ? { id: sv, why: 'สกิลอื่นเพิ่มไม่ถึง 0.2% → สกิลเอาตัวรอด' } : null; }
    return { id: c.id, why: skWhy(c) + ' (' + modeName(mode, n) + ')' }; };
  // ลงแต้มตามลำดับในแผน → add
  const allocOrder = (sn, order, pts, add) => { const D = SKD(), lvA = id => skLvS(sn, add, id); let used = 0;
    for (const e of order || []) { if (e.id === '_save') break; const max = (D[e.id] || {}).max || 10, to = Math.min(e.to || max, max); while (used < pts && lvA(e.id) < to) { add[e.id] = (add[e.id] || 0) + 1; used++; } if (used >= pts) break; } return used; };
  /* เปลี่ยนจากนักเดินทางเป็นคลาส 1: เกมล้างสกิลนักเดินทางเฉพาะตัว (ฟาดเต็มแรง/พุ่งใบไม้) แต่สกิลทั่วไปที่คลาสมีเหมือนกัน (ชำนาญอาวุธ/ร่างกายแข็งแกร่ง/สมาธิแน่วแน่) อยู่ต่อและยังกินแต้ม (changeJob: keep · skillLeft นับทั้งสายสกิลของคลาส) → ไม่ได้คืน */
  const carryOf = sn => { const r = { add: {}, n: 0 }; try { if (!sn || ((JOBS()[sn.job] || {}).tier | 0) !== 0 || !PD) return r; const c1 = planChain(PD)[0]; if (!c1 || ((JOBS()[c1] || {}).tier | 0) !== 1) return r; const sh = ((JOBS()[sn.job] || {}).skills || []).filter(id => ((JOBS()[c1] || {}).skills || []).includes(id) && SKD()[id]), tr = {}; allocOrder(sn, (PD.order || {})[sn.job] || [], sn.skLeft || 0, tr);
      for (const id of sh) { const f = +(SKD()[id].free) || 0, cur = Math.max(sn.skills[id] | 0, f), add = tr[id] || 0; if (add) r.add[id] = add; r.n += Math.max(0, cur + add - f); } } catch (e) { } return r; };
  const carryNowN = (p, c1) => { let n = 0; try { if (((JOBS()[p.job] || {}).tier | 0) === 0 && ((JOBS()[c1] || {}).tier | 0) === 1) for (const id of ((JOBS()[p.job] || {}).skills || [])) if (((JOBS()[c1] || {}).skills || []).includes(id) && SKD()[id]) n += Math.max(0, ((p.skills || {})[id] | 0) - (+(SKD()[id].free) || 0)); } catch (e) { } return n; };
  const jobPts = (sn, job) => { if (job === sn.job && !sn.zero) return Math.max(0, ((JOBS()[job] || {}).maxJob || 50) - (sn.jobLv || 0)) + (sn.skLeft || 0); let t = 0; try { if (planChain(PD)[0] === job) t = carryOf(sn).n; } catch (e) { } let cr = 0; try { if (PD && planChain(PD).includes(job)) cr = +(priorAdd(sn, PD, job).carry) || 0; } catch (e) { } return Math.max(0, ptsOfJob(job) - t) + cr; };   /* + แต้มที่คลาสก่อนหน้า 💾 เก็บไว้ (เกมนับแต้มเป็นกองเดียวทั้งสาย) */   /* คลาสที่ยังไม่ถึง: สูตรเกม NC.skillPoints = (maxJob−1) ต่อคลาส + 9 แต้มนักเดินทางที่คืนให้คลาส 1 (เดิมนับ maxJob เต็ม → เกิน 1 / ขาด 8) */
  // แต้มของคลาสก่อนหน้า (ยังไม่ครบ) ตามแผนที่ตั้งไว้ → เป็นฐานของคลาสถัดไป
  const priorAdd = (sn, pl, job) => { const ch = planChain(pl), mine = myChain(), add = {}, i = ch.indexOf(job); if (i < 0) return { add }; if (i >= 0) Object.assign(add, carryOf(sn).add);
    let carry = 0; for (let k = 0; k < i; k++) { const j = ch[k]; if (mine.includes(j) && j !== sn.job) continue; const o = (pl.order || {})[j] || []; if (!o.length) return { err: 'วางแผนสกิลของ ' + jobName(j) + ' ก่อน (กด ✨ ในแท็บนั้นแล้วเลือกแผน)' }; const P = jobPts(sn, j), used = allocOrder(sn, o, P, add); carry = o.some(e => e.id === '_save') ? Math.max(0, P - used) : 0; }
    return { add, carry }; };
  const statBudget = sn => sn.stLeft || 0;   // เลเวลเป้าคิดรวมใน snapAt แล้ว
  // ✨ แผนเดียว: สกิลจนครบแต้ม (lazy: คิดใหม่ 6 อันดับแรก · ทั้งหมดทุก 6 แต้ม) → สเตตัส
  const planOne = async (p, ctx, pre, nSk, onStep) => { const sn = ctx.snap, add = Object.assign({}, pre), seq = []; let prev = null;
    for (let i = 0; i < nSk; i++) { const only = prev && i % 6 ? new Set(prev.slice(0, 6).map(c => c.res ? 'res:' + c.res : c.for || c.id).concat(prev.filter(c => c.for).map(c => c.for))) : null;
      const B = await skBest(p, ctx, add, null, only, prev); if (!B) return { err: 'คำนวณไม่ได้ (แมพยังไม่มีข้อมูลมอน)' }; prev = B.list;
      let c = B.list.find(x => (x.n || 1) <= nSk - i); if (!c || c.per < SK_MIN) { const sv = survPick(p, add, ctx.job, false, sn); if (!sv) break; c = { id: sv }; }   /* ก้อนที่ต้องใช้แต้มเกินที่เหลือ (เติมสายให้ถึงขั้น/ดันเลเวลโบนัส/ปูทาง) ข้าม: ไม่ลงครึ่งทางแล้วแต้มหมด */
      add[c.id] = (add[c.id] || 0) + 1; seq.push(c.id); onStep && onStep(i + 1, nSk); }
    seq.splice(0, seq.length, ...reqSort(sn, seq, pre)); const order = [], cur = {}; for (const id of seq) { cur[id] = (cur[id] != null ? cur[id] : skLvS(sn, pre, id)) + 1; const L = order[order.length - 1]; if (L && L.id === id) L.to = cur[id]; else order.push({ id, to: cur[id] }); }
    const S2 = await planStats(p, ctx, add); return { order, seq, stats: S2.stats, st: S2.st, add, fin: S2.fin, lines: lineAt(p, ctx, add) }; };
  // สเตตัส: งบ = แต้มเหลือ + 10 เลเวลถัดไป · ทีละแต้ม % ต่อค่าแต้ม → อัตราส่วน (น้ำหนัก = ค่าสุดท้าย/ค่าต่ำสุด ปัด 0.5)
  const planStats = async (p, ctx, add) => { const sn = ctx.snap; let bud = statBudget(sn); const st = {}, bs = k => ((sn.base || {})[k] | 0) + (st[k] || 0); let cur0 = DPS.evalCtx(p, ctx, add, st);
    for (let i = 0; i < 300 && bud > 0 && cur0; i++) { let best = null;
      for (const k of STATS) { const c = statCostOf(bs(k) || 1); if (c > bud || bs(k) >= statMax()) continue; await plYield(); const a = Object.assign({}, st); a[k] = (a[k] || 0) + 1; const v = DPS.evalCtx(p, ctx, add, a), per = gainOf(v, cur0) / c; if (!best || per > best.per) best = { k, per, c, v }; }
      await plYield(); if (!best || !(best.per > 0)) break; st[best.k] = (st[best.k] || 0) + 1; bud -= best.c; cur0 = best.v; }
    const fin = STATS.filter(k => st[k] > 0).map(k => ({ k, v: bs(k) })), mn = Math.min(...fin.map(x => x.v)) || 1;
    return { st, fin: cur0, stats: fin.sort((a, b) => b.v - a.v).map(x => ({ k: x.k, w: Math.round(x.v / mn * 2) / 2, to: statMax() })) }; };
  // คลาสที่ดาเมจหลักมาจากหุ่น/สัตว์/กับดัก (ระบบจำลองยังไม่นับ) → เตือน
  const pupLine = job => { for (let j = job, i = 0; j && i < 4; j = (JOBS()[j] || {}).from, i++) if (j === 'puppeteer') return true; return false; };   // สายนักเชิดหุ่น: หุ่นรบคิดแล้ว
  const summonWarn = (p, job) => { if (pupLine(job)) return false; const ids = ((JOBS()[job] || {}).skills || []); const n = ids.filter(id => { const d = SKD()[id] || {}; let t = d.name || ''; try { t += typeof d.desc === 'function' ? d.desc(1, 100) : (d.desc || ''); } catch (e) { } return /หุ่น|สัตว์|เหยี่ยว|กับดัก|อัญเชิญ|ภูต|เรียก/.test(t); }).length; return n >= 2; };
  // ✨ ทั้งชุด: ทุกประเภทอาวุธ × เป้าหมายที่เลือก → ตารางเทียบ (100 = ดีที่สุด) · opt = { from, wsrc }
  const planRun = async (pl, job, mode, onStep, opt) => { opt = opt || {}; mode = normMode(mode); const n = aoeNOf(opt.n), g = GM(), p = g && g.player; if (!p) return { err: 'ยังไม่เข้าเกม' };
    const mids = planMids(p); if (!mids.length) return { err: 'ยังไม่มีแมพฟาร์ม (เลือกแมพก่อน)' };
    const from = opt.from === 'zero' ? 'zero' : 'now', wsrc = opt.wsrc === 'own' ? 'own' : 'starter', sn = snapAt(makeSnap(p, from === 'zero' ? job : null), mids[0]), sig0 = liveSig(p);
    const pr = priorAdd(sn, pl, job); if (pr.err) return { err: pr.err }; const nSk = jobPts(sn, job), jobX = job !== p.job ? job : null;
    const ctx0 = { mids, mode, n, job: jobX, snap: sn };
    let W = wsrc === 'own' ? await ownWeapons(p, job, ctx0) : baseWeapons(p, job);
    if (!W.length) { if (wsrc === 'own') return { err: 'ไม่มีอาวุธที่อาชีพนี้ใช้ได้ในตัว/กระเป๋า/คลัง' }; const cw = (sn.equip || {}).weapon; W = [{ wt: wtOf(cw) || 'ปัจจุบัน', id: cw || null, w: null, label: itName(cw) }]; }
    const ref = DPS.evalCtx(p, { mids, mode, n, snap: snapAt(makeSnap(p), mids[0]) }, {}); if (!ref || !ref.some(x => x > 0)) return { err: 'คำนวณไม่ได้ (แมพยังไม่มีข้อมูลมอน)' };
    const res = [], t0 = performance.now(); for (let w = 0; w < W.length; w++) { const ctx = Object.assign({}, ctx0, { weapon: W[w].w });
      const r = await planOne(p, ctx, pr.add, nSk, (i, n) => onStep && onStep((WT_TH[W[w].wt] || W[w].wt) + ' (' + (w + 1) + '/' + W.length + ') · สกิล ' + i + '/' + n + etaTxt(t0, (w + i / Math.max(1, n) * 0.85) / W.length))); if (r.err) return r;
      res.push(Object.assign({ wt: W[w].wt, wid: W[w].id, w: W[w].w, label: W[w].label, val: gainOf(r.fin, ref) + 1, abs: meanOf(r.fin) }, r)); }
    const top = Math.max(...res.map(r => r.val)) || 1; res.forEach(r => r.score = Math.round(r.val / top * 100)); res.sort((a, b) => b.val - a.val);
    return { job, mode, n, from, wsrc, mids, lvInfo: classLv(p), res, rough: job !== p.job, warn: summonWarn(p, job), cur: wtOf((sn.equip || {}).weapon), changed: liveSig(p) !== sig0, t: Date.now() }; };
  // ===== ✨ ทั้งเส้นทาง: เป้าหมายปลายทางก่อน แล้วแบ่งกลับเป็นลำดับรายคลาส =====
  //   A) จำลองเป็นคลาสปลายทาง: ลงแต้มทีละแต้มกับทุกสกิลของทุกคลาสในเส้นทาง (เงื่อนไข: สกิลคลาส k ใช้แต้มได้เฉพาะช่วงคลาส k เป็นต้นไป)
  //   B) ช่วงแต่ละคลาส: ลงตามลำดับที่เลือกใน A (เฉพาะสกิลที่เรียนได้ในช่วงนั้น) · แต้มเหลือ → ลงตัวที่ดีที่สุดตอนนั้นถ้า ≥ เกณฑ์ %/แต้ม ไม่งั้นเก็บไว้คลาสถัดไป (💾)
  const pathFinal = pl => { const ch = planChain(pl), last = ch[ch.length - 1]; return { ch, last, done: !!last && !kidsOf(last).length }; };
  // แมพของเลเวล lv: มอนเลเวลกลางในช่วง lv−3 ถึง lv+15 ใกล้ lv+3 ก่อน · ไม่เอาเหมือง/ดันเจี้ยน
  const planMidsAt = (lv, k) => { const C2 = []; for (const id of Object.keys((window.NC && NC.MAPS) || {})) { const M = NC.MAPS[id], r = mapLvRange(id); if (!r || id === cfg.campMap || id === 'camp' || M.mineLv || M.dungeon) continue; const mid = (r[0] + r[1]) / 2; if (mid < lv - 3 || mid > lv + 15) continue; C2.push({ id, d: Math.abs(mid - (lv + 3)) }); }
    C2.sort((a, b) => a.d - b.d); return C2.slice(0, k || 3).map(x => x.id); };
  // 📖 ไกด์เส้นทาง: ช่วงต่างๆ ตามเลเวลที่ประมาณ · จุดรีเซ็ตฟรี (ก่อน Lv40) ถ้าแบบฟาร์มไวช่วงต้นแรงกว่าแผนปลายทาง ≥ 3% · เลื่อนขั้น (คลาส 3 รอ Base Lv ของเกม) · อาวุธ · แมพตามเลเวลมอน
  const buildGuide = async (p, PF, ci, sn, B0, mode, n, onStep) => { const segs = PF.ch.slice(ci), C3 = +NC.CLASS3_BASE_LV || 80, mj = j => +((JOBS()[j] || {}).maxJob) || 50, cur = p.job, lv0 = +p.lv || 1;
    const jobsEnd = []; let cum = 0; segs.forEach((j, k) => { cum += k === 0 ? Math.max(0, mj(j) - (+p.jobLv || 0)) : mj(j); jobsEnd.push(cum); });
    const lvEnd = []; let wait = 0; segs.forEach((j, k) => { let L = lvAfter(p, jobsEnd[k]) + wait; const nx = segs[k + 1]; if (nx && ((JOBS()[nx] || {}).tier | 0) >= 3 && L < C3) { wait += C3 - L; } lvEnd.push(Math.min(lvMax(), L)); });
    const maps = (a, b) => { const m = planMidsAt(Math.round((a + b) / 2), 2); return m.length ? m.map(x => mapNameOf(x) || x).join(', ') : '-'; };
    let free = false; try { free = !!(NC.skillResetCoinPrice && +NC.skillResetCoinPrice(p) === 0); } catch (e) { }
    let reset = null; const rLv = 39;
    if (free && lv0 < rLv - 2) { const jobsR = Math.max(1, Math.round((rLv - lv0) / lvRate(p))), pts = Math.min(jobsEnd[0], jobsR) + (sn.skLeft || 0), lvM = Math.round((lv0 + rLv) / 2), snM = snapAt(sn, lvM);
      const ctxM = { mids: [lvM], mode, n, snap: snM, weapon: (baseWeapons(p, cur).find(x => x.wt === (B0.wseg || {})[cur]) || {}).w || null };
      const F = await planOne(p, ctxM, {}, pts, (i, k) => onStep && onStep('ไกด์ · แบบฟาร์มไวช่วงต้น ' + i + '/' + k)); if (!F.err) {
        const aP = {}; allocOrder(snM, (B0.orders[cur] || []).filter(e => e.id !== '_save'), pts, aP); const g = gainOf(DPS.evalCtx(p, ctxM, F.add), DPS.evalCtx(p, ctxM, aP));
        if (g >= 0.03) reset = { lv: rLv, gain: g, farmOrder: F.order }; } }
    const st = [], W = j => WT_TH[(B0.wseg || {})[j]] || (B0.wseg || {})[j] || '-';
    st.push({ ic: '①', at: 'ตอนนี้ (Lv' + lv0 + ')', t: jobName(cur) + ' Job ' + (+p.jobLv || 0) + ' → ' + (reset ? 'ถึง Lv' + reset.lv : 'Job ' + mj(cur)), d: [reset ? 'ลงสกิลแบบฟาร์มไว (ไม่ต้องเก็บแต้ม · รีเซ็ตฟรีอยู่)' : 'ลงสกิลตามแผนปลายทาง', '⚔ ' + W(cur), '🗺 ' + maps(lv0, reset ? reset.lv : lvEnd[0])] });
    if (reset) st.push({ ic: '🔁', at: 'Lv' + reset.lv + ' (ก่อนหมดฟรี)', t: 'รีเซ็ตสกิลในเกม → ลงตามแผนปลายทาง', d: ['แบบฟาร์มไวช่วงต้นแรงกว่า +' + (reset.gain * 100).toFixed(0) + '% · รีเซ็ตฟรีถึง Lv40', 'บอทเปลี่ยนเป็นแผนปลายทางให้เองเมื่อเห็นว่ารีเซ็ตแล้ว'] });
    segs.forEach((j, k) => { const nx = segs[k + 1]; if (!nx) return; const t3 = ((JOBS()[nx] || {}).tier | 0) >= 3, base = lvAfter(p, jobsEnd[k]) + (k ? 0 : 0);
      if (t3 && lvEnd[k] > base && base < C3) st.push({ ic: '⏳', at: jobName(j) + ' Job ' + mj(j) + ' (~Lv' + Math.min(lvMax(), base) + ')', t: 'ฟาร์มต่อจนถึง Base Lv' + C3, d: ['คลาส 3 ต้อง Base Lv' + C3 + ' (กติกาเกม)', '🗺 ' + maps(base, C3)] });
      st.push({ ic: '⭐', at: (t3 ? 'Lv' + Math.max(C3, lvEnd[k]) : jobName(j) + ' Job ' + mj(j) + ' (~Lv' + lvEnd[k] + ')'), t: 'เลื่อนขั้น → ' + jobName(nx), d: ['⚔ ' + W(nx), '🗺 ' + maps(lvEnd[k], lvEnd[k + 1])] }); });
    st.push({ ic: '🏁', at: '~Lv' + lvEnd[lvEnd.length - 1], t: 'ปลายทาง: ' + jobName(PF.last) + ' Job ' + mj(PF.last), d: ['⚔ ' + W(PF.last)] });
    return { steps: st, reset }; };
  // ===== 🧭 สายการเล่น (ขั้นที่ 1): ประเภทอาวุธ × สายหลักของคลาสปลายทาง → จำลองเร็วที่หุ่นซ้อม → 🌾 ฟาร์ม / 🎯 บอส =====
  //   สายหลัก = สกิลโจมตีของคลาสปลายทางใช้ได้เฉพาะสายนั้น (พาสซีฟ/บัฟ/สกิลคลาสก่อนหน้า ใช้ได้หมด) · เริ่มจากศูนย์ · อาวุธเริ่มต้นของเกม ช่องอื่นว่าง
  //   เร็ว: ทอย 2 ครั้ง · ลงสกิลเดิมทีละ ≤3 แต้ม · ยังไม่คิดสเตตัส (คิดตอนเลือกสาย)
  // สกิลใช้กับอาวุธประเภทนี้ได้ไหม (NC.WEAPON_RULES n · โล่/มือเดียว/ประชิด ถือว่าได้ ให้เกมตัดสินตอนคำนวณ)
  const wOkT = (id, wt) => { const R = (NC.WEAPON_RULES || {})[id]; return !R || !(R.n || []).length || !wt || R.n.some(t => t === wt || ['melee', 'oneh', 'free', 'shield'].includes(t)); };
  const isAtkSk = id => { const S = SKD()[id] || {}; return !!(S.active || S.ult) && S.kind !== 'buff' && S.type !== 'buff'; };
  const lineAllow = (id, last, line) => { if (!isAtkSk(id)) return true; let j = ''; try { j = NC.skillJob(id); } catch (e) { } return j !== last || (SKD()[id] || {}).line === line; };
  // โดนได้กี่ตัว: สกิลที่เกมระบุจำนวน (S.n) · คำอธิบาย "N ตัว" · เป็นวง/แนว/รอบตัว = ตามจำนวนมอนในวง
  const aoeCap = (id, lv, N) => { try { return DPS.shapeTxt(id, lv, null, N); } catch (e) { return null; } };
  const aoeCapOld = (id, lv) => { const S = SKD()[id] || {}; lv = Math.max(1, lv | 0); try { if (typeof S.n === 'function') { const n = Math.round(+S.n(lv) || 1); return n > 1 ? n + ' ตัว' : null; } } catch (e) { }
    let t = ''; try { t = typeof S.desc === 'function' ? String(S.desc(lv, 100)) : String(S.desc || ''); } catch (e) { } const m = t.match(/(\d+)\s*ตัว/); if (m && +m[1] > 1) return m[1] + ' ตัว'; return /เป็นวง|แนว|รอบตัว|พื้นที่|ทุกตัว/.test(t) ? 'เป็นวง' : null; };
  // ขั้น 0: ยังเป็นนักเดินทาง (tier 0) และขั้น 1 ในเส้นทางเป็นคลาส tier 1 → เริ่มที่ขั้น 1 (เลื่อนขั้นแล้วเกมล้างสกิล คืนแต้มนักเดินทาง 9 แต้ม: NC.changeJob/newSkills, NC.travelerPoints)
  const isTravIn = (PF, p) => !!p && PF.ch.indexOf(p.job) < 0 && ((JOBS()[p.job] || {}).tier | 0) === 0 && ((JOBS()[PF.ch[0]] || {}).tier | 0) === 1;
  const ciOf = (PF, p) => { const i = PF.ch.indexOf(p.job); return i >= 0 ? i : isTravIn(PF, p) ? 0 : -1; };
  const travLeft = p => Math.max(0, (+((JOBS()[p.job] || {}).maxJob) || 10) - (+p.jobLv || 0));
  // แต้มสกิลของคลาส (สูตรเกม NC.skillPoints): Job − 1 ต่อคลาส · คลาส tier 1 + แต้มนักเดินทาง (9)
  const ptsOfJob = j => { const J = JOBS()[j] || {}; let t = 0; try { t = (J.tier | 0) === 1 && NC.travelerPoints ? +NC.travelerPoints(j) || 0 : 0; } catch (e) { } return Math.max(0, (+J.maxJob || 50) - 1) + t; };
  const pathLv = (p, PF, ci, jobLv) => { const tv = isTravIn(PF, p); if (tv) jobLv = 0; const restJobs = (tv ? travLeft(p) : 0) + PF.ch.slice(ci).reduce((t, j, k) => t + (k === 0 ? Math.max(0, (+((JOBS()[j] || {}).maxJob) || 50) - (jobLv || 0)) : (+((JOBS()[j] || {}).maxJob) || 50)), 0), lastJobs = +((JOBS()[PF.last] || {}).maxJob) || 50;
    let fs = lvAfter(p, Math.max(0, restJobs - lastJobs)); if (((JOBS()[PF.last] || {}).tier | 0) >= 3) fs = Math.max(fs, +NC.CLASS3_BASE_LV || 80); const fe = Math.max(fs, lvAfter(p, restJobs)); return { fs, fe, lv: Math.min(lvMax(), Math.round((fs + fe) / 2)) }; };
  /* 📊 เทียบทุกปลายทาง: รันไกด์ทีละปลายทาง (วัดที่หุ่นซ้อมเริ่มจากศูนย์ ไม่ใช้ของในตัว = กติกาเดียวกันทุกคลาส) แล้วเรียงตามความแรง · ใช้ PD.path ชั่วคราวแล้วคืนค่า */
  const ASTRAL = 'mage>archmage>astral';   /* ไกด์รองรับเฉพาะสายจอมเวทดาราจักร */
  const AST_CH = ASTRAL.split('>');
  /* ตัวละครอยู่ในสายนี้ (หรือยังเป็นนักเดินทาง) = ไกด์ใช้ได้ · ตั้งเส้นทางเป็นดาราจักรให้เอง ไม่ต้องเลือกในช่อง 1 */
  const astralFits = () => { try { const mine = myChain(); return mine.every((j, i) => j === AST_CH[i]); } catch (e) { return false; } };
  const ensureAstral = () => { if (!PD || !astralFits()) return false; if (!PD.path) PD.path = {}; AST_CH.forEach((j, i) => { PD.path[i + 1] = j; }); return true; };
  const guideOk = () => astralFits();
  /* แกนหลักของสายดาราจักร: สายฟ้าลูกโซ่ (ผู้เล่นเลือก 2026-12-08) · ล็อกในแถบ · ลงเต็มพร้อมสายฟ้าดาราจักรก่อนเสมอ */
  const CORE_SK = 'am_chain', CORE_WANT = { am_chain: 10, ax_chain: 10 };
  const coreId = () => { try { return astralFits() ? CORE_SK : null; } catch (e) { return null; } };
  const leafPaths = () => { const mine = myChain(), out = []; const go = (ch) => { const last = ch[ch.length - 1], kids = last ? kidsOf(last) : Object.keys(JOBS()).filter(id => (JOBS()[id].tier | 0) === 1); if (ch.length && !kids.length) { out.push(ch); return; } for (const k of kids) { const t = ch.length; if (mine[t] && mine[t] !== k) continue; go(ch.concat(k)); } }; go([]); return out; };
  const planCompare = async (onStep, quick) => { const g = GM(), p = g && g.player; if (!p) return { err: 'ยังไม่เข้าเกม' }; const L = leafPaths(); if (!L.length) return { err: 'ไม่พบปลายทาง' };
    const save = JSON.stringify(PD.path || {}), F0 = Object.assign({}, FAST), rows = [], fails = [], t0 = performance.now(); if (quick) Object.assign(FAST, { on: true, quick: true, minW: 2, drop: 0.93 }); PD._cmp = { rows, fails, quick: !!quick, total: L.length, n: aoeNOf(PD.aoeN), t: Date.now(), done: false };
    try { for (let i = 0; i < L.length; i++) { const ch = L[i], path = {}; ch.forEach((j, k) => { path[k + 1] = j; }); PD.path = path;
        const nm = ch.map(jobName).join(' → '); let r = null; try { r = await planBuilds(PD, PD.aoeN, m => onStep && onStep('เทียบ ' + (i + 1) + '/' + L.length + ' · ' + jobName(ch[ch.length - 1]) + ' · ' + m + etaTxt(t0, (i + 0.5) / L.length))); } catch (e) { if (e && e.message === 'STOP') throw e; r = { err: String(e && e.message || e) }; }
        if (!r || r.err || !(r.farm && r.farm[0])) { fails.push({ nm, why: (r && r.err) || 'คำนวณไม่ได้' }); } else { CMP_DIAG[nm] = CMP_LAST; } if (!r || r.err || !(r.farm && r.farm[0])) { } else rows.push({ ch, nm, last: ch[ch.length - 1], aoe: r.farm[0].aoe, single: (r.boss[0] || r.farm[0]).single, wt: r.farm[0].wt, sh: r.farm[0].sh, wtB: (r.boss[0] || {}).wt, line: r.farm[0].lineName, lv: r.lv });
        if (PW && PD) drawPlanner(); }
      PD._cmp.done = true; }
    catch (e) { PD._cmp.stopped = true; if (!e || e.message !== 'STOP') throw e; }
    finally { PD.path = JSON.parse(save); Object.assign(FAST, F0); }
    return PD._cmp; };
  let CMP_LAST = null; const CMP_DIAG = {}, ONLY_SN = {};
  const planBuilds = async (pl, n, onStep, opt) => { const g = GM(), p = g && g.player; if (!p) return { err: 'ยังไม่เข้าเกม' }; n = aoeNOf(n); opt = opt || {};
    let PF = pathFinal(pl); if (opt.only) { const ch0 = planChain(pl), ix = ch0.indexOf(opt.only); if (ix < 0) return { err: 'คลาสนี้ไม่อยู่ในเส้นทาง' }; PF = { ch: ch0.slice(0, ix + 1), last: opt.only, done: true }; } else if (!PF.done) return { err: 'เลือกปลายทางในช่อง 1 ให้ครบขั้นสุดท้ายก่อน' }; const ci = ciOf(PF, p); if (ci < 0) return { err: 'เส้นทางไม่ได้เริ่มจากคลาสตอนนี้' };
    const chain = opt.only ? [opt.only] : PF.ch.slice(ci), sn = makeSnap(p, null); sn.equip = {}; sn.wu = {}; let PRIOR = {}; if (opt.only) { const pr0 = priorAdd(sn, pl, opt.only); if (pr0.err) return { err: pr0.err }; PRIOR = pr0.add; }   /* เฉพาะคลาสนี้: คลาสก่อนหน้าใช้แผนที่วางไว้เป็นฐาน */
    const CARRY = {}; if (((JOBS()[p.job] || {}).tier | 0) === 0 && ((JOBS()[chain[0]] || {}).tier | 0) === 1) for (const id of ((JOBS()[p.job] || {}).skills || [])) if (((JOBS()[chain[0]] || {}).skills || []).includes(id) && SKD()[id]) { const f = +(SKD()[id].free) || 0, lv = (sn.skills[id] | 0); if (lv > f) CARRY[id] = lv - f; }   /* สกิลทั่วไปของนักเดินทางอยู่ต่อหลังเปลี่ยนคลาส (ล็อกเลเวล + กินแต้ม) */
    const carryN = Object.keys(CARRY).reduce((t, id) => t + CARRY[id], 0); for (const j of chain) for (const id of ((JOBS()[j] || {}).skills || [])) { const d = SKD()[id]; if (d) sn.skills[id] = (+d.free || 0) + (CARRY[id] || 0); }
    for (const id in PRIOR) if (!(id in CARRY)) sn.skills[id] = (sn.skills[id] | 0) + PRIOR[id];
    const LV = pathLv(p, PF, ci, +p.jobLv || 0), snF = snapAt(sn, LV.lv), jobX = PF.last, kL = chain.length - 1;
    const segs = chain.map((job, k) => ({ job, k, pts: Math.max(0, ptsOfJob(job) - (k === 0 ? carryN : 0)) })), T = segs.reduce((t, x) => t + x.pts, 0), sup = segs.map((_, k) => segs.slice(k).reduce((t, x) => t + x.pts, 0));
    const segOf = opt.only ? (() => 0) : (id => { let j = ''; try { j = NC.skillJob(id); } catch (e) { } const k = PF.ch.indexOf(j) - ci; return k > 0 ? k : 0; });
    /* แกนหลัก: ลงสายฟ้าลูกโซ่ 10 + สายฟ้าดาราจักร 10 (+ สกิลที่ต้องเรียนก่อน) ไว้ก่อนในทุกแบบที่ลอง (เฉพาะคลาสที่อยู่ในช่วงที่คิด) */
    const CORE_ADD = {}; if (coreId()) { const DD = SKD(), inScope = id => chain.some(j => ((JOBS()[j] || {}).skills || []).includes(id)) || Object.keys(PRIOR).includes(id);
      const need = (id, lv) => { if (!DD[id]) return; const cur = skLvS(snF, CORE_ADD, id); if (cur >= lv) return; for (const [q, l] of (DD[id].req || [])) need(q, l); if (!chain.some(j => ((JOBS()[j] || {}).skills || []).includes(id))) return; CORE_ADD[id] = (CORE_ADD[id] || 0) + (lv - cur); };
      for (const id in CORE_WANT) if (inScope(id)) need(id, Math.min(CORE_WANT[id], (DD[id] || {}).max || 10)); }
    const WF = baseWeapons(p, PF.last); if (!WF.length) return { err: 'ไม่เจออาวุธที่คลาสปลายทางใช้ได้' };
    // สกิลที่ต้องถือ/ได้โบนัสจากโล่ในเส้นทาง (เช่น โล่พิฆาต ต้องถือโล่) → อาวุธมือเดียวคิดทั้ง "ถือโล่" และ "มือเปล่า" (เกมตัดสินเองว่าคู่ไหนใช้ได้: NC.weaponOk)
    { const RU = NC.WEAPON_RULES || {}, SHD = 'buckler'; if (IT()[SHD] && chain.some(j => ((JOBS()[j] || {}).skills || []).some(id => RU[id] && (RU[id].n || []).concat(RU[id].b || []).includes('shield'))))
        for (const W of WF.slice()) if (!(IT()[W.id] || {}).twoHanded) WF.push({ wt: W.wt, id: W.id, sh: true, w: { id: W.id, shield: SHD }, label: W.label + ' + ' + itName(SHD) }); }
    const D = SKD(), fails = [], t0 = performance.now(); DPS_ERR = '';
    const demOf = add => { const d = segs.map(() => 0); for (const id in add) { const c = segOf(id); for (let q = 0; q <= c; q++) d[q] += add[id]; } return d; };
    const okDem = d => d.every((x, q) => x <= sup[q]);
    const reqsOk = add => { const lv = id => skLvS(snF, add, id); for (const id in add) { if (!(lv(id) > 0)) continue; const r = (D[id] || {}).req || []; if (!r.length) continue; if (D[id].reqAny ? !r.some(([q, l]) => lv(q) >= l) : !r.every(([q, l]) => lv(q) >= l)) return false; } return true; };
    // ลงแต้มทีละแต้ม (ตัวที่คุ้มสุด) จนครบ T · allow = เงื่อนไขเพิ่ม · stop(add) = หยุดก่อน (ใช้ตอนเติมสายเริ่มต้น) · ลงสกิลเดิมทีละ ≤3 (เร็ว)
    const grow = async (ctx, add, allow, stop, lbl, f, lim) => { add = Object.assign({}, add); for (const id in CORE_ADD) if ((add[id] || 0) < CORE_ADD[id]) add[id] = CORE_ADD[id]; const dem = demOf(add), TT = lim ? Math.min(T, lim) : T; let i = toSeqA(add).length, prev = null, it = 0;
      const fits = id => { if (allow && !allow(id)) return false; const c = segOf(id); for (let q = 0; q <= c; q++) if (dem[q] + 1 > sup[q]) return false; return true; };
      while (i < TT && !(stop && stop(add))) { const only = prev && it % 8 ? new Set(prev.slice(0, 6).map(c => c.res ? 'res:' + c.res : c.for || c.id).concat(prev.filter(c => c.for).map(c => c.for))) : null; it++;
        const B = await skBest(p, ctx, add, null, only, prev, fits); if (!B) return null; prev = B.list;
        let c = B.list.find(x => fits(x.id) && (x.n || 1) <= TT - i), step = 1; if (!c || (!stop && c.per < SK_MIN)) { if (stop || lim) break; const sv = survPick(p, add, jobX, false, sn), wt0 = wtOf((ctx.weapon && ctx.weapon.id) || ctx.weapon); if (sv && fits(sv)) c = { id: sv }; else { c = B.list.find(x => fits(x.id) && wOkT(x.id, wt0)); if (!c) break; } }   /* ใช้แต้มให้หมด: ไม่คุ้มดาเมจแล้ว → HP/SP → ตัวที่เหลือที่ใช้กับอาวุธนี้ได้ (ไม่ลงสกิลที่อาวุธนี้ใช้ไม่ได้) */
        else if (!c.res && !c.for && !stop) step = Math.max(1, Math.min(3, TT - i, (c.ms || ((D[c.id] || {}).max || 10)) - skLvS(snF, add, c.id)));
        for (let k = 0; k < step && fits(c.id); k++) { add[c.id] = (add[c.id] || 0) + 1; i++; const sc = segOf(c.id); for (let q = 0; q <= sc; q++) dem[q]++; }
        onStep && onStep(lbl + ' · แต้ม ' + i + '/' + T + (carryN ? ' · ล็อกไว้แล้ว ' + carryN : '') + etaTxt(t0, f(i / T))); }
      return add; };
    // ปรับละเอียด: ย้ายแต้ม 1–3 จากสกิลที่ถอดแล้วเสียน้อยสุด → สกิลที่คุ้มสุด ทำซ้ำจนไม่ดีขึ้น (สกิลที่ต้องเรียนก่อนยังครบ · แต้มแต่ละช่วงคลาสไม่เกิน)
    const refine = async (ctx, add, lbl, f) => { let cur = Object.assign({}, add), v0 = meanOf(DPS.evalCtx(p, ctx, cur)); if (!(v0 > 0)) return cur;
      for (let round = 0; round < (FAST.quick ? 3 : 8); round++) { const loss = []; for (const id in cur) { if (!(cur[id] > 0) || (CORE_ADD[id] && cur[id] <= CORE_ADD[id])) continue; const a = Object.assign({}, cur); a[id]--; if (!reqsOk(a)) continue; await plYield(); loss.push({ id, v: meanOf(DPS.evalCtx(p, ctx, a)) }); }
        loss.sort((x, y) => y.v - x.v); let best = null;
        for (const L of loss.slice(0, 4)) { for (const k of [1, 3]) { const a = Object.assign({}, cur); if ((a[L.id] || 0) < k) continue; a[L.id] -= k; if (!a[L.id]) delete a[L.id]; if (!reqsOk(a)) continue;
            const B = await skBest(p, ctx, a, null, null, null, id => id !== L.id); if (!B) continue;
            for (const c of B.list.slice(0, 4)) { const b = Object.assign({}, a); let ok = true; for (let m = 0; m < k; m++) { b[c.id] = (b[c.id] || 0) + 1; if (b[c.id] + ((snF.skills || {})[c.id] | 0) > ((D[c.id] || {}).max || 10)) { ok = false; break; } }
              if (!ok || !okDem(demOf(b)) || !reqsOk(b)) continue; await plYield(); const v = meanOf(DPS.evalCtx(p, ctx, b)); if (v > v0 * 1.002 && (!best || v > best.v)) best = { v, b }; } } }
        onStep && onStep(lbl + ' · ปรับละเอียด รอบ ' + (round + 1) + etaTxt(t0, f(round / 8)));
        if (!best) break; cur = best.b; v0 = best.v; }
      return cur; };
    // จุดเริ่ม: อิสระ · แต่ละสาย (ทุกคลาสในเส้นทาง รวมสายพาสซีฟ) เติมถึงเรโซแนนซ์ขั้นแรก · ไม่อัปคลาสสุดท้าย
    const step1 = (NC.RES_STEPS || [15])[0] || 15, seeds = [{ k: 'free', name: 'อิสระ' }];
    for (const j of chain) for (const L of ((JOBS()[j] || {}).lines || [])) { const ids = ((JOBS()[j] || {}).skills || []).filter(id => (D[id] || {}).line === L.id); if (!ids.length) continue; const pool = new Set(), add1 = id => { if (pool.has(id)) return; pool.add(id); for (const [q] of ((D[id] || {}).req || [])) add1(q); }; ids.forEach(add1); seeds.push({ k: 'line', name: 'เริ่มสาย' + L.name, key: j + ':' + L.id, pool }); }
    if (kL > 0 && !coreId() && ((JOBS()[PF.last] || {}).skills || []).length) seeds.push({ k: 'no3', name: 'ไม่อัป' + jobName(PF.last) });
    // 1) อาวุธ: แบบอิสระทุกประเภท → เลือกประเภทที่ดีสุด (หมู่) + (เดี่ยว)
    const ctxOf = W => ({ mids: [LV.lv], mode: 'aoe', n, n2: 2, job: jobX, snap: snF, weapon: W.w }), byW = [];
    const HALF = Math.max(1, Math.ceil(T / (FAST.quick ? 3 : 2))), wKey = W => W.wt + (W.sh ? '+sh' : ''), ref = {}, scr = FAST.on && WF.length >= FAST.minW;
    if (scr) {   // คัดอาวุธ: ลงแต้มแค่ครึ่งทางทุกอาวุธ → ลงต่อเต็มเฉพาะอันดับต้น (หมู่ 3 อันดับ + เดี่ยว 2 อันดับ)
      const H = [];
      for (let w = 0; w < WF.length; w++) { const W = WF[w], ctx = ctxOf(W); const a = await grow(ctx, {}, null, null, 'คัดอาวุธ ' + (WT_TH[W.wt] || W.wt) + ' (' + (w + 1) + '/' + WF.length + ')', f => (w + f) / WF.length * 0.1, HALF);
        if (!a) { fails.push((WT_TH[W.wt] || W.wt) + (DPS_ERR ? ': ' + DPS_ERR : '')); continue; } const h = { W, add: a, aoe: meanOf(DPS.evalCtx(p, ctx, a)), single: meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { mode: 'single' }), a)) }; ref[wKey(W)] = h; H.push(h); }
      const keep = new Set(H.slice().sort((a, b) => b.aoe - a.aoe).slice(0, FAST.quick ? 2 : 3).concat(H.slice().sort((a, b) => b.single - a.single).slice(0, FAST.quick ? 1 : 2)));
      let k = 0; for (const h of H) { if (!keep.has(h)) continue; const ctx = ctxOf(h.W), W = h.W, a = await grow(ctx, h.add, null, null, 'อาวุธ ' + (WT_TH[W.wt] || W.wt) + ' (' + (++k) + '/' + keep.size + ')', f => 0.1 + (k - 1 + f) / keep.size * 0.15);
        if (!a) { fails.push((WT_TH[W.wt] || W.wt) + (DPS_ERR ? ': ' + DPS_ERR : '')); continue; } byW.push({ W, add: a, aoe: meanOf(DPS.evalCtx(p, ctx, a)), single: meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { mode: 'single' }), a)) }); } }
    else
    for (let w = 0; w < WF.length; w++) { const W = WF[w], ctx = ctxOf(W); const a = await grow(ctx, {}, null, null, 'อาวุธ ' + (WT_TH[W.wt] || W.wt) + ' (' + (w + 1) + '/' + WF.length + ')', f => (w + f) / WF.length * 0.25);
      if (!a) { fails.push((WT_TH[W.wt] || W.wt) + (DPS_ERR ? ': ' + DPS_ERR : '')); continue; } byW.push({ W, add: a, aoe: meanOf(DPS.evalCtx(p, ctx, a)), single: meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { mode: 'single' }), a)) }); }
    if (!byW.length) return { err: 'คำนวณไม่ได้ทุกอาวุธ (' + fails.slice(0, 3).join(' · ') + ')' };
    const wA = byW.slice().sort((a, b) => b.aoe - a.aoe)[0], wS = byW.slice().sort((a, b) => b.single - a.single)[0];
    // 2) จุดเริ่มทุกแบบ ด้วยอาวุธที่ดีสุด
    let skipped = 0; const cand = byW.map(x => ({ W: x.W, add: x.add, seed: 'อิสระ' })), ws = [wA.W].concat(wS.W !== wA.W && !FAST.quick ? [wS.W] : []), tot = ws.length * (seeds.length - 1); let done = 0;
    for (const W of ws) { const ctx = ctxOf(W);
      for (const sd of seeds) { if (sd.k === 'free') continue; const lbl = 'จุดเริ่ม ' + (done + 1) + '/' + tot + ' · ' + sd.name, f = x => 0.25 + (done + x) / Math.max(1, tot) * 0.5; let a = {};
        // ตัดจุดเริ่มที่ตามหลังชัด: ลงถึงครึ่งทางแล้วเทียบกับแบบอิสระที่ครึ่งทางเหมือนกัน (ทั้งหมู่และเดี่ยวต่ำกว่าเกณฑ์) → ไม่ลงต่อ
        const lag = async a0 => { const r0 = ref[wKey(W)]; if (!a0 || !FAST.on || !r0 || toSeqA(a0).length >= HALF) return a0; const h = await grow(ctx, a0, null, null, lbl + ' (ครึ่งทาง)', f, HALF); if (!h) return null;
          const va = meanOf(DPS.evalCtx(p, ctx, h)), vs = meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { mode: 'single' }), h)); if (va < r0.aoe * FAST.drop && vs < r0.single * FAST.drop) { skipped++; return null; } return h; };
        if (sd.k === 'line') { a = await grow(ctx, {}, id => sd.pool.has(id), add => { const LI = lineAt(p, ctx, add); return !!(LI && (+LI.lineRes[sd.key] || 0) >= step1); }, lbl + ' (เติมสาย)', f);
          if (a) { // ต้องเรียนสกิลก่อนหน้าที่อยู่นอกสาย → ปล่อยให้ grow รอบถัดไปจัดการ
            a = await lag(a); if (a) a = await grow(ctx, a, null, null, lbl, f); } }
        else if (sd.k === 'no3') { a = await grow(ctx, {}, id => segOf(id) < kL, null, lbl, f, FAST.on && ref[wKey(W)] ? HALF : 0); if (a && FAST.on && ref[wKey(W)] && toSeqA(a).length < T) { const r0 = ref[wKey(W)], va = meanOf(DPS.evalCtx(p, ctx, a)), vs = meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { mode: 'single' }), a)); if (va < r0.aoe * FAST.drop && vs < r0.single * FAST.drop) { skipped++; a = null; } else a = await grow(ctx, a, id => segOf(id) < kL, null, lbl, f); } }
        done++; if (a) cand.push({ W, add: a, seed: sd.name }); } }
    // วัดทุกตัว (ทอย 4) → ตัดซ้ำ (ลงแต้มเหมือนกันทุกแต้ม)
    const seen = new Set(), C2 = []; for (const c of cand) { const k = c.W.wt + (c.W.sh ? '+sh' : '') + '|' + JSON.stringify(Object.keys(c.add).sort().map(id => [id, c.add[id]])); if (seen.has(k)) continue; seen.add(k); const ctx = Object.assign(ctxOf(c.W), { n2: 4, exact: true });
      await plYield(); c.aoe = meanOf(DPS.evalCtx(p, ctx, c.add)); c.single = meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { mode: 'single' }), c.add)); C2.push(c); }
    // 3) ปรับละเอียดอันดับต้น (หมู่ 3 · เดี่ยว 1)
    const topA = C2.slice().sort((a, b) => b.aoe - a.aoe).slice(0, FAST.quick ? 1 : 3), topS = C2.slice().sort((a, b) => b.single - a.single).slice(0, FAST.quick ? 0 : 1), R = [];
    for (let i = 0; i < topA.length + topS.length; i++) { const c = i < topA.length ? topA[i] : topS[i - topA.length], mode = i < topA.length ? 'aoe' : 'single', ctx = Object.assign(ctxOf(c.W), { mode });
      const a = await refine(ctx, c.add, 'ปรับละเอียด ' + (i + 1) + '/' + (topA.length + topS.length), f => 0.75 + (i + f) / (topA.length + topS.length) * 0.25);
      if (JSON.stringify(a) !== JSON.stringify(c.add)) { const c4 = Object.assign(ctxOf(c.W), { n2: 4, exact: true }); R.push({ W: c.W, add: a, seed: c.seed + ' + ปรับ', aoe: meanOf(DPS.evalCtx(p, c4, a)), single: meanOf(DPS.evalCtx(p, Object.assign({}, c4, { mode: 'single' }), a)) }); } }
    const ALL = []; const seen2 = new Set(); for (const c of R.concat(C2)) { const k = c.W.wt + (c.W.sh ? '+sh' : '') + '|' + JSON.stringify(Object.keys(c.add).sort().map(id => [id, c.add[id]])); if (seen2.has(k)) continue; seen2.add(k); ALL.push(c); }
    // ป้าย: สายที่ลงจริง (เรโซแนนซ์) + ไม่อัปคลาสสุดท้าย
    const mk = c => { const ctx = ctxOf(c.W), LI = lineAt(p, ctx, c.add), lvs = id => skLvS(snF, c.add, id), atk = Object.keys(c.add).filter(id => isAtkSk(id) && lvs(id) > 0 && wOkT(id, c.W.wt)).sort((a, b) => lvs(b) - lvs(a));
      const top = LI && LI.lineRes ? Object.keys(LI.lineRes).filter(k => LI.lineRes[k] > 0).sort((a, b) => LI.lineRes[b] - LI.lineRes[a]).slice(0, 2) : [], no3 = kL > 0 && ((JOBS()[PF.last] || {}).skills || []).length > 0 && !Object.keys(c.add).some(id => segOf(id) === kL);
      return { skey: styleOf(c), wt: c.W.wt, sh: !!c.W.sh, w: c.W.w, left: Math.max(0, T - toSeqA(c.add).length), wlabel: c.W.label, add: c.add, seed: c.seed, aoe: c.aoe, single: c.single, line: null, lineJob: null, lineName: (top.map(k => lineName(k) + ' ' + LI.lineRes[k]).join(' + ') || '-') + (no3 ? ' · ไม่อัป' + jobName(PF.last) : ''),
        key: atk.slice(0, 4).map(id => ({ id, lv: lvs(id), cap: aoeCap(id, lvs(id), n) })), lines: LI }; };
    const tA = Math.max(...ALL.map(b => b.aoe), 1), tS = Math.max(...ALL.map(b => b.single), 1);
    // สไตล์ = อาวุธ (+โล่) + 2 สายที่เรโซแนนซ์สูงสุด + ไม่อัปคลาสสุดท้าย → แต่ละสไตล์เก็บตัวที่แรงสุด
    const styleOf = c => { const LI = lineAt(p, ctxOf(c.W), c.add), top = LI && LI.lineRes ? Object.keys(LI.lineRes).filter(k => LI.lineRes[k] > 0).sort((a, b) => LI.lineRes[b] - LI.lineRes[a]).slice(0, 2).sort() : [];
      const no3 = kL > 0 && ((JOBS()[PF.last] || {}).skills || []).length > 0 && !Object.keys(c.add).some(id => segOf(id) === kL); return c.W.wt + (c.W.sh ? '+sh' : '') + '|' + top.join(',') + (no3 ? '|no3' : ''); };
    const pickStyles = (key, max) => { const best = {}; for (const c of ALL) { const k = styleOf(c); if (!best[k] || c[key] > best[k][key]) best[k] = c; } return Object.values(best).sort((a, b) => b[key] - a[key]).slice(0, max); };
    const nStyle = new Set(ALL.map(styleOf)).size, farm = pickStyles('aoe', coreId() ? 1 : 4).map(mk), boss = pickStyles('single', coreId() ? 1 : 2).map(mk);
    farm.concat(boss).forEach(b => { b.sA = Math.round(b.aoe / tA * 100); b.sS = Math.round(b.single / tS * 100); });
    if (opt.only) ONLY_SN[opt.only] = snF;
    { const c0 = pickStyles('aoe', 1)[0]; CMP_LAST = c0 ? { ctx: ctxOf(c0.W), add: Object.assign({}, c0.add), job: PF.last } : null; }
    return { farm, boss, fails, n, tried: ALL.length, nStyle, lv: LV.lv, lvRange: [LV.fs, LV.fe], chain, chainSig: opt.only ? pathFinal(pl).ch.join('>') : PF.ch.join('>'), job: PF.last, only: opt.only || null, t: Date.now() }; };
  // 🩺 ตรวจทุกอาชีพ: ทุกอาชีพ × ทุกประเภทอาวุธ · สกิลของสายอาชีพนั้นเต็มทุกตัว · หุ่นซ้อม (หมู่ 3 + เดี่ยว) · คำนวณอย่างเดียว ไม่แตะตัวละคร
  const selfTest = async onStep => { const g = GM(), p = g && g.player; if (!p) return { err: 'ยังไม่เข้าเกม' }; const out = [], t0 = performance.now(), JL = Object.keys(JOBS()).filter(j => ((JOBS()[j] || {}).tier | 0) >= 1);
    for (let i = 0; i < JL.length; i++) { const job = JL[i], tier = (JOBS()[job] || {}).tier | 0, lv = tier >= 3 ? 85 : tier === 2 ? 60 : 30, sn = makeSnap(p, null); sn.equip = {}; sn.wu = {}; sn.lv = lv;
      for (const id of skillsOfJob(p, job)) { const d = SKD()[id]; if (d) sn.skills[id] = +d.max || 10; }
      const WS = baseWeapons(p, job), row = { job, ok: 0, bad: [], zero: [] };
      for (const W of WS) { DPS_ERR = ''; let a = null, b = null, err = ''; try { a = DPS.evalCtx(p, { mids: [lv], mode: 'aoe', n: 3, n2: 1, job, snap: sn, weapon: W.w }, {}); b = DPS.evalCtx(p, { mids: [lv], mode: 'single', n: 3, n2: 1, job, snap: sn, weapon: W.w }, {}); } catch (e) { err = (e && e.message) || String(e); }
        await plYield(); if (!a || !b) row.bad.push((WT_TH[W.wt] || W.wt) + ': ' + (err || DPS_ERR || 'คำนวณไม่ได้')); else if (!(meanOf(a) > 0)) row.zero.push(WT_TH[W.wt] || W.wt); else row.ok++; }
      if (!WS.length) row.bad.push('ไม่เจออาวุธที่ถือได้'); out.push(row); onStep && onStep('ตรวจ ' + (i + 1) + '/' + JL.length + ' ' + jobName(job) + etaTxt(t0, (i + 1) / JL.length)); }
    return { rows: out, n: out.length, good: out.filter(r => !r.bad.length && !r.zero.length).length, t: Date.now() }; };
  const planPath = async (pl, mode, onStep, opt) => { opt = opt || {}; mode = normMode(mode); const n = aoeNOf(opt.n), g = GM(), p = g && g.player; if (!p) return { err: 'ยังไม่เข้าเกม' };
    const PF = pathFinal(pl); if (!PF.done) return { err: 'เลือกปลายทางในช่อง 1 ให้ครบขั้นสุดท้ายก่อน' };
    const ci = PF.ch.indexOf(p.job); if (ci < 0) return { err: 'เส้นทางไม่ได้เริ่มจากคลาสตอนนี้' };
    const midsNow = [+p.lv || 1];
    const zero = opt.from === 'zero', sn = makeSnap(p, null); if (opt.bare) { sn.equip = {}; sn.wu = {}; } if (zero) for (const j of PF.ch.slice(ci)) for (const id of ((JOBS()[j] || {}).skills || [])) { const d = SKD()[id]; if (d) sn.skills[id] = (+d.free || 0); }
    // ปลายทาง: เลเวลขั้นต่ำของคลาสสุดท้าย (คลาส 3 = NC.CLASS3_BASE_LV) · แมพของเลเวลนั้น · แต้มสเตตัสเพิ่มตามเลเวล (NC.statusPointsAt)
    // ปลายทาง: กลางช่วงเลเวลของคลาสสุดท้าย (เริ่ม = ประมาณจากอัตราขึ้นเลเวล ไม่ต่ำกว่าเลเวลเข้าคลาส 3 ของเกม · จบ = ประมาณ ไม่เกิน LV_MAX)
    const restJobs = PF.ch.slice(ci).reduce((t, j, k) => t + (k === 0 ? Math.max(0, (+((JOBS()[j] || {}).maxJob) || 50) - (sn.jobLv || 0)) : (+((JOBS()[j] || {}).maxJob) || 50)), 0), lastJobs = +((JOBS()[PF.last] || {}).maxJob) || 50;
    const tierL = (JOBS()[PF.last] || {}).tier | 0; let fs = lvAfter(p, Math.max(0, restJobs - lastJobs)); if (tierL >= 3) fs = Math.max(fs, +NC.CLASS3_BASE_LV || 80); const fe = Math.max(fs, lvAfter(p, restJobs)), lvF = Math.min(lvMax(), Math.round((fs + fe) / 2));
    const snF = snapAt(sn, lvF), midsF = [lvF];
    const segs = PF.ch.slice(ci).map((job, k) => ({ job, k, pts: k === 0 ? (zero ? (+((JOBS()[job] || {}).maxJob) || 50) : Math.max(0, ((JOBS()[job] || {}).maxJob || 50) - (sn.jobLv || 0)) + (sn.skLeft || 0)) : (+((JOBS()[job] || {}).maxJob) || 50) }));
    const segOf = id => { let j = ''; try { j = NC.skillJob(id); } catch (e) { } const k = PF.ch.indexOf(j) - ci; return k > 0 ? k : 0; };   // สกิลคลาสก่อนหน้า/ทั่วไป = ช่วงแรก
    const T = segs.reduce((t, x) => t + x.pts, 0), sup = segs.map((_, k) => segs.slice(k).reduce((t, x) => t + x.pts, 0));
    let WF = baseWeapons(p, PF.last); if (opt.wt) WF = WF.filter(x => x.wt === opt.wt); if (!WF.length) return { err: 'ไม่เจออาวุธที่คลาสปลายทางใช้ได้' };
    const lineOk = id => !opt.line || lineAllow(id, opt.lineJob || PF.last, opt.line);
    const thr = Math.max(0, +opt.thr >= 0 ? +opt.thr : 3) / 100, t0 = performance.now(), res = [];
    for (let w = 0; w < WF.length; w++) { const ctxF = { mids: midsF, mode, n, job: PF.last !== p.job ? PF.last : null, snap: snF, weapon: WF[w].w }, dem = segs.map(() => 0);
      const fits = id => { if (!lineOk(id)) return false; const c = segOf(id); for (let k = 0; k <= c; k++) if (dem[k] + 1 > sup[k]) return false; return true; };
      // A) เป้าหมายปลายทาง
      const add = {}, seqA = []; let prev = null;
      for (let i = 0; i < T; i++) { const only = prev && i % 10 ? new Set(prev.slice(0, 6).map(c => c.res ? 'res:' + c.res : c.for || c.id).concat(prev.filter(c => c.for).map(c => c.for))) : null;
        const B = await skBest(p, ctxF, add, null, only, prev, fits); if (!B) return { err: 'คำนวณไม่ได้ (แมพปลายทางยังไม่มีข้อมูลมอน)' }; prev = B.list;
        let c = B.list.find(x => fits(x.id) && (x.n || 1) <= T - i); if (!c || c.per < SK_MIN) { const sv = survPick(p, add, ctxF.job, false, sn); if (!sv || !fits(sv)) break; c = { id: sv }; }
        add[c.id] = (add[c.id] || 0) + 1; seqA.push(c.id); const sc = segOf(c.id); for (let k = 0; k <= sc; k++) dem[k]++;
        onStep && onStep('อาวุธ ' + (WT_TH[WF[w].wt] || WF[w].wt) + ' (' + (w + 1) + '/' + WF.length + ') · แต้ม ' + (i + 1) + '/' + T + etaTxt(t0, (w + (i + 1) / T * 0.85) / WF.length)); }
      // B) ช่วงคลาส: ลงตามลำดับ A → อาวุธของช่วง (อาวุธปลายทางถ้าคลาสนั้นถือได้ ไม่งั้นประเภทที่แรงสุดของช่วง) → แต้มเหลือ ≥ เกณฑ์ ลง / ไม่ถึง 💾
      const q = seqA.slice(), got = {}, orders = {}, saved = {}, wseg = {}; let carry = 0;
      for (const sg of segs) { let left = sg.pts + carry; carry = 0; const ids = [];
        for (let k = 0; k < q.length && left > 0;) { if (segOf(q[k]) <= sg.k) { ids.push(q[k]); got[q[k]] = (got[q[k]] || 0) + 1; q.splice(k, 1); left--; } else k++; }
        const ctx0 = { mids: midsNow, mode, n, job: sg.job !== p.job ? sg.job : null, snap: sn }, WS = baseWeapons(p, sg.job); let ws = WS.find(x => x.wt === WF[w].wt);
        if (!ws && WS.length) { let bv = -1; for (const x of WS) { await plYield(); const v = meanOf(DPS.evalCtx(p, Object.assign({}, ctx0, { weapon: x.w }), got)); if (v > bv) { bv = v; ws = x; } } }
        wseg[sg.job] = ws ? ws.wt : WF[w].wt; const ctxS = Object.assign({}, ctx0, { weapon: ws ? ws.w : WF[w].w });
        while (left > 0) { const B = await skBest(p, ctxS, got, null, null, null, id => segOf(id) <= sg.k && lineOk(id)); const c = B && B.list[0]; if (!c || c.per < thr) break; ids.push(c.id); got[c.id] = (got[c.id] || 0) + 1; left--; onStep && onStep(jobName(sg.job) + ' · แต้มเหลือ'); }
        { const b0 = Object.assign({}, got); for (const x of ids) b0[x]--; ids.splice(0, ids.length, ...reqSort(sn, ids, b0)); } const order = [], cur = {}; for (const id of ids) { cur[id] = (cur[id] != null ? cur[id] : skLvS(sn, {}, id) + ((got[id] || 0) - ids.filter(x => x === id).length)) + 1; const L = order[order.length - 1]; if (L && L.id === id) L.to = cur[id]; else order.push({ id, to: cur[id] }); }
        if (left > 0 && sg !== segs[segs.length - 1]) { order.push({ id: '_save', n: left, to: 0 }); saved[sg.job] = left; carry = left; }
        orders[sg.job] = order; }
      const S2 = await planStats(p, ctxF, got);
      res.push({ wt: WF[w].wt, w: WF[w].w, wlabel: WF[w].label, orders, saved, wseg, stats: S2.stats, fin: S2.fin, abs: meanOf(S2.fin), lines: lineAt(p, ctxF, got) }); }
    const top = Math.max(...res.map(r => r.abs)) || 1; res.forEach(r => r.score = Math.round(r.abs / top * 100)); res.sort((a, b) => b.abs - a.abs); const B0 = res[0];
    const guide = await buildGuide(p, PF, ci, sn, B0, mode, n, onStep);
    return Object.assign({ path: true, line: opt.line || null, bname: opt.bname || '', cat: opt.cat || '', job: PF.last, chain: PF.ch.slice(ci), chainSig: PF.ch.join('>'), mode, n, from: zero ? 'zero' : 'now', wsrc: 'starter', mids: midsF, midsNow, lvF, lvRange: [fs, fe], segs: segs.map(x => ({ job: x.job, pts: x.pts })),
      guide, warn: PF.ch.slice(ci).some(j => summonWarn(p, j)), thr: thr * 100, types: res.map(r => ({ wt: r.wt, score: r.score, abs: r.abs })), t: Date.now() }, B0); };
  // ===== 📖 ไกด์รายช่วงคลาส (หลังเลือกสาย): แต่ละช่วงรีดฟาร์มของช่วงนั้นเต็มที่ (เริ่มศูนย์ · ไม่เก็บแต้ม) + จุดรีเซ็ต + แถบสกิล/บัฟจากหุ่นซ้อม =====
  //   ช่วง k: สกิลคลาส ≤ k · แต้มรวมถึงจบช่วง k · เลเวลกลางช่วง · ช่วงสุดท้ายใช้สายที่เลือก (+ โหมดฟาร์ม/บอส) · ช่วงก่อนหน้า = ฟาร์มหมู่ เลือกสายอิสระ
  //   รีเซ็ต: เทียบ "ต่อจากช่วงก่อน" vs "รีเซ็ตแล้วจัดใหม่" ที่ช่วงเดียวกัน · ค่ารีเซ็ตจากสูตรเกมที่เลเวลต้นช่วง (NC.skillResetCoinPrice) · บอทไม่รีเซ็ตให้
  const greedyAdd = async (p, ctx, base, pts, fits, onStep, onAdd, opt0) => { opt0 = opt0 || {}; const add = Object.assign({}, base), seq = []; let prev = null;
    for (let i = 0; i < pts; i++) { const only = prev && i % 8 ? new Set(prev.slice(0, 6).map(c => c.res ? 'res:' + c.res : c.for || c.id).concat(prev.filter(c => c.for).map(c => c.for))) : null;
      const B = await skBest(p, ctx, add, null, only, prev, fits); if (!B) return null; prev = B.list;
      let c = B.list.find(x => fits(x.id) && (x.n || 1) <= pts - i); if (!c || c.per < SK_MIN) { const sv = survPick(p, add, ctx.job, false, ctx.snap); if (sv && fits(sv)) c = { id: sv }; else if (!c || opt0.save) break; }
      add[c.id] = (add[c.id] || 0) + 1; seq.push(c.id); onAdd && onAdd(c.id); onStep && onStep(i + 1, pts); }
    return { add, seq }; };
  // แถบ/บัฟจากหุ่นซ้อม: เริ่มแถบสกิลแรงสุด 8 ช่อง → ถอดทีละตัวที่ถอดแล้วแทบไม่หาย (< 1%) · บัฟ: ถอดถ้าไม่มีแล้วไม่แย่ลง (SP/เวลาร่ายคุ้มกว่า)
  const pickBar = async (p, ctx, add) => { const o = {}; const v0 = meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { out: o }), add)); let bar = (o.bar || []).slice(), keep = (o.buffs || []).slice(), cur = v0; const off = [];
    for (let k = 0; k < 8 && bar.length > 1; k++) { let best = null; for (const id of bar) { if (id === coreId()) continue; await plYield(); const v = meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { bar: bar.filter(x => x !== id), keep }), add)); if (!best || v > best.v) best = { id, v }; }
      if (!best || best.v < cur * 0.99) break; bar = bar.filter(x => x !== best.id); off.push(best.id); cur = Math.max(cur, best.v); }
    const offB = []; for (const id of keep.slice()) { await plYield(); const v = meanOf(DPS.evalCtx(p, Object.assign({}, ctx, { bar, keep: keep.filter(x => x !== id) }), add)); if (v >= cur * 0.998) { keep = keep.filter(x => x !== id); offB.push(id); cur = Math.max(cur, v); } }
    return { bar, keep, off, offB, dps: cur }; };
  const toOrders = (sn, seq, home) => { const orders = {}, cur = {}; seq = reqSort(sn, seq, {}); for (const id of seq) { let j = ''; try { j = NC.skillJob(id); } catch (e) { } j = j || (Object.keys(JOBS()).find(x => ((JOBS()[x] || {}).skills || []).includes(id))) || home || '_gen';   /* สกิลทั่วไป (skillJob ว่าง) ไปอยู่ใต้อาชีพของช่วงนั้น ไม่งั้นหายจากแท็บในแผน */ const L = orders[j] || (orders[j] = []); cur[id] = (cur[id] != null ? cur[id] : skLvS(sn, {}, id)) + 1; const T = L[L.length - 1]; if (T && T.id === id) T.to = cur[id]; else L.push({ id, to: cur[id] }); } return orders; };
  // ===== 📖 ไกด์ v2: ฟาร์มไวถึง Lv39 (รีเซ็ตฟรีได้เรื่อยๆ) → 🔁 Lv39 รีเซ็ตฟรีครั้งสุดท้าย → ปูทางสู่ปลายทาง ไม่รีเซ็ตอีก =====
  //   ปลายทาง: จำลองคลาสสุดท้ายที่เลเวลกลางช่วง ลงแต้มรวมทุกคลาส (สกิลคลาส q ใช้แต้มช่วง ≥ q) + สายที่เลือก → finalAdd
  //   ช่วงปูทาง k: เลือกแต้มจาก finalAdd เท่านั้น (ไม่มีแต้มทิ้ง) เรียงตัวที่ช่วยฟาร์มช่วง k ก่อน · แถบ/บัฟจากหุ่นซ้อมรายช่วง
  const FREE_LV = 39;
  const liveSk = (p, jobs) => { const live = {}; for (const j of jobs) for (const id of ((JOBS()[j] || {}).skills || [])) { const d = SKD()[id]; if (!d) continue; const v = Math.max(0, ((p.skills || {})[id] | 0) - (+d.free || 0)); if (v) live[id] = v; } return live; };
  const toSeqA = a => { const r = []; for (const id in a) for (let i = 0; i < a[id]; i++) r.push(id); return r; };
  const planPhases = async (pl, b, cat, n, onStep) => { const g = GM(), p = g && g.player; if (!p) return { err: 'ยังไม่เข้าเกม' }; n = aoeNOf(n);
    const PF = pathFinal(pl); if (!PF.done) return { err: 'เลือกปลายทางในช่อง 1 ให้ครบขั้นสุดท้ายก่อน' }; const ci = ciOf(PF, p), tv = isTravIn(PF, p); if (ci < 0) return { err: 'เส้นทางไม่ได้เริ่มจากคลาสตอนนี้' };
    const chain = PF.ch.slice(ci), mj = j => +((JOBS()[j] || {}).maxJob) || 50, C3 = +NC.CLASS3_BASE_LV || 80, lv0 = +p.lv || 1;
    const sn = makeSnap(p, null); sn.equip = {}; sn.wu = {}; for (const j of chain) for (const id of ((JOBS()[j] || {}).skills || [])) { const d = SKD()[id]; if (d) sn.skills[id] = (+d.free || 0); }
    const rng = []; let jobs = tv ? travLeft(p) : 0, wait = 0; chain.forEach((j, k) => { const st = k === 0 ? (tv ? Math.max(lv0, lvAfter(p, travLeft(p))) : lv0) : rng[k - 1][1]; jobs += k === 0 && !tv ? Math.max(0, mj(j) - (+p.jobLv || 0)) : mj(j); let en = lvAfter(p, jobs) + wait; const nx = chain[k + 1]; if (nx && ((JOBS()[nx] || {}).tier | 0) >= 3 && en < C3) { wait += C3 - en; en = C3; } rng.push([st, Math.min(lvMax(), Math.max(st, en))]); });
    const segOf = id => { let j = ''; try { j = NC.skillJob(id); } catch (e) { } const k = PF.ch.indexOf(j) - ci; return k > 0 ? k : 0; };
    const lineOk = id => !b.line || lineAllow(id, b.lineJob || PF.last, b.line), t0 = performance.now(), past = lv0 > FREE_LV + 1;   // เลย Lv40 แล้ว = รีเซ็ตฟรีไม่ได้ → ปูทางต่อจากที่อัปไว้
    const wsOf = async (job, ctx0, add) => { const WS = baseWeapons(p, job); let ws = WS.find(x => x.wt === b.wt); if (ws && b.sh && b.w) ws = Object.assign({}, ws, { w: b.w, sh: true }); if (!ws && WS.length) { let bv = -1; for (const x of WS) { await plYield(); const v = meanOf(DPS.evalCtx(p, Object.assign({}, ctx0, { weapon: x.w }), add)); if (v > bv) { bv = v; ws = x; } } } return ws; };
    const st = (lbl, f) => (i, m) => onStep && onStep(lbl + ' ' + i + '/' + m + etaTxt(t0, f(i / Math.max(1, m))));
    // 1) ปลายทาง
    const kL = chain.length - 1, lvF = Math.round((rng[kL][0] + rng[kL][1]) / 2), modeF = cat === 'b' ? 'single' : 'aoe', snF = snapAt(sn, lvF);
    const ctxF0 = { mids: [lvF], mode: modeF, n, job: PF.last !== p.job ? PF.last : null, snap: snF }, base = past ? liveSk(p, chain) : {};
    const wF = await wsOf(PF.last, ctxF0, base), ctxF = Object.assign({}, ctxF0, { weapon: wF ? wF.w : null });
    const sup = chain.map((_, q) => chain.slice(q).reduce((t, j) => t + ptsOfJob(j), 0) - (q === 0 ? carryNowN(p, chain[0]) : 0)), demF = chain.map(() => 0); for (const id of toSeqA(base)) { const c = segOf(id); for (let q = 0; q <= c; q++) demF[q]++; }
    const fitF = id => { if (!lineOk(id)) return false; const c = segOf(id); for (let q = 0; q <= c; q++) if (demF[q] + 1 > sup[q]) return false; return true; };
    const TF = sup[0] - toSeqA(base).length, F = b.add && !past ? { add: Object.assign({}, b.add) } : await greedyAdd(p, ctxF, base, Math.max(0, TF), fitF, st('ปลายทาง', f => f * 0.45), id => { const c = segOf(id); for (let q = 0; q <= c; q++) demF[q]++; }); if (!F) return { err: 'คำนวณไม่ได้' + (DPS_ERR ? ' (' + DPS_ERR + ')' : '') };
    const finalAdd = F.add, out = [];
    /* ตัดแต้มสูญเปล่า: จัดแถบของปลายทาง → สกิลโจมตีที่ไม่อยู่ในแถบ (และสกิลปลุกพลังของมัน) ถอนแต้มออก แล้วลงใหม่ตัวที่คุ้มสุดโดยล็อกแถบไว้ · รับเมื่อ DPS ไม่ตก
       เว้น ลูกไฟ/หอกน้ำแข็ง/สายฟ้าฟาด เมื่อมีร่ายอัตโนมัติ (ร่ายอัตโนมัติใช้เลเวลของมัน) · เว้นสกิลที่ตัวอื่นต้องเรียนก่อน */
    if (!past) { onStep && onStep('ตัดแต้มที่ไม่ได้ใช้…'); const D0 = SKD(), lvA = a => id => skLvS(snF, a, id), AUTO_SP = ['fireball', 'frostdiver', 'thunder'];
      const reqOkA = a => { const lv = lvA(a); for (const id in a) { if (!(lv(id) > 0)) continue; if (reqLack(id, lv).length) return false; } return true; };
      const wasteOf = (a, bar) => { const out2 = [], auto = lvA(a)('mg_autospell') > 0, B = (NC.C3 && NC.C3.boost) || {};
        for (const id in a) { if (!(a[id] > 0)) continue; if (isAtkSk(id)) { if (!bar.includes(id) && !(auto && AUTO_SP.includes(id))) out2.push(id); continue; } const of = Object.keys(B).find(k => B[k] === id); if (of && isAtkSk(of) && !bar.includes(of)) out2.push(id); } return out2; };
      for (let it = 0; it < 3; it++) { const BR0 = await pickBar(p, ctxF, finalAdd), ctxB = Object.assign({}, ctxF, { bar: BR0.bar, keep: BR0.keep }), W = wasteOf(finalAdd, BR0.bar); if (!W.length) break;
        const v0 = meanOf(DPS.evalCtx(p, ctxB, finalAdd)), a = Object.assign({}, finalAdd); let freed = 0;
        for (const id of W) while ((a[id] || 0) > 0) { a[id]--; if (!reqOkA(a)) { a[id]++; break; } freed++; } for (const id in a) if (!a[id]) delete a[id]; if (!freed) break;
        const dem = chain.map(() => 0); for (const id of toSeqA(a)) { const c = segOf(id); for (let q = 0; q <= c; q++) dem[q]++; }
        const fitW = id => { if (W.includes(id) || !lineOk(id)) return false; const c = segOf(id); for (let q = 0; q <= c; q++) if (dem[q] + 1 > sup[q]) return false; return lvA(a)(id) < ((D0[id] || {}).max || 10); };
        for (let i = 0; i < freed; i++) { const B = await skBest(p, ctxB, a, null, null, null, fitW); const c = B && B.list.find(x => fitW(x.id)); if (!c) break; a[c.id] = (a[c.id] || 0) + 1; const sc = segOf(c.id); for (let q = 0; q <= sc; q++) dem[q]++; }
        const v1 = meanOf(DPS.evalCtx(p, ctxB, a)); if (!(v1 >= v0 * 0.999)) break; for (const id in finalAdd) delete finalAdd[id]; Object.assign(finalAdd, a); }
    }
    // 2) ฟาร์มไว (ยังไม่ถึง Lv39): คลาสตอนนี้ จัดอิสระ · เทียบกับที่อัปไว้จริง → แรงขึ้น ≥ 3% = รีเซ็ตฟรีตอนนี้
    let farm = null;
    // ขั้น 0 นักเดินทาง: ฟาร์มไวด้วยสกิลนักเดินทาง (เลื่อนเป็นคลาส 1 แล้วเกมล้างสกิล คืนแต้ม)
    if (tv) { const job = p.job, e0 = rng[0][0], lvM = Math.round((lv0 + e0) / 2), ctx0 = { mids: [lvM], mode: 'aoe', n, snap: snapAt(makeSnap(p, job), lvM) }, ws = await wsOf(job, ctx0, {}), ctx = Object.assign({}, ctx0, { weapon: ws ? ws.w : null }), own = new Set((JOBS()[job] || {}).skills || []);
      const Z = await greedyAdd(p, ctx, {}, ptsOfJob(job), id => own.has(id) && !((JOBS()[chain[0]] || {}).skills || []).includes(id), st('ฟาร์มไว ' + jobName(job), f => f * 0.05)); if (!Z) return { err: 'คำนวณไม่ได้' + (DPS_ERR ? ' (' + DPS_ERR + ')' : '') };
      const BR = await pickBar(p, ctx, Z.add); out.push({ type: 'farm', job, k: -1, lv: [lv0, e0], lvM, mode: 'aoe', wt: ws ? ws.wt : null, orders: toOrders(makeSnap(p, job), Z.seq, job), add: Z.add, bar: BR.bar, keep: BR.keep, off: BR.off, offB: BR.offB, dps: BR.dps, maps: planMidsAt(lvM, 2), promo: chain[0], lines: lineAt(p, ctx, Z.add) }); }
    if (lv0 < FREE_LV) { const job = chain[0], a0 = rng[0][0], lvM = Math.round((Math.min(a0, FREE_LV - 1) + FREE_LV) / 2), ctx0 = { mids: [lvM], mode: 'aoe', n, job: job !== p.job ? job : null, snap: snapAt(sn, lvM) }, ws = await wsOf(job, ctx0, {}), ctx = Object.assign({}, ctx0, { weapon: ws ? ws.w : null });
      const Z = await greedyAdd(p, ctx, {}, ptsOfJob(job), id => segOf(id) === 0, st('ฟาร์มไว', f => 0.45 + f * 0.15)); if (!Z) return { err: 'คำนวณไม่ได้' + (DPS_ERR ? ' (' + DPS_ERR + ')' : '') };
      const live = tv ? {} : liveSk(p, [job]), vZ = meanOf(DPS.evalCtx(p, ctx, Z.add)), vL = Object.keys(live).length ? meanOf(DPS.evalCtx(p, ctx, live)) : 0, gain = vL > 0 ? vZ / vL - 1 : 0;
      onStep && onStep('ฟาร์มไว · จัดแถบ/บัฟ'); const BR = await pickBar(p, ctx, Z.add);
      farm = { type: 'farm', job, k: 0, lv: [Math.min(a0, FREE_LV), Math.min(FREE_LV, Math.max(a0, rng[0][1]))], lvM, mode: 'aoe', wt: ws ? ws.wt : null, orders: toOrders(sn, Z.seq, job), add: Z.add, bar: BR.bar, keep: BR.keep, off: BR.off, offB: BR.offB, dps: BR.dps, maps: planMidsAt(lvM, 2), resetNow: gain >= 0.03 ? gain : 0, lines: lineAt(p, ctx, Z.add) };
      out.push(farm); out.push({ type: 'reset', lv: FREE_LV }); }
    else if (!past) out.push({ type: 'reset', lv: lv0 });
    // 3) ปูทาง: แต่ละช่วงเลือกจาก finalAdd · เรียงตัวที่ช่วยฟาร์มช่วงนั้นก่อน
    let prev = Object.assign({}, base), prevSeq = toSeqA(base); const used = Object.assign({}, base), demP = demF.map(() => 0); for (const id of prevSeq) { const c = segOf(id); for (let q = 0; q <= c; q++) demP[q]++; }
    for (let k = 0; k < chain.length; k++) { const job = chain[k], last = k === kL, a = farm && rng[k][1] > FREE_LV ? Math.max(FREE_LV, rng[k][0]) : rng[k][0], lvM = Math.round((a + rng[k][1]) / 2), mode = last ? modeF : 'aoe';
      const supK = chain.slice(0, k + 1).map((_, q) => chain.slice(q, k + 1).reduce((t, j) => t + ptsOfJob(j), 0) - (q === 0 ? carryNowN(p, chain[0]) : 0)), ctx0 = { mids: [lvM], mode, n, job: job !== p.job ? job : null, snap: snapAt(sn, lvM) };
      const ws = last ? wF : await wsOf(job, ctx0, prev), ctx = Object.assign({}, ctx0, { weapon: ws ? ws.w : null });
      const fit = id => { if ((used[id] || 0) >= (finalAdd[id] || 0)) return false; const c = segOf(id); if (c > k) return false; for (let q = 0; q <= c; q++) if (demP[q] + 1 > supK[q]) return false; return true; };
      const left = Math.max(0, supK[0] - prevSeq.length), R = await greedyAdd(p, ctx, prev, left, fit, st('ปูทาง ' + jobName(job), f => 0.6 + (k + f) / chain.length * 0.35), id => { used[id] = (used[id] || 0) + 1; const c = segOf(id); for (let q = 0; q <= c; q++) demP[q]++; }); if (!R) return { err: 'คำนวณไม่ได้' + (DPS_ERR ? ' (' + DPS_ERR + ')' : '') };
      const seq = prevSeq.concat(R.seq); onStep && onStep('ปูทาง ' + jobName(job) + ' · จัดแถบ/บัฟ'); const BR = await pickBar(p, ctx, R.add);
      out.push({ type: 'path', saved: Math.max(0, supK[0] - seq.length), sh: !!(ws && ws.sh), job, k, hide: !!(farm && rng[k][1] <= FREE_LV), lv: [a, rng[k][1]], lvM, mode, wt: ws ? ws.wt : null, orders: toOrders(sn, seq, job), add: R.add, bar: BR.bar, keep: BR.keep, off: BR.off, offB: BR.offB, dps: BR.dps, maps: planMidsAt(lvM, 2), lines: lineAt(p, ctx, R.add) });
      prev = R.add; prevSeq = seq; if (last) { onStep && onStep('สเตตัส…'); const S2 = await planStats(p, ctx, R.add); out[out.length - 1].stats = S2.stats; } }
    return { phases: out, chain, chainSig: PF.ch.join('>'), n, cat, past, bkey: b.bkey, bname: b.bname, t: Date.now() }; };
  // 🔁 ควรรีเซ็ตไหม: คลาสตอนนี้ แผนต่อจากที่อัป vs แผนรีเซ็ต (ศูนย์) ที่เลเวลเป้าเดียวกัน อาวุธเดียวกัน · ค่ารีเซ็ตจากสูตรเกม · บอกเท่านั้น ไม่รีเซ็ตให้
  const resetCheck = async (pl, mode, n, onStep) => { const p = GM() && GM().player; if (!p) return { err: 'ยังไม่เข้าเกม' }; mode = normMode(mode); n = aoeNOf(n);
    const L = classLv(p), mids = [L.lv], job = p.job, snN = snapAt(makeSnap(p), L.lv), snZ = snapAt(makeSnap(p, job), L.lv);
    const want = (pl.wplan && pl.wplan[job]) || pl.wtype, b = want ? baseWeapons(p, job).find(x => x.wt === want) : null, cw = (p.equip || {}).weapon, weapon = b ? b.w : cw ? { id: cw, u: (p.wu || {}).weapon } : null;
    const A = await planOne(p, { mids, mode, n, snap: snN, weapon }, {}, jobPts(snN, job), (i, k) => onStep && onStep('แผนต่อจากที่อัป ' + i + '/' + k)); if (A.err) return A;
    const Z = await planOne(p, { mids, mode, n, snap: snZ, weapon }, {}, jobPts(snZ, job), (i, k) => onStep && onStep('แผนรีเซ็ต ' + i + '/' + k)); if (Z.err) return Z;
    let price = null, freeTo = null; try { price = NC.skillResetPrice ? +NC.skillResetPrice(p) : null; } catch (e) { } try { if (NC.skillResetCoinPrice && +NC.skillResetCoinPrice(p) === 0) freeTo = 40; } catch (e) { }
    return { job, mode, n, lv: L.lv, gain: gainOf(Z.fin, A.fin), price, freeTo, plv: +p.lv || 1, zero: Z, now: A, wt: want || wtOf(cw), t: Date.now() }; };
  // 📊 คะแนนแผน: ลงตามแผนจนครบแต้ม + สเตตัสตามกติกาในแผน → ค่าทั้ง 4 เป้าหมาย · เทียบ ✨ ของประเภทอาวุธเดียวกัน (ถ้ามี) + เทียบตอนนี้
  const planScore = async (pl, job, AP) => { const p = GM() && GM().player; if (!p) return null; const mids = planMids(p); if (!mids.length) return { err: 'ยังไม่มีแมพฟาร์ม' };
    const from = pl.from === 'zero' ? 'zero' : 'now', sn = snapAt(makeSnap(p, from === 'zero' ? job : null), mids[0]), snNow = snapAt(makeSnap(p), mids[0]);
    const pr = priorAdd(sn, pl, job); if (pr.err) return { err: pr.err }; const add = Object.assign({}, pr.add); allocOrder(sn, (pl.order || {})[job] || [], jobPts(sn, job), add);
    const eff = statEff(pl), sim = statSim(sn.base, statBudget(sn), eff.rules, eff.mode, sn.lv), st = sim.add || {};
    let w = null; if (pl.wtype) { if (pl.wsrc === 'own' && pl.wobj) w = pl.wobj; else { const b = baseWeapons(p, job).find(x => x.wt === pl.wtype); w = b ? b.w : null; } }
    const out = {}, n = aoeNOf(pl.aoeN); for (const m of Object.keys(PL_MODES)) { await plYield(); const ctx = { mids, mode: m, n, job: job !== p.job ? job : null, weapon: w, snap: sn }, v = DPS.evalCtx(p, ctx, add, st), now = DPS.evalCtx(p, { mids, mode: m, n, snap: snNow }, {});
      const best = AP && AP.mode === m && (m !== 'aoe' || AP.n === n) && AP.job === job && (AP.from || 'now') === from && (AP.wsrc || 'starter') === (pl.wsrc || 'starter') ? (AP.res.find(r => r.wt === (pl.wtype || wtOf((p.equip || {}).weapon))) || null) : null;
      out[m] = { abs: meanOf(v), vsNow: gainOf(v, now), score: best && best.fin ? Math.round((gainOf(v, best.fin) + 1) * 100) : null }; }
    return { out, n, job, wt: pl.wtype || wtOf((p.equip || {}).weapon), t: Date.now() }; };
  // ตัวคูณธาตุ + เวลาฆ่า + EXP/นาที ของชุดเราในแมพนี้ (จากสูตรเกม) · sync = คำนวณแมพนี้ทันที · null = ไม่มีมอน/ยังคำนวณไม่เสร็จ
  // ตอนบอทกำลังฟาร์ม แผงไม่คำนวณคาดการณ์ DPS/แนะนำแมพใหม่ (การคำนวณสลับค่าตัวละครจริงชั่วคราว + เรียกฟังก์ชันตีของเกมหลายพันครั้ง → เคยเจอสกิลเที่ยงคืนรัว จอแดง เกมกระตุกตอนเปิดแท็บฟาร์ม) · ใช้ค่าเดิมที่คำนวณไว้ · ปุ่ม "คำนวณตอนนี้" เปิดให้คำนวณ 15 วิ
  const farmingNow = () => { try { if (!S.running) return false; const gm = gameMap(); return !!gm && gm !== 'camp' && gm !== cfg.campMap; } catch (e) { return false; } };
  const calcOpen = () => Date.now() < (S.calcUntil || 0);
  const calcFrozen = () => !!S._inUi && farmingNow() && !calcOpen();
  const elCache = {};
  // ===== 📐 โมเดลเสริมสูตร (v1.47.225) =====
  //  1) เพดานมอนเกิดใหม่ (ไม่ขึ้นกับคลาส): แมพมีมอนจำนวนคงที่ N ตัว (NC.MAPS[id].spawns) ตายแล้วเกิดใหม่ที่เดิมหลัง 22 วิ (entities.js: respawns.push({..., t: 22}))
  //     → ฆ่าได้ไม่เกิน N×60/22 ต่อนาที · ตีแรงจนมอนหมดแมพก็ต้องรอเกิด · คิดด้วยโมเดลคิวแหล่งจำกัด (machine-repairman, MVA): ผู้เล่น 1 คนฆ่าตัวละ s = เวลาฆ่า/โดนกี่ตัว, มอน N ตัวกลับมาหลัง Z=22 วิ
  //     สูตรเดิม (60/s) ถือว่ามอนมีให้ตีไม่จำกัด → คลาดบวกเมื่อ DPS สูง · ยังไม่รวมเวลาเดินระหว่างจุด (ปล่อยให้ระบบเรียนรู้ชดเชย)
  //  2) ดาเมจเสริมที่สูตรไม่มี (สกิลซ่อนอย่างโปรอาวุธ/วิชามอน ที่ไม่ใช่ปฏิกิริยาและไม่อยู่ในสกิลที่สูตรคิด) = สัดส่วนต่อตัวเทียบดาเมจที่สูตรคิด ต่อชุดบิลด์ (วัดจากเกมจริงเก็บอัตโนมัติ) → DPS สูตร ×(1+สัดส่วน)
  const MDK = 'ncbot_model_v1', MD_Z = 22;
  //  3) เวลาเดิน/หาเป้าต่อตัว (วัดจากเกมจริงหลังฆ่าแต่ละตัว): โจร ~0.46 · นักเดินทาง ~0.7 · นักธนู ~0.9 วิ (ทุกคลาสที่ตีทีละตัว ไม่ขึ้นกับระยะอาวุธ) · ตีหมู่ (ao→2) เป้าถัดไปอยู่ในวงแล้ว → × (2−ao)² · ค่ากลาง 0.7 (ประมาณจาก 4 คลาส ยังไม่แม่นเป๊ะ)
  const MD_WALK = 0.7;
  const MD = (() => { const z = { on: true, xs: {}, ek: {}, kk: {}, dirty: false, v: 0, xsT: 0 }; try { const o = JSON.parse(localStorage.getItem(MDK) || '{}'); z.on = o.on !== false; if (o.xs && typeof o.xs === 'object') z.xs = o.xs; if (o.ek && typeof o.ek === 'object') z.ek = o.ek; if (o.kk && typeof o.kk === 'object') z.kk = o.kk; } catch (e) { } return z; })();
  const mdSave = () => { MD.dirty = false; try { localStorage.setItem(MDK, JSON.stringify({ on: MD.on, xs: MD.xs, ek: MD.ek, kk: MD.kk })); } catch (e) { } };
  setInterval(() => { if (MD.dirty) mdSave(); }, 30000); window.addEventListener('pagehide', () => { if (MD.dirty) mdSave(); });
  /* v1.47.233: ตัวคูณ EXP ที่เรียนรู้จากของจริง (ต่อตัวละคร) = EXP จริงที่ได้ ÷ EXP ที่สูตรคิดให้ฆ่าจำนวนเท่ากัน
     เหตุ: เซิร์ฟเวอร์คูณ EXP (อีเวนต์ ×5 ฯลฯ) และใช้ตัวลดตามเลเวลต่างจากตารางในสูตร → สูตรเดิมคาด EXP ต่ำ/สูงได้หลายเท่า (โจร Lv22: จริง ≈7× สูตร · นักธนู Lv16: จริง ≈1.8×) · ใช้กับทุกแมพของตัวละครนั้น (ไม่กระทบอันดับแมพ) */
  const ekKey = () => { const p = GM() && GM().player; return p && p.name ? 'm:' + p.name : '';   /* charKey() ของออนไลน์ = ไอดีบัญชี (ตัวละครทุกตัวได้ค่าเดียวกัน) → ใช้ชื่อตัวละคร */ };
  /* v1.47.242: ตัวคูณ EXP ที่เกม/เซิร์ฟเวอร์ให้ "ชั่วคราวต่อตัวละคร" อ่านตรงจากสถานะเกม (ไม่ต้องเดา/เรียนรู้):
     catchUp = แสงนำทาง (ตามหลังเลเวลกลางของ 100 อันดับแรก: +0.5/+1/+1.5) · rested = ไออุ่นกองไฟ (EXP ×2 จนแต้มหมด) · อีเวนต์ ×N (NC.OnlineExpX5)
     เกมคิด EXP = มอน × (1 + (อีเวนต์−1) + พรีเมียม 0.25 + แสงนำทาง) × (ไออุ่น ? 2 : 1) → โจร Lv24 (แสงนำทาง +150% + ไออุ่น): จริง ≈ 6× สูตรเดิม = (1+1.5)×2×พรีเมียม ≈ 5.5 (วัดจากฮิตจริง 12 ตัว ได้ 4.9–6.7) · ค่าที่เหลือ (พรีเมียม/ส่วนต่างตารางเลเวล) ให้ ek เรียนรู้ต่อ */
  const emNow = () => { try { const sf = window.NC && NC.Online && NC.Online.snap && NC.Online.snap.self; if (!sf) return null; let ev = 0; try { const r = +NC.OnlineExpX5.rate(); if (r > 1) ev = r - 1; } catch (e) { } const cu = +sf.catchUp > 0 ? +sf.catchUp : 0, rs = +sf.rested > 0 ? 2 : 1; return { k: (1 + ev + cu) * rs, cu, rs, ev, pts: +sf.rested > 0 ? +sf.rested : 0 }; } catch (e) { return null; } };
  const LEARN = false;   // v1.47.260: ปิดการเรียนรู้ทั้งหมดไว้ก่อน (ตัวคูณตัวละคร ek/kk, ค่ารายแมพ LR) → ใช้สูตรล้วน · ข้อมูลที่เคยเก็บยังอยู่ แต่ไม่ถูกใช้และไม่เก็บเพิ่ม · เปิดกลับ = true
  const ekNow = () => { if (!LEARN) return 1; try { const o = MD.ek[ekKey()]; return o && o.n >= 2 ? Math.max(0.05, Math.min(50, o.v)) : 1; } catch (e) { return 1; } };
  /* v1.47.243: ตัวคูณ "ฆ่า/นาที จริง ÷ สูตร" ของตัวละครนี้ (เรียนรู้เองจากการฟาร์มจริง · ไม่มีปุ่ม) · ใช้เท่ากันทุกแมพ → ไม่เปลี่ยนอันดับแมพ แค่ทำให้ตัวเลขใกล้ของจริง
     เหตุ (วัดจริง 10 ธ.ค.): เซิร์ฟเวอร์คิดเลือด/ดาเมจต่างจากตารางไคลเอนต์ + ลำดับสกิลที่เกมกดเองต่างจากที่สูตรสมมติ + มอนรุม → ความคลาดเคลื่อนต่างกันตามคลาส (โจร ×0.9–2 · นักธนู ×1.5) แก้ที่ค่ากลางตัวเดียวไม่ได้ */
  const kkNow = () => { if (!LEARN) return 1; try { const o = MD.kk[ekKey()]; return o && o.n >= 2 ? Math.max(0.4, Math.min(3, o.v)) : 1; } catch (e) { return 1; } };
  const mdMobs = id => { try { const M = (window.NC && NC.MAPS || {})[id]; if (!M || !Array.isArray(M.spawns)) return 0; let n = 0; for (const x of M.spawns) if (x && !/^chest/.test(x[0]) && !(NC.BOSSES && NC.BOSSES[x[0]]) && +x[1] > 0) n += Math.round(+x[1]); return Math.min(400, n); } catch (e) { return 0; } };
  const mdQueue = (N, sv) => { if (!(N >= 1) || !(sv > 0)) return 0; let Q = 0, X = 0; for (let n = 1; n <= N; n++) { const R = sv * (1 + Q); X = n / (R + MD_Z); Q = X * R; } return X * 60; };   // ฆ่า/นาที ที่ผู้เล่น 1 คน มอน N ตัว
  const mdXs = () => { try { const bk = lrBkNow(), o = bk && MD.xs[bk]; return o && o.n >= 6 ? Math.max(0, Math.min(1, o.v)) : 0; } catch (e) { return 0; } };
  const elOf = (id, sync) => { try { if (!id || isQuarry(id)) return null; if (calcFrozen()) return elCache[id] || null; const A = myAtk(); if (!A) return null; const r = DPS.get(id, A, sync); if (!r) return null;
    const ao = r.aoe || 1, okT = r.ttk > 0 && isFinite(r.ttk), kpm0 = okT ? 60 / r.ttk * ao : 0;
    /* v1.47.241: ระยะอาวุธ — ตีไกล (ธนู 675–900, คทา/ออร์บ/ปืน ~720–800) มอนส่วนใหญ่อยู่ในระยะตลอด ไม่ต้องเดินหาเป้า (ห่างกันเฉลี่ย ~160px ในโซนมอนของแมพ) · ตีใกล้ (ไม่มี range ในไอเท็ม) เดินเต็ม MD_WALK
       วัดจริงนักธนู Lv18 ไร่ฟักทอง: ฆ่า ~46–58/นาที vs สูตรเดิม 36 (เดิน 0.7 วิ/ตัว) → เดินจริง ~0.2 วิ/ตัว ≈ ×0.25 · โจร (ตีใกล้) ไม่เปลี่ยน */
    const rngK = () => { try { const it = (NC.ITEMS || {})[((GM().player || {}).equip || {}).weapon], R = it && +it.range; return R > 0 ? Math.max(0.25, Math.min(1, 1 - 0.75 * (R - 200) / 500)) : 1; } catch (e) { return 1; } };
    const wk = MD_WALK * Math.pow(Math.max(0, 2 - ao), 2) * rngK();   // เวลาเดิน/หาเป้าต่อตัว × (2−ao)² (ตีหมู่ ao≥2 = เป้าถัดไปอยู่ในวงอยู่แล้ว ไม่ต้องเดิน · FSTONE ao 1.8 → ~0.03 วิ) (v1.47.232)
    let kpm = kpm0, nm = 0, cap = 0, xs = 0, dps = r.dps, ttk = r.ttk;
    if (okT && MD.on) { xs = 0; dps = r.dps * (1 + xs);   /* v1.47.232: ปิดดาเมจเสริมที่เรียนรู้ (mdXs) ออกจากค่ากลาง — แถวสูตรรวมตรงกับของจริงอยู่แล้ว (FSTONE: แถว 49.8k vs จริง 50.2k) การบวก xs +26% = นับซ้ำ */ ttk = r.ttk / (1 + xs); nm = mdMobs(id); kpm = nm >= 1 ? mdQueue(nm, ttk / ao + wk) : 60 / (ttk / ao + wk); cap = nm >= 1 ? nm * 60 / MD_Z : 0; }   // ใส่ดาเมจเสริม + เพดานมอนเกิดใหม่
    const xpm0 = kpm0 > 0 ? r.expMin * ao * kpm / kpm0 : r.expMin * ao, ek = ekNow(), em = emNow(), emk = em ? em.k : 1, kk = kkNow();
    return (elCache[id] = Object.assign({ W: A.W, skip: A.skip }, r, { dps, ttk, kpm: kpm * kk, kpmF: kpm, kk, kpm0, wk, nm, cap, xs, xpm: xpm0 * kk * ek * emk, xpm0, ek, emk })); } catch (e) { return null; } };
  const frozenNote = () => calcFrozen() ? '<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:' + C.dim + ';margin:4px 0"><span style="flex:1;min-width:0">⏸ ตอนฟาร์มใช้ค่าเดิม (กันเกมกระตุก)</span><span data-a="calcnow" title="คำนวณใหม่ 15 วินาที (ช่วงนี้เกมอาจกระตุก)" style="flex:none;cursor:pointer;border:1px solid ' + C.line + ';border-radius:7px;padding:0 8px">คำนวณตอนนี้</span></div>' : '';
  const fmtK = k => !(k > 0) ? '—' : k >= 10 ? Math.round(k) + '' : k.toFixed(1);   // ฆ่าได้ต่อนาที
  const fmtT = t => !(t > 0) || !isFinite(t) ? '—' : t < 10 ? t.toFixed(1) + ' วิ' : Math.round(t) + ' วิ';
  // ===== 📏 วัดดาเมจจริงระหว่างฟาร์ม เทียบกับสูตร =====
  // ออนไลน์: เซิร์ฟส่งผลการตีทุกครั้งมาที่ online/world.js onCombat ซึ่งเรียก NC.Auto.combat(game, e, ev, mine) ก่อนทุกอย่าง → ดักตรงนี้ (เลขจริงของเซิร์ฟ)
  //   ev = { damage, dead, hp, skillId ('' = ตีธรรมดา), crit, miss/evade/refused, dot } · ฮิตที่ฆ่า: damage ถูกตัดไม่เกินเลือดที่เหลือ → DPS คิดจากฮิตที่ยังไม่ฆ่า
  // ร่ายอัตโนมัติ: เหตุการณ์ 'skill'/'cast' ที่มี ev.auto (NC.OnlineWorld.eventHooks) → ฮิตของเวทนั้นภายใน 2 วิ = ร่ายอัตโนมัติ
  const MS_WIN = K.MS_WIN, MS_GAP = K.MS_GAP, MS_SEG = K.MS_SEG;
  const MS = { xps: [], xpL: null, reacts: [], key: '', map: '', hits: [], kills: [], deaths: [], mons: new Map(), autoAt: {}, t0: 0, atk: null, hook: false, ev: false };
  const measReset = (key, map) => { try { stEnd(MS.map !== map); } catch (e) { } MS.key = key; MS.map = map; MS.hits = []; MS.xps = []; MS.xpL = null; MS.reacts = []; MS.kills = []; MS.deaths = []; MS.mons = new Map(); MS.t0 = Date.now(); };
  const MS_TH = { basic: 'ตีธรรมดา', skill: 'สกิล', pet: 'หุ่น/สัตว์', auto: '🔮 ร่ายอัตโนมัติ', fusion: '🌀 เวทผสม', dot: 'ดาเมจต่อเนื่อง', other: 'อื่นๆ' };
  const measTag = sid => { if (!sid) return 'basic'; if (sid === 'am_weave') return 'fusion'; if (Date.now() - (MS.autoAt[sid] || 0) < 2000) return 'auto';
    const A = MS.atk; if (A && A.src.some(x => x.id === sid && !x.tag)) return 'skill'; if (['fireball', 'frostdiver', 'thunder'].includes(sid) && skLv('mg_autospell') > 0) return 'auto'; return 'other'; };
  // นับมอนที่ฆ่าจริงแยกชนิด ต่อแมพ (เก็บข้ามรีเฟรช · ใช้ในแผงดรอปโหมด "เจอจริง") · ชนิดมอนอ่านจาก e.type (เกมใช้ NC.MONSTERS[e.type])
  const KS = (() => { try { const o = JSON.parse(localStorage.getItem('ncbot_kills_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } })();
  let ksDirty = false;
  const ksFlush = () => { if (!ksDirty) return; ksDirty = false; try { localStorage.setItem('ncbot_kills_v1', JSON.stringify(KS)); } catch (e) { } };
  setInterval(ksFlush, 30000); window.addEventListener('pagehide', ksFlush);
  // v1.48.134/135: สถิติฆ่า/นาทีที่วัดจริง ต่อแมพ (แยกตามตัวละคร · เก็บข้ามรีเฟรช) · เก็บ "ค่าวัดล่าสุด" ของแต่ละแมพ: ฟาร์มครบ 5 นาที (นับเฉพาะเวลาฟาร์มจริง) → เขียนทับค่าเก่าของแมพนั้น
  // บันทึกเฉพาะช่วงที่ครบ 5 นาที · ออกจากแมพ/ปิดเกม/เปลี่ยนเลเวล-อาวุธ-สกิล ก่อนครบ → ทิ้งช่วงที่ค้าง (ค่าเก่ายังอยู่) · ระหว่างวัดโชว์ค่าชั่วคราวในหน้าสถิติ (stLive) แต่ยังไม่บันทึก
  // วินาทีที่ฟาร์ม = เหมือน measSum: ฮิตห่างกันเกิน 30 วิ นับแค่ 30 วิ (กลับค่าย/หนีบอส/ตาย ไม่ถูกนับเป็นเวลาฟาร์ม)
  const ST_KEY = 'ncbot_mapstat_v1', ST_WIN = 300;
  const ST = (() => { try { const o = JSON.parse(localStorage.getItem(ST_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } })();
  let stDirty = false, stP = null;   // stP = ช่วงที่กำลังวัด { ck, map, k, w, last }
  const stFlush = () => { try { if (stDirty) { stDirty = false; localStorage.setItem(ST_KEY, JSON.stringify(ST)); } } catch (e) { } };
  const stEnd = save => { try { const P = stP; stP = null; if (save && P && P.w >= ST_WIN && P.k > 0) { (ST[P.ck] || (ST[P.ck] = {}))[P.map] = { k: P.k, w: Math.round(P.w * 10) / 10, t: Date.now() }; stDirty = true; stFlush(); } } catch (e) { } };
  setInterval(stFlush, 15000); window.addEventListener('pagehide', () => { stEnd(true); stFlush(); });
  const stNote = (map, now, dead) => { try { const ck = charKey() || '_'; if (stP && (stP.map !== map || stP.ck !== ck)) stEnd(true); if (!stP) stP = { ck, map, k: 0, w: 0, last: 0 };
    const P = stP; P.w += P.last ? Math.min(30, (now - P.last) / 1000) : 1; P.last = now; if (dead) P.k++; if (P.w >= ST_WIN) stEnd(true); } catch (e) { } };
  const stGet = map => { try { const ck = charKey() || '_', r = (ST[ck] || {})[map];
    if (!r || !(r.w > 0) || !(r.k > 0)) return null; return { kpm: r.k / r.w * 60, w: r.w, t: r.t, ok: true }; } catch (e) { return null; } };
  const stClear = () => { try { const ck = charKey() || '_'; delete ST[ck]; if (stP && stP.ck === ck) stP = null; stDirty = true; stFlush(); } catch (e) { } };
  const stLive = map => { try { const P = stP; if (!P || P.map !== map || P.ck !== (charKey() || '_') || P.w < 30 || P.k < 2) return null; return { kpm: P.k / P.w * 60, w: P.w, left: Math.max(0, ST_WIN - P.w) }; } catch (e) { return null; } };   // ช่วงที่กำลังวัดของแมพนี้ (ชั่วคราว ยังไม่เขียนทับ)
  const stLeft = () => { try { const P = stP; return P && P.ck === (charKey() || '_') ? { map: P.map, left: Math.max(0, ST_WIN - P.w) } : null; } catch (e) { return null; } };
  const stDur = sec => sec >= 3600 ? Math.floor(sec / 3600) + ' ชม. ' + Math.round(sec % 3600 / 60) + ' น.' : Math.max(1, Math.round(sec / 60)) + ' น.';
  const stAgo = t => { const d = (Date.now() - t) / 86400000; return d < 1 ? 'วันนี้' : Math.floor(d) + ' วันก่อน'; };
  const spOf = e => { try { const M = NC.MONSTERS || {}; for (const k of ['type', 'sp', 'species', 'monster', 'kind']) { const v = e && e[k]; if (typeof v === 'string' && M[v]) return v; } } catch (x) { } return ''; };
  const ksNote = (map, e) => { const sp = spOf(e); if (!sp) { if (!S.ksWarn) { S.ksWarn = 1; try { log('⚠ นับมอนจริง: อ่านชนิดมอนจากเหตุการณ์ฆ่าไม่ได้ (ฟิลด์: ' + Object.keys(e || {}).slice(0, 14).join(',') + ') → โหมด "เจอจริง" ใช้ไม่ได้'); } catch (x) { } } return; }
    const o = KS[map] || (KS[map] = {}); o[sp] = (o[sp] || 0) + 1; ksDirty = true; if (!S.ksOk) { S.ksOk = 1; try { log('นับมอนจริง: อ่านชนิดมอนได้ (' + sp + ')'); } catch (x) { } } };
  const measHit = (e, ev) => { try {
    if (!e || !ev || ev.pvp || e.dummy || !MS.map || gameMap() !== MS.map) return;
    const now = Date.now(); stNote(MS.map, now, !!ev.dead);
    if ((MS.keyLog || 0) < 4) { MS.keyLog = (MS.keyLog || 0) + 1; try { log('🔎 ฟิลด์ข้อมูลการตี: ' + Object.keys(ev).map(k => { const v = ev[k]; return /el|attr|type|kind|react|school|dmg|tag/i.test(k) && (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') ? k + '=' + String(v).slice(0, 16) : k; }).join(', ')); } catch (x) {} }
    if (ev.miss || ev.evade || ev.refused) { MS.hits.push({ t: now, d: 0, miss: 1 }); return; }
    const d = Math.max(0, +ev.damage || 0), sid = ev.skillId || '', tag = ev.dot ? 'dot' : measTag(sid), id = e.sid || e.id || e, dk = ev.dot ? String(ev.dotKind || ev.dotType || ev.status || ev.kind || ev.key || ev.element || ev.el || '') : '';
    if (tag === 'other' && sid) { const sn = S.otherSeen || (S.otherSeen = {}); if (!sn[sid] && Object.keys(sn).length < 14) { sn[sid] = 1; try { log('✧ ฮิตกลุ่ม "อื่นๆ" จากสกิลซ่อน: ' + sid); } catch (x) { } } }   // ไว้รู้ว่า "อื่นๆ" คืออะไร
    let rk = ''; if (sid === 'reaction') { for (let i = MS.reacts.length - 1; i >= 0 && now - MS.reacts[i].t <= 1500; i--) if (MS.reacts[i].t <= now) { rk = MS.reacts[i].key; break; } }   // ดาเมจปฏิกิริยา → จับคู่กับเหตุการณ์ปฏิกิริยาล่าสุดภายใน 1.5 วิ
    MS.hits.push({ t: now, d, tag, sid, dk, sp: spOf(e), tid: id, crit: !!ev.crit, dot: !!ev.dot, kill: !!ev.dead, rk });
    let m = MS.mons.get(id); if (!m) { m = { t0: now, dmg: 0, n: 0, maxHp: +e.maxHp || 0 }; MS.mons.set(id, m); }
    if (!ev.dot) m.n++; m.dmg += d; m.last = now; if (e.maxHp) m.maxHp = +e.maxHp;
    if (ev.dead) { MS.deaths.push(now); ksNote(MS.map, e); MS.mons.delete(id); if (m.maxHp > 0 && m.dmg >= m.maxHp * 0.8) MS.kills.push({ t: now, span: (now - m.t0) / 1000, n: m.n }); }   // เราตีเองเกือบทั้งหมด (≥ 80% ของเลือด) ถึงนับเวลาฆ่า
  } catch (x) {} };
  const measHook = () => { try {
    const A = window.NC && NC.Auto; if (A && typeof A.combat === 'function' && !A.combat._ncb) { const f0 = A.combat; const f = function (game, e, ev, mine) { if (mine) measHit(e, ev); return f0.apply(this, arguments); }; f._ncb = 1; A.combat = f; }
    MS.hook = !!(A && A.combat && A.combat._ncb);
    const W = window.NC && NC.OnlineWorld; if (!MS.ev && W && Array.isArray(W.eventHooks)) { MS.ev = true; W.eventHooks.push(ev => { try { if (ev && ev.type === 'reaction' && ev.key) { MS.reacts.push({ t: Date.now(), key: String(ev.key), tid: ev.targetId }); if (MS.reacts.length > 400) MS.reacts.splice(0, 200); if ((MS.rkLog || 0) < 3) { MS.rkLog = (MS.rkLog || 0) + 1; log('🔎 ปฏิกิริยา: ' + Object.keys(ev).map(k => k + (typeof ev[k] === 'string' || typeof ev[k] === 'number' ? '=' + String(ev[k]).slice(0, 14) : '')).join(', ')); } }
      if (ev && ev.auto && ev.skillId && (ev.type === 'skill' || ev.type === 'cast')) { const me = charKey(); if (!me || ev.actorId === me || ev.sourceId === me) MS.autoAt[ev.skillId] = Date.now(); } } catch (x) {} }); }
  } catch (x) {} };
  setInterval(() => { try { measHook(); const g = GM(), p = g && g.player, map = gameMap(); if (!p || !map || map === cfg.campMap || map === 'camp') return;
    const A = myAtk(); if (!A) return; MS.atk = A; const k = A.key + '|' + p.lv + '|' + p.job + '|' + ((p.equip || {}).weapon || '');   // เปลี่ยนสกิลที่ติ๊ก/อาวุธ/เลเวล/แมพ → เริ่มวัดใหม่
    if (k !== MS.key || map !== MS.map) measReset(k, map);
    const cut = Date.now() - MS_WIN; while (MS.hits.length && MS.hits[0].t < cut) MS.hits.shift(); while (MS.kills.length && MS.kills[0].t < cut) MS.kills.shift(); while (MS.deaths.length && MS.deaths[0] < cut) MS.deaths.shift();
    for (const [id, m] of MS.mons) if (Date.now() - m.last > 60000) MS.mons.delete(id);
    try { const p = GM() && GM().player; if (p && p.lv && p.xp != null && MS.map && gameMap() === MS.map) { const L = MS.xpL, now = Date.now();   // EXP จริงที่ได้ (ค่าดิบ) · ข้ามเลเวลอัป = เหลือของเลเวลเก่า + ของใหม่
      if (L && L.lv === p.lv && p.xp >= L.xp) { if (p.xp > L.xp) MS.xps.push({ t: now, d: p.xp - L.xp }); }
      else if (L && p.lv === L.lv + 1) { const xn = +NC.xpNext(L.lv); if (xn > 0) MS.xps.push({ t: now, d: Math.max(0, xn - L.xp) + p.xp }); }
      MS.xpL = { lv: p.lv, xp: p.xp }; } while (MS.xps.length && MS.xps[0].t < Date.now() - MS_WIN) MS.xps.shift(); } catch (e) { }
    if (Date.now() - MD.xsT > 30000) { MD.xsT = Date.now(); mdXsTick(); ekTick(); }
  } catch (e) {} }, 2000);
  // ดาเมจเสริม (ที่สูตรไม่มี) ÷ ดาเมจที่สูตรคิด · ต่อตัว (หารจำนวนตัวที่โดนต่อครั้ง) · จากฮิตจริง 5 นาทีล่าสุด
  const mdXsNow = () => { const A = MS.atk, m = measSum(); if (!A || !m || !m.enough || !(m.act > 0)) return null;
    const mod = new Set((A.src || []).map(x => x.id)), now = Date.now(), H = MS.hits.filter(h => h.t >= now - MS_WIN && !h.miss && !h.dot), G = {};
    for (const h of H) { const um = h.tag === 'other' && h.sid && h.sid !== 'reaction' && !mod.has(h.sid), k = (um ? 'u|' : 'm|') + (h.sid || ''), o = G[k] || (G[k] = { u: um, d: 0, st: 0, ids: 0, cur: null }); o.d += h.d;
      if (o.cur && h.t - o.cur.t <= 150) o.cur.s.add(h.tid); else { if (o.cur) { o.st++; o.ids += o.cur.s.size; } o.cur = { t: h.t, s: new Set([h.tid]) }; } }
    let u = 0, mo = 0; for (const k in G) { const o = G[k]; if (o.cur) { o.st++; o.ids += o.cur.s.size; } const one = o.ids > 0 ? o.d * (o.st / o.ids) / m.act : 0; if (o.u) u += one; else mo += one; }
    return mo > 0 ? Math.min(1, u / mo) : null; };
  const EMH = [];   // ประวัติตัวคูณ EXP ของเกม (เวลา, ค่า) → ไว้เช็คว่าตอนวัดตัวคูณไม่เปลี่ยน (ไออุ่นหมดกลางช่วง = ไม่เรียนรู้)
  const ekTick = () => { try { const em = emNow(), emk = em ? em.k : 1, nowT = Date.now(); if (em) { if (!EMH.length || EMH[EMH.length - 1][1] !== emk) EMH.push([EMH.length ? nowT : 0, emk]); while (EMH.length > 40) EMH.shift(); }
    const refresh = () => { const ek0 = ekNow(), kk0 = kkNow(); for (const k in elCache) { const c = elCache[k]; if (c && c.xpm0 > 0 && (c.ek !== ek0 || c.emk !== emk || c.kk !== kk0)) { c.kpm = (c.kpmF || c.kpm) * kk0; c.xpm = c.xpm0 * kk0 * ek0 * emk; c.ek = ek0; c.emk = emk; c.kk = kk0; } } };
    refresh();
    if (!MS.hook || !MS.map || gameMap() !== MS.map || measEl() < 150000 || !em) return; const m = measSum(), r = elCache[MS.map]; const kF = r && (r.kpmF || r.kpm);
    if (!m || m.deathN < 25 || !(m.xpm > 0) || !r || !(kF > 0) || !(r.xpm0 > 0) || !(m.kpm > 0)) return;
    const t0 = nowT - measEl(); if (EMH.some(h => h[0] > t0)) return;   // ตัวคูณโบนัสของเกมเปลี่ยนระหว่างช่วงวัด → ข้าม
    if (!LEARN) return; const ck = ekKey(); if (!ck) return;
    const q = m.xpm / (r.xpm0 / kF * m.kpm * emk);   // EXP ต่อตัว จริง ÷ สูตร (ไม่ปนความผิดของ ฆ่า/นาที)
    if (q > 0.02 && q < 100) { const o = MD.ek[ck] || (MD.ek[ck] = { v: q, n: 0 }); o.n = Math.min(20, o.n + 1); o.v += (q - o.v) / o.n; o.t = Date.now(); MD.dirty = true; }
    const qk = m.kpm / kF;   // ฆ่า/นาที จริง ÷ สูตร (ก่อนคูณตัวเรียนรู้)
    if (qk > 0.2 && qk < 6) { const o = MD.kk[ck] || (MD.kk[ck] = { v: qk, n: 0 }); o.n = Math.min(12, o.n + 1); o.v += (qk - o.v) / o.n; o.t = Date.now(); MD.dirty = true; }
    refresh(); } catch (e) { } };
  const mdXsTick = () => { try { if (!MS.hook || !MS.map || gameMap() !== MS.map || measEl() < 120000) return; const x = mdXsNow(); if (x == null) return; const bk = lrBkNow(); if (!bk) return;
    const o = MD.xs[bk] || (MD.xs[bk] = { v: x, n: 0 }); o.n = Math.min(40, o.n + 1); o.v += (x - o.v) / o.n; o.t = Date.now(); MD.dirty = true; MD.v++;
    const ks = Object.keys(MD.xs); if (ks.length > 40) { ks.sort((a, b) => (MD.xs[a].t || 0) - (MD.xs[b].t || 0)); delete MD.xs[ks[0]]; } } catch (e) { } };
  const mean = a => a.reduce((t, x) => t + x, 0) / (a.length || 1);
  const ci = a => { if (a.length < 4) return null; const m = mean(a); if (!(m > 0)) return null; const sd = Math.sqrt(a.reduce((t, x) => t + (x - m) ** 2, 0) / (a.length - 1)); return 1.96 * sd / Math.sqrt(a.length) / m; };   // ช่วงคลาด 95% (สัดส่วนของค่าเฉลี่ย)
  const measSum = () => {
    const H = MS.hits.filter(h => h.t >= Date.now() - MS_WIN); if (!H.length) return null;
    // เวลาที่กำลังตี: ฮิตห่างกันไม่เกิน 3 วิ = ตีต่อเนื่อง · ห่างกว่านั้น = เดิน/หามอน (ไม่นับ) · เริ่มช่วงใหม่นับ 1 จังหวะตีปกติ
    const gs = []; for (let i = 1; i < H.length; i++) { const g = (H[i].t - H[i - 1].t) / 1000; if (g > 0.05 && g <= MS_GAP) gs.push(g); }
    const med = gs.length ? gs.slice().sort((a, b) => a - b)[gs.length >> 1] : 0.5;
    const segs = []; let cur = { t: 0, n: 0, tag: {} }, act = 0;
    for (let i = 0; i < H.length; i++) { const h = H[i], g = i ? (h.t - H[i - 1].t) / 1000 : Infinity, dt = g <= MS_GAP ? g : med; act += dt; cur.t += dt;
      if (!h.miss) { cur.n++; cur.tag[h.tag] = (cur.tag[h.tag] || 0) + 1; }
      if (cur.t >= MS_SEG) { segs.push(cur); cur = { t: 0, n: 0, tag: {} }; } }
    const real = H.filter(h => !h.miss), main = real.filter(h => !h.dot), live = real.filter(h => !h.kill);   // ฮิตที่ฆ่าโดนตัดดาเมจ → ใช้ฮิตที่ยังไม่ฆ่าหาดาเมจต่อฮิต
    const tags = {}; for (const h of real) { const T = tags[h.tag] || (tags[h.tag] = { n: 0, d: [], sids: {} }); T.n++; if (!h.kill) T.d.push(h.d); if (h.sid) T.sids[h.sid] = 1; { const kk = h.sid || h.dk || ''; if (kk) { T.sd = T.sd || {}; T.sn = T.sn || {}; T.sd[kk] = (T.sd[kk] || 0) + (h.d || 0); T.sn[kk] = (T.sn[kk] || 0) + 1; } } }
    // โดนกี่ตัวต่อครั้ง: ฮิตจากสิ่งเดียวกันภายใน 0.15 วิ = ครั้งเดียว · นับมอนไม่ซ้ำ (สายฟ้าฟาด Lv10 ผ่า 6 ตัว · ลูกเวทตีธรรมดา 3 ลูกใส่ตัวเดียว = 1 ตัว)
    { const cnt = {}, cur = {}, close = o => { const T = tags[o.tag]; T.strikes = (T.strikes || 0) + 1; cnt[o.tag] = (cnt[o.tag] || 0) + o.ids.size; };
      for (const h of real) { if (h.dot) continue; const k = h.tag + '|' + h.sid, o = cur[k]; if (o && h.t - o.t <= 150) { o.ids.add(h.tid); continue; } if (o) close(o); cur[k] = { t: h.t, tag: h.tag, ids: new Set([h.tid]) }; }
      for (const k in cur) close(cur[k]);
      for (const k in tags) { const T = tags[k]; T.tgt = T.strikes ? Math.max(1, cnt[k] / T.strikes) : 1; } }
    let dps = 0, one = 0; for (const k in tags) { const T = tags[k]; T.per = T.d.length ? mean(T.d) : null; T.dps = T.per != null && act > 0 ? T.n / act * T.per : null; T.one = T.dps != null ? T.dps / T.tgt : null; if (T.dps) { dps += T.dps; one += T.one; } }
    const full = segs.filter(s => s.t >= MS_SEG * 0.9), rate = full.map(s => s.n / s.t), mR = ci(rate), mD = live.length >= 30 ? ci(live.map(h => h.d)) : null;
    const dpsM = mR != null && mD != null ? Math.sqrt(mR * mR + mD * mD) : null;   // คลาดจากจังหวะตี + ดาเมจต่อฮิต
    for (const k in tags) { const T = tags[k], r = full.map(s => (s.tag[k] || 0) / s.t), a = ci(r), b = T.d.length >= 10 ? ci(T.d) : null; T.m = a != null && b != null ? Math.sqrt(a * a + b * b) : null; }
    // ฆ่าได้ต่อนาที (ของจริง): มอนที่ตายด้วยฮิตเรา ÷ เวลาอยู่ฟาร์ม (รวมเดินหามอน · ช่วงว่างเกิน 30 วิ = กลับค่าย/อื่นๆ ไม่นับ)
    let wall = med; for (let i = 1; i < H.length; i++) wall += Math.min(30, (H[i].t - H[i - 1].t) / 1000);
    const deathN = MS.deaths.filter(t => t >= Date.now() - MS_WIN).length, kpm = wall > 0 ? deathN / wall * 60 : 0;
    const KL = MS.kills.filter(k => k.t >= Date.now() - MS_WIN), multi = KL.filter(k => k.n >= 2), ttks = multi.map(k => k.span * k.n / (k.n - 1));   // n ฮิต = n ช่วงเวลาตี (ฮิตแรกมาหลังเริ่มตี 1 ช่วง)
    const xpD = MS.xps.filter(x => x.t >= Date.now() - MS_WIN).reduce((t, x) => t + x.d, 0), xpm = wall > 0 ? xpD / wall * 60 : 0;
    return { xpm, xpD, wall, deathN, kpm, kpmM: deathN >= 10 ? 1.96 / Math.sqrt(deathN) : null, n: real.length, miss: H.length - real.length, all: H.length, crit: main.length ? main.filter(h => h.crit).length / main.length : 0, act, dps, one, tgt: one > 0 ? dps / one : 1, dpsM, enough: full.length >= 4 && live.length >= 30, oneShot: KL.length - multi.length, kN: KL.length,
      ttk: ttks.length ? mean(ttks) : null, ttkM: ttks.length >= 5 ? ci(ttks) : null, tags, liveN: live.length, killN: real.filter(h => h.kill).length };
  };
  // ค่าจริงของแมพที่ยืนอยู่ (ใช้แสดงผลเท่านั้น · การเลือกแมพยังใช้สูตรทุกแมพ เพื่อเทียบกันได้ยุติธรรม)
  const measEl = () => MS.t0 ? Math.min(MS_WIN, Date.now() - MS.t0) : 0;   // เวลาที่วัดมาแล้ว (เดียวกับ "ช่วงวัด" ในกล่อง 📏)
  const realOf = (id, r) => { try {
    if (!id || gameMap() !== id || !r || !(r.kpm > 0)) return null;
    const m = measSum(); if (!m || measEl() < K.REAL_MIN || m.deathN < 5) return null;
    return { kpm: m.kpm, xpm: m.xpD > 0 ? m.xpm : r.xpm / r.kpm * m.kpm, min: m.wall / 60 };
  } catch (e) { return null; } };
  // DPS: แถวบนหน้าหลัก (วัดจริงหน้าต่างเลื่อน 5 นาที เดียวกับหน้าสถิติ) + แผงด้านข้างแยกตามสกิล พร้อมไอคอน
  const dpsSum = () => { const ok = MS.hook && MS.map && gameMap() === MS.map, sm = ok ? measSum() : null; return sm && sm.dps > 0 ? sm : null; };
  const dpsRow = () => { try {
    const sm = dpsSum(), op = !!S.dpsOpen, f = n => Math.round(n).toLocaleString(), col = '#7fd8ff';
    if (!sm) return '<div style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:14px;color:' + C.dim + '"><span style="color:' + col + ';font-weight:700">⚔ DPS</span><span>' + (!MS.hook ? 'ใช้ได้ตอนเล่นออนไลน์' : 'รอออโต้ตีมอน…') + '</span></div>';
    const m = sm.enough && sm.dpsM != null ? ' <span style="color:' + C.dim + ';font-size:13px">±' + Math.max(1, Math.round(sm.dpsM * 100)) + '%</span>' : ' <span style="color:' + C.gold + ';font-size:13px" title="ข้อมูลยังน้อย ค่าอาจแกว่ง">กำลังวัด</span>';
    return '<div data-a="dpsop" title="กดเพื่อ' + (op ? 'ปิด' : 'เปิด') + 'แผงแยกตามสกิล (ด้านข้าง)" style="cursor:pointer;display:flex;align-items:center;gap:6px;margin-top:8px;font-size:14px"><span style="flex:none;color:' + col + ';font-weight:600">⚔ DPS</span><span title="ต่อตัว ' + f(sm.one) + (sm.tgt >= 1.05 ? ' · โดนพร้อมกัน ' + sm.tgt.toFixed(1) + ' ตัว' : '') + '" style="flex:1;min-width:0;white-space:nowrap"><b style="color:#dfe4ff">' + f(sm.dps) + '</b>' + m + '</span><span style="flex:none;color:' + (op ? col : C.dim) + ';font-size:14px">' + (op ? '◂' : '▸') + '</span></div>';
  } catch (e) { return ''; } };
  const SK_TH = { reaction: 'ปฏิกิริยาธาตุ' };
  const EL_BAR = { fire: '#ff7a45', water: '#4aa8ff', wind: '#4fd98a', earth: '#b8864f', holy: '#ffe27a', shadow: '#a47be8', poison: '#9be35a', neutral: '#b9c0d8', ghost: '#8fb0d0', undead: '#9a8f7a' };
  const NOEL_BG = 'repeating-linear-gradient(45deg,#3b4366 0 4px,#2a3050 4px 8px)', GUESS_BG = c => 'repeating-linear-gradient(135deg,' + c + ' 0 5px,' + c + '88 5px 9px)';
  // แถบสีตามธาตุ: segs = [[ธาตุ|null, สัดส่วน, เดาไหม]]
  const elSegs = segs => segs.map(([el, w, g]) => '<div title="' + (el ? String(elTh(el)).replace(/"/g, '') + (g ? ' (เดา)' : '') : 'ไม่มีธาตุ') + '" style="height:100%;width:' + (w * 100).toFixed(2) + '%;background:' + (!el ? NOEL_BG : g ? GUESS_BG(EL_BAR[el] || '#b9c0d8') : (EL_BAR[el] || '#b9c0d8')) + '"></div>').join('');
  const dpsSide = () => { try {
    const sm = dpsSum(), f = n => Math.round(n).toLocaleString(), col = '#7fd8ff';
    const head = '<div data-pdrag="1" title="ลากเพื่อย้าย · ดับเบิลคลิกเพื่อคืนที่" style="display:flex;align-items:center;gap:8px;cursor:move;position:sticky;top:-12px;z-index:5;margin:-12px -12px 8px;padding:12px 12px 8px;background:#14182b;border-radius:14px 14px 0 0"><b style="font-size:16px;color:' + col + '">⚔ DPS แยกตามสกิล</b><span data-a="dpsop" title="ปิด" style="margin-left:auto;cursor:pointer;color:' + C.dim + ';border:1px solid ' + C.line + ';border-radius:7px;padding:0 8px">✕</span></div>';
    if (!sm) return head + '<div style="color:' + C.dim + ';font-size:14px">' + (!MS.hook ? 'ใช้ได้ตอนเล่นออนไลน์' : 'รอออโต้ตีมอน…') + '</div>';
    const cut = Date.now() - MS_WIN, G = new Map(); let tot = 0;
    for (const x of MS.hits) { if (x.t < cut || x.miss || !(x.d > 0)) continue; const k = x.dot ? '\u0000dot' : x.sid || '\u0000basic', e = G.get(k) || { d: 0, n: 0, st: 0, ids: 0, cur: null, rk: {} }; e.d += x.d; e.n++; if (x.rk) e.rk[x.rk] = (e.rk[x.rk] || 0) + x.d; G.set(k, e); tot += x.d;
      if (!x.dot) { const c = e.cur; if (c && x.t - c.t <= 150) c.set.add(x.tid); else { if (c) { e.st++; e.ids += c.set.size; } e.cur = { t: x.t, set: new Set([x.tid]) }; } } }   // โดนกี่ตัวต่อครั้ง: ฮิตสกิลเดียวกันห่างกันไม่เกิน 0.15 วิ = ครั้งเดียว นับมอนไม่ซ้ำ (วิธีเดียวกับ measSum)
    for (const e of G.values()) if (e.cur) { e.st++; e.ids += e.cur.set.size; }
    const rows = [...G.entries()].map(([k, e]) => ({ k, rk: e.rk, d: e.d, sh: tot > 0 ? e.d / tot : 0, n: e.n, tg: e.st ? Math.max(1, e.ids / e.st) : 0 })).sort((a, b) => b.sh - a.sh);
    const box = (ch, bg) => '<span style="width:24px;height:24px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;flex:none;background:' + (bg || '#1a2550') + ';font-size:15px">' + ch + '</span>';
    // วิชามอน: เกมส่งดาเมจมาเป็นสกิลซ่อนต่อธาตุ (bl_art_<ธาตุ>) → หาวิชาที่ใส่ในช่อง 7/8 ของสมุดวิชามอนที่ธาตุตรงกัน เอารูปมอน+ชื่อ+เลเวลจากเกมมาโชว์
    const artInfo = k => { try { const m = /^bl_art_(.+)$/.exec(k); if (!m || !pl) return null; const AR = NC.BL && NC.BL.arts; if (!AR || !AR.slotView || !AR.artOf) return null; const out = [];
      for (let i = 0; i < 2; i++) { const v = AR.slotView(pl, i); if (!v || !v.art) continue; const a = AR.artOf(v.art); if (!a) continue; if ((a.el || 'neutral') !== m[1]) continue; let lv = null; try { lv = AR.levelOf ? AR.levelOf(v.art) : null; } catch (x) { } out.push({ t: v.art, n: a.n, mon: a.mon, icon: v.icon, lv: typeof lv === 'number' ? lv : null }); }
      return out.length ? out : null; } catch (e) { return null; } };
    const look0 = k => k === '\u0000dot' ? { name: 'ดาเมจต่อเนื่อง (เผาไหม้ ฯลฯ)', ic: box('🔥', '#3a1d14'), c: '#ff9a4d' } : k === '\u0000basic' ? { name: 'ตีธรรมดา / ลูกเวท', ic: box('✦'), c: '#8f9ac8' } : k === 'reaction' ? { name: SK_TH.reaction, ic: box('💥', '#12302b'), c: '#4fd6c0' } : { name: skName(k) + (/^bl_art_/.test(k) && (SKD()[k] || {}).element ? ' · ' + elTh(SKD()[k].element) : ''), ic: skIcon(k, 24) || ((SKD()[k] || {}).element ? box(elIc(SKD()[k].element, 18), '#1a2550') : box('✧')), c: (SKD()[k] && EL_BAR[SKD()[k].element]) || '#6c8cff' };
    const look = k => { const L = look0(k), A = artInfo(k); if (!A) return L; const im = A.map(x => '<img src="' + String(x.icon).replace(/"/g, '') + '" alt="" style="width:24px;height:24px;border-radius:6px;object-fit:cover;flex:none">').join('');
      return Object.assign({}, L, { ic: '<span style="display:inline-flex;gap:2px;flex:none">' + im + '</span>', name: A.map(x => x.n + (x.lv != null ? ' Lv' + x.lv : '')).join(' / ') + ' · ' + elTh(((SKD()[k] || {}).element) || 'neutral') }); };
    // ธาตุของแต่ละแถว: จากข้อมูลสกิลของเกม (ไม่มีธาตุของการตีแต่ละครั้งในข้อมูลที่เซิร์ฟส่งมา) · ตีธรรมดา = ธาตุอาวุธ/บัฟ (~ ประมาณ) · ดาเมจต่อเนื่อง/ปฏิกิริยา = ผสม ไม่นับ
    const pl = GM() && GM().player, wEl = (() => { try { return weaponEl(pl).el; } catch (e) { return 'neutral'; } })();
    // ลูกแก้ว (ตัวเลือกธาตุของเวทออโต้ · NC.OrbRing): ตีธรรมดา/ลูกแก้วของประกายเวท/ปฏิกิริยาลูกโซ่ ใช้ธาตุของ "ลูกแก้วล่าสุด" ที่วนไปตามลูกแก้วที่เปิดอยู่ → ประมาณเป็นเฉลี่ยเท่ากันทุกลูกที่เปิด
    const ring = (() => { try { return (NC.OrbRing && NC.OrbRing.els && pl) ? NC.OrbRing.els(pl).slice() : []; } catch (e) { return []; } })();
    const elOfRow = k => { if (k === '\u0000dot' || k === 'reaction' || k === 'am_weave') return null;
      if (k === '\u0000basic') return ring.length ? { el: ring[0], els: ring, approx: true } : { el: wEl, els: [wEl], approx: false, w: true };
      try { const d = NC.SKILLS[k]; if (!d) return null; if (ELEM_OVR[k]) { const e = ELEM_OVR[k](skLv(k)); return { el: e, els: [e], approx: false }; }
        if (k === 'am_trinity') return { el: 'fire', els: ['fire', 'water', 'wind'], approx: false };
        if (d.element) return { el: d.element, els: [d.element], approx: false };
        if (ring.length && /^am_/.test(k)) return { el: ring[0], els: ring, approx: true };
        return { el: wEl, els: [wEl], approx: false, w: true }; } catch (e) { return null; } };
    const elSum = {}; let elTotSh = 0; for (const r of rows) { r.E = elOfRow(r.k); }
    const top = rows[0] ? rows[0].sh : 1;
    let h = head + '<div style="display:flex;gap:10px;margin-bottom:8px;font-size:14px"><span><span style="color:' + C.dim + '">ต่อตัว</span> <b style="color:#fff;font-size:17px">' + f(sm.one) + '</b></span><span><span style="color:' + C.dim + '">รวม</span> <b style="color:#fff;font-size:17px">' + f(sm.dps) + '</b></span>' + (sm.tgt >= 1.05 ? '<span style="color:' + C.dim + '">โดน ' + sm.tgt.toFixed(1) + ' ตัว</span>' : '') + '</div>';
    const RK_TH = { steam: 'ไอน้ำระเบิด', superconduct: 'ไฟฟ้าช็อตน้ำแข็ง', overload: 'โอเวอร์โหลด', poisonfire: 'พิษลุกไหม้', wildfire: 'ไฟลามทุ่ง', cleanse: 'ชำระล้าง', mist: 'หมอกเดือด', conduct: 'กระแสนำไฟ' };
    const rkSub = r => { const cnt = {}; for (const x of MS.reacts) if (x.t >= cut) cnt[x.key] = (cnt[x.key] || 0) + 1; const keys = [...new Set([...Object.keys(cnt), ...Object.keys(r.rk || {})])]; if (!keys.length) return '';
      keys.sort((a, b) => ((r.rk || {})[b] || 0) - ((r.rk || {})[a] || 0) || (cnt[b] || 0) - (cnt[a] || 0));
      const hd = '<div data-a="rkfold" style="cursor:pointer;margin:2px 0 2px 32px;font-size:12px;color:' + C.dim + '">' + (S.rkFold ? '▸ ดูแยกตามชนิดปฏิกิริยา (' + keys.length + ')' : '▾ ย่อ') + '</div>'; if (S.rkFold) return hd;
      return hd + '<div style="margin:0 0 4px 32px;font-size:12px;color:' + C.dim + '">' + keys.map(k => { const dm = (r.rk || {})[k] || 0; return '<div style="display:flex;gap:6px"><span style="flex:1">' + (RK_TH[k] || k) + '</span><span>' + (cnt[k] ? '×' + cnt[k] : '') + '</span><span style="min-width:46px;text-align:right">' + (dm > 0 && r.d > 0 ? f(r.sh * sm.dps * dm / r.d) : '') + '</span><b style="min-width:34px;text-align:right;color:#e8eaf6">' + (dm > 0 && r.d > 0 ? Math.round(dm / r.d * 100) + '%' : '–') + '</b></div>'; }).join('') + '<div style="font-size:11px;opacity:.8">% = ส่วนของดาเมจปฏิกิริยา (จับคู่ตามเวลา) · – = ชนิดนี้ไม่ทำดาเมจเอง (แพร่สถานะ/มึน) หรือจับคู่ไม่เจอ</div></div>'; };
    h += rows.map(r => { const L = look(r.k), nm = String(L.name).replace(/[<>&]/g, '');
      return '<div style="display:flex;align-items:center;gap:8px;margin:4px 0">' + L.ic + '<div style="flex:1;min-width:0"><div style="display:flex;gap:6px;align-items:baseline"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px" title="' + nm + '">' + nm + '</span>' + (r.E && r.E.el ? '<span title="ธาตุ ' + String(elTh(r.E.el)).replace(/"/g, '') + (r.E.approx ? ' (ประมาณ: ตามธาตุอาวุธ/บัฟตอนนี้)' : '') + '" style="display:inline-flex;align-items:center;gap:1px;flex:none">' + r.E.els.slice(0, 3).map(e => elIc(e, 16)).join('') + (r.E.approx ? '<span style="color:' + C.dim + ';font-size:11px">~</span>' : '') + '</span>' : '') + '<b style="font-size:14px">' + Math.round(r.sh * 100) + '%</b></div>' +
        '<div style="display:flex;align-items:center;gap:6px"><div style="flex:1;height:6px;border-radius:3px;background:#0d1124;overflow:hidden"><div style="height:100%;width:' + Math.max(2, Math.round(r.sh / top * 100)) + '%;display:flex">' + elSegs(r.E && r.E.el ? r.E.els.map(e => [e, 1 / r.E.els.length, r.E.approx]) : [[null, 1]]) + '</div></div><span style="font-size:12px;color:' + C.dim + ';min-width:84px;text-align:right;white-space:nowrap">' + f(r.sh * sm.dps) + ' · ' + r.n + ' ฮิต' + (r.tg ? ' · โดน ' + r.tg.toFixed(1) : '') + '</span></div></div></div>' + (r.k === 'reaction' ? rkSub(r) : ''); }).join('');
    {   // ธาตุของดาเมจ แยก 3 กลุ่ม: แน่นอน (สกิลมีธาตุตายตัว) · เดา ~ (ตามธาตุอาวุธ/บัฟ) · ไม่ทราบ (ปฏิกิริยา/ดาเมจต่อเนื่อง) รวม 100% ของดาเมจ
      const sure = {}, guess = {}, weap = {}; let sureT = 0, guessT = 0, weapT = 0, unkT = 0;
      for (const r of rows) { if (!r.E || !r.E.el) unkT += r.sh; else { const tgt = r.E.approx ? guess : r.E.w ? weap : sure, n = r.E.els.length; for (const e of r.E.els) tgt[e] = (tgt[e] || 0) + r.sh / n; if (r.E.approx) guessT += r.sh; else if (r.E.w) weapT += r.sh; else sureT += r.sh; } }
      const fmtEl = o => Object.entries(o).sort((a, b) => b[1] - a[1]).filter(([, v]) => v >= 0.005).map(([e, v]) => elIc(e, 16) + ' ' + elTh(e) + ' ' + Math.round(v * 100) + '%').join(' · ') || '–';
      const ln = (lbl, pct, body, dim) => '<div style="display:flex;gap:6px;align-items:baseline;margin:2px 0;' + (dim ? 'opacity:.75;' : '') + '"><span style="flex:none;min-width:92px;color:' + C.dim + '">' + lbl + ' <b style="color:#e8eaf6">' + Math.round(pct * 100) + '%</b></span><span style="display:inline-flex;flex-wrap:wrap;gap:2px 8px;align-items:center;color:#e8eaf6">' + body + '</span></div>';
      h += '<div style="font-size:13px;margin-top:8px;border-top:1px solid ' + C.line + ';padding-top:6px;color:' + C.dim + '"><div style="margin-bottom:3px">ธาตุของดาเมจ (รวม 100%)</div>' +
        '<div style="display:flex;height:12px;border-radius:6px;overflow:hidden;background:#0d1124;margin:2px 0 6px">' + elSegs([...Object.entries(sure).sort((a, b) => b[1] - a[1]).map(([e, v]) => [e, v, false]), ...Object.entries(weap).sort((a, b) => b[1] - a[1]).map(([e, v]) => [e, v, false]), ...Object.entries(guess).sort((a, b) => b[1] - a[1]).map(([e, v]) => [e, v, true]), [null, unkT]].filter(x => x[1] > 0.0005)) + '</div>' +
        ln('ธาตุแน่นอน', sureT, fmtEl(sure)) + (weapT > 0.0005 ? ln('ตามอาวุธ', weapT, fmtEl(weap)) : '') + ln('ธาตุเดา ~', guessT, fmtEl(guess), 1) + ln('ไม่มีธาตุ', unkT, '<span style="color:' + C.dim + '">ปฏิกิริยาธาตุ · ดาเมจต่อเนื่อง · เวทผสม (เกมไม่ผูกธาตุกับดาเมจพวกนี้)</span>', 1) +
        '<div style="font-size:12px;margin-top:2px">แน่นอน = สกิลมีธาตุตายตัวตามข้อมูลเกม · ตามอาวุธ = สกิล/ตีธรรมดาที่ไม่มีธาตุของตัวเอง เกมใช้ธาตุอาวุธ (กฎของเกม) · เดา = ตีธรรมดา/ลูกแก้วใช้ธาตุของลูกแก้วที่เปิดอยู่ (เฉลี่ยเท่ากัน) · เซิร์ฟเวอร์ไม่ส่งธาตุของการตีแต่ละครั้ง · ไม่มีธาตุ = เกมคิดดาเมจก้อนนี้โดยไม่ใส่ธาตุ (ตรวจจากโค้ดปฏิกิริยา/เผาไหม้)</div></div>'; }
    return h + '<div style="color:' + C.dim + ';font-size:12px;margin-top:8px;border-top:1px solid ' + C.line + ';padding-top:6px">วัดจริงช่วง ' + hms(Math.min(MS_WIN, Date.now() - MS.t0)) + ' / 5:00 · ฮิตที่ฆ่ามอนโดนตัดดาเมจ อาจต่ำกว่าจริงเล็กน้อย</div>';
  } catch (e) { return ''; } };
  // ---------- เรียนรู้จากของจริง (v1.47.225) ----------
  // เก็บ "ฆ่า/นาที จริง ÷ สูตร" ต่อ (ชุดบิลด์, แมพ) ตอนกดบันทึก · ตัวคูณซ้อนทับสูตรเดิม (ไม่แก้สูตร) · ปิด/ย้อน/รีเซ็ตได้ · ใช้กับตัวเลขคาดการณ์ (ฆ่า/EXP) ก่อน · ใช้กับอันดับแมพต่อเมื่อเปิดสวิตช์เอง
  const LRK = 'ncbot_learn_v1', LR_GAP = 0.15, LR_MIN = 30, LR_W0 = 60;
  const LR = (() => { try { const o = JSON.parse(localStorage.getItem(LRK) || '{}'); return { on: o.on !== false, rank: !!o.rank, recs: Array.isArray(o.recs) ? o.recs.slice(-300) : [] }; } catch (e) { return { on: true, rank: false, recs: [] }; } })();
  const lrSave = () => { try { localStorage.setItem(LRK, JSON.stringify(LR)); } catch (e) { } };
  const lrBkNow = () => { try {   // ชุดบิลด์ = สกิลที่ติ๊ก + อาชีพ + อาวุธ (ไม่รวมเลเวล) · S.lrSg = ระดับพลังโจมตีของตัว (ขั้นละ ×1.25) ไว้แยกตอนเปลี่ยนของ · ตอนแช่แข็งใช้ค่าเดิม
    if (calcFrozen()) return S.lrBk || ''; if (S.lrBk && Date.now() - (S.lrBkT || 0) < 3000) return S.lrBk;
    const p = (GM() || {}).player; if (!p || !window.NC || !NC.SKILLS) return S.lrBk || '';
    const sgIn = () => { const d = p.d || {}, mid = a => Array.isArray(a) ? (a[0] + a[1]) / 2 : a || 0, atk = Math.max(mid(d.matk), ((d.batk || 0) + mid(d.watk)) * (d.atkMul || 1)); return atk > 0 ? Math.round(Math.log(atk) / Math.log(1.25)) : 0; };
    const both = (typeof DPS !== 'undefined' && DPS.std) ? DPS.std(p, () => [myAtkIn(p), sgIn()]) : [myAtkIn(p), sgIn()], A = both && both[0]; if (!A) return S.lrBk || '';
    S.lrSg = both[1]; S.lrBk = A.key + '|' + p.job + '|' + ((p.equip || {}).weapon || ''); S.lrBkT = Date.now(); return S.lrBk; } catch (e) { return S.lrBk || ''; } };
  const lrSgOk = x => x.sg == null || S.lrSg == null || Math.abs(x.sg - S.lrSg) <= 1;
  const lrOk = x => x.fv === 5 && (x.md ? 1 : 0) === (MD.on ? 1 : 0) && lrSgOk(x);   // นับเฉพาะรอบที่บันทึกด้วยสูตรเวอร์ชันนี้ (รอบเก่าสูตรไม่มีเวลาเดิน เทียบกันไม่ได้)   // บันทึกที่ระดับพลังโจมตีต่างกันเกิน 1 ขั้น (×1.25) ไม่เอามาปน
  const lrFactor = (bk, map, cur) => {   // ตัวคูณของแมพ: ถ่วงน้ำหนักด้วยจำนวนมอนที่ฆ่า · ดึงเข้าหาค่ากลางของบิลด์ · ค่ากลางดึงเข้าหา 1.0 · จำกัด 0.5–2 · เฉพาะรอบที่สูตรของแมพนั้นอยู่ในสภาพใกล้ปัจจุบัน (±25%)
    if (!bk) return null; const rs = LR.recs.filter(x => x.bk === bk && x.r > 0 && x.w > 0 && lrOk(x)); if (!rs.length) return null;
    const sw = a => a.reduce((t, x) => t + x.w, 0), sl = a => a.reduce((t, x) => t + x.w * Math.log(x.r), 0);
    const g = Math.exp(sl(rs) / (sw(rs) + LR_W0)), m = rs.filter(x => x.map === map && (!(cur > 0) || !(x.kF > 0) || (x.kF / cur >= 0.75 && x.kF / cur <= 1.33))), f = m.length ? Math.exp((sl(m) + LR_W0 * Math.log(g)) / (sw(m) + LR_W0)) : g;
    return { f: Math.max(0.5, Math.min(2, f)), own: m.length > 0 }; };
  const lrF = id => { try { const L = LEARN && LR.on ? lrFactor(lrBkNow(), id, (elCache[id] || {}).kpm) : null; return L ? L.f : 1; } catch (e) { return 1; } };
  const lrAdj = (id, r, forRank) => { try { if (!LEARN || !r || !LR.on || (forRank && !LR.rank)) return r; const L = lrFactor(lrBkNow(), id, r.kpm); if (!L || Math.abs(L.f - 1) < 0.005) return r; return Object.assign({}, r, { kpm: r.kpm * L.f, xpm: r.xpm * L.f, lrF: L.f }); } catch (e) { return r; } };
  const lrRecord = () => { try {
    const id = MS.map, r = elCache[id], sm = MS.hook ? measSum() : null; if (!id || !r || !sm || !(r.kpm > 0) || sm.deathN < LR_MIN || !(sm.kpm > 0)) return false;
    const bk = lrBkNow(); if (!bk) return false; const fT = {}, comp = {}; for (const x of r.rows || []) fT[x.tag] = (fT[x.tag] || 0) + x.dps;
    for (const k of new Set(Object.keys(fT).concat(Object.keys(sm.tags)))) { const T = sm.tags[k]; comp[k] = [Math.round(fT[k] || 0), T && T.one != null ? Math.round(T.one) : null]; }   // ดาเมจต่อตัว: สูตร→จริง แยกประเภท (เก็บไว้ดูประวัติ)
    const el = Object.entries(r.els || {}).sort((a, b) => b[1] - a[1])[0];
    LR.recs.push({ t: Date.now(), bk, map: id, lv: heroLv(), kF: +r.kpm.toFixed(2), kR: +sm.kpm.toFixed(2), r: sm.kpm / r.kpm, sg: S.lrSg, fv: 5, md: MD.on ? 1 : 0, nm: r.nm || 0, xs: +(r.xs || 0).toFixed(3), fd: Math.round(r.dps || 0), fk: +(r.k || 0).toFixed(2), w: Math.min(60, sm.deathN), n: sm.deathN, el: el ? el[0] : '', comp });
    if (LR.recs.length > 300) LR.recs.splice(0, LR.recs.length - 300); lrSave(); recCache.key = ''; return true; } catch (e) { return false; } };
  const lrUi = (id, r) => { try {
    if (!id || !r) return ''; const bk = lrBkNow(), mine = LR.recs.filter(x => x.bk === bk && lrOk(x)), here = mine.filter(x => x.map === id).length, L = LR.on ? lrFactor(bk, id, r.kpm) : null;
    const live = id === MS.map && gameMap() === id && MS.hook, sm = live ? measSum() : null, k0 = r.kpm || 0, gap = sm && k0 > 0 && sm.deathN >= 10 ? sm.kpm / k0 - 1 : null;
    const enough = !!sm && sm.deathN >= LR_MIN && measEl() >= 120000, saved = S.lrSavedMap === id && Date.now() - (S.lrSavedAt || 0) < 120000;
    const chip = (a, t, tip, on) => '<span data-a="' + a + '" title="' + tip + '" style="cursor:pointer;border:1px solid ' + (on ? '#2f6b4c' : C.line) + ';border-radius:7px;padding:0 7px;font-size:13px;' + (on ? 'background:#1d3b2c;color:#5ed39a' : '') + '">' + t + '</span>';
    const nm = x => ((cfg.mapList || []).find(m => m.id === x) || {}).name || x;
    let h = '';
    if (gap != null && Math.abs(gap) > LR_GAP) {
      const tl = Math.max(0, Math.ceil((120000 - measEl()) / 1000)), kl = Math.max(0, LR_MIN - sm.deathN), wait = [tl > 0 ? 'รออีก ' + Math.floor(tl / 60) + ':' + String(tl % 60).padStart(2, '0') : '', kl > 0 ? 'ฆ่าอีก ' + kl + ' ตัว' : ''].filter(Boolean).join(' · ');
      h += '<div style="display:flex;align-items:center;gap:6px;font-size:13px;margin:5px 0 2px"><span style="flex:1;min-width:0;color:' + C.dim + '">ต่างจากสูตร <b style="color:#ffd27a">' + (gap > 0 ? '+' : '') + Math.round(gap * 100) + '%</b>' + (enough ? '' : ' · ' + wait) + '</span>' +
        (enough ? (saved ? '<span style="color:#5ed39a">✔ บันทึกแล้ว</span>' : '<span data-a="lrsave" title="เก็บค่าที่วัดได้ของแมพนี้ไว้ให้สูตรเรียนรู้ (ย้อน/รีเซ็ตได้)" style="cursor:pointer;background:#2a3a7a;color:#fff;border-radius:7px;padding:2px 10px;font-weight:700">💾 บันทึกเพื่อเรียนรู้</span>') : '') + '</div>'; }
    const op = !!S.lrOpen;
    h += '<div data-a="lropen" style="cursor:pointer;display:flex;align-items:center;gap:6px;font-size:13px;color:' + C.dim + ';margin:3px 0 1px"><span>🧠 ตัวละครนี้ ' + (() => { try { const ck = ekKey(), a = MD.kk[ck], b = MD.ek[ck]; return a && a.n >= 2 ? '<b style="color:#e8eaf6">ฆ่า ×' + a.v.toFixed(2) + (b && b.n >= 2 ? ' · EXP ×' + b.v.toFixed(2) : '') + '</b> · ' : 'ยังไม่เรียนรู้ · '; } catch (e) { return ''; } })() + 'บันทึกเอง ' + mine.length + ' รอบ' + (here ? ' (แมพนี้ ' + here + ')' : '') + (!LR.on ? ' · ปิดอยู่ (ใช้สูตรดั้งเดิม)' : L && Math.abs(L.f - 1) >= 0.005 ? ' · ปรับ ×' + L.f.toFixed(2) + (L.own ? '' : ' (ค่ากลาง)') : '') + '</span><span style="margin-left:auto">' + (op ? '▾' : '▸') + '</span></div>';
    const mdLine = (() => { const xs = mdXs(), bo = lrBkNow() && MD.xs[lrBkNow()]; if (!MD.on) return '<div style="font-size:12.5px;color:' + C.dim + ';margin-bottom:3px">📐 ปิดอยู่ (ใช้สูตรเดิมล้วน)</div>';
      return '<div style="font-size:12.5px;color:' + C.dim + ';margin-bottom:3px">📐 ' + (r.nm >= 1 ? 'มอนในแมพ <b style="color:#e8eaf6">' + r.nm + '</b> ตัว · เกิดใหม่ ' + MD_Z + ' วิ → เพดาน <b style="color:#e8eaf6">' + Math.round(r.cap) + '</b>/นาที' : 'ไม่มีข้อมูลจำนวนมอนของแมพนี้') + ' · ดาเมจเสริม <b style="color:#e8eaf6">' + (xs > 0 ? '+' + Math.round(xs * 100) + '%' : '–') + '</b>' + (bo && bo.n >= 6 ? '' : bo ? ' (รอข้อมูลเพิ่ม)' : '') + '</div>'; })();
    if (op) h += '<div style="font-size:12.5px;color:' + C.dim + ';margin-bottom:3px;line-height:1.5">ตัวคูณ "ตัวละครนี้" เรียนรู้เองอัตโนมัติขณะฟาร์ม (ใช้เท่ากันทุกแมพ ไม่เปลี่ยนอันดับแมพ) · "บันทึกเอง" = รอบที่กดปุ่ม 💾 เก็บไว้เอง <span data-a="kkreset" title="ล้างตัวคูณที่ตัวละครนี้เรียนไว้ (เริ่มเรียนใหม่)" style="cursor:pointer;border:1px solid ' + C.line + ';border-radius:6px;padding:0 6px;margin-left:4px;white-space:nowrap">' + (S.kkConf > Date.now() ? 'กดอีกครั้งเพื่อยืนยัน' : '↺ ล้างค่าที่เรียน') + '</span></div>';
    if (op) h += mdLine;
    if (op) h += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin:3px 0 4px">' + chip('lron', LR.on ? '✓ ใช้ค่าเรียนรู้' : 'ใช้ค่าเรียนรู้', 'ปิด = ทุกตัวเลขกลับไปใช้สูตรดั้งเดิมทันที (ข้อมูลที่บันทึกยังอยู่)', LR.on) + chip('lrrank', LR.rank ? '✓ ใช้กับการแนะนำแมพ' : 'ใช้กับการแนะนำแมพ', 'เปิด = อันดับแมพและการย้ายแมพอัตโนมัติใช้ค่าเรียนรู้ด้วย · ปิด = ปรับเฉพาะตัวเลขคาดการณ์', LR.rank) + chip('mdon', MD.on ? '✓ ใส่เพดานมอนเกิด+ดาเมจเสริม' : 'ใส่เพดานมอนเกิด+ดาเมจเสริม', 'เปิด = สูตรคิดว่ามอนในแมพมีจำกัดและเกิดใหม่ 22 วิ + ดาเมจเสริมที่วัดจากเกมจริง · ปิด = สูตรเดิมล้วน', MD.on) + chip('lrundo', '↩ ย้อนล่าสุด', 'ลบบันทึกล่าสุด 1 รอบ', false) + chip('lrreset', S.lrConf > Date.now() ? 'กดอีกครั้งเพื่อยืนยัน' : '↺ รีเซ็ตเป็นค่ากลาง', 'ลบสิ่งที่เรียนไว้ทั้งหมด (บันทึก + ดาเมจเสริม) กลับไปใช้สูตรดั้งเดิม', false) + '</div>' +
      (mine.length ? '<div style="font-size:12.5px;color:' + C.dim + ';line-height:1.55">' + mine.slice(-6).reverse().map(x => nm(x.map) + ' · สูตร ' + x.kF.toFixed(0) + (x.fd ? ' <span style="opacity:.7">(DPS ' + (x.fd / 1000).toFixed(1) + 'k ×' + x.fk.toFixed(2) + ')</span>' : '') + ' → จริง <b style="color:#e8eaf6">' + x.kR.toFixed(0) + '</b> (' + (x.r >= 1 ? '+' : '') + Math.round((x.r - 1) * 100) + '%, ฆ่า ' + x.n + ')').join('<br>') + '</div>' : '<div style="font-size:12.5px;color:' + C.dim + '">ยังไม่มีบันทึก · ฟาร์มแมพจนฆ่าได้ ' + LR_MIN + ' ตัว แล้วกดบันทึก (บิลด์อื่นเก็บแยกไว้)</div>');
    return h; } catch (e) { return ''; } };
  // ---------- 🔬 รายงานตรวจสูตร (v1.47.225) ----------
  // กด "คำนวณตอนนี้" ระหว่างฟาร์ม → เขียนลง Log: สูตรคิดแต่ละสกิลเท่าไหร่ เทียบของจริง (ดาเมจต่อตัวต่อวินาที · ครั้งต่อวินาที · ดาเมจต่อครั้ง) + ดาเมจต่อครั้งแยกตามชนิดมอน (เห็นผลธาตุ/เกราะจริง) · ไว้ตามหาว่าสูตรพลาดที่สกิลไหน
  const diagReport = () => { try {
    const id = MS.map, r = elCache[id], sm = MS.hook && gameMap() === id ? measSum() : null, k = n => Math.round(n).toLocaleString();
    if (!id || !r) { log('🔬 ตรวจสูตร: ยังไม่มีค่าสูตรของแมพนี้'); return; }
    if (!sm || measEl() < 90000 || sm.all < 100) { log('🔬 ตรวจสูตร: ฟาร์มแมพนี้ให้ครบ 90 วินาทีก่อน แล้วกด "คำนวณตอนนี้" อีกครั้ง'); return; }
    const now = Date.now(), H = MS.hits.filter(h => h.t >= now - MS_WIN && !h.miss && !h.dot), G = {}, act = sm.act || 1, skn = x => { const S0 = window.NC && NC.SKILLS && NC.SKILLS[x]; return (S0 && S0.name ? S0.name : x); };
    for (const h of H) { const key = h.sid || '(ตีธรรมดา)', o = G[key] || (G[key] = { n: 0, d: 0, ld: 0, ln: 0, st: 0, ids: 0, cur: null, sp: {} }); o.n++; o.d += h.d;
      if (!h.kill) { o.ld += h.d; o.ln++; const q = o.sp[h.sp || '?'] || (o.sp[h.sp || '?'] = [0, 0]); q[0] += h.d; q[1]++; }
      if (o.cur && h.t - o.cur.t <= 150) o.cur.s.add(h.tid); else { if (o.cur) { o.st++; o.ids += o.cur.s.size; } o.cur = { t: h.t, s: new Set([h.tid]) }; } }
    for (const key in G) { const o = G[key]; if (o.cur) { o.st++; o.ids += o.cur.s.size; } }
    const F = {}; for (const x of r.rows || []) { if (x.tag === 'info') continue; const key = x.sid || (x.tag === 'basic' ? '(ตีธรรมดา)' : x.name), f = F[key] || (F[key] = { dps: 0, rate: 0, name: x.name, tag: x.tag }); f.dps += x.dps; f.rate += x.rate || 0; if (x.rx) f.rx = x.rx; f.tg = x.tg || f.tg || 1; }
    const fTot = Object.values(F).reduce((t, f) => t + f.dps, 0);
    log('🔬 ตรวจสูตร ' + id + ' · วัด ' + Math.round(measEl() / 1000) + 'วิ · ฆ่า จริง ' + sm.kpm.toFixed(0) + '/สูตร ' + (r.kpm || 0).toFixed(0) + ' (ฐานสูตร ' + (r.kpm0 || 0).toFixed(0) + ', มอน ' + (r.nm || 0) + ', เพดาน ' + Math.round(r.cap || 0) + ') · ต่อตัว จริง ' + k(sm.one) + '/สูตร ' + k(r.dps) + ' · ธาตุ ×' + (r.k || 0).toFixed(2) + ' · ดาเมจเสริม ' + Math.round((r.xs || 0) * 100) + '%');
    try { const pk = srvPowK(), pg = +((((GM() || {}).player || {}).d || {}).powK) || 1; if (pk) log('  ตารางเซิร์ฟเวอร์: ตัวคูณพลังคลาส ×' + pk.toFixed(2) + (Math.abs(pk - pg) > 0.01 ? ' (หน้าเกม ×' + pg.toFixed(2) + ' · ใช้ของเซิร์ฟเวอร์)' : ' (ตรงกับหน้าเกม)')); } catch (e) {}
    const real = Object.entries(G).map(([key, o]) => ({ key, o, one: o.ids > 0 ? o.d * (o.st / o.ids) / act : 0 })).sort((a, b) => b.one - a.one).slice(0, 8);
    for (const { key, o, one } of real) { const f = F[key], rr = o.st / act, ph = o.ln ? o.ld / o.ln : 0;
      log('  ' + (key.charAt(0) === '(' ? key : skn(key) + ' ' + key) + ': จริง ' + k(one) + '/วิ (' + rr.toFixed(2) + 'ครั้ง/วิ · ' + k(ph) + '/ฮิต · โดน ' + (o.st ? (o.ids / o.st).toFixed(1) : '–') + ' ตัว) | สูตร ' + (f ? k(f.dps) + '/วิ (' + f.rate.toFixed(2) + 'ครั้ง/วิ · ' + (f.rate > 0 ? k(f.dps / f.rate) : '–') + '/ครั้ง)' + (f.rx ? ' · รูนก้อง ×' + f.rx.toFixed(2) : '') + ' · เป้า ' + f.tg.toFixed(1) + ' ตัว · รวมทุกตัว ' + k(f.dps * f.tg) + '/วิ' : 'ไม่มีในสูตร') + ' · จริงรวมทุกตัว ' + k(o.d / act) + '/วิ'); }
    const miss = Object.entries(F).filter(([key, f]) => !G[key] && f.dps > fTot * 0.03).sort((a, b) => b[1].dps - a[1].dps).slice(0, 5);
    if (miss.length) log('  สูตรมีแต่ไม่เจอในของจริง: ' + miss.map(([key, f]) => f.name + (key !== f.name ? ' ' + key : '') + ' ' + k(f.dps) + '/วิ').join(' · '));
    try { const pl = (window.NC && NC.game && NC.game.player && +NC.game.player.lv) || 50;
      for (const { key, o } of real.slice(0, 3)) { if (key.charAt(0) === '(') continue; const top = Object.entries(o.sp).filter(([, q]) => q[1] >= 5).sort((a, b) => b[1][1] - a[1][1])[0]; if (!top) continue; const pr = DPS.probe(key, top[0], pl); if (!pr) { log('  ตรวจฮิตแรก ' + key + ': ตรวจไม่ได้ (ไม่พบสกิลในแผน)'); continue; }
        log('  ตรวจฮิตแรก ' + key + ' vs ' + top[0] + ': สูตร ' + k(pr.a) + ' (ถ้าไม่ใส่ sid ' + k(pr.b) + ' · ตัวคูณจังหวะ ×' + pr.ro + ' · mul ' + (+pr.mul).toFixed(2) + ') | จริงเฉลี่ย/ฮิต ' + k(top[1][0] / top[1][1])); } } catch (e) { }
    for (const { key, o } of real.slice(0, 2)) { const parts = Object.entries(o.sp).filter(([, q]) => q[1] >= 5).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5).map(([sp, q]) => sp + ' ' + k(q[0] / q[1]) + ' (n' + q[1] + ')'); if (parts.length) log('  ' + (key.charAt(0) === '(' ? key : key) + ' ดาเมจ/ฮิต ต่อชนิดมอน: ' + parts.join(' · ')); }
  } catch (e) { try { log('🔬 ตรวจสูตร ผิดพลาด: ' + (e && e.message)); } catch (x) { } } };
  const measBox = (id, r, F) => {   // F = แผง Lab: เปิดรายละเอียดเต็มเสมอ ไม่มีหัวพับ
    if (!id || id !== MS.map || gameMap() !== id) return '';
    const el = Math.min(MS_WIN, Date.now() - MS.t0), sm = MS.hook ? measSum() : null, op = F || !!S.measOpen;
    // ย่อ (ค่าเริ่มต้น): บรรทัดเดียว ฆ่า/นาที จริง vs สูตร · กด ▸ เพื่อดูรายละเอียด (ไว้ตรวจสูตร)
    const k0 = r.kpm || 0, mini = !MS.hook ? 'ใช้ได้ตอนเล่นออนไลน์' : !sm ? 'รอออโต้ตีมอน…' : sm.deathN < 10 ? 'กำลังวัด · ฆ่า ' + sm.deathN + '/10 ตัว' : 'รายละเอียดการวัด (ตารางด้านบนคือสรุป)';
    const hd = '<div data-a="measop" title="กดเพื่อ' + (op ? 'ย่อ' : 'ดูรายละเอียด') + '" style="cursor:pointer;display:flex;align-items:center;gap:6px;font-size:15px;margin:7px 0 2px"><span style="flex:none;color:#7fd8ff;font-weight:700">📏 วัด</span><span style="min-width:0;flex:1;color:' + C.dim + ';font-size:14px">' + (op ? '' : mini) + '</span><span style="flex:none;color:' + C.dim + ';font-size:14px">' + (op ? '▾' : '▸') + '</span></div>';
    if (F && !sm) return '<div style="font-size:14px;color:' + C.dim + '">' + (!MS.hook ? 'ใช้ได้ตอนเล่นออนไลน์' : 'รอออโต้ตีมอน…') + '</div>';
    if (!op || !sm) return hd;
    const tools = '<div style="display:flex;align-items:center;gap:6px;font-size:14px;color:' + C.dim + ';margin:1px 0 2px"><span>ช่วงวัด ' + hms(el) + ' / 5:00</span><span data-a="measrst" title="ล้างแล้วเริ่มวัดใหม่" style="cursor:pointer;margin-left:auto;border:1px solid ' + C.line + ';border-radius:6px;padding:0 6px">↻ วัดใหม่</span></div>';
    const s = sm;
    const pct = x => '±' + Math.max(1, Math.round(x * 100)) + '%';
    const cmp = (real, f, m) => { if (!(f > 0) || !(real > 0)) return ''; const d = Math.round((real / f - 1) * 100), ok = m != null && Math.abs(f / real - 1) <= m;
      return ' <b style="color:' + (ok ? '#5ed39a' : m == null ? C.dim : '#ffd27a') + '">' + (ok ? '✓ ตรง' : (d > 0 ? '+' : '') + d + '%') + '</b>'; };
    const ln = (ic, lbl, body) => '<div style="display:flex;gap:6px;font-size:15px;margin:2px 0;line-height:1.45"><span style="flex:none">' + ic + '</span><span style="color:' + C.dim + ';flex:none">' + lbl + '</span><span style="margin-left:auto;text-align:right">' + body + '</span></div>';
    // ชั้นแรก: สองการ์ดเทียบจริง vs สูตร (อ่านจบในแวบเดียว) · ชั้นสอง (พับ): ตารางตรวจสูตรทีละประเภท · คำอธิบายยาวอยู่หลังปุ่ม ⓘ
    const bd = (real, f, m) => { if (!(f > 0) || !(real > 0)) return ''; const d = Math.round((real / f - 1) * 100), ok = m != null && Math.abs(f / real - 1) <= m;
      return ok ? '<b style="color:#5ed39a">✓ ตรงสูตร</b>' : '<b style="color:' + (m == null ? C.dim : '#ffd27a') + '">' + (d > 0 ? 'สูงกว่าสูตร ' + d : 'ต่ำกว่าสูตร ' + (-d)) + '%</b>'; };
    const card = (ic, lbl, big, sub, badge) => '<div style="flex:1;min-width:0;background:#10152b;border-radius:10px;padding:7px 9px"><div style="font-size:13px;color:' + C.dim + '">' + ic + ' ' + lbl + '</div><div style="font-size:21px;font-weight:700;color:#fff;line-height:1.25">' + big + '</div><div style="font-size:13px;color:' + C.dim + '">สูตร ' + sub + '</div><div style="font-size:13px;margin-top:2px">' + badge + '</div></div>';
    const kOk = s.deathN >= 10, dOk = s.enough && s.dpsM != null;
    let h = (F ? '' : hd) + tools;   // ตัวเลขสรุป (ฆ่า/EXP/DPS คาด vs จริง) อยู่ในตารางด้านบนที่เดียว · ตรงนี้เหลือเฉพาะรายละเอียด
    const statRow = '<div style="font-size:13px;color:' + C.dim + ';margin:4px 0">' + s.n.toLocaleString() + ' ฮิต · ฆ่า ' + s.kN + ' ตัว · ตีอยู่ ' + Math.round(s.act) + ' วิ' + (dOk && s.tgt >= 1.05 ? ' · โดนเฉลี่ย ' + s.tgt.toFixed(1) + ' ตัว/ครั้ง · DPS รวม ' + Math.round(s.dps).toLocaleString() : '') + (s.all ? ' · พลาด ' + Math.round(s.miss / s.all * 100) + '% · คริ ' + Math.round(s.crit * 100) + '%' : '') + '</div>';
    const fT = {}, fR = {}; for (const x of r.rows || []) { fT[x.tag] = (fT[x.tag] || 0) + x.dps; fR[x.tag] = (fR[x.tag] || 0) + (x.rate || 0); }
    const tagsAll = [...new Set(Object.keys(fT).concat(Object.keys(s.tags)))].sort((a, b) => ((fT[b] || 0) + ((s.tags[b] || {}).dps || 0)) - ((fT[a] || 0) + ((s.tags[a] || {}).dps || 0)));
    const dop = F || !!S.measDet, inf = !!S.measInfo;
    if (!F) h += '<div data-a="measdet" style="cursor:pointer;display:flex;align-items:center;gap:6px;margin:8px 0 2px;font-size:14px;color:' + C.dim + '"><span>ตรวจสูตรละเอียด (ทีละประเภท)</span><span style="margin-left:auto">' + (dop ? '▾' : '▸') + '</span></div>';
    if (dop) {
      h += statRow;
      const inTable = k => s.enough && s.tags[k] && fT[k] > 0 && fR[k] > 0 && s.tags[k].strikes && s.tags[k].one != null;
      const f2 = v => v >= 10 ? Math.round(v).toLocaleString() : v.toFixed(2), dd = (a, b) => b > 0 && a > 0 ? '<span style="color:' + (Math.abs(a / b - 1) <= 0.2 ? '#5ed39a' : '#ffd27a') + '">' + (a >= b ? '+' : '') + Math.round((a / b - 1) * 100) + '%</span>' : '';
      const IC = { basic: '✦', skill: '⚔️', auto: '🔮', fusion: '🌀', dot: '🔥', other: '✧' };
      const nmOf = k => { const T = s.tags[k], sid = T && T.sids ? Object.keys(T.sids)[0] : '', ic = (k !== 'basic' && k !== 'dot' && sid && skIcon(sid, 20)) || '<span style="width:20px;height:20px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;flex:none;background:#1a2550;font-size:12px">' + (IC[k] || '✧') + '</span>'; return '<span style="display:inline-flex;align-items:center;gap:5px;min-width:0">' + ic + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (MS_TH[k] || k) + '</span></span>'; };
      const rowsT = tagsAll.filter(inTable);
      if (rowsT.length) h += '<div style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:4px 8px;align-items:center;font-size:13px;background:#10152b;border-radius:10px;padding:7px 9px"><span></span><span style="color:' + C.dim + '">ครั้ง/วิ (สูตร→จริง)</span><span style="color:' + C.dim + '">ดาเมจ/ครั้ง (สูตร→จริง)</span>' +
        rowsT.map(k => { const T = s.tags[k], rr = T.strikes / Math.max(1, s.act), fd = fT[k] / fR[k], rd = T.one / rr;
          return nmOf(k) + '<span>' + f2(fR[k]) + '→<b>' + f2(rr) + '</b> ' + dd(rr, fR[k]) + '</span><span>' + f2(fd) + '→<b>' + f2(rd) + '</b> ' + dd(rd, fd) + '</span>'; }).join('') + '</div>';
      const odd = tagsAll.filter(k => !inTable(k));
      if (odd.length) h += '<div style="font-size:13px;color:' + C.dim + ';margin:6px 0 1px">สูตรกับของจริงไม่ตรงกัน / ยังเทียบไม่ได้</div><div>' + odd.map(k => { const T = s.tags[k], f = fT[k], sub = T && k !== 'basic' && k !== 'dot' ? Object.keys(T.sids).map(skName).join(', ') : '';
        const body = !T ? '<span style="color:#ff8f8f">ไม่เจอจริง</span>' : !f ? '<span style="color:#ffd27a">ไม่มีในสูตร</span>' + (T.one ? ' ' + Math.round(T.one).toLocaleString() : '') : T.one == null ? '<span style="color:' + C.dim + '">ตายทุกฮิต</span>' : (s.enough ? cmp(T.one, f, T.m) : '<span style="color:' + C.dim + '">รอข้อมูล</span>');
        return '<span title="' + String(sub).replace(/"/g, '') + '" style="display:inline-flex;align-items:center;gap:5px;font-size:13px;border-radius:7px;padding:2px 7px 2px 3px;margin:3px 3px 0 0;background:#1a2a3a">' + nmOf(k) + ' ' + body + '</span>'; }).join('') + '</div>';
    }
    if (dop) {   // "อื่นๆ" / "ดาเมจต่อเนื่อง" มาจากสกิลไหน (สัดส่วนดาเมจในช่วงที่วัด) · ชื่อไม่รู้ = โชว์รหัสเกม
      const sidTh = id => { const th = SK_TH[id] || (SKD()[id] || {}).name || (/^wp_/.test(id) ? 'โปรคอาวุธ' : /^bl_art_/.test(id) ? 'วิชามอน' : ''); return th && th !== id ? th + ' <span style="opacity:.6">' + id + '</span>' : id; };
      for (const k of ['other', 'dot']) { const T = s.tags[k]; if (!T || !T.sd) continue; const tot = Object.values(T.sd).reduce((a, b) => a + b, 0); if (!(tot > 0)) continue;
        const L = Object.entries(T.sd).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id, d]) => sidTh(id) + ' <b>' + Math.round(d / tot * 100) + '%</b> ×' + T.sn[id]).join(' · ');
        h += '<div style="font-size:12.5px;color:' + C.dim + ';margin:5px 0 0;line-height:1.55">' + (k === 'other' ? '✧ อื่นๆ มาจาก: ' : '🔥 ต่อเนื่องมาจาก: ') + L + '</div>'; } }
    if (dop) h += '<div data-a="measinfo" style="cursor:pointer;margin-top:6px;font-size:13px;color:font-size:13px;color:' + C.dim + '">ⓘ วิธีอ่านตัวเลขเหล่านี้ ' + (inf ? '▾' : '▸') + '</div>' + (inf ? '<div style="font-size:13px;color:#8891b5;line-height:1.55;margin-top:3px">ใช้ตรวจสูตรเท่านั้น (บอทเลือกแมพด้วยสูตรจากโค้ดเกม) · ฆ่า/นาที จริงรวมเวลาเดินหามอน สูตรไม่นับ · ± = ช่วงคลาด 95% จากข้อมูลจริง · ✓ ตรงสูตร = สูตรอยู่ในช่วงนั้น · DPS ต่อตัว = หารด้วยจำนวนมอนที่โดนต่อครั้ง · ฮิตที่ฆ่าไม่นับดาเมจ (เกมตัดเหลือเท่าเลือดมอน)</div>' : '');
    return h; };
  const elCol = k => k >= EL_WIN ? '#5ed39a' : k <= EL_LOSE ? '#ff8f8f' : '';
  const elOpt = id => { const r = elOf(id); if (!r) return { tag: '', style: '' };   // รายการเลือกแมพ: ทั้งบรรทัดเป็นสี + วงกลมสี (ช่องเลือกของเบราว์เซอร์ใส่สีได้ทั้งบรรทัดเท่านั้น)
    return r.k >= EL_WIN ? { tag: ' · 🟢ชนะธาตุ×' + r.k.toFixed(2), style: ' style="color:#5ed39a"' } : r.k <= EL_LOSE ? { tag: ' · 🔴แพ้ธาตุ×' + r.k.toFixed(2), style: ' style="color:#ff8f8f"' } : { tag: '', style: '' }; };
  const elTag = id => elOpt(id).tag;
  // EXP ตามเลเวล: สูตรเดียวกับเกม (JobFit.mapExp: มอนห่างเรา ≤3 Lv = เต็ม · ≤8 = 70% · ≤14 = 40% · ≤20 = 20%)
  const expOf = id => { try { const J = NC.JobFit, lv = heroLv(); if (!J || !J.mapExp || !lv) return null; const e = J.mapExp(J.web(), id, lv); return e == null ? null : Math.round(e * 100); } catch (e) { return null; } };
  // ---------- จัดอันดับแมพ (ใช้ร่วมกัน: ย้ายแมพอัตโนมัติ + ตัวแนะนำ) ----------
  const rankCtx = () => {
    const myLv = heroLv(), lim = cfg.lvMargin == null ? 3 : cfg.lvMargin;
    const lvOk = r => !r || !myLv || !cfg.lvSkip || !(lim >= 0) || r[1] <= myLv + lim || (myLv < 15 && r[0] <= myLv + lim && r[1] <= myLv + 10);   // ข้ามแมพที่มอนเก่งกว่าเราเกินกำหนด · เลเวลต่ำกว่า 15 ดูมอนตัวอ่อนสุดแทน (แมพมือใหม่ออกแบบมาให้เลเวลกว้าง)
    const safe = x => lvOk(x.lv), myMine = myMineLv();
    const MAPD = id => ((window.NC && NC.MAPS || {})[id] || {}), mineNeed = id => +(MAPD(id).mineLv) || 0, mineOk = id => !isQuarry(id) && !(mineNeed(id) > myMine);   // เหมืองหิน = ข้ามเสมอ (ไม่มีมอน/เลือกห้อง/โควตา) · ปล่องเงิน/ดาวตก = ไปได้เมื่อเลเวลขุดแร่ถึง
    return { myLv, lim, lvOk, safe, myMine, MAPD, mineNeed, mineOk }; };
  const goalOf = () => 'exp';   // เหลือโหมดเดียว (เรียงตาม EXP/นาที) · เดิมมีโหมด 'ฟาร์มจำนวนมอน' (kills) ถอดออกจากเมนูแล้ว โค้ดฝั่ง kills ยังอยู่แต่ไม่ถูกใช้ ·   // 'ฟาร์มเงิน' = เร็วๆ นี้ (ยังไม่มีมูลค่าดรอปของทุกแมพ) → ใช้ EXP ไปก่อน
  const scoreMaps = (rows, C) => {   // ใส่เหตุผลที่ไปไม่ได้ (why) + ทางเดิน + ตัวคูณธาตุ แล้วคืนรายการที่ไปได้ เรียงดีสุดก่อน
    const { myLv, lim, safe, myMine, mineNeed, mineOk, lvOk } = C;
    // แมพที่ยังไม่เคยไป: ถ้าเปิด "เดินไปเอง" หาทางเดินที่ปลอดภัย = วาร์ปไปแมพที่เคยไปซึ่งใกล้ที่สุดก่อน แล้วเดินต่อ โดยทุกแมพที่เดินผ่านต้องมอนไม่เกินเลเวลที่ตั้ง
    const vis = visitedMaps() || {}, okLv = id => lvOk(mapLvRange(id)) && mineOk(id);
    const safeRoute = id => { let bestR = null; try { for (const st of new Set(['camp', ...Object.keys(vis)])) { const pth = NC.MapRoute && NC.MapRoute.pathTo ? NC.MapRoute.pathTo(st, id) : null; if (!pth || (bestR && pth.length >= bestR.path.length)) continue; if (pth.slice(0, -1).every(okLv)) bestR = { from: st, path: pth }; } } catch (e) {} return bestR; };
    for (const x of rows) if (x.seen === false && cfg.walkMaps && x.lv && safe(x)) { const r = safeRoute(x.id); if (r) { x.via = r.from; x.hops = r.path.length - 1; } else x.noRoute = true; }
    const why = x => !mineOk(x.id) ? (isQuarry(x.id) ? 'เหมืองหิน (ไม่มีมอน · ต้องเลือกห้องขุด)' : 'เหมืองขุดแร่ (ต้องขุดแร่ Lv' + mineNeed(x.id) + ' มี ' + myMine + ')') : !x.lv ? 'ไม่มีมอน' : !safe(x) ? 'มอนเกิน Lv' + (myLv + lim) : S.fleeWarpOnly && x.seen === false ? 'ยังไม่เคยไป (วาร์ปไม่ได้) · ตั้งให้หนีไปเฉพาะแมพที่วาร์ปได้' : x.seen === false && !x.via ? (x.noRoute ? 'ทางเดินผ่านแมพมอนแรง' : 'ยังไม่เคยไป (ปิดเดินไว้)') : x.verdict === 'hard' ? 'อาชีพเราลำบาก' : isBad(x.id) ? 'เพิ่งตายที่นี่' : '';
    rows.forEach(x => { x.why = why(x); });
    /* v1.47.258: ด่านกรองร่วมทุกโหมด · เลเวลต่ำเกิน (EXP% ต่ำกว่าเกณฑ์) ตัดก่อนจัดอันดับ · ตัดจนไม่เหลือสักแมพ → ไม่ใช้ด่านนี้ */
    const mnE = +cfg.minExp || 0; C.minExp = mnE;
    if (mnE > 0 && rows.some(x => !x.why && x.exp >= mnE)) rows.forEach(x => { if (!x.why && x.exp < mnE) x.why = 'เลเวลต่ำเกิน (EXP ' + x.exp + '% < ' + mnE + '%)'; });
    C.mode = 'el'; C.goal = goalOf();
    if (cfg.elRank) { rows.forEach(x => { const r = lrAdj(x.id, elOf(x.id), true); x.el = r ? r.k : null; x.kpm = r ? r.kpm : null; x.xpm = r ? r.xpm : null; });
      const gv = x => C.goal === 'kills' ? x.kpm : x.xpm, ok = rows.filter(x => !x.why), full = ok.length > 0 && ok.every(x => gv(x) > 0);   // คำนวณครบทุกแมพที่ไปได้ → จัดอันดับตามเป้าหมาย (EXP/นาที หรือ ฆ่า/นาที)
      if (full) { C.mode = C.goal === 'kills' ? 'kpm' : 'xpm'; rows.forEach(x => { if (gv(x) > 0) x.val = gv(x); }); }
      else rows.forEach(x => { if (x.el != null) x.val = (x.val || 0) * x.el; }); }   // ยังคำนวณไม่ครบ: EXP × ธาตุ ไปก่อน
    const out = rows.filter(x => !x.why).sort((a, b) => b.val - a.val || b.exp - a.exp);
    /* v1.47.257: เป้าหมาย (เวล/จำนวนมอน) → 5 อันดับแรกของแมพที่ผ่านกรอง (แมพที่ถูกบล็อกตายซ้ำไม่นับ อันดับ 6 ขยับขึ้นมาแทน) → เลือกแมพที่ธาตุชนะมากที่สุด (ต่างกันไม่ถึง 0.03 = เท่ากัน ใช้อันดับสูงกว่า) · (v1.48.54 เอาตัวกรอง 70% ของอันดับ 1 ออกแล้ว) */
    if (cfg.elRank && (C.mode === 'xpm' || C.mode === 'kpm') && out.length) {
      const top = out.slice(0, 5);
      top.forEach((x, i) => { x.rk = i + 1; x.top5 = true; });
      const els = top.map(x => x.el).filter(v => v != null), mx = els.length ? Math.max(...els) : null;
      const pick = mx == null ? top[0] : top.find(x => x.el != null && x.el >= mx - 0.03) || top[0];
      pick.pick = true; out.splice(out.indexOf(pick), 1); out.unshift(pick); out.top5 = top; }
    return out; };
  const recCache = { t: 0, key: '', v: null };
  const recMaps = () => {   // อันดับเดียวกับที่บอทใช้ย้ายแมพ (ไม่เปิดหน้าต่าง · จำ 20 วิ)
    try { if (calcFrozen()) return recCache.v || null; const A = myAtk(), key = (A ? A.key : '') + '|' + heroLv() + '|' + cfg.lvMargin + '|' + cfg.lvSkip + '|' + cfg.elRank + '|' + cfg.mapGoal + '|' + cfg.minExp + '|' + cfg.walkMaps + (S.fleeWarpOnly ? 'W' : '') + '|' + DPS.ver() + '|' + (LR.on && LR.rank ? 'L' + LR.recs.length : '-') + '|' + (MD.on ? 'M' + MD.v : '-');
      if (recCache.v && recCache.key === key && Date.now() - recCache.t < 20000) return recCache.v;
      const rows = gameRank(); if (!rows || !rows.length) return null; const C = rankCtx(), cands = scoreMaps(rows, C);
      return (recCache.v = { cands, rows, myLv: C.myLv, mode: C.mode, goal: C.goal, top5: cands.top5 || null }, recCache.key = key, recCache.t = Date.now(), recCache.v); } catch (e) { return null; } };
  const recBox = id => { if (calcFrozen()) return ''; const R = recMaps(); if (!R || !R.cands.length) return '';
    const best = R.cands[0], cur = id && R.rows.find(x => x.id === id);
    let curVal = cur && !cur.why ? cur.val : null;
    if (!cur && id) { const ex = expOf(id), r = cfg.elRank ? lrAdj(id, elOf(id, true), true) : null; if (R.mode === 'xpm' || R.mode === 'kpm') { const q = R.mode === 'kpm' ? r && r.kpm : r && r.xpm; if (q > 0) curVal = q; } else if (ex != null) curVal = Math.max(0.001, ex / 100 * (r ? r.k : 1)); }   // แมพนี้ไม่ติดอันดับของเกม → คิดเอง (หน่วยเดียวกับอันดับ)
    if (cur && cur.why) return '<div style="margin-top:6px;border:1px solid #ff8f8f55;border-radius:8px;padding:5px 8px;background:#ff8f8f12;font-size:14px;color:#ff8f8f">⚠ แมพนี้: ' + cur.why + '</div>' + recLine(best, null, id);
    if (R.top5 && cur && cur.top5) { if (best.id === id || (cur.el != null && best.el != null && cur.el >= best.el - 0.05)) return '<div style="margin-top:6px;font-size:14px;color:#5ed39a">💡 แมพนี้อยู่ใน 5 อันดับแรก (#' + cur.rk + ') และธาตุไม่แพ้แมพอื่นในกลุ่ม</div>'; return recLine(best, curVal, id, cur); }
    if (best.id === id || (curVal != null && best.val < curVal * 1.15)) return '<div style="margin-top:6px;font-size:14px;color:#5ed39a">💡 แมพนี้เหมาะกับเราแล้ว' + (best.id !== id ? ' (อันดับ 1 ' + best.name + ' ต่างกันไม่ถึง 15%)' : '') + '</div>';
    return recLine(best, curVal, id); };
  const recLine = (b, curVal, id, curRow) => { if (!b || b.id === id) return ''; const gain = curVal ? b.val / curVal : null;
    return '<div style="margin-top:6px;border:1px solid #ffd87355;border-radius:8px;padding:6px 8px;background:#ffd87312"><div style="font-size:15px;color:#ffd873;font-weight:700">💡 แนะนำ: ' + b.name + '</div>' +
      '<div style="font-size:14px;color:#9aa3d1;margin:2px 0 5px">' + (b.lv ? 'Lv ' + b.lv.join('–') + ' · ' : '') + 'EXP ' + b.exp + '%' + (b.el != null ? ' · ' + (b.el >= EL_WIN ? '🟢' : b.el <= EL_LOSE ? '🔴' : '') + 'ธาตุ×' + b.el.toFixed(2) : '') + (b.kpm ? ' · ฆ่า ~' + fmtK(b.kpm) + ' ตัว/นาที' : '') + (b.via ? ' · เดิน ' + b.hops + ' แมพ' : '') +
      (b.top5 && b.rk ? ' · #' + b.rk + ' ของเป้าหมายนี้ ธาตุชนะที่สุดใน 5 อันดับ' + (curRow && curRow.el != null && b.el != null ? ' (แมพนี้ ×' + curRow.el.toFixed(2) + ')' : '') : gain ? ' · ' + (gain >= 2 ? 'ดีกว่าแมพนี้ราว ' + gain.toFixed(1) + ' เท่า' : gain > 1 ? 'ดีกว่าแมพนี้ราว ' + Math.round((gain - 1) * 100) + '%' : '') : '') + '</div>' +
      '<button data-a="recgo" data-m="' + b.id + '" title="ตั้งเป็นแมพฟาร์มแล้วไปเลย" style="width:100%;padding:6px 10px;border-radius:9px;border:1px solid #ffd873;background:#3a3220;color:#ffd873;font-weight:700;font-size:15px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">💡 ย้ายไป ' + b.name + '</button></div>'; };
  // ไอคอนธาตุจริงจากไฟล์ภาพของเกม (el_fire ฯลฯ) · ไม่มีไฟล์ → อีโมจิเดิม
  const elIc = (el, sz) => { const M = (window.NC && NC.ASSET_MANIFEST) || {}, m = M['el_' + el]; if (!m || !m.src) return EL_IC[el] || ''; return '<img src="' + m.src + '" alt="" title="' + String(elTh(el)).replace(/"/g, '') + '" style="width:' + (sz || 16) + 'px;height:' + (sz || 16) + 'px;object-fit:contain;vertical-align:-3px;flex:none">'; };
  const elBox = (id, lab) => { const r0 = elOf(id, true); if (!r0) return ''; const r = lrAdj(id, r0);   // r = ปรับด้วยค่าเรียนรู้ (ถ้าเปิด) · r0 = สูตรดิบ (ใช้เทียบกับของจริง)
    const win = r.k >= EL_WIN, lose = r.k <= EL_LOSE, col = win ? '#5ed39a' : lose ? '#ff8f8f' : '#cfd6ff', bg = win ? '#1d3b2c' : lose ? '#3a1c22' : '#232a4d', P = r.plan || {};
    const TAG = { basic: '', skill: '', pet: '', auto: '🔮 ', fusion: '🌀 ' }, TIP = { basic: 'ตีธรรมดา', skill: 'สกิลที่ติ๊กให้ออโต้กด', auto: 'ร่ายอัตโนมัติ (ติดมากับตีธรรมดา)', fusion: 'เวทผสม (ร่ายสองธาตุต่างกันภายใน 3 วิ)' };
    const bx = (c, bg) => '<span style="width:22px;height:22px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;flex:none;background:' + bg + ';font-size:13px">' + c + '</span>';
    const chip = x => { const ic = (x.sid && skIcon(x.sid, 22)) || (x.tag === 'basic' ? bx('✦', '#1a2550') : x.tag === 'auto' ? bx('🔮', '#2a2350') : x.tag === 'fusion' ? bx('🌀', '#2a2350') : bx('💥', '#12302b')), nm = String(x.name == null ? (x.sid || '') : x.name).replace(/"/g, '&quot;');
      return '<span title="' + nm + ' · ' + (TIP[x.tag] || '') + ' · ธาตุ' + elTh(x.el) + ' · ดาเมจ ' + Math.round(x.share * 100) + '% ของทั้งหมด · ตัวคูณธาตุในแมพนี้ ×' + x.m.toFixed(2) + '" style="display:inline-flex;align-items:center;gap:4px;font-size:14px;border-radius:7px;padding:2px 7px 2px 3px;margin:3px 3px 0 0;background:' + (x.tag === 'auto' || x.tag === 'fusion' ? '#2a2350' : '#232a4d') + ';color:' + (elCol(x.m) || '#e8eaf6') + '">' + ic + elIc(x.el, 15) + '<b>' + Math.round(x.share * 100) + '%</b> ×' + x.m.toFixed(2) + '</span>'; };
    const mons = Object.entries(r.share || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([e, v]) => elIc(e, 16) + ' ' + elTh(e) + ' ' + Math.round(v * 100) + '%').join(' · ');
    const W = r.W || {}, ex = expOf(id), lvr = mapLvRange(id), me = heroLv(), bs = r.rows.find(x => x.tag === 'basic');
    const elMix = Object.entries(r.els || {}).filter(([, v]) => v >= 0.05).sort((a, b) => b[1] - a[1]).map(([e, v]) => elIc(e, 16) + ' ' + elTh(e) + ' ' + Math.round(v * 100) + '%').join(' · ');
    const top = (() => { const pc = v => Math.round(v * 100) + '%', ln = (e, v) => '<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + elIc(e, 16) + ' ' + elTh(e) + ' <b style="color:#e8eaf6">' + pc(v) + '</b></div>';
      const ours = Object.entries(r.els || {}).filter(([, v]) => v >= 0.05).sort((a, b) => b[1] - a[1]).slice(0, 3), monA = Object.entries(r.share || {}).filter(([, v]) => v >= 0.05).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const L = ours.length ? ours.map(([e, v]) => ln(e, v)).join('') : (W.el ? '<div>' + elIc(W.el, 16) + ' ' + elTh(W.el) + '</div>' : '<div>–</div>'), Rm = monA.length ? monA.map(([e, v]) => ln(e, v)).join('') : '<div>–</div>';
      const cap = t => '<div style="font-size:12.5px;color:' + C.dim + ';margin-bottom:2px">' + t + '</div>', lowE = ex != null && ex < 60, bc = lowE ? '#ffd27a' : '#5ed39a';
      const mid = '<div style="text-align:center;background:' + bg + ';border-radius:9px;padding:3px 9px;color:' + col + ';line-height:1.35;white-space:nowrap" title="ตัวคูณธาตุของชุดเรากับมอนในแมพนี้ (ดาเมจรวม) · มากกว่า 1 = เราชนะธาตุ"><b style="font-size:16px">' + (lose ? '⚠ ' : '') + '×' + r.k.toFixed(2) + '</b><div style="font-size:13px">' + (win ? 'ชนะธาตุ' : lose ? 'แพ้ธาตุ' : 'เสมอ') + '</div></div>';
      const gapTxt = (() => { try { if (!lvr || !me) return ''; const lo = lvr[0], hi = lvr[1]; let t, tb = '';
        if (me >= hi) t = 'ห่าง ' + (me - hi) + '–' + (me - lo) + ' Lv'; else if (me <= lo) t = 'สูงกว่าเรา ' + (lo - me) + '–' + (hi - me) + ' Lv'; else t = 'ห่าง 0–' + Math.max(me - lo, hi - me) + ' Lv';
        try { let tl = NC.JobFit.web().levelGap || []; if (typeof tl === 'function') tl = tl(); if (!tl.length) throw 0; let pv = -1; tb = ' · ตารางเกม (ห่างจากเรา → EXP): ' + tl.map(([m, k]) => { const a = pv + 1; pv = m; return (m >= 999 ? 'เกิน ' + (a - 1) : a === 0 ? '≤' + m : a + '–' + m) + ' = ' + Math.round(k * 100) + '%'; }).join(' · '); } catch (e) { tb = ''; }
        return '<span title="มอนในแมพนี้ Lv ' + lo + '–' + hi + ' · เรา Lv' + me + ' · ช่วงห่างจากมอนเลเวลสูงสุดถึงต่ำสุด · % ที่โชว์ = เฉลี่ยทุกเลเวลในช่วง' + tb + '" style="font-size:12.5px;color:' + (lowE ? '#ffd27a' : C.dim) + ';white-space:nowrap">' + t + '</span>'; } catch (e) { return ''; } })();
      const expRow = ex != null ? '<div style="display:flex;align-items:center;gap:8px;margin-top:8px;padding-top:7px;border-top:1px solid ' + C.line + '"><span style="font-size:13.5px;color:' + C.dim + ';white-space:nowrap">EXP แมพนี้</span><div style="flex:1;min-width:30px;height:6px;border-radius:3px;background:#10152b;overflow:hidden"><div style="width:' + Math.max(3, Math.min(100, ex)) + '%;height:100%;background:' + bc + '"></div></div><b style="color:' + bc + ';font-size:15px">' + ex + '%</b>' + gapTxt + (calcFrozen() ? '<span title="ตอนฟาร์มใช้ค่าเดิม (กันเกมกระตุก) · ตัวเลขอาจค้าง · กดคำนวณใหม่ได้ใน Lab" style="font-size:13px;color:' + C.dim + '">⏸</span>' : '') + '</div>' : '';
      return '<div style="margin:6px 0 4px;background:#171c38;border:1px solid ' + C.line + ';border-radius:11px;padding:8px 10px;font-size:14px;line-height:1.5"><div style="display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center"><div style="min-width:0">' + cap('ธาตุเรา') + L + '</div>' + mid + '<div style="min-width:0;text-align:right">' + cap('มอนในแมพ') + Rm + '</div></div>' + expRow + '</div>'; })();
    const chips = '<div style="margin:2px 0 1px">' + (r.rows.length ? r.rows.map(chip).join('') : '<span style="font-size:14px;color:' + C.dim + '">ไม่มีดาเมจ</span>') + '</div>';
    const notes = ntp(elMix ? 'ดาเมจตามธาตุ: ' + elMix : '', (r.skip || []).length ? '<span style="color:#6b748c">ไม่นับ (ไม่ได้ติ๊กให้ออโต้กด): ' + r.skip.map(x => elIc(x.el, 16) + ' ' + x.name).join(' · ') + '</span>' : '',
        bs ? 'ตีธรรมดา: ' + elIc(bs.el, 16) + ' ' + elTh(bs.el) + ((P.ring || []).length && bs.el !== W.el ? ' (ตามลูกแก้ว)' : ' (' + (W.src || 'อาวุธ') + ')') : '', W.src && W.base !== W.el ? 'อาวุธเดิม: ' + elIc(W.base, 16) + ' ' + elTh(W.base) : '', W.temp ? '<span style="color:#ffd27a">บัฟ' + W.temp + ' ติดอยู่ แต่ไม่ได้ตั้งคงไว้ → คิดเป็นธาตุอาวุธเดิม</span>' : '',
        (P.miss || []).length ? '<span style="color:#ffd27a">ยังไม่นับ: ' + P.miss.join(' · ') + '</span>' : '', 'มอน: ' + mons,
        ex != null && lvr ? 'มอน Lv ' + lvr.join('–') + ' (เรา Lv' + me + ') · EXP ราว ' + ex + '%' + (ex < 60 ? ' <span style="color:#ffd27a">(เลเวลห่าง)</span>' : '') : '',
        '');
    if (lab) return chips + notes;   // แผง Lab ขอเฉพาะรายละเอียด (สกิล · ธาตุ · มอน)
    return top + recBox(id) + '<div data-a="labop" title="ไล่สูตรทีละขั้น คาด เทียบ จริง · ตัวละครนี้ · สกิล ธาตุ มอน · อันดับแมพ (เปิดแผงข้างๆ)" style="cursor:pointer;display:flex;align-items:center;gap:6px;margin:8px 0 2px;font-size:15px;border:1px solid #6b4fa8;border-radius:9px;padding:6px 10px;background:#2a2150;color:#d9c8ff"><span style="font-weight:700">🔬 Lab</span><span style="font-size:13px;color:' + C.dim + '">ไล่สูตรทีละขั้น · ตัวละครนี้ · รายละเอียด</span><span style="margin-left:auto">' + (S.labOpen ? '◂' : '▸') + '</span></div>'; };
  // ---------- 🔬 Lab (v1.47.249): แผงข้างไล่สูตรทีละขั้น · คาด (สูตร) เทียบ จริง (วัดได้) · ใช้ตัวเลขที่คำนวณอยู่แล้ว ไม่เปลี่ยนพฤติกรรมบอท ----------
  const labSide = () => { try {
    const id = cfg.farmMap, col = '#c9a6ff', f0 = n => Math.round(n).toLocaleString(), G = 'minmax(0,1fr) 92px 66px 46px';
    const head = '<div data-pdrag="1" title="ลากเพื่อย้าย · ดับเบิลคลิกเพื่อคืนที่" style="display:flex;align-items:center;gap:8px;cursor:move;position:sticky;top:-12px;z-index:5;margin:-12px -12px 6px;padding:12px 12px 8px;background:#14182b;border-radius:14px 14px 0 0"><b style="font-size:16px;color:' + col + '">🔬 Lab</b><span style="color:' + C.dim + ';font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (cfg.farmName || '') + '</span><span data-a="labop" title="ปิด" style="margin-left:auto;cursor:pointer;color:' + C.dim + ';border:1px solid ' + C.line + ';border-radius:7px;padding:0 8px">✕</span></div>';
    const r0 = id ? elOf(id, true) : null;
    if (!r0) return head + '<div style="color:' + C.dim + ';font-size:14px">ยังไม่ได้เลือกแมพที่จะฟาร์ม (หรือยังคำนวณไม่เสร็จ)</div>';
    const r = lrAdj(id, r0) || r0, live = id === MS.map && gameMap() === id && !!MS.hook, sm = live ? measSum() : null;
    const okK = !!sm && sm.deathN >= 10, okD = !!sm && sm.enough && sm.dpsM != null && sm.one > 0;
    const real = { k: okK ? sm.kpm : null, tgt: okD ? sm.tgt : null, one: okD ? sm.one : null, ttk: sm && sm.ttk > 0 ? sm.ttk : null, xk: okK && sm.xpD > 0 ? sm.xpD / sm.deathN : null, x: okK && sm.xpD > 0 ? sm.xpm : null };
    const kk = r0.kk || 1, ek = r0.ek || 1, emk = r0.emk || 1, em = emNow(), expKill = r0.expMin > 0 && r0.ttk > 0 && isFinite(r0.ttk) ? r0.expMin * r0.ttk / 60 : 0;
    const num = (v, d) => v == null || !(v >= 0) || !isFinite(v) ? '–' : v >= 100 ? f0(v) : v.toFixed(d == null ? 1 : d);
    const diff = (a, b) => { if (!(a > 0) || !(b > 0)) return ''; const d = Math.round((b / a - 1) * 100), q = Math.abs(d); return '<b style="color:' + (q <= 15 ? '#5ed39a' : q <= 30 ? '#ffd27a' : '#ff8f8f') + '">' + (d > 0 ? '+' : '') + d + '%</b>'; };
    const row = (lbl, fv, rv, dec, tip, bold) => '<div' + (tip ? ' title="' + tip + '"' : '') + ' style="display:grid;grid-template-columns:' + G + ';gap:4px;align-items:baseline;padding:1px 0;font-size:14.5px' + (bold ? ';border-top:1px solid ' + C.line + ';margin-top:3px;padding-top:4px;font-weight:700' : '') + '"><span style="color:' + (bold ? '#e8eaf6' : C.dim) + '">' + lbl + '</span><span style="text-align:right;color:#9aa3d1">' + (typeof fv === 'number' ? num(fv, dec) : fv == null ? '' : fv) + '</span><span style="text-align:right;color:#fff">' + (rv == null ? '<span style="color:' + C.dim + '">–</span>' : num(rv, dec)) + '</span><span style="text-align:right">' + (typeof fv === 'number' ? diff(fv, rv) : '') + '</span></div>';
    const sec = (t, bd) => '<div style="display:flex;align-items:baseline;gap:8px;font-weight:700;font-size:15px;margin:12px 0 3px;color:#e8eaf6"><span>' + t + '</span>' + (bd ? '<span style="margin-left:auto;font-weight:400;font-size:12.5px;color:' + C.dim + '">' + bd + '</span>' : '') + '</div>';
    const hdr = '<div style="display:grid;grid-template-columns:' + G + ';gap:4px;font-size:12.5px;color:' + C.dim + ';border-bottom:1px solid ' + C.line + ';padding-bottom:2px"><span></span><span style="text-align:right">คาด (สูตร)</span><span style="text-align:right;color:#7fd8ff">จริง</span><span style="text-align:right">ต่าง</span></div>';
    const status = sm && sm.wall > 0 ? 'วัดจริง ' + Math.max(1, Math.round(sm.wall / 60)) + ' นาที · ฆ่า ' + sm.deathN + ' ตัว' + (okK ? '' : ' (ยังไม่ถึง 10 ตัว · ช่อง "จริง" ยังว่าง)') : live ? 'กำลังรอวัด…' : 'ยังไม่ได้ยืนฟาร์มแมพนี้ → มีแต่ค่าสูตร';
    let hK = '', hE = '', hEl = '', hR = '';
    hK = sec('⚔️ ฆ่า/นาที · ไล่ทีละขั้น', 'ป้อนให้ EXP/นาที') + hdr +
      row('โดนพร้อมกัน (ตัว/ครั้ง)', r0.aoe || 1, real.tgt, 2, 'ตีหมู่/สกิลวง: เฉลี่ยโดนกี่ตัวต่อครั้ง') +
      row('ดาเมจต่อตัว (DPS/ตัว)', r0.dps, real.one, 0, 'ดาเมจต่อวินาทีที่ลงมอน 1 ตัว (รวมทุกแหล่งดาเมจ)') +
      row('เวลาฆ่า 1 ตัว (วิ)', r0.ttk, real.ttk, 1, 'เลือดมอนจากตารางเกม หารด้วย DPS ต่อตัว · ของจริงคิดจากมอนที่โดนตีหลายครั้ง') +
      row('เวลาเดินหาเป้า/ตัว (วิ)', r0.wk > 0 ? r0.wk.toFixed(2) : '0', null, 2, 'ตีหมู่ = ไม่ต้องเดิน · อาวุธตีไกล (ธนู/คทา) เดินน้อยลง') +
      row('เพดานมอนเกิด', r0.nm >= 1 ? r0.nm + ' ตัว → ' + f0(r0.cap) + '/นาที' : 'ไม่มีข้อมูล', null, 0, 'มอนในแมพมีจำกัดและเกิดใหม่ ' + MD_Z + ' วิ') +
      row('ฆ่า/นาที (สูตรดิบ)', r0.kpmF, null, 1) +
      row('ฆ่า/นาที รวม', r.kpm, real.k, 1, '', true);
    hE = sec('📈 EXP/นาที · ไล่ทีละขั้น', 'ตัวตัดสินอันดับแมพ') + hdr +
      row('EXP ต่อตัว (ตารางมอน × ส่วนต่างเลเวล)', expKill, null, 1, 'EXP พื้นฐานของมอน เฉลี่ยตามสัดส่วนมอนในแมพ × ตัวคูณส่วนต่างเลเวลเรากับมอน') +
      row('× โบนัสเกม', '×' + emk.toFixed(2), null, 2, em ? 'โบนัสเกมตอนนี้ = (1 + อีเวนต์ ' + em.ev.toFixed(2) + ' + ตามทัน ' + em.cu + ') × ไออุ่นกองไฟ ' + em.rs + ' · อ่านสดจากเกม' : 'อ่านโบนัสจากเกมไม่ได้') +
      row('EXP ต่อตัวที่ใช้', expKill * emk * ek, real.xk, 1, 'ของจริง = EXP ที่ได้ ÷ จำนวนตัวที่ฆ่า') +
      row('× ฆ่า/นาที', r.kpm, real.k, 1) +
      row('EXP/นาที รวม', r.xpm, real.x, 0, '', true);
    hEl = sec('⚔ ธาตุและดาเมจ', 'กระทบทางอ้อมผ่าน DPS') + row('ตัวคูณธาตุรวม', '×' + (r.k || 1).toFixed(2), null, 2, 'ดาเมจที่ลงจริง ÷ ดาเมจก่อนคิดธาตุ · มากกว่า 1 = เราชนะธาตุ') + '<div style="margin-top:3px">' + elBox(id, true) + '</div>';
    try { const R = recMaps(); if (R && R.cands.length) {
      const blk = x => { const a = S.bad[x.id] ? S.bad[x.id] + 3600000 : 0, d = (cfg.danger || {})[x.id], b2 = d && d.until > Date.now() && d.lv === heroLv() ? d.until : 0, t = Math.max(a, b2) - Date.now(); return t > 0 ? t : 0; };
      const bl = (R.rows || []).filter(x => x.why === 'เพิ่งตายที่นี่').map(x => '<div style="font-size:13px;color:#ff8f8f">🚫 ' + x.name + ' · ตายซ้ำ พักอีก ' + Math.max(1, Math.round(blk(x) / 60000)) + ' นาที</div>').join('') + (R.rows || []).filter(x => /^เลเวลต่ำเกิน/.test(x.why || '')).map(x => '<div style="font-size:13px;color:#9aa3d1">⬇ ' + x.name + ' · ' + x.why + '</div>').join('');
      const gl = R.goal === 'kills' ? 'ฟาร์มจำนวนมอน (ฆ่า/นาที)' : 'ฟาร์มเวล (EXP/นาที)', vf = x => R.mode === 'kpm' ? fmtK(x.val) + ' ตัว/นาที' : f0(x.val) + ' EXP/นาที';
      if (R.top5) { const T = R.top5, ix = T.findIndex(x => x.id === id), cur = (R.rows || []).find(x => x.id === id);
        const line = x => '<div style="font-size:14px;margin:2px 0;display:flex;gap:6px;align-items:baseline' + (x.id === id ? ';color:#ffd873' : '') + '"><span style="flex:none;width:22px;color:' + C.dim + '">#' + x.rk + '</span><span style="min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:' + (x.pick ? 700 : 400) + '">' + (x.pick ? '★ ' : '') + x.name + (x.id === id ? ' ◀ แมพนี้' : '') + '</span><span style="flex:none;color:#cfd6ff">' + vf(x) + '</span><span style="flex:none;width:62px;text-align:right;color:' + (x.el >= EL_WIN ? '#5ed39a' : x.el <= EL_LOSE ? '#ff8f8f' : '#cfd6ff') + '">ธาตุ ×' + (x.el != null ? x.el.toFixed(2) : '–') + '</span></div>';
        hR = sec('🗺️ อันดับแมพ', 'ผลที่บอทใช้ย้าย/แนะนำ') + '<div style="font-size:13px;color:' + C.dim + ';margin-bottom:3px">เป้าหมาย: ' + gl + ' · 5 อันดับแรกที่ไปได้ → เลือกแมพที่ธาตุชนะที่สุด (★)' + '</div>' + T.map(line).join('') +
          (ix < 0 ? '<div style="font-size:13px;color:' + C.dim + ';margin-top:2px">แมพนี้ไม่อยู่ใน 5 อันดับ' + (cur && !cur.why ? ' (' + vf(cur) + ' · ธาตุ ×' + (cur.el != null ? cur.el.toFixed(2) : '–') + ')' : cur && cur.why ? ' · ' + cur.why : '') + '</div>' : '') + bl +
          '<div style="font-size:12.5px;color:' + C.dim + ';margin-top:3px">อยู่ต่อถ้าแมพปัจจุบันอยู่ใน 5 อันดับและธาตุไม่แพ้ ★ เกิน 0.05 (0.10 ถ้าเพิ่งเลเวลอัพ) · ไม่อยู่ใน 5 อันดับ ย้ายเมื่อ ★ ดีกว่า 5% (ค่าย) / 15% (เลเวลอัพ)</div>'; }
      else { const ix = R.cands.findIndex(x => x.id === id), line = (x, i) => '<div style="font-size:14px;margin:1px 0' + (x.id === id ? ';color:#ffd873;font-weight:700' : '') + '">#' + (i + 1) + ' ' + x.name + (x.id === id ? ' ◀ แมพนี้' : '') + ' · ' + (R.mode === 'xpm' ? f0(x.val) + ' EXP/นาที' : 'EXP ' + x.exp + '%') + (x.kpm ? ' · ฆ่า ' + fmtK(x.kpm) : '') + (x.el != null ? ' · ธาตุ×' + x.el.toFixed(2) : '') + '</div>';
        hR = sec('🗺️ อันดับแมพ', 'ผลที่บอทใช้ย้าย/แนะนำ') + '<div style="font-size:13px;color:' + C.dim + ';margin-bottom:2px">' + (R.mode === 'xpm' ? 'จัดด้วย EXP/นาที (คำนวณครบทุกแมพ)' : 'จัดด้วย EXP% × ธาตุ (ยังคำนวณไม่ครบ หรือปิดเลือกด้วยธาตุ)') + '</div>' + R.cands.slice(0, 5).map(line).join('') + (ix >= 5 ? line(R.cands[ix], ix) : ix < 0 ? '<div style="font-size:13px;color:' + C.dim + '">แมพนี้ไม่ติดอันดับของเกม (ระบบคิดเอง)</div>' : '') + bl; } } } catch (e) { }
    const h = head + hR + hE + hK + hEl;
    return h; } catch (e) { return '<div style="color:#ff8f8f;font-size:14px">Lab แสดงผลไม่ได้: ' + String((e && e.message) || e).replace(/[<>&]/g, '') + '</div>'; } };
  const mapSwitchInner = async why => {
    S.lastMapCheck = Date.now(); S.status = 'ตรวจแมพ'; ui();
    const C = rankCtx(), { myLv, lim, lvOk, safe, myMine, MAPD, mineNeed, mineOk } = C;
    let rows = gameRank(), src = 'สูตรเกม';
    if (!rows || !rows.length) { src = 'หน้าต่างแผนที่'; rows = await readBest(); if (rows) rows.forEach(x => { x.val = x.exp / 100; const m = (cfg.mapList || []).find(y => y.id === x.id); x.seen = m ? !!m.seen : null; }); }
    if (!rows || !rows.length) { log('ตรวจแมพ: อ่านอันดับแมพไม่ได้'); return; }
    if (rows.some(x => x.seen) && cfg.mapList) { let ch = false; for (const m of cfg.mapList) { const r = rows.find(x => x.id === m.id); if (r && r.seen && !m.seen) { m.seen = true; ch = true; } } if (ch) save(); }
    if (cfg.elRank) { const A = myAtk(); if (A) await DPS.wait(A, 6000); }   // รอคำนวณเวลาฆ่าครบทุกแมพก่อน (ปกติ 1-2 วิ)
    const cands = scoreMaps(rows, C);   // ตัวเดียวกับที่ตัวแนะนำแมพใช้
    log('ตรวจแมพ (' + src + ', Lv' + myLv + ', ' + rows.length + ' แมพ → ใช้ได้ ' + cands.length + '): ' + (cands.slice(0, 5).map(x => x.name + ' EXP' + x.exp + '% ' + x.jf + (x.el != null ? ' ธาตุ×' + x.el.toFixed(2) : '') + (x.kpm ? ' ฆ่า' + fmtK(x.kpm) + '/นาที' : '') + (x.via ? ' (เดิน ' + x.hops + ' แมพ)' : '')).join(' | ') || '-'));
    const skipped = rows.filter(x => x.why).slice(0, 3); if (skipped.length && (!cands.length || skipped[0].val > cands[0].val)) log('ตรวจแมพ: ที่ดีกว่าแต่ข้าม → ' + skipped.map(x => x.name + ' (' + x.why + ')').join(' | '));
    let best = cands[0];
    const curId = (gameMap() && gameMap() !== cfg.campMap) ? gameMap() : cfg.farmMap, cur = rows.find(x => x.id === curId);
    if (!best && myLv) {   // ไม่มีแมพในอันดับที่ใช้ได้ → เลือกเองจากรายชื่อแมพที่เคยไป
      const gm = g => g <= 3 ? 1 : g <= 8 ? 0.7 : g <= 14 ? 0.4 : g <= 20 ? 0.2 : 0.05;
      const vis0 = visitedMaps() || {}, fb = (cfg.mapList || []).filter(m => m.lv && (m.seen || vis0[m.id]) && safe(m) && mineOk(m.id) && !isBad(m.id)).map(m => ({ id: m.id, name: m.name, lv: m.lv, exp: Math.round(gm(Math.abs(myLv - Math.min(Math.max(myLv, m.lv[0]), m.lv[1]))) * 100), jf: '' }))
        .sort((a, b) => b.exp - a.exp || b.lv[1] - a.lv[1]);
      best = fb[0]; if (best) { best.val = best.exp / 100; log('ตรวจแมพ: ไม่มีแมพในอันดับที่ไปได้ → เลือกเอง ' + best.name + ' Lv' + best.lv.join('-')); }
    }
    if (!best) {
      const fm = cfg.farmMap, fmBad = fm && (!lvOk(mapLvRange(fm)) || !mineOk(fm) || isBad(fm)), here0 = gameMap();
      if (fmBad) { log('ตรวจแมพ: แมพฟาร์มเดิม ' + (mapNameOf(fm) || fm) + ' อันตรายสำหรับ Lv' + myLv + ' → ยกเลิก'); cfg.farmMap = ''; cfg.farmName = ''; save(); }
      if (!cfg.farmMap && here0 && here0 !== cfg.campMap && here0 !== 'camp' && mapLvRange(here0) && lvOk(mapLvRange(here0)) && mineOk(here0) && !isBad(here0)) { cfg.farmMap = here0; cfg.farmName = mapNameOf(here0) || here0; save(); log('ตรวจแมพ: ไม่มีแมพที่ย้ายไปได้ → ฟาร์มแมพที่ยืนอยู่ (' + cfg.farmName + ')'); return; }
      log('ตรวจแมพ: ไม่มีแมพที่ย้ายไปได้' + (cfg.farmMap ? '' : ' · รอเลเวลขึ้น/ไปแมพใหม่เองก่อน')); return;
    }
    const curOk = !!cur && !cur.why;   // แมพปัจจุบันยังใช้ได้ (ไม่อันตราย/ไม่เพิ่งตาย/อาชีพไม่ลำบาก)
    // เกณฑ์ย้าย (EXP/นาที): อยู่ค่าย/กดเริ่ม ดีกว่า ≥ 5% · เลเวลอัพกลางแมพ ดีกว่า ≥ 15% (ย้ายแล้วเสียเวลาวาร์ป+เปิดออโต้) · โหมด EXP% เดิม: ห่าง 2 แต้ม
    const need = C.mode === 'xpm' || C.mode === 'kpm' ? (why === 'lv' ? K.MOVE_LV : K.MOVE_CAMP) : 0;
    // v1.47.257: แมพปัจจุบันอยู่ใน 5 อันดับของเป้าหมาย → อยู่ต่อถ้าธาตุไม่แพ้แมพที่เลือกเกิน 0.05 (0.10 ถ้าเลเวลอัพกลางแมพ ย้ายแล้วเสียเวลา) · ไม่อยู่ใน 5 อันดับ → เกณฑ์เดิม (ดีกว่า 5%/15%)
    const stay = best.id === curId || (cands.top5 && curOk && cur.top5 ? cur.el != null && best.el != null && cur.el >= best.el - (why === 'lv' ? 0.10 : 0.05) : curOk && (need ? cur.val * need >= best.val : cur.val >= best.val - 0.02));
    if (stay) {
      const keep = best.id === curId ? best : cur;
      if (keep.id !== cfg.farmMap) { cfg.farmMap = keep.id; cfg.farmName = keep.name; save(); }
      log('ตรวจแมพ: ' + keep.name + ' EXP ' + keep.exp + '% ' + (keep === best ? 'ดีที่สุดแล้ว' : cands.top5 && cur.top5 ? 'อยู่ใน 5 อันดับ (#' + cur.rk + ') ธาตุไม่แพ้ ' + best.name + ' เกินเกณฑ์' : 'ใกล้เคียงอันดับ 1 (' + best.name + (need && cur.val > 0 ? ' ดีกว่า ' + Math.round((best.val / cur.val - 1) * 100) + '% ไม่ถึง ' + Math.round((need - 1) * 100) + '%' : '') + ')') + ' → อยู่ต่อ'); return;
    }
    if (cur && cur.why) log('ตรวจแมพ: แมพตอนนี้ ' + cur.name + ' ใช้ไม่ได้ (' + cur.why + ')');
    log('ย้ายแมพ: ' + (cfg.farmName || cfg.farmMap || '-') + ' → ' + best.name + ' (EXP ' + best.exp + '%)');
    const prevMap = cfg.farmMap, prevName = cfg.farmName;
    S.status = 'ย้ายแมพ';
    let ok = await warp(best.id);   // ลองวาร์ปตรงก่อนเสมอ (ข้อมูล "เคยไป" อาจยังไม่อัปเดต)
    for (let i = 0; i < 2 && !ok && S.warpWhy === 'noarrive' && !readState().dead; i++) { await sleep(3000); ok = await warp(best.id); }
    if (!ok && best.via && !readState().dead) {   // ยังไม่เคยไป → วาร์ปไปจุดเริ่มที่ใกล้ที่สุดก่อน แล้วเดินต่อ
      log('ย้ายแมพ: ยังไม่เคยไป ' + best.name + ' → วาร์ปไป ' + (mapNameOf(best.via) || best.via) + ' แล้วเดินต่อ ' + best.hops + ' แมพ (ทางผ่านมอนไม่เกิน Lv' + (myLv + lim) + ')');
      if (gameMap() !== best.via && !(await warp(best.via, true)) && gameMap() !== best.via) log('ย้ายแมพ: วาร์ปไปจุดเริ่มไม่ได้ → เดินจากที่นี่เลย');
      if (readState().dead) return;
    }
    if (readState().dead) return;   // ตายแล้ว → ให้รอบหลักจัดการกลับค่ายทันที
    if (!ok && cfg.walkMaps) { const r = await travel(best.id); if (r === 'dead') return; ok = r === true; if (ok) { await autoCfg(true); await ensureAuto(); } }
    else if (!ok) log('ย้ายแมพ: วาร์ปไม่ได้ (ยังไม่ปลดล็อก) และปิดเดินไว้ → ข้าม');
    if (!ok) { S.bad[best.id] = Date.now(); (S.badWhy = S.badWhy || {})[best.id] = cfg.walkMaps ? 'เดินไปไม่ถึง' : 'วาร์ปไม่ได้ (ยังไม่ปลดล็อก) และปิด "เดินไปเอง" ไว้'; if (prevMap) await goFarm(prevMap); return; }
    cfg.farmMap = best.id; cfg.farmName = best.name; save(); await ensureAuto();
    S.prevFarm = prevMap; S.prevName = prevName; S.autoPick = true; S.farmSince = Date.now();
    log('ย้ายแมพสำเร็จ → ' + best.name);
  };

  // ---------- main loop ----------
  // ค่าแยกตามตัวละคร (แมพฟาร์ม · แผนบิลด์ · แมพที่ตายบ่อย) · สลับตัวละครแล้วไม่เอาค่าของตัวอื่นมาใช้
  const CHAR_KEYS = ['farmMap', 'farmName', 'plan', 'danger', 'planUndo', 'hunt', 'bossBack'];
  // รหัสตั้งค่า (NCS1:) = ค่าตั้งของบอททั้งหมด ยกเว้นของเฉพาะตัวละคร/เครื่อง (แมพฟาร์ม แผนบิลด์ ประวัติตาย ตำแหน่งแผง รายชื่อแมพ · สวิตช์ในหน้าหลัก)
  const SET_SKIP = new Set(CHAR_KEYS.concat(['pos', 'mapList', 'mapListV', 'charKey', 'chars', 'matPrice', 'autoMap', 'elRank', 'unitK', 'unitM']));   // v1.48.139: + ค่าที่ตั้งจากหน้าหลัก (ย้ายแมพอัตโนมัติ · เลือกแมพที่ธาตุชนะ · หน่วยช่องผลงาน) ไม่ไปกับรหัส
  const setKeys = () => Object.keys(DEF).filter(k => !SET_SKIP.has(k));
  const setEncode = () => { const o = {}; for (const k of setKeys()) o[k] = cfg[k]; return 'NCS1:' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))); };
  const setDecode = t => { const m = String(t || '').trim().match(/^NCS1:([A-Za-z0-9+/=]+)$/); if (!m) return null; try { const o = JSON.parse(decodeURIComponent(escape(atob(m[1])))); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } };
  const setApply = o => { let n = 0; for (const k of setKeys()) if (o[k] !== undefined && typeof o[k] === typeof DEF[k]) { cfg[k] = o[k]; n++; } save(); if (o.acOn !== undefined) acNow(); return n; };   // v1.48.195: ค่า ⚔️ ตั้งค่าออโต้ในเกม ไปกับรหัสด้วย · วางแล้วมีผลทันที
  // รหัสตัวละคร: ออนไลน์ใช้ไอดีจากเซิร์ฟเวอร์เท่านั้น (ถ้ายังโหลดไม่เสร็จ รอก่อน ไม่ใช้ชื่อแทน · เดิมใช้ชื่อแทนชั่วคราวแล้วพอไอดีมาก็นึกว่าเปลี่ยนตัว → แผน/แมพหาย)
  const charKey = () => { try { const p = GM() && GM().player; if (NC.Online && NC.Online.getState) { const self = (NC.Online.getState().lastSnapshot || {}).self; return self && self.id ? String(self.id) : ''; } return (p && p.name) || ''; } catch (e) { return ''; } };
  const syncChar = () => {
    const k = charKey(); if (!k || cfg.charKey === k) return;
    cfg.chars = cfg.chars || {}; const pn = (GM() && GM().player && GM().player.name) || '';
    // ตัวเดิม แค่รหัสเปลี่ยนจากชื่อ → ไอดี (เวอร์ชันก่อน): ย้ายค่าไปรหัสใหม่ ไม่ล้าง
    if (cfg.charKey && pn && cfg.charKey === pn) { const o = {}; for (const f of CHAR_KEYS) o[f] = cfg[f]; o.name = pn; cfg.chars[k] = Object.assign({}, cfg.chars[k] || {}, o); delete cfg.chars[pn]; CHAR_DEL.add(pn); cfg.charKey = k; cfg.charName = pn; save(); log('ตัวละคร: ' + pn + ' (ย้ายแผน/แมพไปรหัสถาวรแล้ว)'); return; }
    if (cfg.charKey) { const o = {}; for (const f of CHAR_KEYS) o[f] = cfg[f]; o.name = cfg.charName || (cfg.chars[cfg.charKey] || {}).name || ''; cfg.chars[cfg.charKey] = o; }
    // หาค่าของตัวนี้: ตามไอดี หรือที่เคยเก็บไว้ด้วยชื่อ (เลือกอันที่มีแผนบิลด์)
    const byId = cfg.chars[k], byName = pn ? cfg.chars[pn] : null;
    const n = (byId && byId.plan ? byId : byName && byName.plan ? byName : byId || byName) || (cfg.charKey ? {} : null);   // ครั้งแรกที่มีระบบนี้: ค่าเดิมเป็นของตัวที่เล่นอยู่
    if (byName && n === byName) { cfg.chars[k] = Object.assign({}, byName); delete cfg.chars[pn]; CHAR_DEL.add(pn); }
    cfg.charName = pn;
    if (n) for (const f of CHAR_KEYS) cfg[f] = n[f] != null ? n[f] : (f === 'danger' ? {} : f === 'plan' ? null : '');
    cfg.charKey = k; save(); S.skillTip = ''; S.skillTop = '';
    const p = GM() && GM().player; log('ตัวละคร: ' + ((p && p.name) || k) + ' Lv' + ((p && p.lv) || '?') + (n && cfg.farmMap ? ' · แมพฟาร์ม ' + (cfg.farmName || cfg.farmMap) : ' · ยังไม่มีแมพฟาร์ม'));
  };
  setInterval(() => { try { syncChar(); } catch (e) {} }, 3000);
  // 📖 ไกด์: รอรีเซ็ตสกิล → เห็นเลเวลสกิลรวมลดลง = รีเซ็ตแล้ว → เปลี่ยนเป็นแผนปลายทาง
  const guideTick = () => { const pl = cfg.plan, G = pl && pl.guide, p = GM() && GM().player; if (!G || !G.pending || !p || !p.skills) return; const tot = Object.values(p.skills).reduce((t, v) => t + (+v || 0), 0);
    if (G.seen == null || tot > G.seen) { G.seen = tot; save(); return; }
    if (tot < G.seen - 2) { for (const j in G.after) pl.order[j] = G.after[j]; G.pending = false; save(); log('📖 ไกด์: เห็นว่ารีเซ็ตสกิลแล้ว → เปลี่ยนเป็นแผนปลายทาง'); } };
  setInterval(() => { try { guideTick(); } catch (e) {} }, 5000);
  // 📖 ไกด์ v2 ตอนรัน: ช่วงฟาร์มไว (ยังไม่ปูทาง · ≤ Lv40) → ช่วงปูทางตามคลาส · ใช้แผน/แถบ/บัฟของช่วงนั้น
  const BKEYS = ['q', 'e', 'r', 'f', '3', '4', '5', '6'];
  const phaseApply = (pl, k) => { const ph = pl.phases[k]; pl.order = JSON.parse(JSON.stringify(ph.orders || {})); if (pl.order._gen && ph.job && JOBS()[ph.job]) { pl.order[ph.job] = pl.order._gen.concat(pl.order[ph.job] || []); delete pl.order._gen; }   /* ไกด์เก่าที่เก็บสกิลทั่วไปไว้ใต้ _gen → ย้ายมาแสดงในแท็บอาชีพ */ const bar = {}; (ph.bar || []).forEach((id, i) => { if (BKEYS[i]) bar[BKEYS[i]] = id; }); pl.bar = bar; pl.barJob = null; pl.buffs = (ph.keep || []).slice(); pl.buffsTouched = true; pl.phaseIx = k; };
  const phaseNow = (pl, p) => { const P = pl.phases; const fi = P.findIndex(x => x.type === 'farm' && x.job === p.job); if (fi >= 0 && !pl.pathOn) return fi; return P.findIndex(x => x.type === 'path' && x.job === p.job); };
  const skTotal = p => Object.values(p.skills || {}).reduce((t, v) => t + (+v || 0), 0);
  const phaseTick = () => { const pl = cfg.plan, p = GM() && GM().player; if (!pl || !Array.isArray(pl.phases) || !pl.phases.length || !p || !p.skills) return; const lv = +p.lv || 1;
    const hasFarm = pl.phases.some(x => x.type === 'farm'), hasReset = pl.phases.some(x => x.type === 'reset');
    if (!pl.pathOn && !hasReset) { pl.pathOn = true; save(); }   // วางแผนตอนเลย Lv40 แล้ว = ปูทางต่อจากที่อัปไว้
    if (!pl.pathOn && lv > FREE_LV + 1) { pl.pathOn = true; pl.resetWant = null; pl.missed = true; save(); log('📖 ไกด์: เลย Lv40 แล้วยังไม่ได้รีเซ็ตฟรี → ปูทางต่อจากสกิลที่มี (ไม่รีเซ็ตแบบเสียเหรียญ)'); }
    if (!pl.pathOn && lv >= FREE_LV && (!pl.resetWant || pl.resetWant.kind !== 'path')) { pl.resetWant = { kind: 'path', t: Date.now() }; save(); log('📖 ไกด์: ถึง Lv' + lv + ' → รีเซ็ตฟรีครั้งสุดท้ายแล้วปูทางสู่ปลายทาง' + (cfg.autoReset ? ' (บอทกลับค่ายไปรีเซ็ตที่ลุงโกโก้เอง)' : ' (เปิด "รีเซ็ตเองช่วงฟรี" หรือกดเองที่ลุงโกโก้)')); }
    const k = phaseNow(pl, p); if (k >= 0 && pl.phaseIx !== k) { phaseApply(pl, k); save(); log('📖 ไกด์: ' + (pl.phases[k].type === 'farm' ? 'ช่วงฟาร์มไว ' : 'ช่วงปูทาง ') + jobName(p.job) + ' → ใช้แผน/แถบ/บัฟของช่วงนี้'); }
    if (hasFarm && !pl.pathOn) farmRecheck(pl, p); };
  setInterval(() => { try { phaseTick(); } catch (e) {} }, 5000);
  // ฟาร์มไว: ทุก 5 เลเวลคิดใหม่ที่เลเวลนั้น · แรงกว่าที่อัปไว้ ≥ 3% → ขอรีเซ็ตฟรี (ทำตอนอยู่ลุงโกโก้)
  let FR_BUSY = false;
  const farmRecheck = (pl, p) => { const lv = +p.lv || 1, fi = pl.phases.findIndex(x => x.type === 'farm' && x.job === p.job && x.k >= 0); if (FR_BUSY || fi < 0 || lv >= FREE_LV - 1 || (pl.resetWant && pl.resetWant.kind === 'path')) return;
    if (pl.farmChk && lv < pl.farmChk + 5) return; if (PW || S.busyPlan) return; FR_BUSY = true; pl.farmChk = lv; save();
    (async () => { try { const job = p.job, ph = pl.phases[fi], lvM = Math.round((lv + FREE_LV) / 2), sn = makeSnap(p, job); sn.equip = {}; sn.wu = {};
        const ws = baseWeapons(p, job).find(x => x.wt === ph.wt) || baseWeapons(p, job)[0], ctx = { mids: [lvM], mode: 'aoe', n: aoeNOf(pl.aoeN), snap: snapAt(sn, lvM), weapon: ws ? ws.w : null };
        const Z = await greedyAdd(p, ctx, {}, ptsOfJob(job), id => { let j = ''; try { j = NC.skillJob(id); } catch (e) { } return j === job; }); if (!Z) return;
        const live = liveSk(p, [job]), vZ = meanOf(DPS.evalCtx(p, ctx, Z.add)), vL = Object.keys(live).length ? meanOf(DPS.evalCtx(p, ctx, live)) : 0, g = vL > 0 ? vZ / vL - 1 : 0;
        if (g >= 0.03) { ph.orders = toOrders(sn, Z.seq, ph.job); ph.add = Z.add; pl.resetWant = { kind: 'farm', gain: g, t: Date.now() }; save(); log('📖 ฟาร์มไว Lv' + lv + ': จัดใหม่แรงขึ้น +' + Math.round(g * 100) + '% → รีเซ็ตฟรีรอบหน้าที่กลับค่าย'); }
        else log('📖 ฟาร์มไว Lv' + lv + ': สกิลตอนนี้ใกล้แบบดีสุดแล้ว (' + (g >= 0 ? '+' : '') + Math.round(g * 100) + '%) ไม่ต้องรีเซ็ต'); }
      catch (e) { } finally { FR_BUSY = false; } })(); };
  // 🔁 รีเซ็ตฟรีที่ลุงโกโก้ (เกมรับเฉพาะตอนฟรี: NC.resetSkills { free: true }) · ไม่ใช้รีเซ็ต S2 / ของขวัญลุงโกโก้ · หลังรีเซ็ต: รูนกลับเข้ากระเป๋า แถบสกิลว่าง
  const freeResetPass = async () => { const pl = cfg.plan, w = pl && pl.resetWant, g = GM(), p = g && g.player; if (!w || !p || !cfg.autoReset) return false;
    let ok = false; try { ok = (+p.lv || 1) <= FREE_LV + 1 && +NC.skillResetCoinPrice(p) === 0 && NC.skillResetFree(p) && !NC.s2ClassResetFree(p) && NC.Shop && NC.Shop.canTrade(g); } catch (e) { ok = false; }
    if (!ok) { log('🔁 รีเซ็ตฟรี: ยังทำไม่ได้ตอนนี้ (ต้องยืนใกล้ลุงโกโก้ และ Lv ไม่เกิน 40)'); return false; }
    const t0 = skTotal(p); let r = false; try { r = NC.resetSkills(g, { free: true }); } catch (e) { r = false; }
    if (!r) { log('🔁 รีเซ็ตฟรี: เกมไม่ยอม'); return false; }
    await waitFor(() => skTotal(GM().player) < t0, 6000, 200);
    if (w.kind === 'path') pl.pathOn = true; pl.resetWant = null; pl.phaseIx = null; pl.runeTodo = Date.now(); save(); phaseTick();
    log('🔁 รีเซ็ตสกิลฟรีแล้ว (' + (w.kind === 'path' ? 'เริ่มปูทางสู่ปลายทาง' : 'จัดฟาร์มไวใหม่') + ') → ลงแต้มตามแผน · รูนที่ใส่ในสกิลกลับเข้ากระเป๋า (ใส่คืนเอง)'); return true; };
  // ---------- ประหยัดทรัพยากร: สั่งตั้งค่าภาพในตัวเกมให้ต่ำสุด (ไม่แตะ rAF/ตรรกะเกม ปิดแล้วคืนค่าเดิม) ----------
  // ไม่แตะ "โหมดวาดจอ" (เปลี่ยนแล้วเกมรีโหลด) · ใช้ set()/get() ของ NC.MENU_SETTINGS โดยตรง
  const LP_TARGET = [['จำกัดเฟรม', '30'], ['คุณภาพภาพ', 'low'], ['ความคมของภาพ', '0.5'], ['เอฟเฟกต์ทั้งหมด', '1'], ['แสงสกิล', 'off'], ['ผู้เล่นอื่นบนจอ', 'low'], ['เอฟเฟกต์ผู้เล่นอื่น', '0']];
  const perfRow = n => { try { return (window.NC && NC.MENU_SETTINGS || []).find(x => x && x.name === n) || null; } catch (e) { return null; } };
  const lpAssert = () => { if (!(window.NC && NC.MENU_SETTINGS)) return; for (const [n, v] of LP_TARGET) { const r = perfRow(n); if (r && r.get && r.set) { try { if (String(r.get()) !== v) r.set(v); } catch (e) {} } } };   // ดันค่าต่ำ ไม่บันทึก (เรียกซ้ำได้ถูก)
  const applyLowPower = on => {
    if (!(window.NC && NC.MENU_SETTINGS)) { if (on) log('ประหยัดทรัพยากร: ยังไม่เข้าเกม → จะตั้งให้เมื่อเข้าเกม'); return; }
    if (on) { if (!cfg.lowPrev) { const prev = {}; for (const [n] of LP_TARGET) { const r = perfRow(n); if (r && r.get) { try { prev[n] = String(r.get()); } catch (e) {} } } cfg.lowPrev = prev; save(); } lpAssert(); }
    else { const prev = cfg.lowPrev || {}; for (const [n] of LP_TARGET) { const r = perfRow(n); if (r && r.set) { try { r.set(prev[n] != null ? prev[n] : 'auto'); } catch (e) {} } } cfg.lowPrev = null; save(); }
  };
  setInterval(() => { try { if (cfg.lowPower) lpAssert(); } catch (e) {} }, 15000);   // คอยดันค่าให้ต่ำ (เกมโหมดอัตโนมัติอาจดันกลับขึ้นเมื่อเฟรมลื่น)

  // ---------- 👑 บอสแข่งล่า (อ่านตารางจากเซิร์ฟเวอร์ nc_bossrace ตัวเดียวกับที่เกมใช้ · อ่านอย่างเดียว) ----------
  // รายการ bosses[]: {key, boss, map, live, start, end, next} (หน่วยมิลลิวิ) · ยังไม่เคยทดสอบกับบอสจริง (เทสด้วยเกมจำลองเท่านั้น)
  const BOSS = { t: 0, busy: false, list: null, err: 0, at: 0, bar: null, barT: 0 };
  const bossRefresh = async force => {   // force = ปุ่ม "ดึงทันที" (ข้ามกฎรอ 60 วิ/5 นาที)
    const now = Date.now(); if (BOSS.busy || !(window.NC && NC.Online && NC.Online.rpc) || (!force && now - BOSS.t < (BOSS.err ? Math.min(300000, 15000 * Math.pow(2, BOSS.err - 1)) : 60000))) return;
    BOSS.busy = true; BOSS.t = now;
    try { const a = await Promise.race([NC.Online.rpc('nc_bossrace', {}), new Promise((_, rj) => setTimeout(() => rj(new Error('timeout')), 6000))]);
      if (a && a.ok && Array.isArray(a.bosses)) { BOSS.list = a.on === false ? [] : a.bosses; BOSS.at = Date.now(); BOSS.err = 0; BOSS.on = a.on !== false; BOSS.n = a.bosses.length; BOSS.msg = ''; if (a.on === false && !S.bossOffSaid) { S.bossOffSaid = 1; log('👑 เซิร์ฟเวอร์ปิดระบบแข่งล่าบอสอยู่ (on=false) → บอทไม่มีรายการบอส'); } bossMark(); for (const b of BOSS.list) if (b.live && b.end > Date.now()) { const k = (b.key || b.boss) + '|' + b.start; S.bossSeen = S.bossSeen || {}; if (!S.bossSeen[k]) { S.bossSeen[k] = 1; log('👑 พบบอส ' + bossName(b) + ' @ ' + bossWhere(b) + ' (map=' + (bossMapId(b) || '-') + ', area=' + (b.area || '-') + ')'); } } if (S.bossHold && !BOSS.list.some(b => b.live && b.end > Date.now())) S.bossHold = 0; ui(); } else { BOSS.err++; BOSS.msg = a && a.error ? String(a.error).slice(0, 60) : 'ตอบกลับไม่ถูกรูปแบบ (ok=' + String(a && a.ok) + ')'; if (BOSS.err === 1) log('👑 ดึงข้อมูลบอสไม่สำเร็จ: ' + BOSS.msg); } }
    catch (e) { BOSS.err++; BOSS.msg = String((e && e.message) || e).slice(0, 60); if (BOSS.err === 1) log('👑 ดึงข้อมูลบอสไม่สำเร็จ: ' + BOSS.msg); } finally { BOSS.busy = false; } };
  const bossMon = b => { try { return (window.NC && NC.MONSTERS || {})[b.boss] || {}; } catch (e) { return {}; } };
  const bossName = b => b.name || bossMon(b).name || b.boss || 'บอส';
  const bossMapId = b => b.mapId || b.map || '';

  const bossMapsOf = b => { const m = bossMapId(b); if (m) return [m]; try { return b.area ? Object.keys(NC.MAPS).filter(i => NC.MAPS[i].area === b.area) : []; } catch (e) { return []; } };
  const bossWhere = b => { try { return NC.BossRace.where(b); } catch (e) { return mapNameOf(bossMapId(b)) || b.area || '–'; } };
  /* v1.48.46 บอสที่ "ล้มแล้วในแนลนี้": เซิร์ฟส่งอีเวนต์ bossRace phase=down ให้คนในแนลนั้น (ตารางแข่งล่ายังนับว่าสดจนจบรอบเพราะแนลอื่นยังสู้อยู่) → จดไว้ต่อแนล (cfg.bossDown["<แนล>|<id>"]=จบรอบ) */
  const chId = () => { try { const c = NC.Online && NC.Online.snap && NC.Online.snap.channelId; return c == null ? '' : String(c); } catch (e) { return ''; } };
  const bossIds = b => [b.key, b.boss, 'n:' + bossName(b)].filter(Boolean);
  const bossDown = b => { try { const D = cfg.bossDown; if (!D || !b) return false; const c = chId(), now = Date.now(); return bossIds(b).some(k => D[c + '|' + k] > now); } catch (e) { return false; } };
  /* v1.48.127 กลับแมพเดิมหลังบอสหมดเวลา: แยกเป็นฟังก์ชัน · ใช้ทั้งตอนบอททำงาน (วาร์ปกลับ) · ตอนหยุดบอท/กดเริ่ม (แค่คืนค่า "แมพฟาร์ม" ให้เป็นแมพที่ตั้งไว้เดิม ไม่เดินไปเอง) */
  const bossBackStill = bb => { const now = Date.now(), L = BOSS.list; return bb.fb ? (now < bb.until && !((cfg.bossDown || {})[chId() + '|' + bb.bk] > now)) : L && bb.bk ? L.some(b => b.live && b.end > now && !bossDown(b) && b.boss === bb.bk) : L ? L.some(b => b.live && b.end > now && bossMapId(b) === bb.map) : now < bb.until + 60000; };
  const bossBackCfg = () => { const bb = cfg.bossBack; if (!bb || !bb.map || AM() || bossBackStill(bb)) return false; cfg.farmMap = bb.map; cfg.farmName = bb.name || bb.map; cfg.bossBack = null; save(); log('👑 บอสหมดเวลาแล้ว → แมพฟาร์มกลับเป็น ' + cfg.farmName); return true; };
  const bossBackNow = () => { const bb = cfg.bossBack; if (!bb || !bb.map || AM()) return false; cfg.farmMap = bb.map; cfg.farmName = bb.name || bb.map; cfg.bossBack = null; save(); log('หยุดบอท: คืนช่อง "แมพฟาร์ม" เป็นแมพที่เลือกไว้ (' + cfg.farmName + ') · แมพนั้นยังพักอยู่ก็ไม่เป็นไร ตอนกดเริ่มบอทจะไปแมพแนะนำ/สำรองให้อีกรอบ'); return true; };   // v1.48.127: หยุดบอท = ช่องแมพกลับเป็นของที่ผู้เล่นเลือก ไม่ค้างเป็นแมพที่หนีไป
  // v1.48.127: กดเริ่มตอนแมพฟาร์มพักเพราะบอสอยู่ → ทำตามที่ตั้งไว้ตอนหนีบอส (แมพแนะนำ / แมพสำรอง) · ไม่ได้ไป = false (ให้เรียกใช้รอในค่าย)
  const bossRestStart = async () => {
    const mp = cfg.farmMap, nm = cfg.farmName, bad = (S.bossBad || {})[mp]; if (!bad) return false;
    const mk = () => ({ map: mp, name: nm, until: bad.end, bk: bad.bk, fb: 1 });
    if (cfg.bossManual === 'auto') {
      try { await mapSwitch(); } catch (er) { if (er && er.message === 'STOP') throw er; log('เริ่มบอท: ย้ายไปแมพแนะนำผิดพลาด ' + (er && er.message)); }
      if (readState().dead) return true;
      if (cfg.farmMap && cfg.farmMap !== mp) { cfg.bossBack = mk(); save(); log('👑 เริ่มบอท: ' + (nm || mp) + ' ยังพักเพราะบอส → ไปแมพที่แนะนำ ' + (cfg.farmName || cfg.farmMap) + ' · บอสหมดแล้วกลับ ' + (nm || mp)); return true; }
      if (!cfg.farmMap) { cfg.farmMap = mp; cfg.farmName = nm; save(); }
      return false;
    }
    if (cfg.bossManual === 'alt') {
      const C0 = rankCtx(), why0 = id => id === mp ? 'แมพเดียวกัน' : isBad(id) ? 'พักอยู่/มีบอส/เพิ่งตาย' : (!C0.lvOk(mapLvRange(id)) || !C0.mineOk(id)) ? 'ไม่ปลอดภัยสำหรับเลเวลตอนนี้' : '';
      for (const id of (cfg.bossAlt || [])) { const w0 = why0(id), fn = mapNameOf(id) || id;
        if (w0) { log('👑 แมพสำรอง ' + fn + ' ข้าม (' + w0 + ')'); continue; }
        S.status = '👑 ไป ' + fn; ui();
        let ok = await warp(id); if (!ok && cfg.walkMaps && !readState().dead) { const r = await travel(id); if (r === 'dead') return true; ok = r === true; }
        if (readState().dead) return true;
        if (ok) { cfg.bossBack = mk(); cfg.farmMap = id; cfg.farmName = fn; save(); await autoCfg(true); await ensureAuto(); log('👑 เริ่มบอท: ' + (nm || mp) + ' ยังพักเพราะบอส → ไปแมพสำรอง ' + fn + ' · บอสหมดแล้วกลับ ' + (nm || mp)); return true; }
        log('👑 ไป ' + fn + ' ไม่สำเร็จ → ลองแมพสำรองถัดไป'); }
    }
    return false;
  };
  setInterval(() => { try { if (!S.running && !S.busy && cfg.bossBack && cfg.bossBack.map) { if (bossBackNow()) ui(); } } catch (e) { } }, 10000);
  const brHook = () => { try { const O = window.NC && NC.Online; if (BOSS.brHook || !O || typeof O.on !== 'function') return; BOSS.brHook = true;
    O.on('event', ev => { try { if (!ev || ev.type !== 'bossRace' || ev.phase !== 'down') return; const now = Date.now(), c = chId(), L = BOSS.list || [];
      const b = L.find(x => (ev.key && x.key === ev.key) || (ev.boss && x.boss === ev.boss && (!ev.mapId || bossMapId(x) === ev.mapId))) || L.find(x => ev.name && bossName(x) === ev.name);
      const ids = new Set([ev.key, ev.boss, ev.name && 'n:' + ev.name].filter(Boolean)); if (b) bossIds(b).forEach(k => ids.add(k));
      const until = b && b.end > now ? b.end : (+ev.until > now ? +ev.until : now + 30 * 60000); cfg.bossDown = cfg.bossDown || {}; for (const k of Object.keys(cfg.bossDown)) if (!(cfg.bossDown[k] > now)) delete cfg.bossDown[k];
      ids.forEach(k => { cfg.bossDown[c + '|' + k] = until; }); save();
      if (S.bossBad) for (const m of Object.keys(S.bossBad)) { const bb = S.bossBad[m]; if (bb && (bb.bk === ev.boss || (b && bb.bk === b.boss))) { delete S.bad[m]; delete S.bossBad[m]; } }   // บอสตายแล้ว → แมพที่เคยหนี/พักเพราะบอสตัวนี้ใช้ได้อีก
      log('👑 ล้ม ' + (ev.name || (b && bossName(b)) || ev.boss || 'บอส') + ' ในแนลนี้' + (c ? ' (CH ' + c + ')' : '') + ' แล้ว → เอาออกจากรายการบอสของแนลนี้'); ui(); if (MP && MP.style.display !== 'none') mpDraw(); } catch (e) { } }); } catch (e) { } };
  setInterval(() => { try { brHook(); } catch (e) { } }, 3000); try { brHook(); } catch (e) { }
  const bossForm1 = t => { try { const SB = NC.STORY_BOSSES || {}; for (let i = 0; i < 6; i++) { const before = Object.keys(SB).find(k => SB[k] && SB[k].next === t); if (!before) break; t = before; } } catch (e) { } return t; };
  const bossOn = b => { try { const g = GM() || NC.game, E = (g && g.enemies) || []; return E.some(e => e && e.online && !(e.hp <= 0) && e.stype && (e.stype === b.boss || bossForm1(e.stype) === b.boss)); } catch (e) { return false; } };   // ตัวบอสอยู่ในห้องที่ยืนจริง (มอนจากเซิร์ฟ e.stype)
  /* v1.48.39 ไม่ใช้ "ย่าน": บอสที่ระบุแมพ = แมพนั้นเป๊ะ · บอสแบบย่าน = เช็กเมื่อไปถึงแมพนั้นจริง (เห็นตัวบอสในห้อง) */
  const bossHere = () => { const gm = gameMap(), now = Date.now(); return gm && BOSS.list ? BOSS.list.find(b => b.live && b.end > now && !bossDown(b) && (bossMapId(b) ? bossMapId(b) === gm || bossOn(b) : bossOn(b))) || null : null; };
  // v1.48.186: ตัดสินใจ "หนีบอส" จากตัวบอสที่อยู่ในห้องที่ยืนจริงเท่านั้น (มอนจากเซิร์ฟ) · ไม่หนีจากรายการ/ประกาศรากสิงที่บอกแค่ว่าบอสอยู่แมพนี้ (ออร์ลาอยู่จุดละ ~1 นาทีแล้วย้าย → เดิมหนีไปตายระหว่างเดิน)
  const bossSeen = () => { const gm = gameMap(), now = Date.now(); return gm && BOSS.list ? BOSS.list.find(b => b.live && b.end > now && !bossDown(b) && bossOn(b)) || null : null; };
  /* v1.48.39 แมพที่บอสอยู่ตอนนี้: ระบุแมพ (ข้อมูลรอบแข่งล่า) · ประกาศรากสิง (rootBoss mapId) · เห็นตัวในห้องที่ยืน · ที่เหลือ = ยังไม่รู้แมพ (unk) */
  const bossLoc = scope => { const now = Date.now(), out = {}, unk = []; scope = scope || cfg.bossScope || 'ch'; for (const b of (BOSS.list || [])) { if (!b.live || !(b.end > now)) continue; const dn = bossDown(b); if (dn && scope !== 'all') continue; let id = bossMapId(b), how = 'ระบุแมพ'; const r = BOSS.rb && BOSS.rb[b.boss];
      if (!id && r && !r.fake && r.mapId && r.out !== false && now - r.at < 45 * 60000) { id = r.mapId; how = 'ประกาศ' + (r.zone ? ' · ' + r.zone : ''); }
      if (!id && bossOn(b)) { id = gameMap(); how = 'เห็นตัวในห้อง'; }
      if (id) (out[id] = out[id] || []).push({ b, how, down: dn }); else unk.push(b); }
    return { out, unk, n: Object.values(out).reduce((t, a) => t + a.length, 0) + unk.length }; };
  const bossFit = b => { try { const A = myAtk(), lv = +b.lv || heroLv(); if (!A || !DPS.monVs || !b.boss) return null; const R = DPS.monVs(b.boss, lv, A); if (!R || !(R.dps > 0)) return null;
      const rows = R.rows || [], raw = rows.reduce((t, r) => t + (r.raw || 0), 0), dm = rows.reduce((t, r) => t + (r.dps || 0), 0); return { k: raw > 0 ? dm / raw : null, dps: R.dps }; } catch (e) { return null; } };
  const bossBar = () => { try { if (Date.now() - BOSS.barT < 900) return BOSS.bar; BOSS.barT = Date.now(); BOSS.bar = null;   // แถบ HP บอสกลางบนจอ "13,220,122 / 13,336,692" + ตัวนับเวลา "เหลือเวลา 6:26" ของเกม (v1.48.40: อ่านทุก ~1 วิ)
      const o = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && !e.closest('#ncbot,#ncbot-side,#ncbot-set') && /^\s*[\d,]{6,}\s*\/\s*[\d,]{6,}\s*$/.test(e.textContent || '')).map(e => ({ e, r: e.getBoundingClientRect(), t: e.textContent }))
        .filter(x => x.r.width > 0 && x.r.top < 140 && Math.abs(x.r.left + x.r.width / 2 - innerWidth / 2) < innerWidth * 0.3)[0];
      if (o) { const m = o.t.match(/([\d,]+)\s*\/\s*([\d,]+)/); BOSS.bar = { hp: num(m[1]), max: num(m[2]), left: null };
        let c = o.e; for (let i = 0; i < 5 && c && c.parentElement; i++) { c = c.parentElement; const tx = c.textContent || ''; if (/เหลือเวลา/.test(tx) && tx.length < 200) { const t = tx.replace(/[\d,]{6,}\s*\/\s*[\d,]{6,}/, '').match(/(\d{1,2}):(\d{2})/); if (t) BOSS.bar.left = (+t[1] * 60 + +t[2]) * 1000; break; } } } return BOSS.bar; } catch (e) { return null; } };
  const bossFleeWhy = b => cfg.bossFleeIf === 'always' || cfg.bossFleeIf === 'spawn' ? 'หนีทุกครั้ง' : bossBadWhy(b);   // เหตุผลที่ควรหนี ('' = ไม่ต้องหนี)
  const bossBadWhy = b => {   // ไม่คุ้มสู้เพราะอะไร ('' = คุ้มสู้) · ใช้ทั้งโหมดหนีและโหมดล่า
    const f = bossFit(b), lv = +b.lv || 0, over = +cfg.bossLvOver >= 0 ? +cfg.bossLvOver : 10;
    if (f && f.k != null && f.k <= EL_LOSE) return 'ธาตุเราแพ้ ×' + f.k.toFixed(2);
    if (lv && heroLv() && lv > heroLv() + over) return 'เลเวลบอส ' + lv + ' สูงกว่าเรา ' + (lv - heroLv()) + ' (เกิน ' + over + ')';
    return ''; };
  const bossMark = () => { if (!BOSS.list || !S.bossBad) return; const now = Date.now();   // v1.48.44: ไม่จดบล็อกล่วงหน้าแล้ว (บล็อกเฉพาะตอนไปถึงแมพนั้นแล้วเห็นแถบ HP บอส) · ที่นี่เหลือแค่ปลดบล็อกที่เหตุผลหายไปแล้ว
    for (const b of BOSS.list) { const m = bossMapId(b); if (!m || !(b.live && b.end > now) || bossDown(b)) continue; const cur = S.bossBad[m], mine = !!(cur && cur.bk === b.boss && Math.abs((S.bad[m] || 0) - (cur.end - 3600000)) < 3000);
      if (mine && cur.why !== 'ตายเพราะล่าบอสล้มเหลว' && !bossFleeWhy(b)) { delete S.bad[m]; delete S.bossBad[m]; log('👑 ' + bossName(b) + ' ไม่เข้าเงื่อนไขหนีแล้ว → ปลดบล็อก ' + (mapNameOf(m) || m)); } } };
  const mmss = ms => { ms = Math.max(0, ms); return Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0'); };
  /* v1.48.39 แมพที่ถูกพัก/บล็อกอยู่ + เวลาที่เหลือ (จุดกลางจุดเดียว: ชิปหัวกล่อง + รายการ) */
  const unblockMap = id => { try { delete S.bad[id]; const bb = S.bossBad && S.bossBad[id]; if (bb) { S.bossHold = 0;   /* v1.48.126 ปลดแมพที่พักเพราะบอส = เลิกรอในค่ายด้วย */ (S.bossSkip = S.bossSkip || {})[id + '|' + bb.bk] = bb.end; delete S.bossBad[id]; } if (cfg.danger && cfg.danger[id]) delete cfg.danger[id]; } catch (e) { } };   // v1.48.42: ปลดบล็อกแมพเดียว (บอสรอบนี้ไม่จดบล็อกซ้ำ)
  const blockedMaps = () => { const now = Date.now(), ids = new Set(Object.keys(S.bad || {})), out = []; for (const k of Object.keys(cfg.danger || {})) ids.add(k);
    for (const id of ids) { const a = S.bad[id] ? S.bad[id] + 3600000 : 0, d = (cfg.danger || {})[id], b2 = d && d.until > now && d.lv === heroLv() ? d.until : 0, t = Math.max(a, b2) - now; if (!(t > 0)) continue;
      const bb0 = S.bossBad && S.bossBad[id], isBoss = !!(bb0 && bb0.end > now && Math.abs(a - bb0.end) < 3000 && !(b2 > a + 3000));
      out.push({ id, bk: isBoss ? bb0.bk : '', rs: isBoss && bb0.why ? bb0.why : '', name: mapNameOf(id) || id, left: t, why: isBoss ? '👑 บอส ' + bb0.name : b2 > a ? '⚠ อันตราย' : '🚷 ไปไม่ได้' + (S.badWhy && S.badWhy[id] ? ' · ' + S.badWhy[id] : '') }); }
    return out.sort((x, y) => x.left - y.left); };
  const blkChip = () => { const L = blockedMaps(); if (!L.length) return '<button data-a="blkopen" title="ตอนนี้ไม่มีแมพที่ถูกพัก · กดเพื่อเปิดแผงดู" style="flex:none;padding:2px 8px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:' + C.dim + ';font-size:13px;cursor:pointer;white-space:nowrap">🚫 0' + (S.blkOpen ? ' ▴' : '') + '</button>'; return '<button data-a="blkopen" title="แมพที่ถูกพักอยู่ ' + L.length + ' แมพ · เวลาที่เหลือสั้นสุด · กดเพื่อดูรายการ" style="flex:none;padding:2px 8px;border-radius:8px;border:1px solid #ff8f8f88;background:#ff8f8f1a;color:#ff9a9a;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap">🚫 ' + L.length + ' · ' + mmss(L[0].left) + (S.blkOpen ? ' ▴' : ' ▾') + '</button>'; };
  const blkSide = () => { const L = blockedMaps(), grp = new Map(); for (const x of L) { if (!grp.has(x.why)) grp.set(x.why, []); grp.get(x.why).push(x); }
    const head = '<div data-pdrag="1" title="ลากเพื่อย้าย · ดับเบิลคลิกเพื่อคืนที่" style="display:flex;align-items:center;cursor:move;position:sticky;top:-12px;z-index:5;margin:-12px -12px 10px;padding:10px 12px;background:#14182b;border-radius:14px 14px 0 0;border-bottom:1px solid ' + C.line + '"><b style="font-size:16px">🚫 แมพที่ถูกพัก</b><span style="margin-left:8px;color:' + C.dim + ';font-size:13px">' + L.length + ' แมพ</span>' + (L.length ? '<button data-a="blkall" title="ปลดบล็อกทุกแมพในรายการนี้" style="margin-left:auto;padding:2px 9px;border-radius:8px;border:1px solid #9be7a888;background:#9be7a818;color:#9be7a8;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap">ปลดทั้งหมด</button>' : '') + '<span data-a="blkopen" title="ปิด" style="' + (L.length ? 'margin-left:8px;' : 'margin-left:auto;') + 'cursor:pointer;padding:0 6px;font-size:18px">✕</span></div>';
    if (!L.length) return head + '<div style="color:' + C.dim + ';font-size:14px;padding:6px 2px">ไม่มีแมพที่ถูกพักอยู่ตอนนี้</div>';
    const G = [...grp.entries()].map(([why, a]) => ({ why, a, rb: (r => r && !(r.fake && Date.now() - r.at > 120000) ? r : null)(a[0].bk && BOSS.rb ? BOSS.rb[a[0].bk] : null), min: a[0].left, same: a.every(x => Math.abs(x.left - a[0].left) < 3000) })).sort((x, y) => x.min - y.min);
    return head + G.map(g => '<div style="margin:0 0 8px;padding:6px 9px;border-radius:9px;background:#ff8f8f12;border:1px solid #ff8f8f55"><div style="display:flex;gap:8px;align-items:baseline;font-size:14.5px"><b style="flex:1;min-width:0;color:#ffd0d0">' + g.why + ' <span style="color:' + C.dim + ';font-weight:400;font-size:13px">· ' + g.a.length + ' แมพ' + (g.a[0].rs ? ' · หนีเพราะ: ' + g.a[0].rs : '') + '</span>' + (g.rb && g.rb.mapId ? ' <span style="color:#9be7a8;font-weight:400;font-size:13px">📍 ' + (mapNameOf(g.rb.mapId) || g.rb.mapId) + (g.rb.zone ? ' · ' + g.rb.zone : '') + '</span>' : '') + '</b><b style="flex:none;color:#ff9a9a">' + (g.same ? mmss(g.min) : 'เหลือ ' + mmss(g.min) + '+') + '</b></div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px">' + g.a.map(x => '<span style="padding:1px 4px 1px 7px;border-radius:7px;background:' + C.box + ';font-size:13px;color:#dfe4ff;white-space:nowrap">' + x.name + (g.same ? '' : ' <b style="color:#ff9a9a">' + mmss(x.left) + '</b>') + ' <button data-a="blkun" data-m="' + x.id + '" title="ปลดบล็อกแมพนี้" style="margin-left:3px;padding:0 6px;border-radius:6px;border:1px solid #9be7a888;background:#9be7a818;color:#9be7a8;font-size:12px;cursor:pointer">ปลด</button></span>').join('') + '</div></div>').join(''); };
  const bossRowH0 = () => {   // แถวบอสในกล่องแมพที่จะฟาร์ม
    const L = BOSS.list || []; if (!L.length && !bossBar()) return ''; const now = Date.now(), b0 = bossHere() || bossAlive();
    if (b0) { const f = bossFit(b0), el = bossMon(b0).element, bar = bossBar(), why0 = cfg.bossMode === 'flee' ? bossFleeWhy(b0) : '', why = bar || cfg.bossFleeIf === 'spawn' ? why0 : '', lv = +b0.lv || 0;
      const k = f && f.k != null ? f.k : null, kTxt = k == null ? 'ธาตุ: ประเมินไม่ได้' : 'ธาตุเรา ×' + k.toFixed(2) + (k <= EL_LOSE ? ' แพ้' : k >= K.EL_WIN ? ' ชนะ' : ' กลางๆ');
      const leftMs = bar && bar.left != null ? bar.left : b0.end - now; let ttk = ''; if (f && bar && bar.hp > 0) { const sec = bar.hp / f.dps, left = leftMs / 1000; ttk = ' · ฆ่าได้ใน ~' + (sec < 90 ? Math.round(sec) + ' วิ' : Math.round(sec / 60) + ' นาที') + (sec > left * 0.8 ? ' ⚠ ไม่ทัน' : ' (เหลือ ' + mmss(leftMs) + ')'); }
      const bad = !!why0 || (k != null && k <= EL_LOSE), col = bad ? '#ff8f8f' : '#ffd166';
      return '<div style="margin:6px 0;padding:6px 9px;border-radius:9px;background:' + col + '14;border:1px solid ' + col + '66;font-size:14.5px;line-height:1.5"><b style="color:' + col + '">👑 ' + bossName(b0) + (lv ? ' Lv ' + lv : '') + ' ' + (EL_IC[el] || '') + '</b> · เหลือ ' + mmss(leftMs) + (bar ? ' · HP ' + Math.round(bar.hp / bar.max * 100) + '%' : '') + '<br>' + kTxt + ttk +
        (why ? '<br><b style="color:#ff8f8f">🏃 หนี: ' + why + '</b>' : why0 ? '<br><span style="color:#ffb3b3">เข้าเงื่อนไขหนี (' + why0 + ') · รอแถบ HP บอสขึ้นในเกมก่อนถึงจะหนี</span>' : cfg.bossMode === 'flee' ? '<br><span style="color:' + C.dim + '">ตั้งหนีไว้ · บอสนี้ไม่เข้าเงื่อนไข อยู่ต่อ</span>' : '') + '</div>'; }
    { const bar0 = bossBar(); if (bar0 && !b0) return '<div style="margin:6px 0;padding:6px 9px;border-radius:9px;background:#ffd16614;border:1px solid #ffd16666;font-size:13.5px;line-height:1.5;color:#ffd166">👑 เห็นแถบบอสในเกม แต่บอทหาบอสแข่งล่าที่ตรงกันในรายการไม่เจอ (อาจเป็นบอสอื่นที่ไม่ใช่แข่งล่า) (รายการ ' + L.length + ' ตัว · สด ' + L.filter(b => b.live && b.end > now).length + ' · ดึงล่าสุด ' + (BOSS.at ? Math.round((now - BOSS.at) / 1000) + ' วิที่แล้ว' : 'ยังไม่เคย') + (BOSS.err ? ' · ดึงพลาด ' + BOSS.err + ' ครั้ง: ' + (BOSS.msg || '?') : '') + (BOSS.busy ? ' · กำลังดึง…' : '') + ')<br><span style="color:' + C.dim + '">แมพในเกม: ' + (gameMap() || '?') + '</span> <button data-a="bossnow" style="margin-left:6px;padding:1px 8px;border-radius:7px;border:1px solid #ffd16688;background:#ffd16618;color:#ffd166;font-size:13px;cursor:pointer">↻ ดึงทันที</button></div>'; }
    const onT = b => { const t = cfg.farmMap; if (!t) return false; if (bossMapId(b) === t) return true; const r = BOSS.rb && BOSS.rb[b.boss]; return !!(r && !r.fake && r.mapId === t && r.out !== false && now - r.at < 45 * 60000); };   // v1.48.47: ขึ้นเฉพาะบอสที่อยู่ในแมพที่เราจะฟาร์ม
    const lv1 = L.filter(b => b.live && b.end > now && !bossDown(b) && onT(b))[0];
    if (lv1) return '<div style="margin:6px 0;font-size:14px;color:#ffd166">🎯 แมพเป้าหมายมีบอส <b>' + bossName(lv1) + '</b> · เหลือ ' + mmss(lv1.end - now) + '</div>';
    const nx = L.filter(b => !b.live && b.next > now && b.next - now < 15 * 60000 && onT(b)).sort((a, c) => a.next - c.next)[0];
    return nx ? '<div style="margin:6px 0;font-size:14px;color:' + C.dim + '">🔔 แมพเป้าหมาย: บอส ' + bossName(nx) + ' จะเกิดในอีก ' + mmss(nx.next - now) + '</div>' : ''; };
  /* v1.48.55: อ่านตำแหน่งบอสในห้องที่ยืนอยู่ (อ่านอย่างเดียว ไม่สั่งเดิน) · เกมให้พิกัดมามั้ยยังไม่ยืนยัน → ไม่มีพิกัดก็ไม่ error */
  const nm1 = v => (typeof v === 'number' && isFinite(v)) ? v : null;
  const scal = (o, mx) => { const k = []; try { for (const n of Object.keys(o || {})) { const v = o[n]; if ((typeof v === 'number' && isFinite(v)) || typeof v === 'string' || typeof v === 'boolean') k.push(n + '=' + (typeof v === 'number' ? Math.round(v * 10) / 10 : String(v).slice(0, 24))); else if (v && typeof v === 'object') k.push(n + ':{' + (Array.isArray(v) ? 'arr' + v.length : v instanceof Map || v instanceof Set ? 'map' + v.size : Object.keys(v).length) + '}'); if (k.length >= (mx || 16)) break; } } catch (e) { } return k.join(' '); };
  const colls = o => { const k = []; try { for (const n of Object.keys(o || {})) { const v = o[n]; if (Array.isArray(v)) k.push(n + '[' + v.length + ']'); else if (v instanceof Map || v instanceof Set) k.push(n + '<' + v.size + '>'); else if (v && typeof v === 'object' && !(v instanceof Node) && Object.keys(v).length > 2) k.push(n + '{' + Object.keys(v).length + '}'); } } catch (e) { } return k.join(' '); };
  const scanBoss = (root, tag) => { const hit = [], L = BOSS.list || [], isB = e => { try { return e && typeof e === 'object' && [e.stype, e.boss, e.key, e.mon, e.mid].some(t => t && L.some(b => t === b.boss || bossForm1(String(t)) === b.boss)); } catch (er) { return false; } };
    try { const items = (o, path, d) => { if (!o || typeof o !== 'object' || hit.length >= 6) return; if (isB(o)) { hit.push(path + ' ' + scal(o, 12)); return; } if (d <= 0 || o instanceof Node) return; let n = 0; const each = (v, k) => { if (n++ < 400) items(v, path + '.' + k, d - 1); }; if (Array.isArray(o)) o.forEach((v, i) => each(v, i)); else if (o instanceof Map) o.forEach((v, k) => each(v, k)); else if (o instanceof Set) o.forEach(v => each(v, '·')); else for (const k of Object.keys(o).slice(0, 60)) { try { each(o[k], k); } catch (e) { } } }; items(root, tag, 3); } catch (e) { } return hit; };
  const bossPos = () => { const out = []; try { const g = GM(), E = (g && g.enemies) || [], P = g && g.player, L = BOSS.list || [];
      for (const e of E) { if (!e || !e.online || e.hp <= 0 || !e.stype) continue; const b = L.find(b => e.stype === b.boss || bossForm1(e.stype) === b.boss); if (!b) continue;
        const x = nm1(e.x), y = nm1(e.y), px = P ? nm1(P.x) : null, py = P ? nm1(P.y) : null, dx = x != null && px != null ? x - px : null, dy = y != null && py != null ? y - py : null;
        out.push({ b, e, x, y, dx, dy, dist: dx != null && dy != null ? Math.hypot(dx, dy) : null, hp: nm1(e.hp), max: nm1(e.maxHp != null ? e.maxHp : e.hpMax != null ? e.hpMax : e.mhp) }); } } catch (er) { }
    try { const nowT = Date.now(), mp0 = gameMap(); S.bossLast = S.bossLast || {}; for (const r of out) if (r.x != null && r.y != null) S.bossLast[r.b.boss + '|' + r.b.end] = { x: r.x, y: r.y, map: mp0, t: nowT }; } catch (er) { }   // จำตำแหน่งที่เห็นล่าสุด
    return out; };
  const bossLast = b => { const L = b && S.bossLast && S.bossLast[b.boss + '|' + b.end]; return L && L.map === gameMap() && Date.now() - L.t < 20 * 60000 ? L : null; };
  const dirTxt = (dx, dy) => (Math.abs(dx) < 40 ? '' : dx > 0 ? 'ขวา' : 'ซ้าย') + (Math.abs(dx) >= 40 && Math.abs(dy) >= 40 ? '·' : '') + (Math.abs(dy) < 40 ? '' : dy > 0 ? 'ล่าง' : 'บน') || 'ใกล้มาก';
  /* v1.48.58: จุดเกิด/จุดยืนบอสจากข้อมูลแมพในเกม (NC.MAPS[แมพ].bosses = [[บอส, x, y]] · NC.STORY_BOSSES[บอส].at) · เกมส่งตัวบอสมาให้เฉพาะตอนเข้าใกล้ แต่จุดเกิดอยู่ในข้อมูลแมพตั้งแต่แรก · ดันเจี้ยน/บอสที่ไม่มีพิกัดในข้อมูล = ไม่มี */
  const bossHome = (b, gm) => { try { const ks = [b.boss, bossForm1(b.boss)], m = (NC.MAPS || {})[gm], g0 = GM(), W0 = g0 && g0.world;
      if (W0 && Array.isArray(W0.spawns)) for (const q of W0.spawns) if (q && ks.includes(q[0]) && nm1(q[1]) != null && nm1(q[2]) != null) return { x: q[1], y: q[2] };   // v1.48.60: แมพที่เกมสร้างตอนเข้า (ดันเจี้ยน) เก็บจุดเกิดบอสไว้ใน world.spawns
      if (m && Array.isArray(m.bosses)) for (const q of m.bosses) if (q && ks.includes(q[0]) && nm1(q[1]) != null && nm1(q[2]) != null) return { x: q[1], y: q[2] };
      const sb = (NC.STORY_BOSSES || {})[b.boss]; if (sb && sb.map === gm && sb.at && nm1(sb.at[0]) != null && nm1(sb.at[1]) != null) return { x: sb.at[0], y: sb.at[1] }; } catch (e) { } return null; };
  const homeInfo = () => { try { const b = bossHere(), g = GM(); if (!b || !g || !g.player) return null; const h = bossHome(b, gameMap()); if (!h) return null; const dx = h.x - g.player.x, dy = h.y - g.player.y; return { b, x: h.x, y: h.y, dx, dy, dist: Math.hypot(dx, dy) }; } catch (e) { return null; } };
  /* v1.48.124 บอสที่ "ตัวเป็นๆ อยู่ในห้องนี้" แต่รายการแข่งล่าบอกว่าไม่สด/หมดรอบ/ล้มแล้วในแนล (bossHere ไม่เจอ) → เดิมบอทไม่หนี · ตอนนี้ถ้าเห็นแถบ HP บอสบนจอ + มีตัวบอสออนไลน์ HP>0 ในห้อง (ชนิดตรงรายการ) ถือว่าบอสอยู่จริง · เวลาจบ = ตัวนับเวลาของเกม (ไม่มี = 10 นาที) */
  /* v1.48.166 หนีโดยไม่พึ่งตารางแข่ง: ตั้ง 'เจอบอสในแมพทันที'/'ใกล้บอส' แล้วแถบ HP บอสขึ้นบนจอ (= บอสอยู่ในแมพนี้จริง) แต่ไม่มีบอสในรายการที่ดึงมา (รอบดึง 60 วิ / ไม่รู้แมพ) + มีมอนออนไลน์ในห้องที่ HP ตรงกับแถบ (กันแถบค้าง/บอสแมพอื่น) → ถือว่าเจอบอส หนีเลย · โหมด 'ไม่คุ้มสู้' ใช้ไม่ได้ (ไม่รู้ว่าบอสตัวไหน) */
  const bossBarOnly = () => { try { if (cfg.bossFleeIf !== 'spawn' && cfg.bossFleeIf !== 'always') return null; const bar = bossBar(); if (!bar || !(bar.hp > 0)) return null; const mp = gameMap(); if (!mp) return null; const g = GM() || NC.game, E = (g && g.enemies) || [], near = (x, y) => x > 0 && y > 0 && Math.abs(x - y) / y < 0.02; if (!E.some(e => e && e.online && e.hp > 0 && (near(+e.hp, bar.hp) || (bar.max > 0 && near(+(e.maxHp != null ? e.maxHp : e.hpMax != null ? e.hpMax : e.mhp), bar.max))))) return null; return { boss: 'bar:' + mp, name: 'บอส (เห็นแถบ HP)', live: true, end: Date.now() + (bar.left != null && bar.left > 0 ? bar.left : 10 * 60000), fallback: 1 }; } catch (e) { return null; } };
  const bossAlive = () => { try { const bar = bossBar(); if (!bar) return null; const r = bossPos().find(x => x.e && !(x.e.hp <= 0)); if (!r) return null; return Object.assign({}, r.b, { live: true, end: Date.now() + (bar.left != null && bar.left > 0 ? bar.left : 10 * 60000), fallback: 1 }); } catch (e) { return null; } };
  const bossPosH = () => { const A = bossPos(); if (!A.length) { const H = homeInfo(); if (!H) { const b1 = bossHere(), L1 = b1 && bossLast(b1), g1 = GM(); if (L1 && g1 && g1.player) return '<div style="margin:4px 0;font-size:13.5px;color:#9be7a8">🧭 ' + bossName(b1) + ' · เห็นล่าสุด (' + Math.round(L1.x) + ', ' + Math.round(L1.y) + ') · ห่างเรา ' + Math.round(Math.hypot(L1.x - g1.player.x, L1.y - g1.player.y)) + ' px <span style="color:' + C.dim + '">· ตอนนี้ยังไม่เห็นตัว</span></div>'; } return H ? '<div style="margin:4px 0;font-size:13.5px;color:#9be7a8">🧭 ' + bossName(H.b) + ' · จุดเกิดตามข้อมูลแมพ (' + Math.round(H.x) + ', ' + Math.round(H.y) + ')' + (isFinite(H.dist) ? ' · ห่างเรา ' + Math.round(H.dist) + ' px (' + dirTxt(H.dx, H.dy) + ')' : '') + ' <span style="color:' + C.dim + '">· ยังไม่เห็นตัว</span></div>' : ''; } return A.map(r => '<div style="margin:4px 0;font-size:13.5px;color:#9be7a8">📍 ' + bossName(r.b) + ' อยู่ในห้องนี้' + (r.x != null && r.y != null ? ' · พิกัด (' + Math.round(r.x) + ', ' + Math.round(r.y) + ')' : ' · เกมไม่ให้พิกัด') + (r.dist != null ? ' · ห่างเรา ' + Math.round(r.dist) + ' px (' + dirTxt(r.dx, r.dy) + ')' : '') + '</div>').join(''); };
  /* v1.48.59: วาดจุดบอสบนมินิแมพของเกม (ครอบเฟรมวาดแมพผ่าน NC.hudMap.around · วาดทับหลังเกมวาดเสร็จ ไม่แตะอะไรของเกม) · เห็นตัวจริง = วงชมพูทึบ · ยังไม่เห็น = วงประ=ใช้จุดเกิดจากข้อมูลแมพ · อยู่นอกวงกลม = ติดขอบ + ลูกศรชี้ทิศ */
  const mmTarget = () => { const now = Date.now(); if (S.mmT && now - S.mmT.at < 300) return S.mmT.v; let v = null;
    try { if (cfg.mmBoss !== false) { const A = bossPos().find(r => r.x != null && r.y != null); if (A) v = { x: A.x, y: A.y, real: true, name: bossName(A.b) }; else { const b1 = bossHere(), L1 = b1 && bossLast(b1); if (L1) v = { x: L1.x, y: L1.y, real: false, name: bossName(b1) + ' (เห็นล่าสุด)' }; else { const H = homeInfo(); if (H) v = { x: H.x, y: H.y, real: false, name: bossName(H.b) }; } } } } catch (e) { }
    S.mmT = { at: now, v }; return v; };
  const mmDraw = (ctx, w, h, game, span) => { const T = mmTarget(); if (!T) return; const world = game && game.world, p = game && game.player; if (!world || !(world.W > 0) || !p) return;
    const round = !!(ctx.canvas.dataset && ctx.canvas.dataset.round), cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const sp = round ? span : Math.max(world.W, (world.H * w) / h) * 1.04; if (!(sp > 0)) return;
    const k = w / sp, vh = (sp * h) / w, x0 = round ? cl(p.x - sp / 2, 0, Math.max(0, world.W - sp)) : (world.W - sp) / 2, y0 = round ? cl(p.y - vh / 2, 0, Math.max(0, world.H - vh)) : (world.H - vh) / 2;
    let px = (T.x - x0) * k, py = (T.y - y0) * k, edge = false, ang = 0; const s = Math.max(10, w * 0.085), cx = w / 2, cy = h / 2;
    if (round) { const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy), R = w / 2 - s * 1.9; if (d > R) { edge = true; ang = Math.atan2(dy, dx); px = cx + Math.cos(ang) * R; py = cy + Math.sin(ang) * R; } }
    else { px = cl(px, s * 1.3, w - s * 1.3); py = cl(py, s * 1.3, h - s * 1.3); }
    const ms = Date.now(), pulse = 1 + 0.1 * Math.sin(ms / 240), ping = (ms % 1500) / 1500, lw = Math.max(2.5, w * 0.014);
    ctx.save(); try { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(px, py, s * (1 + ping * 1.1), 0, Math.PI * 2); ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(255,90,200,' + (0.75 * (1 - ping)).toFixed(2) + ')'; ctx.stroke();   // วงกระเพื่อมออกจากจุด ดึงสายตา
      ctx.shadowColor = '#ff2fa8'; ctx.shadowBlur = s * 0.9;
      ctx.beginPath(); ctx.arc(px, py, s * pulse, 0, Math.PI * 2); ctx.fillStyle = T.real ? 'rgba(255,47,168,0.95)' : 'rgba(150,30,110,0.93)'; ctx.fill();
      ctx.shadowBlur = 0; ctx.lineWidth = lw; ctx.strokeStyle = '#fff'; if (!T.real) ctx.setLineDash([s * 0.5, s * 0.34]); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = Math.round(s * 1.35) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('👑', px, py + s * 0.06);
      if (edge) { const tx = px + Math.cos(ang) * s * 1.7, ty = py + Math.sin(ang) * s * 1.7, a1 = ang + 2.55, a2 = ang - 2.55, r2 = s * 0.95; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(a1) * r2, ty + Math.sin(a1) * r2); ctx.lineTo(tx + Math.cos(a2) * r2, ty + Math.sin(a2) * r2); ctx.closePath(); ctx.fillStyle = '#ff2fa8'; ctx.fill(); ctx.lineWidth = Math.max(1.5, lw * 0.7); ctx.strokeStyle = '#fff'; ctx.stroke(); }
      if (!round) { ctx.font = 'bold ' + Math.max(12, Math.round(w * 0.018)) + 'px sans-serif'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(20,10,30,0.92)'; ctx.strokeText(T.name, px, py + s * 2.1); ctx.fillStyle = '#ffd0f4'; ctx.fillText(T.name, px, py + s * 2.1); } } catch (e) { } ctx.restore(); };
  const mmHook = () => { try { if (S.mmHook || !(window.NC && NC.hudMap && typeof NC.hudMap.around === 'function')) return; S.mmHook = true;
      NC.hudMap.around('ncbot/boss', function (next, ctx, w, h, game, span) { const out = next(); try { mmDraw(ctx, w, h, game, span); } catch (e) { } return out; }); } catch (e) { } };
  setInterval(() => { try { mmHook(); } catch (e) { } }, 3000); try { mmHook(); } catch (e) { }
  const bpRead = () => { const g = GM(); if (!g) { S.bpMsg = ['✗ ยังไม่พร้อม: ไม่พบตัวเกม (ยังไม่เข้าแมพ?)', 0, Date.now()]; ui(); return; }
    const E = (g.enemies || []).filter(e => e && e.online), A = bossPos(), P = g.player, sc = o => { const k = []; try { for (const n of Object.keys(o || {})) { const v = o[n]; if ((typeof v === 'number' && isFinite(v)) || typeof v === 'string' || typeof v === 'boolean') k.push(n + '=' + (typeof v === 'number' ? Math.round(v * 10) / 10 : String(v).slice(0, 14))); if (k.length >= 16) break; } } catch (e) { } return k.join(' '); };
    const t = A.length ? '✓ เจอบอส ' + A.length + ' ตัว: ' + A.map(r => bossName(r.b) + (r.x != null ? ' (' + Math.round(r.x) + ',' + Math.round(r.y) + ')' : ' (ไม่มีพิกัด)') + (r.dist != null ? ' ห่าง ' + Math.round(r.dist) : '')).join(' · ') + ' · ฟิลด์บอส: ' + sc(A[0].e) : '✗ ไม่เจอบอสในห้องนี้ (มอนในห้อง ' + E.length + ' ตัว' + (E[0] ? ' · ฟิลด์มอนตัวอย่าง: ' + sc(E[0]) : '') + ')';
    S.bpMsg = [t + ' · ตัวเรา: ' + (P ? sc(P).split(' ').filter(x => /^(x|y|hp|maxHp)=/.test(x)).join(' ') : '-'), A.length ? 1 : 0, Date.now()]; log('📍 อ่านพิกัดบอส: ' + t);
    try { const W = window.NC && NC.OnlineWorld, rb = BOSS.rb || {}, ES = BOSS.evSeen || {}, D = [];
      D.push('— อีเวนต์ rootBoss ล่าสุด: ' + (Object.keys(rb).length ? Object.values(rb).map(r => (r.name || r.boss) + ' {' + (r.raw || '') + '}').join(' || ') : 'ยังไม่เคยได้รับ'));
      D.push('— ชนิดอีเวนต์ที่เกมส่งมา (จำนวน · ตัวอย่างฟิลด์): ' + (Object.keys(ES).length ? Object.keys(ES).map(k => k + ' ×' + ES[k].n + ' {' + ES[k].s + '}').join(' || ') : 'ยังไม่เห็นอีเวนต์เลย (บอทเพิ่งเริ่มดัก)'));
      { const H = homeInfo(); D.push('— จุดเกิดบอสตามข้อมูลแมพ (แมพนี้): ' + (H ? bossName(H.b) + ' (' + Math.round(H.x) + ', ' + Math.round(H.y) + ') ห่างเรา ' + Math.round(H.dist) + ' px' : 'ไม่มี (ไม่มีบอสที่กำลังแข่งในแมพนี้ หรือแมพ/ดันเจี้ยนนี้ไม่มีพิกัดบอสในข้อมูลเกม)')); }
      { const g0 = GM(), W0 = g0 && g0.world, L0 = BOSS.list || [], sp = W0 && Array.isArray(W0.spawns) ? W0.spawns : null; D.push('— world.spawns: ' + (sp ? sp.length + ' รายการ · ที่ตรงบอสในตาราง: ' + (sp.filter(q => q && L0.some(b => q[0] === b.boss || bossForm1(String(q[0])) === b.boss)).map(q => q[0] + '(' + Math.round(q[1]) + ',' + Math.round(q[2]) + ')').join(' ') || 'ไม่มี') : 'ไม่มี')); }
      D.push('— NC.OnlineWorld: ' + (W ? colls(W) || '(ไม่มี collection)' : 'ไม่พบ'));
      D.push('— game: ' + colls(g));
      const hits = [].concat(W ? scanBoss(W, 'OnlineWorld') : [], scanBoss(g, 'game'), window.NC && NC.Online ? scanBoss(NC.Online.snap, 'Online.snap') : []);
      D.push('— ค้นหาตัวบอสในข้อมูลเกม: ' + (hits.length ? hits.join(' || ') : 'ไม่เจอ (ในรอบนี้)'));
      S.bpMsg2 = [D.join('\n'), Date.now()]; log('📍 รายละเอียดข้อมูลเกม: ' + D.join(' ‖ ').slice(0, 1500)); } catch (e) { S.bpMsg2 = ['อ่านไม่สำเร็จ: ' + String(e && e.message || e), Date.now()]; }
    ui(); setTimeout(ui, 20200); setTimeout(ui, 90500); };
  const bossRowH = () => '<div data-bossrow="1">' + bossRowH0() + bossPosH() + '</div>';   // v1.48.40: ห่อไว้ให้อัปเดตทุก 1 วิ แยกจากรอบรีเฟรชแผง 3 วิ
  setInterval(() => { try { if (document.hidden) return; const el = document.querySelector('#ncbot [data-bossrow]'); if (!el || (!bossHere() && !bossPos().length)) return; const h = bossRowH0() + bossPosH(); if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; } } catch (e) {} }, 1000);
  /* v1.48.39 ผู้ถูกรากสิง: เซิร์ฟส่งอีเวนต์ rootBoss {boss,name,out,mapId,zone,label,text} ให้คนในย่าน → เก็บว่าอยู่แมพไหน (ขั้น 1: เก็บ+log+โชว์ในแผงเท่านั้น ยังไม่เปลี่ยนการบล็อก) */
  const rbHook = () => { try { const W = window.NC && NC.OnlineWorld; if (BOSS.rbHook || !W || !Array.isArray(W.eventHooks)) return; BOSS.rbHook = true;
    W.eventHooks.push(ev => { try { if (ev && ev.type) { const E = BOSS.evSeen = BOSS.evSeen || {}, t = String(ev.type), now = Date.now(); let o = E[t]; if (!o && Object.keys(E).length < 60) o = E[t] = { n: 0, at: 0, s: '' }; if (o) { o.n++; if (now - o.at > 1000) { o.at = now; o.s = scal(ev, 14); } } } } catch (e) { }
      try { if (!ev || ev.type !== 'rootBoss') return; const r = { boss: ev.boss || '', name: ev.name || '', out: ev.out, mapId: ev.mapId || '', zone: ev.zone || '', label: ev.label || '', at: Date.now(), fake: !!ev._fake, raw: scal(ev, 24) };
      BOSS.rb = BOSS.rb || {}; const old = BOSS.rb[r.boss]; BOSS.rb[r.boss] = r;
      if (!old || old.mapId !== r.mapId || old.zone !== r.zone || old.out !== r.out) log('👑 รากสิง ' + (r.name || r.boss) + ' (map=' + (r.mapId || '-') + ' · ' + (mapNameOf(r.mapId) || '-') + ', zone=' + (r.zone || '-') + ', out=' + String(r.out) + ', label=' + (r.label || '-') + ')' + (ev.text ? ' · ' + String(ev.text).slice(0, 90) : '')); } catch (e) { } }); } catch (e) { } };
  setInterval(() => { try { rbHook(); } catch (e) { } }, 3000); try { rbHook(); } catch (e) { }
  const rbTest = () => {   // 🧪 ปุ่มทดสอบ: ยิงอีเวนต์ rootBoss ปลอมผ่านทางเดียวกับของจริง (เฉพาะในเครื่อง ไม่ส่งอะไรไปเซิร์ฟ) แล้วเช็กว่าบอทจับได้
    const W = window.NC && NC.OnlineWorld, L = BOSS.list || [], b = L.find(x => x.live && x.end > Date.now() && bossMapsOf(x).length) || L.find(x => bossMapsOf(x).length);
    const say2 = (t, ok) => { S.rbTestMsg = [t, ok, Date.now()]; ui(); setTimeout(ui, 6200); };
    if (!W || !Array.isArray(W.eventHooks)) return say2('✗ ยังไม่พร้อม: ไม่พบระบบอีเวนต์ของเกม (NC.OnlineWorld) · ออฟไลน์?', 0);
    if (!b) return say2('✗ ยังไม่มีข้อมูลบอส (รอสักครู่ให้บอทดึงรายการบอสก่อน) แล้วกดใหม่', 0);
    rbHook(); const ms = bossMapsOf(b), id = ms[ms.length - 1], t0 = Date.now();
    try { W.eventHooks.forEach(h => { try { h({ type: 'rootBoss', boss: b.boss, name: 'ทดสอบ ' + bossName(b), out: false, mapId: id, zone: 'โซนทดสอบ', label: '', text: '🧪 ทดสอบ', _fake: 1 }); } catch (e) { } }); } catch (e) { }
    const r = BOSS.rb && BOSS.rb[b.boss];
    if (r && r.at >= t0 && r.mapId === id) { r.fake = true; say2('✓ ผ่าน: บอทจับอีเวนต์ได้ → ' + bossName(b) + ' 📍 ' + (mapNameOf(id) || id) + ' (ข้อมูลปลอมจะหายเองใน 2 นาที)', 1); }
    else say2('✗ ไม่ผ่าน: ส่งอีเวนต์แล้วแต่บอทไม่ได้บันทึก (hook ไม่ติด) — ส่งภาพนี้มาให้ผมดู', 0); };
  const rbTestH = () => { const m = S.rbTestMsg, show = m && Date.now() - m[2] < 6000, bm = S.bpMsg;
    return '<div style="margin-top:6px;padding-top:8px;border-top:1px solid ' + C.line + ';display:flex;align-items:center;gap:8px;flex-wrap:wrap"><button data-a="rbtest" title="ยิงอีเวนต์บอสปลอมในเครื่อง เพื่อเช็กว่าบอทจับตำแหน่งบอสได้ · ไม่ส่งอะไรไปเซิร์ฟเวอร์ · ไม่ทำให้บอทย้ายแมพ" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">🧪 ทดสอบจับตำแหน่งบอส</button>' + (show ? '<span style="font-size:13px;color:' + (m[1] ? C.green : '#ff9a9a') + '">' + m[0] + '</span>' : '') + '<button data-a="bpread" title="อ่านพิกัดบอสที่อยู่ในห้องที่ยืนตอนนี้ (อ่านอย่างเดียว ไม่สั่งเดิน) · ถ้าไม่เจอบอส จะโชว์ฟิลด์ของมอนตัวอย่างให้ดูว่าเกมให้ข้อมูลอะไรมา" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">📍 อ่านพิกัดบอสในห้องนี้</button>' + '<button data-a="dgrec" title="แสดงท่าบอสที่บอทเห็นและแดชหลบไปล่าสุด (อ่านอย่างเดียว) · ไว้ส่งให้ผมปรับให้ตรงท่าจริง" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">🛡 ดูท่าบอสที่บันทึก</button>' + (bm && Date.now() - bm[2] < 20000 ? '<div style="flex-basis:100%;font-size:12.5px;line-height:1.45;word-break:break-all;color:' + (bm[1] ? C.green : '#ff9a9a') + '">' + bm[0] + '</div>' : '') + (S.bpMsg2 && Date.now() - S.bpMsg2[1] < 90000 ? '<div style="flex-basis:100%;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-all;font:12px/1.45 ui-monospace,Consolas,monospace;color:#cfd6ff;background:#0d1124;border:1px solid ' + C.line + ';border-radius:8px;padding:6px 8px">' + String(S.bpMsg2[0]).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c])) + '</div>' : '') + '</div>'; };
  setInterval(() => { try { if (!document.hidden) { bossRefresh(!BOSS.at); bossMark(); } } catch (e) { } }, 15000); setTimeout(() => { try { bossRefresh(); } catch (e) { } }, 4000);

  /* v1.48.64 หลบสกิลบอส: บอสเริ่มท่า (สถานะ wind-up/ท่าสกิลจาก snapshot · boss.c ของเซิร์ฟเวอร์ · อีเวนต์ cast) + เราอยู่ในระยะ → สั่ง NC.DASH.press() (= ปุ่ม Shift ของเกม · ผ่านโค้ดตรง ไม่ผ่านคีย์บอร์ด) ตอนใกล้ถึงจังหวะโดน (เหลือ ~0.22 วิ · แดชใช้เวลา 0.2 วิ มีอมตะ 0.24 วิ + ย้ายตัวออกไป 300 หน่วย)
     ทิศ: หนีออกจากตัวบอส (ตั้ง g.input.mx/my เฉพาะเฟรมที่แดช ผ่าน NC.playerUpdate.around ที่ครอบ hook แดชของเกม) · เลือกทิศที่ไม่ชนกำแพง (world.fits)
     รู้ว่าเกมไม่ได้บอกพื้นที่โจมตีของทุกท่า → ใช้ระยะ cfg.dodgeRange แทน · ทุกท่าที่เห็นถูกบันทึกใน DG.rec (ปุ่ม 🛡 ดูท่าบอสที่บันทึก) เพื่อไว้ปรับให้ตรง */
  const DG = { rec: [], pend: null, lastFire: 0, n: 0, seen: {}, hooked: 0 };
  const dgRec = t => { try { DG.rec.unshift(new Date().toTimeString().slice(0, 8) + ' ' + t); DG.rec.length = Math.min(DG.rec.length, 60); } catch (e) { } };
  const dgBoss = e => { try { const L = BOSS.list || []; return !!(e && e.online && e.stype && L.some(b => e.stype === b.boss || bossForm1(e.stype) === b.boss)); } catch (er) { return false; } };
  const DG_QUIET = /^(idle|chase|return|recover|dead|roar|awake|walk|move|wander|stun|sleep|freeze|hit|hurt|die|death)$/i;
  const DG_PLAIN = /^(windup|strike|attack|atk|melee|bite|claw|slash|hit)(_windup)?$/i;
  const dgSched = (e, why, wind) => { try {
      if (!cfg.bossDodge) return; const g = GM(), P = g && g.player; if (!P || P.dead > 0 || !e) return;
      const dist = Math.hypot((+e.x || 0) - P.x, (+e.y || 0) - P.y), R = +cfg.dodgeRange > 0 ? +cfg.dodgeRange : 350;
      if (dist > R) { dgRec('  ↳ ไม่หลบ: ห่าง ' + Math.round(dist) + ' > ' + R); return; }
      if (DG.pend && DG.pend.at > performance.now() - 300) return;
      const w = +wind > 0 ? +wind : 0, delay = w > 0 ? Math.max(0, w - 0.22) : 0.3;
      DG.pend = { at: performance.now() + delay * 1000, e, why, dist, w }; dgRec('  ↳ จะแดชใน ' + delay.toFixed(2) + ' วิ (' + why + ')');
    } catch (er) { } };
  const dgMon = (e, m) => { try {
      if (!dgBoss(e)) return; const st = String((m && m.state) || ''), prev = e._dgSt, c = m && m.boss && m.boss.c;
      e._dgSt = st; const newCast = c && c.at != null && c.at !== e._dgCast; if (newCast) e._dgCast = c.at;
      if (st === prev && !newCast) return;
      const nm = (e.name || e.stype || 'บอส') + '', dist = (GM() && GM().player) ? Math.round(Math.hypot((+e.x || 0) - GM().player.x, (+e.y || 0) - GM().player.y)) : -1;
      dgRec('👑 ' + nm + ' สถานะ ' + (prev || '-') + '→' + (st || '-') + (c ? ' · boss.c mv=' + c.mv + ' wu=' + c.wu + ' areas=' + (c.a ? c.a.length : 0) : '') + ' · ห่าง ' + dist + (m && m.tgt != null ? ' · tgt=' + m.tgt : ''));
      if (newCast) { dgSched(e, 'ท่า ' + (c.mv || '?'), typeof c.wu === 'number' ? c.wu : 0); return; }
      if (!st || DG_QUIET.test(st)) return;
      if (DG_PLAIN.test(st) && !cfg.dodgeAll) return;
      if (/_windup$|^windup$|slam|charge|breath|swoop|leap|lob|spin|sweep|quake|bolt|shard|spike|pool|howl|pull|blast|cast|summon|rush|smash|stomp|fire|flame|storm/i.test(st)) dgSched(e, 'สถานะ ' + st, 0);
    } catch (er) { } };
  const dgEv = ev => { try {
      if (!ev || !ev.type) return; const g = GM(); if (!g) return; const id = ev.id != null ? ev.id : ev.sourceId; if (id == null) return;
      const e = (g.enemies || []).find(m => (m.sid || m.id) === id); if (!dgBoss(e)) return;
      const key = ev.type + '|' + (ev.phase || ev.skill || ev.move || ''), now = Date.now();
      if (!(now - (DG.seen[key] || 0) < 800)) { DG.seen[key] = now; dgRec('📨 อีเวนต์ ' + key + ' · ' + scal(ev, 14)); }
      if (ev.phase === 'cast' || ev.type === 'monster_skill' || ev.type === 'ms') dgSched(e, 'อีเวนต์ ' + key, +ev.wind || 0);
      else if (ev.type === 'monster_shot') dgSched(e, 'ยิงกระสุน', 0);
    } catch (er) { } };
  // v1.48.93: วงรัศมีหลบ (เห็นว่าบอสอยู่ในระยะที่บอทจะแดชไหม) · วาดเป็นเอฟเฟกต์พื้นของเกม รอบตัวละคร · เฉพาะตอนสู้กับบอสแข่งล่า (บอสห่างไม่เกิน 1.5 เท่ารัศมี)
  const DGR = { n: 0, inside: false, pv: 0, obj: null, made: 0 };
  // เอฟเฟกต์เดียวค้างอยู่ในรายการเอฟเฟกต์ของเกม (FX.list) · เกมเรียก update ของมันทุกเฟรมเอง → ย้ายตามตัวละคร/เช็กบอส · ไม่ต้องพึ่ง hook ของบอท
  const dgRingCalc = (p, g) => { try { g = g || (window.NC && NC.game); const P = g && g.player, pv = Date.now() < DGR.pv; p.show = 0; p.fxHide = 0;   // เกมมีโหมด "ปิดเอฟเฟกต์ทั้งหมด" (NC.FxOff · เปิดอยู่ตอนใช้โหมดประหยัดทรัพยากร) ที่ติด fxHide=1 ให้ทุกชิ้นที่ไม่ใช่ตัวเลข/ของมอน → ถอดออกทุกเฟรมให้วงยังโชว์
      if (!P || P.dead > 0 || g.paused || (!pv && (!cfg.bossDodge || cfg.dodgeRing === false))) { DGR.inside = false; return; }
      const R = +cfg.dodgeRange > 0 ? +cfg.dodgeRange : 350; let best = Infinity;
      for (const e of g.enemies || []) { if (!dgBoss(e) || !(e.hp > 0)) continue; const d = Math.hypot((+e.x || 0) - P.x, (+e.y || 0) - P.y); if (d < best) best = d; }
      if (!pv && !(best <= R * 1.5)) { DGR.inside = false; return; }
      p.x = P.x; p.y = P.y; p.r = R; p.inside = best <= R; DGR.inside = p.inside; p.show = 1; p.t = 0; DGR.n++; } catch (e) { } };
  const dgRingDraw = (ctx, p) => { if (!p.show) return; ctx.save(); ctx.translate(p.x, p.y); ctx.setLineDash([22, 14]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.inside ? 'rgba(255,120,20,0.16)' : 'rgba(30,120,255,0.10)'; ctx.fill();
    ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(10,20,50,0.55)'; ctx.stroke();   // เส้นเงาเข้มรองหลัง ให้เห็นชัดบนพื้นสว่าง (หิมะ)
    ctx.lineWidth = 5; ctx.strokeStyle = p.inside ? 'rgba(255,140,0,1)' : 'rgba(40,150,255,1)'; ctx.stroke(); ctx.restore(); };
  const dgRingEnsure = () => { try { const F = window.NC && NC.FX; if (!F || typeof F.add !== 'function' || !Array.isArray(F.list)) return false; if (DGR.obj && F.list.includes(DGR.obj)) return true;
      const o = { type: 'custom', layer: 'low', x: 0, y: 0, r: 350, life: 1e9, show: 0, inside: false, owner: null, update: (p, dt, g) => dgRingCalc(p, g), draw: dgRingDraw }; F.add(o); DGR.obj = o; DGR.made++; return true; } catch (e) { return false; } };
  setInterval(dgRingEnsure, 1000); setTimeout(dgRingEnsure, 2000);
  const dgNote = () => { try { if (!cfg.bossDodge) return ''; const R = +cfg.dodgeRange > 0 ? +cfg.dodgeRange : 350, A = bossPos().filter(r => r.dist != null);
      const t = !A.length ? '👑 ยังไม่เจอบอสแข่งล่าในแมพนี้ · วงรัศมีจะขึ้นเมื่อบอสเข้าใกล้' : A.map(r => '👑 ' + bossName(r.b) + ' · ห่าง ' + Math.round(r.dist).toLocaleString() + ' px · ' + (r.dist <= R ? '<b style="color:#ffb454">อยู่ในวง (ท่าถัดไปแดช)</b>' : r.dist <= R * 1.5 ? 'นอกวงนิดเดียว' : 'ไกลเกินวง')).join('<br>');
      return '<div style="font-size:13.5px;color:' + C.dim + ';margin:4px 0 2px;line-height:1.5">' + t + '</div><div style="margin:2px 0 4px"><button data-a="dgring" title="วาดวงรัศมีรอบตัว 6 วินาที ไว้เช็กว่าเห็นวงบนจอไหม · ไม่ต้องมีบอส" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">👁 ดูวงรัศมีตอนนี้ (6 วิ)</button></div>'; } catch (e) { return ''; } };
  const dgInstall = () => { try {
      const W = window.NC && NC.OnlineWorld;
      if (W && W.monsterHooks && !DG.hooked) { DG.hooked = 1; W.monsterHooks.push((e, m) => dgMon(e, m)); if (W.eventHooks) W.eventHooks.push(ev => dgEv(ev)); }
      if (!S.dgHook && window.NC && NC.playerUpdate && typeof NC.playerUpdate.around === 'function') { S.dgHook = true;
        NC.playerUpdate.around('ncbot/dodge', function (next, g, dt) {
          const pd = DG.pend; let I = null, sx = 0, sy = 0, set = false, autoOff = false, mSv = null;
          try { if (pd && performance.now() >= pd.at) { DG.pend = null; const P = g && g.player;
              if (cfg.bossDodge && P && NC.DASH && !(P.dead > 0) && !P.dash && !P.casting && !P.channel && !g.paused && !(P.cd && P.cd.dash > 0)) {
                let ax = P.x - (+pd.e.x || P.x), ay = P.y - (+pd.e.y || P.y); const L = Math.hypot(ax, ay); if (L < 1) { ax = P.face < 0 ? -1 : 1; ay = 0; } else { ax /= L; ay /= L; }
                let best = [ax, ay]; const w = g.world;
                if (w && typeof w.fits === 'function') for (const da of [0, 0.87, -0.87, 1.75, -1.75, 2.6, -2.6]) { const c = Math.cos(da), s2 = Math.sin(da), dx = ax * c - ay * s2, dy = ax * s2 + ay * c; if (w.fits(P.x + dx * 300, P.y + dy * 240, 24)) { best = [dx, dy]; break; } }
                const M = g.mouse; if (M) { mSv = [M.active, M.wx, M.wy]; M.active = true; M.wx = P.x + best[0] * 100; M.wy = P.y - 60 + best[1] * 100; set = true; }   // ชี้ทิศแดชด้วยเมาส์ (ไม่แตะ input.mx/my) เหมือนคนเล่นเอง → ออโต้ของเกมไม่หลุด
                else { I = g.input; if (I) { sx = I.mx; sy = I.my; I.mx = best[0]; I.my = best[1]; set = true; if (NC.Auto && NC.Auto.on) { NC.Auto.on = false; autoOff = true; } } }   // (สำรอง เมื่อไม่มีเมาส์)
                NC.DASH.press(); DG.n++; const now = Date.now(); if (now - DG.lastFire > 4000) log('🛡 หลบ ' + (pd.e.name || 'บอส') + ' (' + pd.why + ') · ห่าง ' + Math.round(pd.dist) + ' px'); DG.lastFire = now; dgRec('🛡 แดชแล้ว (' + pd.why + ')');
              } else dgRec('  ↳ แดชไม่ได้ตอนนี้ (คูลดาวน์/กำลังร่าย/ตาย)'); }
          } catch (er) { }
          try { return next(); } finally { if (mSv && g.mouse) { g.mouse.active = mSv[0]; g.mouse.wx = mSv[1]; g.mouse.wy = mSv[2]; } if (set && I) { I.mx = sx; I.my = sy; } if (autoOff && NC.Auto && NC.Auto.on === false) NC.Auto.on = true; }
        }); }
    } catch (er) { } };
  setInterval(() => { try { dgInstall(); } catch (e) { } }, 3000); try { dgInstall(); } catch (e) { }
  const dgShow = () => { S.bpMsg2 = [DG.rec.length ? 'ท่าบอสที่บันทึกล่าสุด (ใหม่สุดอยู่บน) · แดชไปแล้ว ' + DG.n + ' ครั้ง\n' + DG.rec.slice(0, 30).join('\n') : 'ยังไม่มีบันทึกท่าบอส · ต้องมีบอสแข่งล่าในห้องที่ยืน (เห็นตัว) ถึงจะบันทึก · เปิด "หลบสกิลบอส" ไว้ด้วย', Date.now()]; ui(); };
  /* v1.48.62 โหมดล่าบอส (cfg.bossMode === 'hunt'): บอสแข่งล่ากำลังเกิดในแมพที่ยืนอยู่ + คุ้มสู้ → สั่งเกมพาเดินไปหาบอส (NC.Travel.go = ปุ่ม AUTO เดินทางของเกมเอง · หาทางเดินรอบสิ่งกีดขวางให้) แล้วปล่อยให้ออโต้ฟาร์มสู้ต่อเมื่อถึงระยะ
     ตำแหน่งบอส: เห็นตัวจริง = ตามตัวจริง · ยังไม่เห็น = จุดเกิดจากข้อมูลแมพ · ไม่มีข้อมูลเลย = ไม่ทำอะไร · เลิกเมื่อ: บอสหมดเวลา/ล้ม · ตายระหว่างล่า (ข้ามบอสตัวนี้ทั้งรอบ) · เดินเกิน 6 นาทีไม่ถึง */
  const HUNT_WALK_MS = 6 * 60000, keyZ = () => key('z', 'KeyZ');   // (ใน huntStep มีตัวแปร key ทับชื่อฟังก์ชัน key จึงห่อไว้ข้างนอก)
  const huntEnd = why => { try { const h = S.huntB; if (h && NC.Travel && NC.Travel.on && NC.Travel.target && NC.Travel.target.name === 'ล่าบอส') NC.Travel.stop('bot'); if (h && why) log('⚔ ล่าบอส: ' + why); } catch (e) { } S.huntB = null; };
  /* v1.48.65 ตายตอนล่าบอส → ทำตาม cfg.huntDie: 'retry' กลับไปล่าต่อ · 'farm' (ค่าเริ่มต้น) กลับแมพเดิมฟาร์มปกติ ไม่ล่าตัวนี้อีกทั้งรอบ · 'flee' หนีบอส = พักแมพที่ตายไว้จนบอสหมดเวลา (เหตุผล "ตายเพราะล่าบอสล้มเหลว" ขึ้นในแผงแมพที่ถูกพัก) แล้วทำตามที่ตั้งไว้ตอนหนี (ย้ายแมพ/แมพสำรอง/กลับค่ายรอ/หยุดบอท) · เรียกตอนนับการตาย (ก่อนกดกลับค่าย แมพที่ตายยังเป็นแมพปัจจุบัน) */
  const huntDied = () => { const h = S.huntB; if (!h || cfg.bossMode !== 'hunt') return; const how = cfg.huntDie === 'retry' || cfg.huntDie === 'flee' ? cfg.huntDie : 'farm'; S.huntSkip = S.huntSkip || {};
    if (how === 'retry') { h.d0 = S.runDeaths || 0; h.t0 = Date.now(); h.close = false; h.lastGo = 0; log('⚔ ตายตอนล่า ' + h.name + ' → กลับไปล่าต่อ'); return; }
    S.huntSkip[h.key] = 1; S.huntB = null;
    if (how === 'farm') { log('⚔ ตายตอนล่า ' + h.name + ' → กลับแมพเดิมฟาร์มปกติ (ไม่ล่าตัวนี้อีกรอบนี้)'); return; }
    const b = h.b, mp = gameMap(), why = 'ตายเพราะล่าบอสล้มเหลว'; if (!b || !mp) { log('⚔ ตายตอนล่า ' + h.name + ' → หนี แต่หาแมพที่ตายไม่เจอ → ฟาร์มปกติ'); return; }
    S.bad[mp] = Math.max(S.bad[mp] || 0, b.end - 3600000); (S.bossBad = S.bossBad || {})[mp] = { end: b.end, name: bossName(b), bk: b.boss, why }; try { bossMark(); } catch (e) { }
    S.huntFlee = { end: b.end, boss: b.boss, mp }; log('⚔ ตายตอนล่า ' + h.name + ' → หนีบอส · พักแมพ ' + (mapNameOf(mp) || mp) + ' อีก ' + mmss(b.end - Date.now()) + ' นาที'); };
  /* v1.48.102 สำรวจแมพหาบอส: บอสแบบ root ไม่มีจุดเกิดในข้อมูลเกม · เซิร์ฟเวอร์ส่งตัวบอสมาให้เฉพาะในระยะ ~1,400 px → ถ้ายังไม่รู้ตำแหน่ง เดินวนไปตามจุดตารางห่างกัน 1,400 px (เรียงจากใกล้สุด) จนเห็นบอส แล้วเดินเข้าไปสู้ตามเดิม */
  const scoutPts = (g, skipNear) => { const w = g.world, P = g.player, step = 1400, pts = [], okp = (x, y) => x >= 100 && y >= 100 && x <= w.W - 100 && y <= w.H - 100 && (typeof w.fits !== 'function' || w.fits(x, y, 24));
    for (let x = step / 2; x < w.W + step / 2; x += step) for (let y = step / 2; y < w.H + step / 2; y += step) { const cx = Math.min(x, w.W - 200), cy = Math.min(y, w.H - 200); let pt = okp(cx, cy) ? [cx, cy] : null;
      for (const r of [200, 400, 600]) { if (pt) break; for (let a = 0; a < 8; a++) { const px = cx + Math.cos(a * Math.PI / 4) * r, py = cy + Math.sin(a * Math.PI / 4) * r; if (okp(px, py)) { pt = [px, py]; break; } } }
      if (pt && !(skipNear && Math.hypot(pt[0] - P.x, pt[1] - P.y) < 700)) pts.push(pt); }
    const out = []; let cx = P.x, cy = P.y; while (pts.length) { let bi = 0, bd = 1e18; pts.forEach((q, i) => { const d = Math.hypot(q[0] - cx, q[1] - cy); if (d < bd) { bd = d; bi = i; } }); const q = pts.splice(bi, 1)[0]; out.push(q); cx = q[0]; cy = q[1]; } return out; };
  const huntScout = (g, h) => { const P = g.player, mp = gameMap(), now = Date.now(); S.huntSkip = S.huntSkip || {};
    if (!h.wp || h.wmap !== mp) { h.wp = scoutPts(g, true); h.wmap = mp; h.sweeps = 0; h.scout = true; h.t0 = now; h.wgo = null; log('🔎 ' + h.name + ': ไม่รู้ตำแหน่ง → เดินสำรวจแมพ ' + h.wp.length + ' จุด'); }
    h.scout = true;
    while (h.wp.length && Math.hypot(h.wp[0][0] - P.x, h.wp[0][1] - P.y) < 350) { h.wp.shift(); h.wgo = null; }
    if (!h.wp.length) { if (h.sweeps >= 1) { S.huntSkip[h.key] = 1; huntEnd('สำรวจทั้งแมพ 2 รอบแล้วไม่เจอ ' + h.name + ' → เลิกล่าตัวนี้ (ฟาร์มต่อ)'); return ''; } h.sweeps = 1; h.wp = scoutPts(g, false); h.wgo = null; log('🔎 สำรวจรอบแรกไม่เจอ ' + h.name + ' → ลองอีกรอบ'); if (!h.wp.length) { S.huntSkip[h.key] = 1; huntEnd('หาจุดสำรวจไม่ได้ → เลิกล่า'); return ''; } }
    const q = h.wp[0]; if (h.wgo !== q) { h.wgo = q; h.wt = now; h.lastGo = 0; }
    if (now - h.wt > 50000) { log('🔎 เดินไปจุด ' + Math.round(q[0]) + ',' + Math.round(q[1]) + ' ไม่ถึงใน 50 วิ → ข้ามจุดนี้'); h.wp.shift(); h.wgo = null; return 'walk'; }
    if (h.lastGo === 0 || (!NC.Travel.on && now - h.lastGo > 2500)) { h.lastGo = now; NC.Travel.go(g, { map: mp, x: q[0], y: q[1], r: 200, name: 'ล่าบอส' }); }
    S.status = '🔎 สำรวจหา ' + h.name + ' · เหลือ ' + h.wp.length + ' จุด'; return 'walk'; };
  const huntStep = () => { try {
      const b = bossHere(), g = GM(); if (!g || !NC.Travel || typeof NC.Travel.go !== 'function') return '';
      if (!b) { if (S.huntB) huntEnd('บอสหมดเวลา/ล้มแล้ว → ฟาร์มต่อ'); return ''; }
      const key = b.boss + '|' + b.end; S.huntSkip = S.huntSkip || {}; if (S.huntSkip[key]) return '';
      const hl = +cfg.bossHuntLv || 0, hm = +cfg.bossHuntMin || 0, bl = +b.lv || 0, why = hl > 0 && bl > hl ? 'เลเวลบอส ' + bl + ' เกินที่ตั้งไว้ ' + hl : hm > 0 && bl > 0 && bl < hm ? 'เลเวลบอส ' + bl + ' ต่ำกว่าที่ตั้งไว้ ' + hm : '';
      if (why) { if (S.huntNoLog !== key) { S.huntNoLog = key; log('⚔ ' + bossName(b) + ' อยู่ในแมพนี้ แต่ไม่คุ้มสู้ (' + why + ') → ไม่ล่า'); } if (S.huntB) huntEnd(''); return ''; }
      const A = bossPos().find(r => r.x != null && r.y != null), Lq = A ? null : bossLast(b), gOff = !!(S.huntB && S.huntB.key === key && S.huntB.noGuess), H = A || Lq || gOff ? null : bossHome(b, gameMap());
      let T = A ? { x: A.x, y: A.y } : gOff ? null : Lq ? { x: Lq.x, y: Lq.y } : H;   // เห็นตัวจริง > ตำแหน่งที่เห็นล่าสุด > จุดเกิดจากข้อมูลแมพ > (ไม่มี = สำรวจแมพ)
      let h = S.huntB; if (!h || h.key !== key) h = S.huntB = { key, t0: Date.now(), d0: S.runDeaths || 0, lastGo: 0, close: false, name: bossName(b), b };
      if ((S.runDeaths || 0) > h.d0) { S.huntSkip[key] = 1; huntEnd('ตายระหว่างล่า ' + h.name + ' → เลิกล่าตัวนี้ทั้งรอบ'); return ''; }
      if (Date.now() - h.t0 > (h.scout ? 9 * 60000 : HUNT_WALK_MS) && !h.close) { S.huntSkip[key] = 1; huntEnd('เดินไป ' + h.name + ' เกิน 6 นาทีไม่ถึง → เลิกล่าตัวนี้ทั้งรอบ'); return ''; }
      const P = g.player;
      if (!A && T && Math.hypot(T.x - P.x, T.y - P.y) <= 600) { if (!h.nearAt) h.nearAt = Date.now(); } else h.nearAt = 0;   // อยู่ใกล้จุดที่คาดไว้แต่ไม่เห็นบอส (เซิร์ฟเวอร์ส่งบอสให้เห็นในระยะ ~1,400 px) นานแค่ไหน
      if (!A && T && cfg.huntScout !== false && h.nearAt && Date.now() - h.nearAt > 6000) { h.noGuess = true; h.nearAt = 0; T = null; log('🔎 ไปถึงจุดที่คาดไว้แล้ว 6 วิไม่เจอ ' + h.name + ' → เดินสำรวจแมพ'); }
      if (!T) { if (cfg.huntScout === false || !g.world || !(g.world.W > 0)) { if (S.huntNoLog !== key + 'p') { S.huntNoLog = key + 'p'; log('⚔ ' + bossName(b) + ': ไม่รู้ตำแหน่งบอสในแมพนี้ (ไม่มีข้อมูลจุดเกิด) → ฟาร์มต่อ'); } return ''; } return huntScout(g, h); }
      if (A) h.noGuess = false;
      if (A && h.scout) { h.scout = false; h.t0 = Date.now(); h.lastGo = 0; h.close = false; log('🔎 เจอ ' + h.name + ' แล้ว (' + Math.round(A.x) + ',' + Math.round(A.y) + ') → เดินเข้าไปสู้'); }
      const dist = Math.hypot(T.x - P.x, T.y - P.y), NEAR = A ? 260 : 450;
      if (dist <= NEAR) { if (!h.close) { h.close = true; log('⚔ ถึงระยะ ' + h.name + ' แล้ว (ห่าง ' + Math.round(dist) + ' px) → ให้ออโต้สู้'); } if (NC.Travel.on && NC.Travel.target && NC.Travel.target.name === 'ล่าบอส') NC.Travel.stop('bot');
        if (NC.Auto && NC.Auto.on === false && Date.now() - (S.huntZ || 0) > 2500) { S.huntZ = Date.now(); try { keyZ(); } catch (e) { } }   // ถึงแล้วกด Z เปิดออโต้ทันที (ไม่รอรอบ tick 2 วิ + ขั้นตอน ensureAuto)
        return ''; }
      if (h.close && dist <= NEAR * 2.2) return '';   // กำลังสู้ บอสขยับออกนิดหน่อย ไม่ต้องหยุดออโต้มาเดินใหม่
      h.close = false;
      if (!NC.Travel.on || Date.now() - h.lastGo > 2500) { h.lastGo = Date.now(); if (!h.logged) { h.logged = 1; log('⚔ ล่าบอส: เดินไปหา ' + h.name + (A ? ' (เห็นตัวแล้ว' : ' (จุดเกิด') + ' ' + Math.round(T.x) + ',' + Math.round(T.y) + ' · ห่าง ' + Math.round(dist) + ' px)'); }
        NC.Travel.go(g, { map: gameMap(), x: T.x, y: T.y, r: NEAR * 0.55, name: 'ล่าบอส' }); }
      S.status = '⚔ ล่า ' + h.name + ' · ห่าง ' + Math.round(dist) + ' px'; return 'walk';
    } catch (e) { return ''; } };
  setInterval(() => { try { if (cfg.bossMode === 'hunt' && S.huntB && !S.deadFlag && !inCampHud() && !readState().dead) huntStep(); } catch (e) { } }, 300);   // ตัวเช็กเร็ว: ระหว่างเดินไปบอส ถึงระยะเมื่อไหร่ก็หยุดเดิน+เปิดออโต้ทันที ไม่รอ tick 2 วิ
  const tick = async () => {
    try { syncChar(); } catch (e) {}
    if (!S.running || S.busy) return;
    S.busy = true;
    try {
      const s = readState();
      if (s.w == null && !s.dead) { S.status = 'ยังไม่เข้าเกม'; if (!S.waitSince) S.waitSince = Date.now(); return; }
      S.waitSince = 0;
      if (!s.dead) { S.deadFlag = false; S.preDead = false; }
      { const gm = gameMap(); if (!s.dead) { if (s.auto && gm && gm === cfg.farmMap) { if (S.onMap !== gm) { S.onMap = gm; S.onSince = Date.now(); } } else S.onMap = ''; } }   // จับเวลาฟาร์มจริงในแมพนี้
      if (s.dead && !cfg.respawn) { S.status = 'ตาย (ปิดกลับค่ายอัตโนมัติ)'; return; }
      if (s.dead) {
        const now = Date.now(), dM = Math.max(1, +cfg.dangerMin || 15), dN = Math.max(1, +cfg.dangerN || 3); S.deaths = S.deaths.filter(t => now - t < 60 * 60000);
        if (!S.deadFlag && S.preDead) { S.deadFlag = true; S.preDead = false; log('ตายอยู่ตอนกดเริ่ม → กลับค่าย (ไม่นับเป็นการตายรอบนี้)'); }
        else if (!S.deadFlag) { S.deadFlag = true; S.deaths.push(now); S.deathG = S.st && S.st.gAlive != null ? S.st.gAlive : null; S.runDeaths = (S.runDeaths || 0) + 1; try { huntDied(); } catch (e) { } log('ตาย! (' + S.deaths.length + ' ครั้งใน 1 ชม.)'); if (AM() && cfg.farmMap) { noteDeath(gameMap() || cfg.farmMap); if (isBad(cfg.farmMap)) S.lastMapCheck = 1; } }   // นับครั้งเดียวต่อการตาย 1 ครั้ง
        fire(btn(document, /กลับค่าย/)); await waitFor(() => !readState().dead, 6000, 100); if (!readState().dead) S.deadFlag = false; /* v1.48.187: ฟื้นแล้ว = ตายครั้งต่อไปต้องนับใหม่ (เดิมธงค้างเมื่อตายซ้ำระหว่างวงจรค่าย/เดิน → ไม่นับ วนตายไม่หยุด) */ await sleep(500); await noteDeathLoss();
        const recent = S.deaths.filter(t => now - t < dM * 60000).length;
        let huntOut = false; if (cfg.hunt && recent >= dN) { endHunt('ตาย ' + recent + ' ครั้งใน ' + dM + ' นาที'); S.deaths = []; huntOut = true; }   // ตายในแมพฟาร์มดรอป: ไม่บล็อกแมพ ไม่หยุดบอท แค่เลิกฟาร์มดรอปแล้วกลับแมพเดิม (ล้างตัวนับตาย ไม่ให้ไปนับรวมกับแมพเดิม)
        const stopWhy = huntOut ? '' : !AM() && recent >= dN ? 'ตาย ' + recent + ' ครั้งใน ' + dM + ' นาที (ปิดย้ายแมพเองอยู่ เลยเลี่ยงแมพไม่ได้)' : S.deaths.length >= 10 ? 'ตาย ' + S.deaths.length + ' ครั้งใน 1 ชม. แม้เปลี่ยนแมพแล้ว (กันพัง)' : '';
        if (stopWhy) { S.running = false; S.lastRun = Date.now() - (S.runAt || Date.now()); S.status = 'หยุด: ตายซ้ำ'; log('⛔ หยุดบอท: ' + stopWhy); document.title = '⚠ ตายซ้ำ - NightCamp'; return; }
        await campCycle('ตาย'); return;
      }
      if (cfg.bossBack && cfg.bossBack.map && !AM() && !s.dead && Date.now() - (S.bossBackAt || 0) > 10000) {   // 👑 กลับแมพเดิมหลังบอสหมดเวลา (เลือกแมพเอง + ไปแมพสำรอง)
        S.bossBackAt = Date.now(); const bb = cfg.bossBack, still = bossBackStill(bb);
        if (!still) { cfg.farmMap = bb.map; cfg.farmName = bb.name || bb.map; cfg.bossBack = null; save(); log('👑 บอสหมดเวลาแล้ว → กลับไปฟาร์ม ' + cfg.farmName);
          if (!inCampHud() && gameMap() !== cfg.farmMap) { S.status = 'กลับแมพฟาร์มเดิม'; if (await goFarm(cfg.farmMap)) await ensureAuto(); return; } } }
      if (S.huntFlee && (cfg.bossMode !== 'hunt' || !bossHere())) S.huntFlee = null;   // v1.48.65: ตายตอนล่า → หนี: บอสหมดเวลา/เราออกจากแมพนั้นแล้ว = จบ
      if ((cfg.bossMode === 'flee' || (cfg.bossMode === 'hunt' && S.huntFlee)) && !s.dead && !inCampHud()) {   // 👑 บอสเกิดในแมพที่ฟาร์ม + เข้าเงื่อนไขหนี → พักแมพนี้ถึงบอสหมดเวลา แล้วย้ายแมพ/กลับค่าย
        const bh = (S.huntFlee ? bossHere() : bossSeen()) || (S.huntFlee ? null : (bossAlive() || bossBarOnly())), bw = bh && (S.huntFlee ? 'ตายเพราะล่าบอสล้มเหลว' : (cfg.bossFleeIf === 'spawn' || bossBar()) && bossFleeWhy(bh));   // v1.48.44: ต้องเห็นแถบ HP บอสในเกมก่อน (บอสอยู่ตรงนี้จริง) ถึงจะนับว่าเข้าเงื่อนไขหนี
        if (bw && Date.now() - (S.bossFleeAt || 0) > 30000) { S.bossFleeAt = Date.now(); const mp = gameMap(); S.bad[mp] = Math.max(S.bad[mp] || 0, bh.end - 3600000); (S.bossBad = S.bossBad || {})[mp] = { end: bh.end, name: bossName(bh), bk: bh.boss, why: bw }; bossMark();
          log('👑 เจอ ' + bossName(bh) + ' ในแมพนี้ (' + (mapNameOf(mp) || mp) + ') → หนี (' + bw + ') · พักแมพนี้อีก ' + mmss(bh.end - Date.now()) + ' นาที' + (() => { const st = +bh.start; return st > 1e12 && st < Date.now() + 5000 ? ' · บอสเกิดมาแล้ว ' + Math.max(0, Math.round((Date.now() - st) / 1000)) + ' วิ' + (BOSS.at ? ' · ดึงรายการล่าสุด ' + Math.round((Date.now() - BOSS.at) / 1000) + ' วิก่อน' : '') : ''; })()); S.status = '👑 หนีบอส'; ui();
          if (AM()) { S.fleeWarpOnly = !!cfg.fleeWarpOnly; try { await mapSwitch(); } catch (er) { if (er && er.message === 'STOP') throw er; log('หนีบอส: ผิดพลาด ' + (er && er.message)); } finally { S.fleeWarpOnly = false; } return; }
          if (cfg.bossManual === 'auto') {   // เลือกแมพเอง + ตั้ง "ย้ายไปแมพที่แนะนำอัตโนมัติ": ใช้ตัวเลือกแมพอัตโนมัติ (แมพนี้ถูกพักแล้ว) · บอสหมดแล้วกลับแมพเดิม
            const prevMap = cfg.farmMap, prevName = cfg.farmName, bb = cfg.bossBack;
            S.fleeWarpOnly = !!cfg.fleeWarpOnly; try { await mapSwitch(); } catch (er) { if (er && er.message === 'STOP') throw er; log('หนีบอส: ย้ายไปแมพแนะนำผิดพลาด ' + (er && er.message)); } finally { S.fleeWarpOnly = false; }
            if (readState().dead) return;
            if (cfg.farmMap && cfg.farmMap !== prevMap) { cfg.bossBack = { map: (bb && bb.map) || prevMap, name: (bb && bb.name) || prevName, until: Math.max((bb && bb.until) || 0, bh.end), bk: (bb && bb.bk) || bh.boss, fb: (bb && bb.fb) || bh.fallback ? 1 : 0 }; save(); log('👑 หนีไปแมพที่แนะนำ ' + (cfg.farmName || cfg.farmMap) + ' สำเร็จ · บอสหมดแล้วกลับ ' + (cfg.bossBack.name || cfg.bossBack.map)); return; }
            if (!cfg.farmMap && prevMap) { cfg.farmMap = prevMap; cfg.farmName = prevName; save(); }   // ตัวเลือกแมพอัตโนมัติอาจล้างแมพฟาร์ม (แมพเดิมถูกพัก) → คืนค่า
            log('👑 ไม่มีแมพแนะนำที่ไปได้ → กลับค่ายรอ'); }
          if (cfg.bossManual === 'alt') {   // เลือกแมพเอง + ตั้ง "ไปแมพสำรอง": ไปแมพแรกในรายการที่ใช้ได้ · บอสหมดแล้วค่อยกลับแมพเดิม
            const C0 = rankCtx(), why0 = id => id === mp ? 'แมพเดียวกัน' : isBad(id) ? 'พักอยู่/มีบอส/เพิ่งตาย' : (!C0.lvOk(mapLvRange(id)) || !C0.mineOk(id)) ? 'ไม่ปลอดภัยสำหรับเลเวลตอนนี้' : '';
            let went = false;
            for (const id of (cfg.bossAlt || [])) { const w0 = why0(id), fn = mapNameOf(id) || id;
              if (w0) { log('👑 แมพสำรอง ' + fn + ' ข้าม (' + w0 + ')'); continue; }
              S.status = '👑 หนีไป ' + fn; ui(); const prevMap = cfg.farmMap, prevName = cfg.farmName;
              let ok = await warp(id); if (!ok && cfg.walkMaps && !readState().dead) { const r = await travel(id); if (r === 'dead') return; ok = r === true; }
              if (readState().dead) return;
              if (ok) { const bb = cfg.bossBack; cfg.bossBack = { map: (bb && bb.map) || prevMap, name: (bb && bb.name) || prevName, until: Math.max((bb && bb.until) || 0, bh.end), bk: (bb && bb.bk) || bh.boss, fb: (bb && bb.fb) || bh.fallback ? 1 : 0 }; cfg.farmMap = id; cfg.farmName = fn; save(); await autoCfg(true); await ensureAuto(); log('👑 หนีไปแมพสำรอง ' + fn + ' สำเร็จ · บอสหมดแล้วกลับ ' + (cfg.bossBack.name || cfg.bossBack.map)); went = true; break; }
              log('👑 ไป ' + fn + ' ไม่สำเร็จ → ลองแมพสำรองถัดไป'); }
            if (went) return;
            log('👑 ไม่มีแมพสำรองที่ใช้ได้ → กลับค่ายรอ'); }
          S.bossHold = bh.end; await campCycle('หนีบอส');
          if (cfg.bossManual === 'stop' && S.running) stopInCamp('หนีบอส', 'หนีบอส ' + bossName(bh) + ' · หยุดบอทตามที่ตั้งไว้', '👑 หนีบอส - NightCamp');
          return; } }
      if (cfg.bossMode === 'hunt' && !s.dead && !inCampHud()) { if (huntStep() === 'walk') { ui(); return; } } else if (S.huntB) huntEnd('');   // v1.48.62: โหมดล่าบอส · เดินอยู่ = ข้ามส่วนที่เหลือของรอบ (ไม่ให้เปิดออโต้กลับมาตัดการเดิน)
      if (cfg.plan && (cfg.skillLearn || cfg.skillBar || cfg.autoPromote || cfg.statLearn) && !s.dead && Date.now() - (S.planTick || 0) > 5000) { S.planTick = Date.now(); try { applyPlan(); } catch (e) {} }   // ตามแผนบิลด์ตลอด (คำสั่งเกม ไม่ขัดการฟาร์ม)
      { const p = GM() && GM().player, J = p && JOBS()[p.job]; if (p && J && J.maxJob && p.jobLv >= J.maxJob && S.promoLv !== p.job) { S.promoLv = p.job; const nj = planChain(cfg.plan)[myChain().length]; log('⭐ Job ' + jobName(p.job) + ' เต็มแล้ว' + (nj ? ' → ไปเลื่อนขั้นเป็น ' + jobName(nj) + ' ตามแผน' : '')); } }
      if (!s.dead && Date.now() - (S.huntT || 0) > 10000) { S.huntT = Date.now(); huntCheck(); }
      if (S.huntEnded && !s.dead) { S.huntEnded = false; if (AM()) { await mapSwitch(); return; } if (cfg.farmMap && gameMap() !== cfg.farmMap) { S.status = 'กลับแมพฟาร์มเดิม'; await goFarm(cfg.farmMap); return; } }
      if (AM() && !s.dead) { const lv = heroLv(); if (S.lastLv && lv > S.lastLv) { S.lastLv = lv; log('เลเวลอัพเป็น ' + lv + ' → ตรวจแมพใหม่'); await mapSwitch('lv'); return; } if (lv) S.lastLv = lv; }   // ตรวจแมพ: ทุกรอบกลับค่าย + ตอนเลเวลอัพ
      const wp = s.wMax ? s.w / s.wMax * 100 : 0;
      let why = retWhy(s);
      if (!why && durNow() == null && Date.now() - S.lastDur > 10 * 60000) { const r = await readDur(); await closeAll(); if (r && r.d < cfg.repairBelow && !(S.rpBlockUntil > Date.now())) why = 'ความทน ' + r.d + '%'; }
      if (why && Date.now() - (S.retFail || 0) < 10000) { S.status = 'รอลองกลับค่ายใหม่ (หน่วง 10 วิ)'; why = ''; }   // วาร์ปกลับค่ายไม่สำเร็จ → รอ 10 วิก่อนลองใหม่ ไม่รัวทุก 2 วิ
      if (why) {
        const wasW = /^น้ำหนัก/.test(why);
        const okR = await campCycle(why); if (okR === false && S.running) S.retFail = Date.now();
        if (why === 'วางขายตลาด' && S.mkNow) { S.mkNow = 0; log('⚖️ วางขายไม่สำเร็จรอบนี้ (ไปไม่ถึงลุงโกโก้) → กดใหม่อีกครั้ง'); }
        if (why === 'คัดกรองของในคลัง' && S.reviewNow) { S.reviewNow = 0; log('🔄 คัดกรองไม่สำเร็จรอบนี้ (เปิดร้าน/เดินไม่ถึงลุงโกโก้) → กดใหม่อีกครั้ง'); }   // กันวนกลับค่ายซ้ำ
        if (!S.running) return;   // ด่านตรวจในค่ายหยุดบอทไปแล้ว
        if (wasW) { const s2 = readState(), w2 = s2.wMax ? s2.w / s2.wMax * 100 : null;
          if (w2 != null && w2 >= 85) { S.running = false; S.lastRun = Date.now() - (S.runAt || Date.now()); S.abort = true; S.status = 'หยุด: กระเป๋าเกือบเต็ม'; document.title = '⚠ กระเป๋าเต็ม - NightCamp'; log('⛔ ขายแล้วน้ำหนักยัง ' + Math.round(w2) + '% (ใกล้ 90% ที่เกมห้ามฟาร์ม) → หยุดบอท · ของที่เหลือขายด้วยปุ่ม "ขายวัสดุทั้งหมด" ไม่ได้ (เช่น การ์ดมอน หินออฟ หินขัดเกรด รูน อุปกรณ์ที่ไม่ได้ขาย) ช่วยเคลียร์กระเป๋าหรือฝากคลังเอง'); }
          else if (w2 != null && w2 >= cfg.weightPct) { S.wStuck = cfg.weightPct; log('⚠ ขายแล้วน้ำหนักยัง ' + Math.round(w2) + '% (ของที่ขายไม่ได้) → พักการกลับค่ายเพราะน้ำหนักไว้ก่อน จนน้ำหนักถึง 85% จะกลับไปขายอีกครั้ง'); } }
        return;
      }
      if (s.auto) S.campSince = 0;
      // อยู่ค่าย (ไม่ว่าจะวาร์ปมาเองหรือบอทพามา) = ห้ามกดออโต้ ทำวงจรค่ายตามลำดับ (ต้มยา → ซ่อม → ขาย) แล้วไปแมพฟาร์มเท่านั้น
      if (inCampHud()) {
        if (S.bossHold > Date.now() && !AM()) { S.status = '👑 หนีบอส · รอบอสหมดเวลา ' + mmss(S.bossHold - Date.now()); return; }
        if (!cfg.farmMap && !AM()) { S.status = 'อยู่ค่าย (ยังไม่ได้เลือกแมพฟาร์ม)'; return; }
        if (!cfg.farmMap && Date.now() - (S.lastMapCheck || 0) < 60000) { S.status = 'อยู่ค่าย (ยังหาแมพที่ไปได้ไม่เจอ)'; return; }   // กันวนถี่: ลองใหม่ทุก 1 นาที
        if (Date.now() - (S.campFail || 0) < 10000) { S.status = 'อยู่ค่าย: รอลองไปฟาร์มใหม่'; return; }
        const okc = await campCycle('อยู่ค่าย'); if (!okc) S.campFail = Date.now(); return;
      }
      await autoCfg(false);
      if (cfg.farmMap && !s.auto && Date.now() - (S.huntZ || 0) > 2500) {
        S.status = 'เปิดออโต้ใหม่'; await ensureAuto();
      }
      S.status = 'กำลังฟาร์ม';
    } catch (e) { if (!(e && e.message === 'STOP')) log('ผิดพลาด: ' + (e && e.message)); }
    finally { S.busy = false; ui(); }
  };
  setInterval(tick, 2000);
  // ตัวเช็กว่าบอทหนักขึ้นเรื่อยๆ ไหม: ล็อกขนาดข้อมูลที่เก็บไว้ ครั้งแรกหลังเริ่ม 2 นาที แล้วทุก 30 นาที (ถ้ารันนานแล้วตัวเลขไม่ขึ้นเรื่อยๆ = ไม่รั่ว)
  { const memLog = () => { try { if (!S.running) return; const pm = performance && performance.memory, heap = pm ? Math.round(pm.usedJSHeapSize / 1048576) + ' MB' : '-';
      log('🧮 ขนาดข้อมูล: ฮิตวัด ' + MS.hits.length + ' · มอน ' + MS.mons.size + ' · log ' + S.log.length + ' · ตาย ' + (S.deaths || []).length + ' · หน้าเว็บ ' + document.getElementsByTagName('*').length + ' โหนด · หน่วยความจำ JS ' + heap); } catch (e) {} };
    setTimeout(memLog, 120000); setInterval(memLog, 1800000); }


  // ---------- สถิติ: เงิน / EXP ต่อชั่วโมง ----------
  const parseXp = () => {
    try { const g = GM(), p = g && g.player; if (p && p.lv && p.xp != null && NC.xpNext) {   // จากข้อมูลตัวละครตรงๆ
      const self = (NC.Online && NC.Online.getState ? (NC.Online.getState().lastSnapshot || {}).self : null) || {};
      const xn = +NC.xpNext(p.lv) || +self.xpNext, jn = +p.jobXpNext || +self.jobXpNext;
      if (xn > 0) { const ep = Math.min(100, p.xp / xn * 100), jp = jn > 0 && p.jobXp != null ? Math.min(100, p.jobXp / jn * 100) : 0; return { e: p.lv * 100 + ep, j: (+p.jobLv || 0) * 100 + jp, ep: +ep.toFixed(2), jp: +jp.toFixed(2) }; }
    } } catch (e) {}
    const t = body();
    const l = t.match(/Lv\s*(\d+)\s*\|\s*Job Lv\s*(\d+)/), hx = t.match(/EXP\s*([\d.]+)\s*%\s*·\s*Job\s*([\d.]+)\s*%/), e = hx && [0, hx[1]], j = hx && [0, hx[2]];   // แถบล่าง "EXP 94.17% · Job 48.25%" (กันไปจับ EXP% ของรายการแมพแนะนำ)
    if (!l || !e || !j) return null;
    return { e: +l[1] * 100 + parseFloat(e[1]), j: +l[2] * 100 + parseFloat(j[1]), ep: parseFloat(e[1]), jp: parseFloat(j[1]) };
  };
  const curVals = () => { const s = readState(), x = parseXp(); return (s.gold != null && x) ? { g: s.gold, e: x.e, j: x.j, ep: x.ep, jp: x.jp } : null; };
  const stReset = () => {
    const v = curVals();
    S.st = { run: 0, last: Date.now(), g0: v ? v.g : null, e0: v ? v.e : null, j0: v ? v.j : null, off: { g: 0, e: 0, j: 0 }, spent: 0, samples: [], now: null, stop: null };
    S.sold = 0;
  };
  const stSample = () => {
    const st = S.st; if (!st) return; const now = Date.now();
    if (S.running) st.run += now - st.last; st.last = now;
    if (!S.running) return;
    const v = curVals(); if (!v) return;
    { const tl = S.sellTail; if (tl) { if (Date.now() > tl.until) S.sellTail = null; else if (v.g > tl.g) { S.sold += v.g - tl.g; log('ขายของ (เงินเข้าช้า) +' + (v.g - tl.g).toLocaleString()); tl.g = v.g; } else if (v.g < tl.g) tl.g = v.g; } }   // เงินขายที่เซิร์ฟส่งมาช้า · เงินลด (ซื้อยา) = ขยับฐานลง
    if (st.g0 == null) { st.g0 = v.g; st.e0 = v.e; st.j0 = v.j; }
    { let dd = false; try { const pp = GM() && GM().player; dd = !!(pp && pp.dead > 0); } catch (e) { } if (!dd) st.gAlive = v.g - st.off.g; }   // เงินล่าสุดตอนยังไม่ตาย (ไว้วัดเงินที่เสียตอนตาย)
    st.now = { g: v.g - st.off.g, e: v.e - st.off.e, j: v.j - st.off.j, ep: v.ep, jp: v.jp };
    st.samples.push({ run: st.run, g: st.now.g, e: st.now.e, j: st.now.j });
    while (st.samples.length > 1 && st.samples[0].run < st.run - 35 * 60000) st.samples.shift();
  };
  setInterval(stSample, 2000);
  const noteDeathLoss = async () => { const g0 = S.deathG; S.deathG = null; const st = S.st; if (g0 == null || !st) return;   // เงินที่เสียตอนตาย (เกมหัก ~1% ของที่พก) = เงินก่อนตาย − เงินหลังกลับค่าย · นับเมื่อลดลงอยู่ในช่วง 0.3–3% เท่านั้น (กันของอื่นปน)
    try { await waitFor(() => { const v = curVals(); return !!v && v.g - st.off.g < g0; }, 3000, 150); const v = curVals(); if (!v) return; const loss = g0 - (v.g - st.off.g);
      if (loss >= g0 * 0.003 && loss <= g0 * 0.03) { st.death = (st.death || 0) + loss; st.deathN = (st.deathN || 0) + 1; log('💀 เสียเงินตอนตาย -' + loss.toLocaleString() + ' (' + (loss / g0 * 100).toFixed(1) + '% ของที่พก)'); } } catch (e) { } };
  // SP ระหว่างฟาร์ม: สัดส่วนเวลาที่ SP > 80% (ใช้คิดโบนัสร่ายอัตโนมัติแบบนิ่ง) · เก็บราว 20 นาทีล่าสุด
  setInterval(() => { try { const g = GM(), p = g && g.player; if (!S.running || !p || !(p.maxSp > 0) || !cfg.farmMap || gameMap() !== cfg.farmMap || p.dead > 0) return;
    const h = S.spHi || (S.spHi = { n: 0, hi: 0 }); h.n++; if (p.sp > p.maxSp * 0.8) h.hi++; if (h.n > 600) { h.n /= 2; h.hi /= 2; } } catch (e) { } }, 2000);
  const stRate = winMs => {
    const st = S.st; if (!st || !st.now || st.g0 == null) return null;
    let b;
    if (winMs) { const lim = st.run - winMs; b = st.samples.find(x => x.run >= lim); if (!b || st.run - b.run < 120000) return null; }
    else b = { run: 0, g: st.g0, e: st.e0, j: st.j0 };
    const dt = st.run - b.run; if (dt < 60000) return null; const k = 3600000 / dt;
    return { g: (st.now.g - b.g) * k, e: (st.now.e - b.e) * k, j: (st.now.j - b.j) * k };
  };
  const spend = async f => { const g0 = readState().gold; const rv = await f(); const g1 = readState().gold; if (S.st && g0 != null && g1 != null && g1 < g0) S.st.spent += g0 - g1; return rv; };

  // ---------- 🌐 ป้าย IP ที่หัวแผง (v1.48.192 · แสดงผลอย่างเดียว) ----------
  // ถามจากเว็บเกมก่อน (/cdn-cgi/trace) · ไม่มี → ให้ bg.js ถาม ipify · เช็กตอนเปิดหน้า + ทุก 5 นาที + กดที่ป้าย · เปลี่ยน = ป้ายส้มจนกว่าจะกด + ลงล็อก
  const IPS = { ip: '', prev: '', busy: false, at: 0, src: '', noTrace: 0, wait: null }, IP_KEY = 'ncbot_ip_v1';
  const ipOk = v => { v = String(v || '').trim(); return /^(\d{1,3}\.){3}\d{1,3}$/.test(v) || (/^[0-9a-f:.]{3,45}$/i.test(v) && v.includes(':')) ? v : ''; };
  try { IPS.last = ipOk(localStorage.getItem(IP_KEY)); } catch (e) { IPS.last = ''; }
  const ipTrace = async () => { if (IPS.noTrace >= 2) return ''; try { const r = await fetch('/cdn-cgi/trace', { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(8000) }); const m = r.ok && (await r.text()).match(/^ip=(\S+)$/m), v = m ? ipOk(m[1]) : ''; IPS.noTrace = v ? 0 : IPS.noTrace + 1; return v; } catch (e) { return ''; } };
  const ipExt = () => new Promise(res => { const done = v => { clearTimeout(to); IPS.wait = null; res(ipOk(v)); }, to = setTimeout(() => done(''), 10000); IPS.wait = done; bridgePost({ t: 'ip' }); });
  const ipCheck = async ack => { if (IPS.busy) return; IPS.busy = true; if (ack) IPS.prev = ''; ui();
    try { let v = await ipTrace(), src = 'เว็บเกม'; if (!v) { v = await ipExt(); src = 'ipify'; }
      IPS.at = Date.now(); IPS.src = v ? src : '';
      if (v) { if (IPS.last && IPS.last !== v) { IPS.prev = IPS.last; log('🌐 IP เปลี่ยน ' + IPS.last + ' → ' + v); } IPS.last = v; try { localStorage.setItem(IP_KEY, v); } catch (e) { } }
      IPS.ip = v; } finally { IPS.busy = false; ui(); } };
  const ipChip = () => { const c = IPS.ip && IPS.prev ? ['#3a2a12', '#d9a441', '#ffb84d'] : IPS.ip ? ['#1c2c4a', '#466eaa', '#8fc8ff'] : ['#232842', '#444c74', '#9aa3d1'];
    const tip = (IPS.ip ? 'IP ที่หน้าต่างนี้ใช้: ' + IPS.ip + ' (ถามจาก' + IPS.src + ')' : IPS.at ? 'เช็ก IP ไม่ได้' : 'กำลังเช็ก IP') + (IPS.prev ? ' · เปลี่ยนจาก ' + IPS.prev : '') + ' · กดเพื่อเช็กใหม่';
    return '<span data-a="ipchk" title="' + tip + '" style="display:inline-block;max-width:128px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle;margin-left:6px;padding:0 7px;border-radius:8px;border:1px solid ' + c[1] + ';background:' + c[0] + ';color:' + c[2] + ';font-size:13px;line-height:18px;font-weight:400;cursor:pointer">' + (IPS.ip ? 'IP ' + IPS.ip : IPS.busy || !IPS.at ? 'IP …' : 'IP ?') + '</span>'; };
  setTimeout(() => ipCheck(), 3000); setInterval(() => ipCheck(), 5 * 60000);
  // ---------- UI ----------
  const root = document.createElement('div');
  root.id = 'ncbot';
  root.style.cssText = 'position:fixed;left:8px;top:130px;max-height:calc(100vh - 16px);overflow-y:auto;z-index:99999;width:' + K.UI_W + 'px;font:' + K.UI_FONT + 'px/1.5 "Segoe UI",Tahoma,sans-serif;color:#e8eaf6;background:#14182bf5;border:1px solid #2c3354;border-radius:14px;padding:12px;user-select:none;box-shadow:0 6px 24px rgba(0,0,0,.45)';
  document.body.appendChild(root);
  const side = document.createElement('div');   // แผง DPS ด้านข้าง (ติดข้างแผงหลัก · ซ้ายก่อน ถ้าที่ไม่พอไปขวา)
  side.id = 'ncbot-side';
  side.style.cssText = 'position:fixed;display:none;z-index:99998;width:310px;max-height:calc(100vh - 16px);overflow-y:auto;font:' + K.UI_FONT + 'px/1.5 "Segoe UI",Tahoma,sans-serif;color:#e8eaf6;background:#14182bf5;border:1px solid #2c3354;border-radius:14px;padding:12px;user-select:none;box-shadow:0 6px 24px rgba(0,0,0,.45)';
  document.body.appendChild(side);
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel']) side.addEventListener(ev, e => e.stopPropagation());
  side.addEventListener('click', e => { if (e.target.closest('[data-a="dpsop"]')) { S.dpsOpen = false; ui(); } else if (e.target.closest('[data-a="rkfold"]')) { S.rkFold = !S.rkFold; ui(); try { sideUi(); } catch (x) {} } });
  const sOff = k => (cfg.sideOff && cfg.sideOff[k]) || { x: 0, y: 0 };   // ตำแหน่งที่ผู้ใช้ลากแผงข้างเอง = ระยะห่างจากตำแหน่งอัตโนมัติ (ลากแผงหลัก แผงข้างก็เลื่อนตามด้วย)
  const clampP = (x, y) => [Math.max(0, Math.min(innerWidth - 60, x)), Math.max(0, Math.min(innerHeight - 40, y))];
  const sidePos = () => { if (side.style.display === 'none') return; const r = root.getBoundingClientRect(), w = side.offsetWidth || 310; let x = r.left - w - 8; if (x < 0) x = Math.min(innerWidth - w - 4, r.right + 8); side._ax = Math.max(0, x); side._ay = Math.max(0, r.top); const o = sOff('s'), p = clampP(side._ax + o.x, side._ay + o.y); side.style.left = p[0] + 'px'; side.style.top = p[1] + 'px'; };
  const dside = document.createElement('div');   // แผงดรอปด้านข้าง (เหมือนแผง DPS · ถ้า DPS เปิดอยู่ด้วย วางฝั่งตรงข้าม)
  dside.id = 'ncbot-dside'; dside.style.cssText = side.style.cssText.replace('width:310px', 'width:560px'); document.body.appendChild(dside);
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel']) dside.addEventListener(ev, e => e.stopPropagation());
  dside.addEventListener('click', e => { if (e.target.closest('[data-a="dropbd"]')) { S.dropBd = false; ui(); return; } if (e.target.closest('[data-a="dropgear"]')) { cfg.dropGear = cfg.dropGear === false; save(); JK.t = 0; ui(); return; } if (e.target.closest('[data-a="dropmode"]')) { cfg.dropReal = !(cfg.dropReal === true); save(); DV.wsig = ''; ui(); return; } if (e.target.closest('[data-a="dropkclr"]')) { if (Date.now() - (S.ksArm || 0) < 3000) { S.ksArm = 0; if (DV.id) { delete KS[DV.id]; ksDirty = true; ksFlush(); } DV.wsig = ''; log('ล้างค่านับมอนของแมพ ' + (DV.id || '')); } else S.ksArm = Date.now(); ui(); setTimeout(() => { try { ui(); } catch (x) { } }, 3100); return; } if (e.target.closest('[data-a="dropmk"]')) mkRun();
    if (e.target.closest('[data-a="junkfold"]')) { cfg.junkOpen = cfg.junkOpen === false; save(); ui(); return; }
    if (e.target.closest('[data-a="junksort"]')) { cfg.junkSort = cfg.junkSort === 'h' ? 'p' : 'h'; save(); ui(); return; }
    if (e.target.closest('[data-a="junkrf"]')) { JK.t = 0; junkScan(); ui(); return; }
    { const g = e.target.closest('[data-a="junkgo"]'); if (g && g.dataset.m && !S.busy) { const id = g.dataset.m; cfg.farmMap = id; cfg.farmName = mapNameOf(id) || id; save(); S.autoPick = false; log('ตั้งแมพฟาร์ม = ' + cfg.farmName + ' (จากอันดับขยะแพงสุด)'); ui(); return; } } });
  const dsidePos = () => { if (dside.style.display === 'none') return; const r = root.getBoundingClientRect(), w = dside.offsetWidth || 560, sv = side.style.display !== 'none' && side._ax != null, sr = sv ? { left: side._ax, right: side._ax + (side.offsetWidth || 310) } : null;
    let x = (sr ? Math.min(r.left, sr.left) : r.left) - w - 8; if (x < 0) { x = (sr ? Math.max(r.right, sr.right) : r.right) + 8; if (x + w > innerWidth) x = Math.max(0, innerWidth - w - 4); } dside._ax = x; dside._ay = Math.max(0, r.top); const o = sOff('d'), p = clampP(x + o.x, dside._ay + o.y); dside.style.left = p[0] + 'px'; dside.style.top = p[1] + 'px'; };
  const lab = document.createElement('div');   // แผง Lab ด้านข้าง (เปิดได้ทีละแผงกับ DPS/ดรอป)
  lab.id = 'ncbot-lab'; lab.style.cssText = side.style.cssText; lab.style.width = '560px'; document.body.appendChild(lab);
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel']) lab.addEventListener(ev, e => e.stopPropagation());
  lab.addEventListener('click', e => { try { onClick(e); } catch (x) { } });
  const labPos = () => { if (lab.style.display === 'none') return; const r = root.getBoundingClientRect(), w = lab.offsetWidth || 560;
    let x = r.left - w - 8; if (x < 0) { x = r.right + 8; if (x + w > innerWidth) x = Math.max(0, innerWidth - w - 4); } lab._ax = x; lab._ay = Math.max(0, r.top); const o = sOff('l'), p = clampP(x + o.x, lab._ay + o.y); lab.style.left = p[0] + 'px'; lab.style.top = p[1] + 'px'; };
  const sp = document.createElement('div');   // แผงตั้งค่า (⚙) ด้านข้าง: เมนูหัวข้อซ้าย + เนื้อหาขวา (รายการหัวข้ออยู่ที่ SETS)
  sp.id = 'ncbot-set'; sp.style.cssText = side.style.cssText; sp.style.width = '640px'; document.body.appendChild(sp);
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel']) sp.addEventListener(ev, e => e.stopPropagation());
  sp.addEventListener('click', e => { try { onClick(e); } catch (x) { } });
  for (const ev of ['keydown', 'keyup', 'keypress']) sp.addEventListener(ev, e => { if (e.target.closest('input,select')) e.stopPropagation(); });
  const spPos = () => { if (sp.style.display === 'none') return; const r = root.getBoundingClientRect(), w = sp.offsetWidth || 640;
    let x = r.left - w - 8; if (x < 0) { x = r.right + 8; if (x + w > innerWidth) x = Math.max(0, innerWidth - w - 4); } sp._ax = x; sp._ay = Math.max(0, r.top); const o = sOff('p'), p = clampP(x + o.x, sp._ay + o.y); sp.style.left = p[0] + 'px'; sp.style.top = p[1] + 'px'; };
  const bp = document.createElement('div');   // แผงแมพที่ถูกพัก (🚫) ด้านข้าง
  bp.id = 'ncbot-blk'; bp.style.cssText = side.style.cssText; bp.style.width = '560px'; document.body.appendChild(bp);
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel']) bp.addEventListener(ev, e => e.stopPropagation());
  bp.addEventListener('click', e => { try { onClick(e); } catch (x) { } });
  const bpPos = () => { if (bp.style.display === 'none') return; const r = root.getBoundingClientRect(), w = bp.offsetWidth || 560;
    let x = r.left - w - 8; if (x < 0) { x = r.right + 8; if (x + w > innerWidth) x = Math.max(0, innerWidth - w - 4); } bp._ax = x; bp._ay = Math.max(0, r.top); const o = sOff('b'), p = clampP(x + o.x, bp._ay + o.y); bp.style.left = p[0] + 'px'; bp.style.top = p[1] + 'px'; };
  const posAll = () => { try { sidePos(); } catch (e) { } try { dsidePos(); } catch (e) { } try { labPos(); } catch (e) { } try { spPos(); } catch (e) { } try { bpPos(); } catch (e) { } };
  let sdrag = null;   // ลากแผงข้าง (DPS/ดรอป) จากแถบหัวของมันเอง · ดับเบิลคลิกแถบหัว = คืนที่ติดข้างแผงหลัก
  for (const [el, key] of [[side, 's'], [dside, 'd'], [lab, 'l'], [sp, 'p'], [bp, 'b']]) {
    el.addEventListener('mousedown', e => { if (e.button || !e.target.closest('[data-pdrag]') || e.target.closest('[data-a]')) return; e.preventDefault(); const o = sOff(key); sdrag = { el, key, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y }; });
    el.addEventListener('dblclick', e => { if (!e.target.closest('[data-pdrag]') || e.target.closest('[data-a]')) return; if (cfg.sideOff) delete cfg.sideOff[key]; save(); posAll(); });
  }
  document.addEventListener('mousemove', e => { if (!sdrag) return; cfg.sideOff = cfg.sideOff || {}; cfg.sideOff[sdrag.key] = { x: sdrag.ox + e.clientX - sdrag.sx, y: sdrag.oy + e.clientY - sdrag.sy }; posAll(); });
  document.addEventListener('mouseup', () => { if (!sdrag) return; const d = sdrag; sdrag = null; try { cfg.sideOff[d.key] = { x: (parseInt(d.el.style.left, 10) || 0) - d.el._ax, y: (parseInt(d.el.style.top, 10) || 0) - d.el._ay }; } catch (e) { } save(); });
  const dsideUi = () => { if (!S.dropBd || !root.isConnected) { dside.style.display = 'none'; dside._last = ''; return; } const h = dropSide(); if (h !== dside._last) { dside._last = h; const st0 = dside.scrollTop; dside.innerHTML = h; dside.scrollTop = st0; } dside.style.display = 'block'; dsidePos(); };
  const labUi = () => { if (!S.labOpen || !root.isConnected) { lab.style.display = 'none'; lab._last = ''; return; } const h = labSide(); if (h !== lab._last) { lab._last = h; const st0 = lab.scrollTop; lab.innerHTML = h; lab.scrollTop = st0; } lab.style.display = 'block'; labPos(); };
  const spUi = () => { if (!S.setOpen || !root.isConnected) { sp.style.display = 'none'; sp._last = ''; return; }
    const a = document.activeElement; if (a && sp.contains(a) && /INPUT|SELECT|TEXTAREA/.test(a.tagName) && sp.style.display !== 'none') { spPos(); return; }   // กำลังพิมพ์/เลือกอยู่ → ไม่วาดทับ
    const cur = SETS.find(x => x.id === S.setSec) || SETS[0];
    const rail = SETS.map(x => { const on = x === cur; return '<div data-a="setsec" data-sec="' + x.id + '" style="cursor:pointer;padding:7px 9px;margin-bottom:4px;border-radius:9px;font-size:15px;line-height:1.35;background:' + (on ? C.blue : C.box) + ';color:' + (on ? '#0b1030' : '#dfe4ff') + ';font-weight:' + (on ? 600 : 400) + '">' + x.ico + ' ' + x.nm + '</div>'; }).join('');
    const h = '<div data-pdrag="1" title="ลากเพื่อย้าย · ดับเบิลคลิกเพื่อคืนที่" style="display:flex;align-items:center;cursor:move;position:sticky;top:-12px;z-index:5;margin:-12px -12px 10px;padding:10px 12px;background:#14182b;border-radius:14px 14px 0 0;border-bottom:1px solid ' + C.line + '"><b style="font-size:16px">⚙ ตั้งค่า</b><span data-a="setop" title="ปิด" style="margin-left:auto;cursor:pointer;color:' + C.dim + ';font-size:18px;padding:0 4px">✕</span></div>' +
      '<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:none;width:158px;position:sticky;top:36px">' + rail + '</div><div style="flex:1;min-width:0">' + iso('ตั้งค่า ' + cur.nm, () => setBody(cur)) + '</div></div>';
    if (h !== sp._last) { const wasHid = sp.style.display === 'none' || !sp._last, keep = {}; sp.querySelectorAll('[data-keep]').forEach(x => { keep[x.dataset.keep] = x.scrollTop; });   // จำตำแหน่งเลื่อน: แผงเอง + กล่องเลื่อนข้างใน (เช่น Log) · เปิดกลับมาก็อยู่ที่เดิม
      const st0 = wasHid ? (S.spScroll || 0) : sp.scrollTop; sp._last = h; sp.style.display = 'block'; sp.innerHTML = h; sp.scrollTop = st0; sp.querySelectorAll('[data-keep]').forEach(x => { if (keep[x.dataset.keep] != null) x.scrollTop = keep[x.dataset.keep]; }); }
    sp.style.display = 'block'; spPos(); };
  sp.addEventListener('scroll', () => { if (sp.style.display !== 'none') S.spScroll = sp.scrollTop; });
  const blkUi = () => { if (!S.blkOpen || !root.isConnected) { bp.style.display = 'none'; bp._last = ''; return; } const h = blkSide() + rbTestH(); if (h !== bp._last) { bp._last = h; const st0 = bp.scrollTop; bp.innerHTML = h; bp.scrollTop = st0; } bp.style.display = 'block'; bpPos(); };
  const sideUi = () => { if (S.setBack && !S.dpsOpen && !S.labOpen && !S.dropBd && !S.blkOpen) { S.setBack = false; S.setOpen = true; }   // แผงอื่นปิดแล้ว → เปิดตั้งค่ากลับมาที่เดิม
    try { dsideUi(); } catch (e) { } try { labUi(); } catch (e) { } try { spUi(); } catch (e) { } try { blkUi(); } catch (e) { }  if (!S.dpsOpen || !root.isConnected) { side.style.display = 'none'; side._last = ''; return; } const h = dpsSide(); if (h !== side._last) { side._last = h; side.innerHTML = h; } side.style.display = 'block'; sidePos(); try { dsidePos(); } catch (e) { } };
  if (cfg.pos) { root.style.left = cfg.pos.x + 'px'; root.style.top = cfg.pos.y + 'px'; }
  let open = true, tab = 'farm';
  const C = { dim: '#9aa3d1', box: '#1c2140', bg2: '#232a4d', line: '#2c3354', blue: '#6c8cff', gold: '#e8b64a', green: '#5ed39a' };
  // ---------- แนะนำอุปกรณ์จากตลาดกลาง (แนะนำอย่างเดียว ไม่ซื้อ) ----------
  // ลองใส่ทุกชิ้นที่ใส่ได้แทนชิ้นเดิม (ค่าพื้นฐาน ไม่รวมออปชันสุ่ม) + ลองทั้งเซ็ตสายตัวเอง → ถามราคาตลาด → เลือกที่แรงขึ้นที่สุดต่อช่อง / ตามงบ
  const gearSig = p => JSON.stringify(p.equip || {}) + '|' + (p.lv | 0) + '|' + (gearMap() || '');   // ชุดที่ใส่ + เลเวล + แมพที่ใช้คิด · เปลี่ยน = ผลแนะนำเก่าใช้ไม่ได้
  const mktScan = async opt => {
    const g = GM(), p = g && g.player, G = GR(); if (!p || !G || !NC.derive || !NC.gearStats || S.mktBusy) return; S.mktBusy = true; S.mktStale = false; ui();
    const tS = performance.now(); let tY = tS; const yld = async () => { if (performance.now() - tY > 12) { await sleep(0); tY = performance.now(); } };   // คืนการควบคุมให้เบราว์เซอร์วาดภาพทุก ~12 มิลลิวินาที ไม่ให้หน้าเกมค้าง
    try {
      for (let i = 0; i < 240 && S.gearBusy && Date.now() - S.gearBusy < 120000; i++) await sleep(500);   // กำลังเปลี่ยนชุด/ฝากของ (ช่องอาจว่างชั่วคราว) → รอให้เสร็จก่อนคิด
      const lv = +p.lv || 1, line = myLine(p), shieldOk = NC.jobShield ? !!NC.jobShield(p.job) : true;
      const ok = id => { const it = IT()[id]; if (!it || !it.inst || it.gacha || it.bossGear || (it.lvReq || 1) > lv || !slotsOf(it).length) return false; if (NC.isBound && NC.isBound(id)) return false; if (NC.isKitPiece && NC.isKitPiece(id)) return false; if (it.slot === 'shield' && !shieldOk) return false; try { if (NC.canWield && NC.canWield(p, id) === false) return false; } catch (e) { } return true; };
      const own = new Set(G.bag(p).concat(G.store(p)).map(c => c.id).concat(Object.values(p.equip || {})));   // ของที่มีอยู่แล้ว ไม่ต้องแนะนำให้ซื้อ (ใส่จากกระเป๋า/คลังได้เลย)
      const base0 = { eq: Object.assign({}, p.equip), wu: Object.assign({}, p.wu || {}) }, B0 = gearBase(p, base0.eq, base0.wu), b = B0.b, mid = B0.mid; if (!b) return;
      const memo = {}, score = gScore(p, b, mid, memo), b0 = mid ? gearEval(p, base0.eq, base0.wu) : b, quick = gScore(p, b0, null, null);   // quick = สูตรเร็ว ใช้คัดรอบแรก
      const put = (h, k, id) => { const it = IT()[id], eq = Object.assign({}, h.eq), wu = Object.assign({}, h.wu); if (k === 'shield' && eq.weapon && (IT()[eq.weapon] || {}).twoHanded) return null;
        eq[k] = id; delete wu[k]; if (['top', 'pants', 'shoes'].includes(k)) eq.robe = null; if (k === 'robe') { eq.top = null; eq.pants = null; eq.shoes = null; } if (k === 'weapon' && it.twoHanded) eq.shield = null; return { eq, wu }; };
      const single = [], near = [], cand = [];
      for (const id of Object.keys(IT())) { await yld(); if (!ok(id) || own.has(id)) continue; for (const k of slotsOf(IT()[id])) { if (p.equip[k] === id) continue; const h = put(base0, k, id); if (!h) continue;
        const q = quick(h); if (q >= 0.85 || k === 'weapon' || k === 'shield') cand.push({ id, k, h }); } }   // คัดรอบแรกด้วยสูตรเร็ว (≥ -15%) · อาวุธ/โล่คิดละเอียดทุกชิ้น เพราะเปลี่ยนสกิลได้
      const bestOf = {}; let nE = 0;
      for (const c of cand) { await yld(); const sc = score(c.h); nE++;
        const o = { id: c.id, k: c.k, gain: sc - 1, lock: sc === -1 ? lockedBy(p, c.h.eq).map(skName) : null }; if (!bestOf[c.id] || (bestOf[c.id].lock && !o.lock) || (!o.lock && o.gain > bestOf[c.id].gain)) bestOf[c.id] = o; }
      for (const id in bestOf) { const best = bestOf[id]; if (!best.lock && best.gain >= 0.02) single.push(best); else near.push(Object.assign({ cur: p.equip[best.k] || null }, best)); }
      near.sort((x, y) => (x.lock ? 1 : 0) - (y.lock ? 1 : 0) || y.gain - x.gain); near.splice(5);   // ชิ้นที่แรงขึ้นไม่ถึง 2% (โชว์ให้ดูว่าหลุดเกณฑ์เพราะอะไร ไม่แนะนำซื้อ)
      single.sort((x, y) => y.gain - x.gain);
      const fams = {}; for (const id of Object.keys(IT())) { const si = setInfo(id); if (si && si.line === line && ok(id)) (fams[si.set] = fams[si.set] || { si, ids: [] }).ids.push(id); }
      const sets = []; for (const set in fams) { await yld(); const f = fams[set]; if (f.ids.length < 2) continue; let h = base0; const used = new Set(), pcs = [];
        for (const id of f.ids) { const k = slotsOf(IT()[id]).find(x => !used.has(x)); if (!k) continue; const h2 = put(h, k, id); if (h2) { h = h2; used.add(k); pcs.push({ id, k, own: own.has(id) }); } }
        if (pcs.every(x => x.own)) continue; const gain = score(h) - 1;
        const solo = {}; for (const x of pcs) { const h2 = put(base0, x.k, x.id); solo[x.id] = { g: h2 ? score(h2) - 1 : 0, cur: p.equip[x.k] || null }; await yld(); }   // v1.48.166: แรงขึ้นของแต่ละชิ้นเดี่ยวๆ (ยังไม่นับโบนัสเซ็ต) → ส่วนที่เหลือ = โบนัสเซ็ต
        // แยกขั้น: ทุกขั้นที่น้อยกว่าครบเซ็ต → ลองทุกชุดผสม n ชิ้น เลือกที่แรงสุด (เกมคิดโบนัสเองใน NC.derive) · ขั้นสุดท้าย = ครบเซ็ต
        const combos = (a, n, st = 0, cur = [], out = []) => { if (cur.length === n) { out.push(cur.slice()); return out; } for (let i = st; i < a.length; i++) { cur.push(a[i]); combos(a, n, i + 1, cur, out); cur.pop(); } return out; };
        const tiers = []; for (const T of (f.si.tiers || [])) { if (!(T.n >= 2) || T.n >= pcs.length) continue; let best = null;
          // ชิ้นที่เกมระบุไว้ในขั้นถัดไป ("ครบ 3 ชิ้น (กับต่างหูเมฆฝน)") ไม่นับในขั้นนี้ → ถ้าเหลือพอดี n ชิ้น ใช้ชุดนั้นเลย (โบนัสติดแน่นอน)
          const later = (f.si.tiers || []).filter(U => U.n > T.n).map(U => U.who).join(' '), fix = pcs.filter(x => !later.includes(itName(x.id)));
          for (const cb of (fix.length === T.n ? [fix] : combos(pcs, T.n))) { let hh = base0; for (const x of cb) { const h2 = put(hh, x.k, x.id); if (h2) hh = h2; } const gn = score(hh) - 1; await yld(); if (!best || gn > best.gain) best = { n: T.n, txt: T.txt, pcs: cb, gain: gn }; }
          if (best) tiers.push(best); }
        const TF = (f.si.tiers || []).find(T => T.n >= pcs.length) || (f.si.tiers || [])[(f.si.tiers || []).length - 1]; tiers.push({ n: pcs.length, txt: TF ? TF.txt : '', pcs, gain, full: true });
        if (Math.max(...tiers.map(t => t.gain)) >= 0.03) sets.push({ name: f.si.name, grade: f.si.grade, lvReq: (IT()[pcs[0].id] || {}).lvReq || 0, bonus: f.si.bonus, pcs, gain, tiers, solo }); }
      sets.sort((x, y) => y.gain - x.gain);
      const pick = single.slice(0, 60), setTop = sets.slice(0, 3), keys = [...new Set(pick.map(x => 'item:' + x.id).concat(...setTop.map(s => s.pcs.filter(x => !x.own).map(x => 'item:' + x.id))))].slice(0, 160);
      if (!(await fetchPrices(keys))) { S.mkt = Object.assign(S.mkt ? Object.assign({}, S.mkt) : { rows: [], unp: [], sets: [], total: 0, priced: [], t: Date.now(), n: single.length }, { err: Date.now(), sig: gearSig(p) }); return; }   // ถามราคาไม่ทัน: เก็บรายการเดิมไว้ ไม่ใช่ทุกชิ้นกลายเป็นไม่มีราคา
      const priced = pick.map(x => Object.assign({ v: valOf('item:' + x.id), s: salesOf('item:' + x.id) }, x)).filter(x => x.v != null);
      const bySlot = {}; for (const x of priced) { const k = /^acc/.test(x.k) ? 'acc' : x.k; if (!bySlot[k] || x.gain > bySlot[k].gain) bySlot[k] = x; }
      const rows = Object.values(bySlot).sort((x, y) => y.gain - x.gain);
      await fetchSales(rows.map(x => 'item:' + x.id).concat(...setTop.map(s => s.pcs.filter(x => !x.own).map(x => 'item:' + x.id)))); for (const x of rows) x.v = valOf('item:' + x.id);   // ราคาจากการซื้อขายรายครั้ง (เฉพาะชิ้นที่โชว์)
      // ชิ้นที่ไม่มีราคากลาง (ไม่มีการซื้อขายใน 7 วัน แต่อาจมีคนวางขายอยู่): โชว์ด้วย ถ้าแรงกว่าชิ้นที่มีราคาของช่องเดียวกัน · ซื้อได้หลังกด 🔍 อ่านราคาจริง
      const unpS = {}; for (const x of pick) { if (valOf('item:' + x.id) != null) continue; const k = /^acc/.test(x.k) ? 'acc' : x.k; if (bySlot[k] && bySlot[k].gain >= x.gain) continue; if (!unpS[k] || x.gain > unpS[k].gain) unpS[k] = Object.assign({ v: null, s: 0 }, x); }
      const unp = Object.values(unpS).sort((x, y) => y.gain - x.gain);
      S.mkt = { sig: gearSig(p), rows, unp, near, basis: mid ? ((NC.MAPS[mid] || {}).name || mid) : null, sets: setTop.map(s => Object.assign({ cost: s.pcs.filter(x => !x.own).reduce((a, x) => a + (valOf('item:' + x.id) || 0), 0), miss: s.pcs.filter(x => !x.own && valOf('item:' + x.id) == null).length }, s)), total: rows.reduce((a, x) => a + x.v, 0), priced, t: Date.now(), n: single.length };
      if (opt && opt.live) { const ids = [...new Set([...rows.map(x => x.id), ...unp.map(x => x.id), ...setTop.flatMap(s => s.pcs.filter(x => !ownLive(x.id)).map(x => x.id))])].slice(0, 30); await liveScan(ids); }   // v1.48.165: กด ↻ ค้นใหม่ = อ่านราคาถูกสุดที่วางขายจริงของทุกชิ้นที่โชว์ (ไม่ใช้ราคาประเมิน)
    } catch (e) { log('แนะนำจากตลาด: ผิดพลาด ' + (e && e.message)); } finally { S.mktBusy = false; try { log('🛒 สแกนตลาด ' + ((performance.now() - tS) / 1000).toFixed(1) + ' วิ (คำนวณแบบพักให้เกมวาดภาพทุก ~12 มิลลิวินาที)'); } catch (e) {} ui(); }
  };
  // ราคาจริงตอนนี้: หลังกด 🔍 เกมเปิดหน้าตลาดของชิ้นนั้น → อ่านราคาถูกสุดที่วางขาย (ไม่นับของเราเอง) จากหน้านั้น · จำไว้ 10 นาที
  S.live = {};
  const liveOf = k => { const L = S.live[k]; return L && Date.now() - L.t < 600000 ? L : null; };
  const liveRead = async key => {
    for (let i = 0; i < 30; i++) { await sleep(300); let st = null; try { st = NC.CMarket.state(); } catch (e) { return; } if (!st || !st.sheet || st.sheet.key !== key) continue;
      const c = st.cheap && st.cheap[key], ls = Array.isArray(st.list) ? st.list.filter(l => l && !l.mine && +l.price > 0) : null;
      if (ls || (c && +(c.price || c) > 0)) { const v = ls && ls.length ? Math.min(...ls.map(l => +l.price)) : +(c && (c.price || c)) || null;   // v1.48.165: ไม่มีคนวางขายและไม่มี cheap → เดิม error (c เป็น undefined)
        S.live[key] = { v, n: ls ? ls.length : null, t: Date.now() }; log('🔍 ราคาตอนนี้ ' + itName(key.split(':')[1]) + ': ' + (v ? v.toLocaleString() + ' (ถูกสุดที่วางขาย' + (ls ? ' · ' + ls.length + ' รายการ' : '') + ')' : 'ไม่มีคนวางขาย')); ui(); return; } }
  };
  // v1.48.165: อ่านราคาถูกสุดที่วางขายจริงทีละชิ้น (เปิดหน้าตลาดของเกมแบบเดียวกับปุ่ม 🔍 แล้วอ่านรายการ ไม่นับของเรา) · เว้นจังหวะ 0.5-1.1 วิ ต่อชิ้น · ชิ้นที่อ่านไว้ใน 30 วิ ข้าม · บอทกำลังทำงานอื่น (S.busy) ไม่เปิดตลาดซ้อน
  const liveScan = async ids => { if (!(NC.CMarket && NC.CMarket.view && NC.CMarket.state)) { log('🔍 อ่านราคาจริง: เกมไม่มีหน้าตลาดให้เปิด → ใช้ราคาประเมิน'); return 0; }
    if (S.busy) { log('🔍 อ่านราคาจริง: บอทกำลังทำงานอื่นอยู่ (กลับค่าย/ซื้อ) → ใช้ราคาประเมินก่อน · กด ↻ ค้นใหม่ อีกครั้งทีหลัง'); return 0; }
    const list = ids.filter(id => { const L = S.live['item:' + id]; return !(L && Date.now() - L.t < 30000); }); let n = 0;
    try { for (let i = 0; i < list.length; i++) { if (S.abort) break; const key = 'item:' + list[i]; S.mktMsg = 'อ่านราคาจริง ' + (i + 1) + '/' + list.length; ui();
        try { NC.CMarket.view(key); } catch (e) { continue; } await liveRead(key); if (S.live[key]) n++; await sleep(500 + Math.random() * 600); } }
    finally { S.mktMsg = ''; try { await closeAll(); } catch (e) { } }
    log('🔍 อ่านราคาถูกสุดที่วางขายจริง ' + n + '/' + list.length + ' ชิ้น'); return n; };
  const effV = x => { const L = liveOf('item:' + x.id); return L ? L.v : x.v; };
  const vTxt = id => { const L = liveOf('item:' + id), v = valOf('item:' + id); return L ? (L.v ? '<span style="color:#5ed39a" title="ราคาถูกสุดที่วางขายตอนนี้">' + L.v.toLocaleString() + '</span>' : '<span style="color:#ff8f8f">ไม่มีขาย</span>') : v != null ? '<span title="' + (confOf('item:' + id) ? 'ค่ากลาง ' + confOf('item:' + id) + ' ครั้งที่ขายล่าสุด' + (confOf('item:' + id) < 5 ? ' (ซื้อขายน้อย ราคาอาจคลาด)' : '') : 'ประเมินจากราคากลาง 7 วัน / ขายล่าสุด') + '"' + (confOf('item:' + id) && confOf('item:' + id) < 5 ? ' style="opacity:.7"' : '') + '>~' + v.toLocaleString() + '</span>' + trendTag('item:' + id) : '<span style="color:' + C.dim + ';font-weight:400">ไม่มีราคา</span>'; };
  // ดรอปจากไหน: ของ → มอนที่ดรอป (NC.LOOT_DATA) → แมพที่มีมอนนั้น (NC.ROSTER) · ข้ามเหมือง (บอทลงเหมืองไม่ได้)
  const dropMaps = id => {   // ใช้กติกาเดียวกับหน้า "ดรอปจากไหน" ของเกม: NC.mapInfo(แมพ).mons + NC.LOOT_DATA (ดรอปเมื่อมอนเลเวลถึง lvReq−5)
    if (S.dropCache && S.dropCache[id]) return S.dropCache[id];
    const D = NC.LOOT_DATA || {}, it = IT()[id] || {}, M = NC.MAPS || {}, by = {}, p = p0(), lv = +p.lv || 1;
    for (const mid in M) { let I = null; try { I = NC.mapInfo ? NC.mapInfo(mid) : null; } catch (e) { continue; } if (!I || !I.mons) continue;
      for (const [sp, m] of I.mons) { const hi = (m.lv && m.lv[1]) || 1, from = Math.min((it.lvReq || 1) - 5, (D.top || {})[sp] || 99);
        let pc = 0; for (const [x, pp] of (D.species || {})[sp] || []) if (x === id && hi >= from) pc = Math.max(pc, +pp); if (m.boss) for (const [x, pp] of (D.bosses || {})[sp] || []) if (x === id) pc = Math.max(pc, +pp);
        if (!pc) continue; const o = by[mid] = by[mid] || { mid, name: M[mid].name || mid, lo: 999, hi: 0, pct: 0, mobs: [], mine: !!(isQuarry(mid) || (+M[mid].mineLv || 0) > myMineLv()), mineLv: +M[mid].mineLv || 0 };
        o.lo = Math.min(o.lo, (m.lv && m.lv[0]) || hi); o.hi = Math.max(o.hi, hi); o.pct = Math.max(o.pct, pc); const nm = ((NC.MONSTERS || {})[sp] || {}).name || sp; if (!o.mobs.includes(nm)) o.mobs.push(nm + (m.boss ? ' (บอส)' : '')); } }
    const out = Object.values(by).map(o => Object.assign(o, { ok: !cfg.lvSkip || o.hi <= lv + (+cfg.lvMargin || 3) })).sort((a, b) => (b.ok - a.ok) || (a.mine - b.mine) || (b.pct - a.pct) || (a.lo - b.lo)).slice(0, 6);
    (S.dropCache = S.dropCache || {})[id] = out; return out;
  };
  const dropIn = (id, mid) => {   // ชิ้นนี้ดรอปในแมพนี้กี่ % ต่อตัว และจากมอนตัวไหน (กติกาเดียวกับ dropMaps)
    const ck = id + '@' + mid; S.dropInC = S.dropInC || {}; if (S.dropInC[ck]) return S.dropInC[ck];
    const D = NC.LOOT_DATA || {}, it = IT()[id] || {}, r = { pct: 0, mobs: [] }; let I = null; try { I = NC.mapInfo ? NC.mapInfo(mid) : null; } catch (e) { }
    if (I && I.mons) for (const [sp, m] of I.mons) { const hi = (m.lv && m.lv[1]) || 1, from = Math.min((it.lvReq || 1) - 5, (D.top || {})[sp] || 99); let pc = 0;
      for (const [x, pp] of (D.species || {})[sp] || []) if (x === id && hi >= from) pc = Math.max(pc, +pp); if (m.boss) for (const [x, pp] of (D.bosses || {})[sp] || []) if (x === id) pc = Math.max(pc, +pp);
      if (pc) { r.pct = Math.max(r.pct, pc); const nm = ((NC.MONSTERS || {})[sp] || {}).name || sp; if (!r.mobs.includes(nm)) r.mobs.push(nm + (m.boss ? ' (บอส)' : '')); } }
    return (S.dropInC[ck] = r); };
  const pctTxt = p => (p < 0.1 ? p.toFixed(3).replace(/0+$/, '') : p.toFixed(2).replace(/0$/, '')) + '%';
  const dropBox = id => { const ms = dropMaps(id); if (!ms.length) return '<div style="font-size:14px;color:' + C.dim + ';margin:2px 0 6px 24px">ไม่เจอแมพที่ดรอปชิ้นนี้ในเลเวลมอนที่ดรอปได้ (อาจได้จากไข่ หีบ หรือร้าน)</div>';
    return '<div style="margin:2px 0 6px 24px;padding:5px 7px;border-radius:8px;background:#151a33">' + ms.map(m => '<div style="display:flex;align-items:center;gap:6px;font-size:15px;margin:3px 0"><div style="flex:1;min-width:0">' + m.name + ' <span style="color:' + (m.ok ? C.dim : '#ff8f8f') + ';font-size:14px">Lv ' + m.lo + '–' + m.hi + (m.ok ? '' : ' (สูงกว่าเรา)') + (m.mine ? ' · เหมืองขุดแร่' + (m.mineLv ? ' (ขุดแร่ Lv' + m.mineLv + ')' : '') : '') + '</span><br><span style="color:' + C.dim + ';font-size:14px">' + m.mobs.slice(0, 2).join(', ') + ' · ดรอป ' + (m.pct < 0.1 ? m.pct.toFixed(3) : m.pct.toFixed(2)) + '%</span></div>' +
      (m.mine ? '<span style="font-size:13px;color:' + C.dim + ';white-space:nowrap">ไปเอง</span>' : '<span data-a="farmhere" data-m="' + m.mid + '" data-it="' + id + '" data-p="' + m.pct + '" style="cursor:pointer;padding:2px 8px;border-radius:6px;background:' + (m.ok ? '#2f7a52' : '#5a3a3a') + ';font-size:15px;white-space:nowrap">🗺️ ไปฟาร์ม</span>') + '</div>').join('') + '</div>'; };
  const ib = (a, attr, ic, tip, on) => '<span data-a="' + a + '" ' + attr + ' title="' + tip + '" style="cursor:pointer;width:26px;height:22px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;background:' + (on ? '#4a3f9e' : '#2c3354') + ';' + (on ? 'box-shadow:0 0 0 1px #9d8cff;' : '') + 'font-size:15px;flex:none">' + ic + '</span>';
  // v1.48.177: สรุปผลซื้อ/ใส่ล่าสุดไว้บนสุดของกล่อง (อยู่ 10 นาที · ไม่หายตามรายการแนะนำที่คำนวณใหม่) + ชิ้นที่รอซื้อ
  const buyBanner = () => { const now = Date.now(), out = [];
    for (const o of (S.buyQ || [])) out.push('<div style="color:#ffd873">⏳ รอซื้อ ' + itName(o.id) + ' · ' + (S.running ? 'ซื้อตอนกลับค่ายรอบหน้า' : 'ซื้อเมื่อกลับค่าย') + '</div>');
    const rs = Object.entries(S.buyRes || {}).filter(([, R]) => R && now - R.t < 600000).sort((a, b) => b[1].t - a[1].t).slice(0, 4);
    for (const [id, R] of rs) out.push(R.ok ? '<div style="color:#5ed39a">✅ ซื้อสำเร็จ ' + itName(id) + ' ' + (+R.price || 0).toLocaleString() + (R.worn ? ' · ใส่แล้ว' : ' · อยู่ในกระเป๋า (ยังไม่ได้ใส่)') + '</div>' : '<div style="color:#ff8f8f">❌ ซื้อ ' + itName(id) + ' ไม่ได้: ' + String(R.msg || '').slice(0, 70) + '</div>');
    return out.length ? '<div style="margin:0 0 6px;padding:6px 8px;border-radius:8px;background:#162a22;border:1px solid #2f6b4f;font-size:14px;line-height:1.5">' + out.join('') + '</div>' : ''; };
  const mkBtns = id => ib('mkbuy', 'data-id="' + id + '"', (S.buyQ || []).some(o => o.id === id) ? '⏳' : S.buyArm && S.buyArm.id === id && Date.now() - S.buyArm.t < 3000 ? '✔' : '🛒', (S.buyQ || []).some(o => o.id === id) ? 'รอซื้อ (กลับค่ายแล้วซื้อ) · กดอีกครั้งเพื่อยกเลิก' : 'ซื้อชิ้นนี้ (กด 2 ครั้ง) · กำลังฟาร์ม = กลับค่ายไปซื้อแล้วใส่ แล้วกลับมาฟาร์มต่อ', S.buyArm && S.buyArm.id === id) + ib('mkview', 'data-k="item:' + id + '"', '🔍', 'เปิดตลาดกลางที่ชิ้นนี้ (อ่านราคาถูกสุดตอนนี้)') + ib('mkdrop', 'data-id="' + id + '"', '🗺️', 'ดูว่าดรอปจากแมพไหน / ไปฟาร์ม', S.dropOpen === id);
  const mktBox = () => {
    // ไม่ค้นตลาดเองจากแผงแล้ว (ค้นเฉพาะตอนกด ↻ ค้นใหม่ · หรือ 🤖 ซื้ออัตโนมัติตอนกลับค่ายถ้าเปิดไว้) · ตรงนี้แค่เช็กว่าชุด/เลเวลเปลี่ยนจากตอนค้นไหม (ไม่ยิงตลาด)
    if (!calcFrozen() && !S.mktBusy && !S.gearBusy && S.mkt && S.mkt.sig && Date.now() - (S.mktSigT || 0) > 15000) { S.mktSigT = Date.now(); try { const p0 = GM() && GM().player; S.mktStale = !!(p0 && gearSig(p0) !== S.mkt.sig); } catch (e) { } }
    if (S.mktStale && !S.busy && !S.mktBusy && !S.gearBusy && !calcFrozen() && Date.now() - (S.mktAutoT || 0) > 60000) { S.mktAutoT = Date.now(); log('🛒 ชุดที่ใส่เปลี่ยนแล้ว → คำนวณแนะนำจากตลาดใหม่ให้เอง (ราคาประเมิน · กด ↻ ค้นใหม่ถ้าอยากอ่านราคาจริง)'); setTimeout(() => { try { mktScan(); } catch (e) { } }, 50); }   // v1.48.171: ใส่ชุดใหม่แล้วตัวเลขไม่ค้างของเก่า (เฉพาะตอนบอทหยุด · ห่างกันอย่างน้อย 60 วิ)
    const M = S.mkt, pct = x => '+' + (x * 100).toFixed(1) + '%', sg = x => (x >= 0 ? '+' : '') + (x * 100).toFixed(1) + '%';
    const nmS = 'flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    const r1 = x => { const it = IT()[x.id] || {}, cur = p0().equip[x.k];
      return '<div style="margin:5px 0;padding:6px 8px;border-radius:8px;background:#1b2140;border:1px solid #2c3354" title="' + itName(x.id) + ' · แทน ' + (cur ? itName(cur) : 'ช่องว่าง') + '">' +
        '<div style="display:flex;align-items:center;gap:6px"><span style="flex:none">' + (SLOT_IC[x.k] || '📦') + '</span><b style="' + nmS + ';font-size:16px;font-weight:600">' + itName(x.id) + '</b><b style="white-space:nowrap;font-size:16px;color:#ffd873">' + vTxt(x.id) + '</b></div>' +
        '<div style="display:flex;align-items:center;gap:4px;margin-top:3px"><span style="flex:1;min-width:0;font-size:14px;color:' + C.dim + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b style="color:#5ed39a;font-size:15px">' + pct(x.gain) + '</b> · Lv' + (it.lvReq || 1) + ' · ขาย ' + x.s + '</span>' + mkBtns(x.id) + '</div></div>' + (S.dropOpen === x.id ? dropBox(x.id) : ''); };
    const B = +cfg.mktBudget || 0; let budget = null;   // ตามงบ: เลือกช่องละชิ้นที่คุ้มสุด (แรงขึ้นต่อเหรียญ) จนงบหมด
    if (M && B > 0) { const cand = M.priced.map(x => Object.assign({}, x, { v: effV(x) })).filter(x => x.v > 0).sort((x, y) => y.gain / y.v - x.gain / x.v), taken = {}, out = []; let left = B;
      for (const x of cand) { const k = /^acc/.test(x.k) ? 'acc' : x.k; if (taken[k] || x.v > left) continue; taken[k] = 1; left -= x.v; out.push(x); } budget = { list: out, cost: B - left, gain: out.reduce((a, x) => a + x.gain, 0) }; }
    let h = !M ? '<div style="color:' + C.dim + ';font-size:15px">' + (S.mktBusy ? '🔍 กำลังค้นของและถามราคาตลาด…' : 'ยังไม่ได้ค้น · กด "↻ ค้นใหม่" ด้านล่าง') + '</div>' : (S.mktStale ? '<div style="color:#ffd27a;font-size:14px;margin-bottom:4px">⚠ ชุด/เลเวล/แมพเปลี่ยนจากตอนค้น · กด ↻ ค้นใหม่</div>' : '');
    h = buyBanner() + h;
    if (M) {
      const U = M.unp || [];
      if (M.err) h += '<div style="color:#ffb454;font-size:15px;margin-bottom:4px">⚠ ถามราคาไม่ทัน (เซิร์ฟเวอร์ตอบช้า)' + (M.rows.length || U.length ? ' · ที่เห็นคือผลรอบก่อน' : '') + ' · กด ↻ ค้นใหม่</div>';
      if (!M.err || M.rows.length || U.length) h += M.rows.length ? M.rows.map(r1).join('') : U.length ? '' : '<div style="color:' + C.dim + ';font-size:15px">ไม่เจอชิ้นที่แรงขึ้น ≥ 2% (ค้น ' + M.n + ' ชิ้นที่ใส่ได้)</div>';
      if (U.length) h += '<div style="font-size:14px;color:' + C.dim + ';margin:6px 0 0">ไม่มีราคากลาง (ไม่มีซื้อขายใน 7 วัน) · กด 🔍 เพื่ออ่านราคาที่วางขายจริงก่อนซื้อ</div>' + U.map(r1).join('');
      if (M.rows.length) h += '<div style="border-top:1px dashed ' + C.line + ';margin:6px 0 4px"></div><div style="display:flex;font-size:15px"><span>🛒 ซื้อชิ้นที่ดีสุดทุกช่อง</span><b style="margin-left:auto;color:#ffd873">~' + M.rows.reduce((a, x) => a + (effV(x) || 0), 0).toLocaleString() + '</b></div>';
      // ทั้งเซ็ต: แถวเดียวต่อเซ็ต (ชื่อ · แรงขึ้น · ราคา) + โบนัสย่อบรรทัดเดียว · กดที่ชื่อเพื่อดูรายชิ้น
      const bShort = s => (s.bonus || []).map(x => x.replace(/^ครบ\s*(\d+)\s*ชิ้น\s*(\([^)]*\))?\s*:?\s*/, '$1 ชิ้น: ')).join(' · ');
      if ((M.near || []).length) { h += '<div data-a="mknear" style="cursor:pointer;font-size:14px;color:' + C.dim + ';margin:6px 0 2px">' + (S.mkNear ? '▾' : '▸') + ' ดูชิ้นที่แรงขึ้นไม่ถึง 2% (' + M.near.length + ')</div>';
        if (S.mkNear) h += M.near.map(x => '<div style="display:flex;gap:6px;font-size:15px;margin:3px 0 3px 12px" title="' + itName(x.id) + '"><span style="' + nmS + '">' + (SLOT_IC[x.k] || '📦') + ' ' + itName(x.id) + ' <span style="color:' + C.dim + ';font-size:13px">(แทน ' + (x.cur ? itName(x.cur) : 'ช่องว่าง') + ')</span></span><b style="white-space:nowrap;color:' + (!x.lock && x.gain >= 0 ? '#9fb3c8' : '#ff7a7a') + '">' + (x.lock ? '🔒 ' + x.lock.join(', ') + ' ใช้ไม่ได้' : (x.gain >= 0 ? '+' : '') + (x.gain * 100).toFixed(1) + '%') + '</b></div>').join('') + '<div style="font-size:13px;color:' + C.dim + ';margin:0 0 4px 12px">ไม่ถึงเกณฑ์ 2% เลยไม่แนะนำซื้อ · เทียบกับชุดที่ใส่อยู่ตอนกดค้น</div>'; }
      if (M.sets.length) h += '<div style="font-size:15px;font-weight:700;margin:8px 0 2px;color:#c792ff">🧩 ทั้งเซ็ต <span style="font-weight:400;color:' + C.dim + ';font-size:13px">(กดชื่อเพื่อดูรายชิ้น)</span></div>' + M.sets.map((s, i) => { const op = S.mkOpen === i, nOwn = s.pcs.filter(x => ownLive(x.id)).length;
        return '<div style="margin:5px 0;padding:6px 8px;border-radius:8px;background:#221a3a;border:1px solid #c792ff55">' +
          '<div data-a="mkset" data-i="' + i + '" style="cursor:pointer;display:flex;align-items:center;gap:6px"><b style="' + nmS + ';font-size:16px;color:#d9c2ff">' + (op ? '▾ ' : '▸ ') + s.name + ' <span style="font-weight:400;font-size:14px;color:' + C.dim + '">' + nOwn + '/' + s.pcs.length + '</span></b><span style="white-space:nowrap;font-size:14px;color:' + C.dim + '">' + (s.lvReq ? 'Lv' + s.lvReq : '') + '</span></div>' +
          (s.tiers || [{ n: s.pcs.length, txt: bShort(s), pcs: s.pcs, gain: s.gain, full: true }]).map(t => { const buy = t.pcs.filter(x => !ownLive(x.id)), miss = buy.filter(x => valOf('item:' + x.id) == null).length, cost = buy.reduce((a, x) => a + (effV({ id: x.id, v: valOf('item:' + x.id) }) || 0), 0), noS = buy.filter(x => { const L = liveOf('item:' + x.id); return L && !L.v; });   // noS = ชิ้นที่อ่านราคาจริงแล้วไม่มีคนวางขาย → ซื้อครบไม่ได้
            const who = t.full ? 'ครบเซ็ต' : t.pcs.map(x => String(SLOT_TH[x.k] || x.k).replace(/\s*\d+$/, '')).join(' + ');
            return '<div style="margin-top:4px;font-size:14px;line-height:1.35"><div style="display:flex;align-items:center;gap:6px"><b style="flex:none;width:44px;color:#d9c2ff">' + t.n + ' ชิ้น</b><b style="flex:none;color:' + (t.gain >= 0 ? '#5ed39a' : '#ff8f8f') + ';font-size:15px">' + pct(t.gain) + '</b><span style="color:' + C.dim + ';min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + who + '</span><b style="margin-left:auto;white-space:nowrap;color:#ffd873">' + (!buy.length ? '<span style="font-weight:400;color:#5ed39a">มีครบแล้ว</span>' : noS.length ? '<span style="font-weight:400;font-size:13px;color:#ff8f8f">ซื้อครบไม่ได้</span>' : miss ? '<span style="font-weight:400;font-size:13px;color:' + C.dim + '">ขาดราคา ' + miss + '</span>' : '~' + cost.toLocaleString()) + '</b></div>' +
              (t.txt ? '<div style="margin-left:50px;color:' + C.dim + '">' + t.txt + '</div>' : '') + (() => { if (!s.solo) return ''; const sp = t.pcs.reduce((a, x) => a + ((s.solo[x.id] || {}).g || 0), 0); return '<div style="margin-left:50px;font-size:13px;color:#9fb3c8">ที่มา: ตัวชิ้นเอง ' + sg(sp) + ' + โบนัสเซ็ต ' + sg(t.gain - sp) + '</div>'; })() + (() => { if (noS.length && buy.length) return '<div style="margin:3px 0 0 50px;font-size:13.5px;color:#ff8f8f">🚫 ซื้อครบเซ็ตไม่ได้ · ' + noS.map(x => itName(x.id)).join(', ') + ' ไม่มีคนวางขายตอนนี้</div>'; return ''; })() + (() => { const wornAll = t.pcs.every(x => { const pp = (GM() || {}).player || {}; return Object.values(pp.equip || {}).includes(x.id); }); if (wornAll || (noS.length && buy.length)) return ''; const key = 'set:' + i + ':' + t.n, armed = S.buyArm && S.buyArm.id === key && Date.now() - S.buyArm.t < 3000, queued = setBuyOn() && S.setBuy.name === s.name && S.setBuy.n === t.n;
              return '<div style="margin:3px 0 0 50px"><span data-a="mkbuyset" data-i="' + i + '" data-n="' + t.n + '" style="cursor:pointer;display:inline-block;padding:3px 10px;border-radius:8px;border:1px solid ' + (armed ? '#ffd873' : '#c792ff88') + ';background:' + (armed ? '#4a3b12' : '#2c3354') + ';color:#e8eaf6;font-size:13.5px">' + (queued ? '⏳ รอกลับค่าย · กดยกเลิก' : armed ? '✔ กดอีกครั้งเพื่อยืนยัน' : buy.length ? '🛒 ซื้อที่ขาด ' + buy.length + ' ชิ้น' + (miss ? '' : ' ~' + cost.toLocaleString()) + ' แล้วใส่ครบ' : '⚔️ มีครบแล้ว ใส่เลย') + '</span></div>'; })() + '</div>'; }).join('') +
          (op ? '<div style="margin-top:5px;border-top:1px dashed #c792ff44;padding-top:3px">' + s.pcs.map(x => '<div style="display:flex;align-items:center;gap:5px;font-size:15px;margin:4px 0" title="' + itName(x.id) + '"><span style="flex:none;color:' + (ownLive(x.id) ? '#5ed39a' : '#ff8f8f') + '">' + (ownLive(x.id) ? '✓' : '✗') + '</span><span style="' + nmS + '">' + itName(x.id) + (s.solo && s.solo[x.id] ? ' <span style="font-size:13px;color:' + C.dim + '">แทน ' + (s.solo[x.id].cur ? itName(s.solo[x.id].cur) : 'ช่องว่าง') + ' · <b style="color:' + (s.solo[x.id].g >= 0 ? '#5ed39a' : '#ff8f8f') + '">' + sg(s.solo[x.id].g) + '</b></span>' : '') + '</span>' + (ownLive(x.id) ? '<span style="color:' + C.dim + ';font-size:14px">มีแล้ว</span>' : '<b style="white-space:nowrap;color:#ffd873">' + vTxt(x.id) + '</b>' + mkBtns(x.id)) + '</div>' + (S.dropOpen === x.id ? dropBox(x.id) : '')).join('') + '</div>' : '') + '</div>'; }).join('');
      if (budget) h += '<div style="margin-top:8px;padding:6px 8px;border-radius:8px;background:#1d3b2c;font-size:15px">💡 งบ ' + (+cfg.mktBudget).toLocaleString() + ': ' + (budget.list.length ? budget.list.map(x => itName(x.id)).join(' + ') + '<br><b>~' + budget.cost.toLocaleString() + '</b> · แรงขึ้นราว <b style="color:#5ed39a">' + pct(budget.gain) + '</b>' : 'งบไม่พอซื้อชิ้นไหนเลย') + '</div>';
    }
    return box('🛒', 'แนะนำจากตลาด', '#ffd873', h + row('<span style="color:' + C.dim + '">💰 งบต่อชิ้น (0 = ไม่จำกัด)</span>', inp('mktBudget', 80)) +
      row('🤖 ซื้ออัตโนมัติ (ตอนกลับค่าย)', tog('mktAuto')) + (cfg.mktAuto ? row('<span style="color:' + C.dim + '">· แรงขึ้นอย่างน้อย (%)</span>', inp('mktGain', 50)) + row('<span style="color:' + C.dim + '">· ใช้ได้ต่อวัน</span>', inp('mktDay', 90)) + row('<span style="color:' + C.dim + '">· เหลือเงินสดไว้อย่างน้อย</span>', inp('mktKeep', 90)) + '<div style="font-size:14px;color:' + C.dim + ';text-align:right">วันนี้ซื้อไปแล้ว ' + mktDayRec().v.toLocaleString() + ' / ' + (+cfg.mktDay || 0).toLocaleString() + '</div>' : '') +
      '<div style="display:flex;margin-top:4px">' + btnS('mkt', S.mktBusy ? (S.mktMsg || 'กำลังค้น…') : '↻ ค้นใหม่') + '</div>' +
      nt('🛒 กด 2 ครั้ง = ซื้อ (ต้องอยู่ร้านลุงโกโก้ · กำลังฟาร์ม = บอทกลับค่ายไปซื้อ ใส่ แล้วกลับมาฟาร์มต่อ) · ราคาขึ้นเกิน 10% จากที่เห็นตอนกด = ไม่ซื้อ', 'อัตโนมัติ: ไม่ซื้อของแพงกว่าราคาซื้อขายล่าสุดเกิน 20% · ช่องละชิ้น · รอบละไม่เกิน 3 ชิ้น', (M && M.basis ? 'คิดความแรงจาก DPS ในแมพ ' + M.basis + ' (สกิลที่ใช้จริง · ธาตุ · ประเภทอาวุธ) 75% + ความอึด 25% · ค่าพื้นฐาน ไม่รวมออปชัน/ดาว' : 'คิดความแรงจากค่าพื้นฐาน (ไม่รวมออปชัน/ดาว) · ตั้งแมพฟาร์มก่อน จะคิดจาก DPS ในแมพ'), '~ = ค่ากลาง 7 ครั้งที่ขายล่าสุด (จางลง = ซื้อขายน้อย) · ↓↑ = ราคากำลังลง/ขึ้น · <span style="color:#5ed39a">เขียว</span> = ราคาวางขายถูกสุดตอนกด 🔍', '🗺️ = แมพที่ดรอป · ชี้การ์ดค้างเพื่อดูรายละเอียด', 'ซื้อในตลาดได้ที่ Lv31 หรือ Premium' + (M ? ' · ค้นล่าสุด ' + new Date(M.t).toTimeString().slice(0, 5) : '')));
  };
  const p0 = () => (GM() && GM().player) || { equip: {} };
  // แถวมูลค่าไอดีบนแดชบอร์ด (กด → ไปแท็บสถิติ)
  const valRow = () => {   // แดชบอร์ด: เงินสดตอนนี้ (กด → แท็บสถิติ ดูมูลค่าไอดี)
    if (Date.now() - (S.valT || 0) > 300000 && !S.valBusy) setTimeout(() => valScan(false), 0);
    const cash = +readState().gold || 0;
    return '<div data-a="gostat" title="เงินสดตอนนี้ · กดดูมูลค่าไอดีที่ ⚙ › สถิติ" style="cursor:pointer;display:flex;align-items:center;gap:6px;margin-top:8px;padding-top:7px;border-top:1px solid ' + C.line + ';white-space:nowrap">' +
      '<span style="font-size:14px;color:' + C.dim + '">💰 เงินสด</span><b style="margin-left:auto;font-size:15px;font-weight:600;color:#d9c48a">' + cash.toLocaleString() + '</b></div>';
  };
  const valTotalBox = () => {
    if (Date.now() - (S.valT || 0) > 300000 && !S.valBusy) setTimeout(() => valScan(false), 0);
    const A = S.valAll, cash = +readState().gold || 0, f = v => Math.round(v).toLocaleString();
    const ln = (ic, l, v, sub, col) => '<div style="display:flex;align-items:center;gap:7px;margin:5px 0;font-size:15px"><span style="width:18px;text-align:center">' + ic + '</span><span style="color:' + C.dim + '">' + l + (sub ? ' <span style="font-size:13px">' + sub + '</span>' : '') + '</span><b style="margin-left:auto;white-space:nowrap;color:' + (col || '#e8eaf6') + '">' + v + '</b></div>';
    if (!A) return box('💎', 'มูลค่าไอดี (ประเมิน)', '#5ed39a', ln('💰', 'เงินสดตอนนี้', f(cash), '', '#ffd873') + '<div style="color:' + C.dim + ';font-size:15px">กำลังดึงราคาตลาด…</div>');
    const tot = A.assets + cash;
    const ms = n => n ? ' · ไม่มีราคา ' + n : '';
    return box('💎', 'มูลค่าไอดี (ประเมิน)', '#5ed39a', ln('💰', 'เงินสดตอนนี้', f(cash), '', '#ffd873') +
      ln('⚔️', 'ของที่สวมอยู่', '~' + f(A.worn.v), A.worn.miss ? '(ไม่มีราคา ' + A.worn.miss + ')' : '') + ln('📦', 'คลัง + กระเป๋า', '~' + f(A.items.v), A.items.miss ? '(ไม่มีราคา ' + A.items.miss + ')' : '') +
      ln('🃏', 'การ์ด', '~' + f(A.cards.v)) + ln('🔮', 'รูน', '~' + f(A.runes.v)) + ln('🧪', 'ยา + วัสดุ', '~' + f(A.misc), '(ราคาร้าน)') +
      '<div style="border-top:1px dashed ' + C.line + ';margin:6px 0 4px"></div><div style="display:flex;align-items:center;font-size:16px"><span>💎 รวม</span><b style="margin-left:auto;font-size:18px;color:#5ed39a">~' + f(tot) + '</b></div>' +
      nt('ราคาตลาด = ต่ำสุดของ ราคากลาง 7 วัน / ขายล่าสุด / ถูกสุดตอนนี้ · ไม่ดูดาว/ออปชันของชิ้นนั้น', 'ไม่นับของผูกตัว/ชุดเริ่มต้น' + (A.bound ? ' (' + A.bound + ' ชิ้น)' : '') + (A.miss ? ' · ของที่ไม่มีราคาตลาด ' + A.miss + ' ชิ้นไม่ได้นับ' : ''), 'อัปเดต ' + new Date(A.t).toTimeString().slice(0, 5) + ' (ทุก 5 นาที)')); };
  const valBoxes = () => { if (Date.now() - (S.valT || 0) > 300000 && !S.valBusy) setTimeout(() => valScan(false), 0);
    const it = (r, col) => '<div style="display:flex;align-items:center;gap:6px;font-size:15px;margin:4px 0"><span>' + r.ic + '</span><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"' + (r.boss ? ' title="ของบอส · เก็บไว้เสมอ ไม่ขายร้าน"' : r.set ? ' title="ชิ้นในเซ็ต' + r.set + ' · เก็บไว้รวมเซ็ต"' : '') + '>' + (r.boss ? '👑 ' : '') + (r.set ? '🧩 ' : '') + r.nm + (r.n > 1 ? ' ×' + r.n : '') + '</span><b style="margin-left:auto;white-space:nowrap">' + (r.hot != null ? demandTag(r.hot) : '') + (r.v == null ? '<span style="color:' + C.dim + ';font-weight:400">ไม่มีราคา</span>' : '<span' + (r.c && r.c < 5 ? ' style="opacity:.7"' : '') + ' title="' + (r.c ? 'ค่ากลาง ' + r.c + ' ครั้งที่ขายล่าสุด' + (r.c < 5 ? ' (ซื้อขายน้อย ราคาอาจคลาด)' : '') : 'ราคากลาง 7 วัน') + (r.n > 1 ? ' · ชิ้นละ ' + r.v.toLocaleString() : '') + '">~' + (r.v * r.n).toLocaleString() + '</span>') + (r.d > 0 ? ' <span style="color:#5ed39a" title="ราคากำลังขึ้น">↑</span>' : r.d < 0 ? ' <span style="color:#ff8f8f" title="ราคากำลังลง">↓</span>' : '') + '</b></div>';
    const one = (ic, t, col, list, empty) => { const tot = (list || []).reduce((a, r) => a + (r.v || 0) * r.n, 0), sh = (list || []).slice(0, S['vx' + t] ? 99 : 5);
      return box(ic, t, col, (list && list.length ? sh.map(r => it(r, col)).join('') + (list.length > 5 ? '<div data-a="vx" data-vx="' + t + '" style="cursor:pointer;color:' + C.dim + ';font-size:14px">' + (S['vx' + t] ? '▴ ย่อ' : '▾ ดูทั้งหมด ' + list.length + ' รายการ') + '</div>' : '') +
        '<div style="border-top:1px dashed ' + C.line + ';margin:6px 0 4px"></div><div style="display:flex;align-items:center;font-size:15px"><span>💰 มูลค่าประเมินรวม</span><b style="margin-left:auto;font-size:17px;color:' + col + '">~' + tot.toLocaleString() + '</b></div>' : '<div style="color:' + C.dim + ';font-size:15px">' + (S.valT ? empty : 'กำลังดึงราคาตลาด…') + '</div>')); };
    return one('📦', 'อุปกรณ์ในคลัง (ประเมิน)', '#4fb3ff', S.valStore, 'คลังยังไม่มีอุปกรณ์') + one('🃏', 'การ์ดในกระเป๋า (ประเมิน)', '#c792ff', S.valCard, 'ไม่มีการ์ดในกระเป๋า') + one('🔮', 'รูนในกระเป๋า (ประเมิน)', '#ff8ad8', S.valRune, 'ไม่มีรูนในกระเป๋า') +
      nt('ราคา = ค่ากลาง 7 ครั้งที่ขายล่าสุด (มีคนวางขายถูกกว่า → ใช้ราคานั้น)', 'ยังไม่ได้ขายจริง ไม่นับในเงินสุทธิ' + (S.valT ? ' · อัปเดต ' + new Date(S.valT).toTimeString().slice(0, 5) : '')); };
  // ===== 🔎 ปุ่มลัด: ชี้ไอเทมในเกม (การ์ดขึ้น) แล้วกดปุ่ม → เปิดหน้าสินค้านั้นในตลาดกลางเลย (NC.CMarket.open('item:<id>') ที่เกมมีให้) =====
  // จำไอเทมที่การ์ดโชว์ล่าสุดผ่านช่อง NC.invCardExtras (ไม่เติมอะไรลงการ์ด) · กดปุ่มภายใน 60 วิหลังชี้ · ไม่ยิงอะไรเอง รอผู้เล่นกดปุ่ม
  const mkHover = (p, id) => { try { if (id) S.hov = { id, t: Date.now() }; } catch (e) { } return ''; };
  { const hT = setInterval(() => { if (window.NC && Array.isArray(NC.invCardExtras)) { clearInterval(hT); if (!NC.invCardExtras._ncbH) { NC.invCardExtras._ncbH = 1; NC.invCardExtras.push(mkHover); } } }, 3000); setTimeout(() => clearInterval(hT), 300000); }
  // ปุ่มตามตำแหน่งบนคีย์บอร์ด (ไม่ขึ้นกับภาษา ไทย/อังกฤษ): KeyU→U · Digit1→1 · BracketRight→] ...
  const CODE_CH = { BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Minus: '-', Equal: '=', Backquote: '`' };
  const codeCh = c => { const m = /^Key([A-Z])$/.exec(c || '') || /^Digit(\d)$/.exec(c || ''); return m ? m[1] : CODE_CH[c] || ''; };
  const keyMatch = (e, spec) => { const parts = String(spec || '').split('+').map(x => x.trim()).filter(Boolean); if (!parts.length) return false; const k = parts[parts.length - 1], mods = parts.slice(0, -1).map(x => x.toLowerCase());
    const want = { alt: mods.includes('alt'), ctrl: mods.includes('ctrl') || mods.includes('control'), shift: mods.includes('shift') };
    if (!!e.altKey !== want.alt || !!e.ctrlKey !== want.ctrl || !!e.shiftKey !== want.shift || e.metaKey) return false;
    return codeCh(e.code).toLowerCase() === k.toLowerCase() || String(e.key).toLowerCase() === k.toLowerCase() || e.code === k || e.code === 'Key' + k.toUpperCase(); };
  document.addEventListener('keydown', e => { try {
    if (S.keyCap) {   // โหมดรอจับปุ่ม: ปุ่มถัดไปที่กดคือปุ่มลัดใหม่ (Esc = ยกเลิก)
      if (['Alt', 'Control', 'Shift', 'Meta', 'AltGraph', 'CapsLock'].includes(e.key)) return;
      e.preventDefault(); e.stopPropagation(); S.keyCap = false;
      if (e.key !== 'Escape') { const k = e.key === ' ' ? 'Space' : (codeCh(e.code) || (e.key && e.key.length === 1 && e.key.charCodeAt(0) < 128 ? e.key.toUpperCase() : (e.key && e.key.length > 1 && e.key !== 'Unidentified' && e.key !== 'Dead' ? e.key : e.code))); cfg.mktKey = (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + k; save(); log('🔎 ตั้งปุ่มลัดตลาด = ' + cfg.mktKey); }
      ui(); return; }
    if (!cfg.mktHot || e.repeat || !keyMatch(e, cfg.mktKey)) return;
    const t = e.target, tg = t && t.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || (t && t.isContentEditable)) return;
    const g = GM(); if (!g || !window.NC || !NC.CMarket || !NC.CMarket.open) return;
    // การ์ดที่เปิดอยู่ตอนนี้ (ชี้ = การ์ดสั้น 'card' · คลิก = การ์ดเต็ม 'cardfull') → อ่านชื่อไอเทมจากหัวการ์ด แล้วหา id จากชื่อ
    const SQ = NC.SQ; let txt = ''; for (const w of ['cardfull', 'card']) { try { if (SQ && SQ.isOpen && SQ.isOpen(w) && SQ.el) { const el = SQ.el(w); if (el && el.textContent) { txt = el.textContent.trim(); break; } } } catch (x) { } }
    let id = ''; const key0 = hpCardId();   // อุปกรณ์/วัตถุดิบ/ยา/รูน (อ่านจากหัวการ์ดที่เปิดอยู่)
    if (!key0 && S.hov && Date.now() - S.hov.t < 5000) id = S.hov.id;   // สำรอง: ไอเทมที่การ์ดเต็มโชว์ล่าสุด
    if (!key0 && !id) { if (g.toast) g.toast('🔎 ชี้ไอเทมให้การ์ดขึ้นก่อน แล้วค่อยกดปุ่ม'); return; }
    e.preventDefault(); e.stopPropagation();
    const mk = key0 || 'item:' + id, nm = key0 && key0.slice(0, 5) !== 'item:' ? key0.slice(key0.indexOf(':') + 1) : itName(key0 ? key0.slice(5) : id);
    NC.CMarket.open(mk);
    log('🔎 เปิดตลาด: ' + nm + ' (' + mk + ')'); if (g.toast) g.toast('🔎 เปิดตลาด: ' + nm);
  } catch (x) { } }, true);
  // ===== 🔥 ไอคอนของที่ขายออกบ่อย มุมขวาบนของช่องไอเทมในกระเป๋า =====
  // ยอดขาย = nc_market op 'prices' (ตัวเดียวกับที่ประเมินราคา · ขอครั้งละ ≤ 80 ชิ้น · จำ 10 นาที) · ขอเฉพาะตอนเปิดกระเป๋าและมีไอเทมที่ยังไม่มีข้อมูล · ห่างกัน ≥ 20 วิ
  // ติดผ่านฟังก์ชัน SQ.cellTags ที่เกมเรียกตอนวาดทุกช่อง (ต่อท้ายผลของเกม ไม่แก้ของเดิม) · ของผูกตัว (ซื้อขายไม่ได้) ไม่ติด
  const hotRefresh = () => { try { hotWant.clear(); hotLast = 0; if (window.NC && NC.SQ && NC.SQ.refresh) for (const w of ['bag', 'shopbag', 'store']) NC.SQ.refresh(w); } catch (e) { } };   // เปลี่ยนตั้งค่า 🔥 → วาดกระเป๋าใหม่ทันที
  const hotTTL = 1200000;   // ข้อมูลยอดขายถือว่าสด 20 นาที (เก่ากว่านี้ → สแกนใหม่ตอนเปิดหน้าต่าง)
  // รหัสตลาดของช่อง: อุปกรณ์ item:id · วัสดุ/ยา mat:/pot: · รูน rune:bl_rune_<ชนิด>_<ขั้น> (รหัสวัสดุของรูน · ตลาดแยกหมวด 'rune')
  const hotKeyOf = en => { try { if (en.kind === 'rune') return en.r && en.r.kind && en.r.tier ? 'rune:bl_rune_' + en.r.kind + '_' + en.r.tier : ''; if (!en.id) return ''; if (en.kind === 'mat' || en.kind === 'pot') return en.kind + ':' + en.id; if (en.kind === 'item' || en.kind === 'store') return 'item:' + en.id; } catch (e) { } return ''; };
  const hotFail = {};   // ชิ้นที่สแกนแล้วยังไม่ได้ข้อมูล (ถามไม่ได้/ตลาดไม่รับ) → พัก 5 นาทีก่อนลองใหม่ กันวนถามซ้ำ
  const hotWantAdd = k => { if (!hotFail[k] || Date.now() - hotFail[k] > 300000) hotWant.add(k); };
  const hotSeen = {};   // ชิ้นที่วาดโดยใช้ข้อมูลที่จำไว้ (ไม่ได้สแกนใหม่) → โชว์อายุข้อมูล
  const hotWant = new Set(); let hotLast = 0, hotBusy = false;
  const hotInstall = () => { const SQ = window.NC && NC.SQ; if (!SQ || typeof SQ.cellTags !== 'function' || SQ.cellTags._ncb) return false; const orig = SQ.cellTags;
    const f = function (p, en) { let h = orig.apply(this, arguments);
      try { if (cfg.hotBadge && en && hotKeyOf(en) && !(SQ.marksOf && (SQ.marksOf(p, en) || {}).bound)) { const k = hotKeyOf(en), rg = RNG[cfg.hotRange] || '24h', sN = Math.max(0, +cfg.hotSales || 0), c = sN > 0 ? CH[k + '|' + rg] : PC[k];
          if (!c || Date.now() - c.t > hotTTL) hotWantAdd(k); else hotSeen[k] = { t: c.t, at: Date.now() };
          const n = c ? (sN > 0 ? c.n : c.s) : 0;
          if (c && n >= Math.max(1, sN)) h += '<span title="ขายออกบ่อย · ขายได้ ' + n + ' ชิ้นใน ' + (sN > 0 ? cfg.hotRange : '7 วัน') + ' (จากตลาดกลาง)" style="position:absolute;right:2px;top:' + (en.copy && en.copy.ref ? 11 : 2) + 'px;font-size:12px;line-height:1;pointer-events:none;filter:drop-shadow(0 0 2px #000)">🔥</span>'; } } catch (e) { }
      return h; };
    f._ncb = 1; SQ.cellTags = f; return true; };
  { const hI = setInterval(() => { if (hotInstall()) clearInterval(hI); }, 3000); setTimeout(() => clearInterval(hI), 300000); }
  // ===== v1.48.80: เลือด/มานาเต็มตลอด =====
  // คำนวณจากยาที่เกมจะดื่มจริง (NC.POT.pick = ขนาดที่อยู่บนจุดตามตั้งค่าใน ESC หรืออัตโนมัติ) · ฟื้นเท่าไหร่ = NC.POT.heal (ค่ายา × (1 + VIT/INT %))
  // ขาดไป ≥ ที่ยาจะฟื้น → กดปุ่ม 1 (แดง) / 2 (ฟ้า) ทันที = ไม่เสียยาเกินหลอด · ทำงานตอนบอทรันและอยู่นอกค่ายเท่านั้น (หรือตลอดเวลาตามตัวเลือก)
  const fullSt = { t: { red: 0, blue: 0 }, n: { red: 0, blue: 0 } };
  const fullInfo = (g, color) => { try { const p = g && g.player, P = window.NC && NC.POT; if (!p || !P || !P.pick || !P.heal) return null; const red = color === 'red', top = red ? (NC.hpTop ? NC.hpTop(p) : p.maxHp) : p.maxSp, cur = red ? p.hp : p.sp; if (!(top > 0)) return null;
      const pc = Math.max(1, Math.min(100, +(red ? cfg.fullHpPct : cfg.fullSpPct) || 100)), tgt = top * pc / 100, miss = Math.max(0, Math.round(tgt - cur)), q = P.pick(p, color);   // เป้า = % ของหลอดเต็ม · ดื่มเมื่อขาดจากเป้า ≥ ที่ยาฟื้น (ไม่ดื่มจนเกินเป้า)
      return q ? { miss, q, heal: P.heal(p, q), top, cur, tgt, pc } : { miss, q: null, top, cur, tgt, pc }; } catch (e) { return null; } };
  const fullStep = () => { try { if (!(cfg.fullHp || cfg.fullSp) || (!S.running && cfg.fullWhen !== 'always')) return; const g = GM(), p = g && g.player; if (!p || p.dead > 0) return; const gm = gameMap(); if (!gm || gm === cfg.campMap) return;
      for (const [color, on, k, code] of [['red', cfg.fullHp, '1', 'Digit1'], ['blue', cfg.fullSp, '2', 'Digit2']]) { if (!on) continue;
        const cdk = color === 'red' ? 'pot' : 'sppot'; if (p.cd && p.cd[cdk] > 0) continue; if (Date.now() - fullSt.t[color] < 1200) continue;
        const f = fullInfo(g, color); if (!f || !f.q || f.heal <= 0 || f.miss < f.heal) continue;
        key(k, code); fullSt.t[color] = Date.now(); fullSt.n[color]++; } } catch (e) { } };
  setInterval(fullStep, 400);
  const fullNote = () => { if (!cfg.fullHp && !cfg.fullSp) return ''; const g = GM(), L = [], nf = v => (+v || 0).toLocaleString();
    for (const [color, on, ico, nm, col] of [['red', cfg.fullHp, '🔴', 'เลือด', '#ff6b7e'], ['blue', cfg.fullSp, '🔵', 'มานา', '#5db4ff']]) { if (!on) continue; const f = fullInfo(g, color), n = fullSt.n[color];
      let tag = '', body = '', tw = 0;
      if (!f) { tag = '<span style="color:' + C.dim + '">อ่านข้อมูลไม่ได้</span>'; }
      else if (!f.q) { tag = '<span style="color:#ff9f43">⚠ ไม่มียา</span>'; }
      else {
        const pct = f.top > 0 ? Math.max(0, Math.min(100, f.cur / f.top * 100)) : 0, full = f.miss < Math.max(1, f.heal);
        tag = full ? '<span style="color:' + C.green + '">' + (f.pc < 100 ? '✓ ถึงเป้า ' + f.pc + '%' : '✓ เต็ม') + '</span>' : '<span style="color:' + C.dim + '">ขาด <b style="color:#fff">' + nf(f.miss) + '</b></span>';
        tw = f.top > 0 && f.heal > 0 && f.heal < f.tgt ? (f.tgt - f.heal) / f.top * 100 : 0; const ticks = tw > 0 ? '<div title="ต่ำกว่าขีดนี้ = บอทดื่มยา" style="position:absolute;top:-1px;bottom:-1px;left:calc(' + tw.toFixed(2) + '% - 1px);width:2px;background:#fff;box-shadow:0 0 3px #000"></div>' : '';   // ขีดเดียว = จุดที่ HP/SP ลดลงถึงแล้วบอทดื่มยา (หลอดเต็ม − ยาที่ฟื้น)
        if (tw <= 0) tag = '<span style="color:#ff9f43">⚠ เป้าต่ำกว่ายา 1 ขวด · ไม่ดื่ม</span>';
        body = '<div style="position:relative;height:10px;border-radius:4px;background:#0003;margin:6px 0 5px"><div style="height:100%;width:' + pct.toFixed(1) + '%;background:' + col + ';border-radius:4px"></div>' + ticks + '</div>'
          + '<div style="display:flex;justify-content:space-between;gap:8px;font-size:13.5px;color:' + C.dim + '"><span>' + nf(f.cur) + ' / ' + nf(f.top) + '</span><span>ดื่ม <b style="color:#e8eaf6">' + f.q.name + '</b> ฟื้น <b style="color:' + col + '">+' + nf(f.heal) + '</b></span></div>'; }
      L.push('<div style="border-left:3px solid ' + col + ';background:' + C.bg2 + ';border-radius:8px;padding:7px 10px;margin:5px 0"><div style="display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700;color:#e8eaf6"><span>' + ico + ' ' + nm + '</span>' + tag + '</div>' + body + '<div style="font-size:12.5px;color:' + C.dim + ';margin-top:4px">' + (f && f.q && tw > 0 ? 'ขีดขาว = จุดที่บอทดื่ม (ต่ำกว่า ' + nf(f.tgt - f.heal) + ') · ' : '') + 'ใช้ยาไปแล้ว ' + n + ' ครั้ง</div></div>'); }
    return '<div style="margin:6px 0 2px">' + L.join('') + '</div>'; };
  // ===== v1.48.88: ระหว่างบอทเดินไปแมพเอง กดแดช (Shift) ทุกครั้งที่คูลดาวน์หมด · ทิศ = ไปทางจุดถัดไปของเส้นทาง =====
  // แดชของเกมอ่านทิศจาก input.mx/my (ตอน hook แดชรันก่อนระบบเดิน ค่านี้ยังเป็น 0) แล้วไปอ่านเมาส์ → ตั้งเมาส์ชั่วคราวให้ชี้ไปทางเส้นทาง แล้วคืนค่า
  // ไม่แดชเมื่อ: เส้นทางข้างหน้าไม่โล่ง · ใกล้วาร์ป (กันเข้าวาร์ปผิดอัน/พุ่งเลยวาร์ปปลายทาง) · เหลือระยะไปจุดหมายน้อย
  const wdState = { n: 0, hooked: false };
  const walkDashInstall = () => { const PU = window.NC && NC.playerUpdate; if (wdState.hooked || !PU || typeof PU.around !== 'function' || !NC.DASH || !NC.Travel) return false; wdState.hooked = true;
    PU.around('ncbot/walkdash', function (next, g, dt) { let M = null, sv = null;
      try { const T = NC.Travel, P = g && g.player;
        if (cfg.walkDash !== false && T && T.on && Date.now() - (S.walkAt || 0) < 1500 && P && !NC.DASH.want && !(P.dead > 0) && !P.dash && !P.casting && !P.channel && !P.sit && !g.paused && !(P.cd && P.cd.dash > 0) && !(NC.Auto && NC.Auto.on) && T.path && T.path[0]) {
          const w = T.path[0], dx = w[0] - P.x, dy = w[1] - P.y, d = Math.hypot(dx, dy), t = T.target;
          if (d >= 160 && !(t && t.map === g.mapId && Math.hypot(t.x - P.x, t.y - P.y) < 450)) {
            const ux = dx / d, uy = dy / d; let ok = !!g.world && typeof g.world.fits === 'function';
            for (let q = 30; ok && q <= 330; q += 30) { const x = P.x + ux * q, y = P.y + uy * 0.8 * q;
              if (!g.world.fits(x, y, 22)) ok = false; else if ((g.portals || []).some(pt => ((x - pt.x) / 150) ** 2 + ((y - pt.y) / 100) ** 2 < 1)) ok = false; }
            if (ok && (g.portals || []).some(pt => ((P.x - pt.x) / 150) ** 2 + ((P.y - pt.y) / 100) ** 2 < 1)) ok = false;
            if (ok && g.mouse) { M = g.mouse; sv = [M.active, M.wx, M.wy]; M.active = true; M.wx = P.x + ux * 100; M.wy = P.y - 60 + uy * 100; NC.DASH.press(); wdState.n++; } } }
      } catch (e) { M = null; }
      try { return next(); } finally { if (M && sv) { M.active = sv[0]; M.wx = sv[1]; M.wy = sv[2]; } } });
    return true; };
  { const wI = setInterval(() => { if (walkDashInstall()) clearInterval(wI); }, 3000); setTimeout(() => clearInterval(wI), 600000); }
  // ===== 👑 ไอคอนอุปกรณ์ของบอส มุมซ้ายบนของช่องไอเทม (กระเป๋า/คลัง) · ต่อท้ายผล SQ.cellTags แบบเดียวกับ 🔥 =====
  let bossBadgeOn = false;
  const bossBadgeInstall = () => { const SQ = window.NC && NC.SQ; if (bossBadgeOn || !SQ || typeof SQ.cellTags !== 'function') return false; const orig = SQ.cellTags;
    const f = function (p, en) { let h = orig.apply(this, arguments);
      try { if (cfg.bossBadge !== false && en && en.id && (en.kind === 'item' || en.kind === 'store') && (IT()[en.id] || {}).bossGear) h += '<span title="อุปกรณ์ของบอส" style="position:absolute;left:2px;top:' + (en.copy && en.copy.ref ? 11 : 2) + 'px;font-size:12px;line-height:1;pointer-events:none;filter:drop-shadow(0 0 2px #000)">👑</span>'; } catch (e) { }
      try { if (cfg.valBadge !== false && cfg.valKeep && en && en.id && (en.kind === 'item' || en.kind === 'store')) { const it = IT()[en.id] || {};   // 💎 ราคาตลาดถึงเกณฑ์ (ตามเงื่อนไขเดียวกับขั้นฝากคลัง · ของบอสมี 👑 แล้ว)
          if (!it.bossGear && FLT_OF[it.slot]) { const k = 'item:' + en.id, v = valOf(k), sN = Math.max(0, +cfg.valSales || 0), sold = sN > 0 ? soldIn(k, RNG[cfg.valRange] || '24h') : null;
            if (v != null && v >= +cfg.valMin && (sN <= 0 || sold == null || sold >= sN)) h += '<span title="ราคาตลาด ~' + v.toLocaleString() + ' (ถึงเกณฑ์เก็บอุปกรณ์มีราคา)" style="position:absolute;left:2px;bottom:2px;font-size:12px;line-height:1;pointer-events:none;filter:drop-shadow(0 0 2px #000)">💎</span>'; } } } catch (e) { }
      try { if (cfg.fltBadge !== false && cfg.fltOn && en && en.id && en.kind === 'item' && p) { const c = en.copy || (en.u != null && (p.bag || []).find(z => z && z.u === en.u)), K = GKo();   // 🧹 เก็บตามเงื่อนไข (ไม่ขาย) · ชิ้นที่ล็อกแล้วเกมมีไอคอนล็อกเอง → ไม่ติดซ้ำ
          if (c && c.u != null && !(K && K.is(c))) { const r = lockWhy(p, c); if (r) h += '<span title="เก็บตามเงื่อนไข: ' + r.replace(/"/g, '') + ' (ไม่ขาย)" style="position:absolute;right:2px;bottom:2px;font-size:12px;line-height:1;pointer-events:none;filter:drop-shadow(0 0 2px #000)">🧹</span>'; } } } catch (e) { }
      return h; };
    f._ncb = orig._ncb; SQ.cellTags = f; bossBadgeOn = true; return true; };
  { const bI = setInterval(() => { if (bossBadgeInstall()) clearInterval(bI); }, 3000); setTimeout(() => clearInterval(bI), 300000); }
  // ===== สถานะสแกน 🔥 โชว์ที่ช่องว่างแถบหัวกระเป๋า/คลัง =====
  const hotSt = { ph: 'idle', keys: [], rg: '24h', sN: 0, t0: 0, dur: 0, at: 0, fires: 0, total: 0 };
  const hotHas = k => hotSt.sN > 0 ? CH[k + '|' + hotSt.rg] : PC[k];
  const hotCount = k => { const c = hotHas(k); return c ? (hotSt.sN > 0 ? c.n : c.s) : 0; };
  const hotRun = async keys => { if (hotBusy || !keys.length) return; hotBusy = true; hotLast = Date.now(); S.hotScan = true;
    try { Object.assign(hotSt, { ph: 'scan', keys, rg: RNG[cfg.hotRange] || '24h', sN: Math.max(0, +cfg.hotSales || 0), t0: Date.now(), total: keys.length });
      const ok = await fetchPrices(keys), rf = () => { try { for (const w of ['bag', 'shopbag', 'store']) NC.SQ.refresh(w); } catch (e) { } };
      if (ok && hotSt.sN > 0) for (let i = 0; i < keys.length; i += 5) { await fetchChart(keys.slice(i, i + 5), hotSt.rg); if (i + 5 < keys.length) rf(); }   // ทีละ 5 ชิ้น (ตามลำดับช่องจากบนลงล่าง) แล้ววาดใหม่ → ไฟทยอยขึ้นระหว่างสแกน
      hotSt.dur = Date.now() - hotSt.t0; hotSt.at = Date.now(); for (const k of keys) { const c = hotHas(k); if (!c || Date.now() - c.t > hotTTL) hotFail[k] = Date.now(); else delete hotFail[k]; }
      if (!ok) hotSt.ph = 'fail'; else { hotSt.ph = 'done'; hotSt.fires = keys.filter(k => hotCount(k) >= Math.max(1, hotSt.sN)).length; hotSave(keys); try { for (const k of keys.filter(x => /^rune:/.test(x)).slice(0, 3)) log('🔎 🔥 ตัวอย่างรูน ' + k + ' → ราคา ' + JSON.stringify(PC[k] || null) + ' · กราฟ ' + JSON.stringify((CH[k + '|' + hotSt.rg] || {}).n)); } catch (e) { } log('🔥 สแกนของขายออกบ่อย ' + keys.length + ' ชิ้น · ใช้ ' + (hotSt.dur / 1000).toFixed(1) + ' วิ · ติดไฟ ' + hotSt.fires + ' ชิ้น'); }
      if (ok && window.NC && NC.SQ && NC.SQ.refresh) { try { for (const w of ['bag', 'shopbag', 'store']) NC.SQ.refresh(w); } catch (e) { } }
    } catch (e) { hotSt.ph = 'fail'; } finally { hotBusy = false; S.hotScan = false; for (const k of [...hotWant]) { const c = hotHas(k); if (c && Date.now() - c.t < hotTTL) hotWant.delete(k); } } };
  // จำผลไว้ข้ามการรีเฟรชหน้า (localStorage แยกคีย์ · ไม่เกิน 400 รายการ · เก็บแค่ที่อายุไม่เกิน 1 ชม.)
  const HKEY = KEY + '_hotc';
  const hotSave = keys => { try { const now = Date.now(), pc = {}, ch = {}; for (const k in PC) if (now - PC[k].t < 36e5) pc[k] = PC[k]; for (const k in CH) if (now - CH[k].t < 36e5) ch[k] = { t: CH[k].t, n: CH[k].n };
    const cut = o => Object.fromEntries(Object.entries(o).sort((x, y) => y[1].t - x[1].t).slice(0, 400)); localStorage.setItem(HKEY, JSON.stringify({ pc: cut(pc), ch: cut(ch) })); } catch (e) { } };
  try { const o = JSON.parse(localStorage.getItem(HKEY) || '{}'), now = Date.now(); for (const k in o.pc || {}) if (now - o.pc[k].t < 36e5 && !PC[k]) PC[k] = o.pc[k]; for (const k in o.ch || {}) if (now - o.ch[k].t < 36e5 && !CH[k]) CH[k] = o.ch[k]; } catch (e) { }
  // สแกนตอนเปิดหน้าต่าง: ชิ้นที่ไม่มีข้อมูล/เก่าเกิน 20 นาที → ถามทันที (ห่างกันอย่างน้อย 5 วิ)
  setInterval(() => { try { if (!cfg.hotBadge || hotBusy || !hotWant.size || Date.now() - hotLast < 5000 || !GM()) return; const keys = [...hotWant]; hotWant.clear(); hotRun(keys); } catch (e) { } }, 2000);
  const hotText = () => { const hm = t => new Date(t).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false }), sec = ms => (ms / 1000).toFixed(ms >= 10000 ? 0 : 1);
    if (hotSt.ph === 'scan') { const d = hotSt.keys.filter(k => hotHas(k) && hotHas(k).t >= hotSt.t0).length; return '🔥 กำลังสแกนของขายออกบ่อย ' + d + '/' + hotSt.total + ' ชิ้น…'; }
    if (hotSt.ph === 'done') return '🔥 สแกนเสร็จ ' + hm(hotSt.at) + ' · ' + hotSt.total + ' ชิ้น · ใช้ ' + sec(hotSt.dur) + ' วิ · ติดไฟ ' + hotSt.fires + ' ชิ้น';
    if (hotSt.ph === 'fail') return '🔥 สแกนไม่สำเร็จ (ถามตลาดไม่ได้) · จะลองใหม่ตอนเปิดหน้าต่างอีกครั้ง';
    { const now = Date.now(); let old = 0, n = 0; for (const k in hotSeen) { if (now - hotSeen[k].at > 600000) { delete hotSeen[k]; continue; } n++; old = Math.max(old, now - hotSeen[k].t); }
      if (n) { const m = Math.floor(old / 60000); return '🔥 ใช้ข้อมูลยอดขายที่จำไว้ (เก่าสุด ' + (m < 1 ? 'ไม่ถึง 1' : m) + ' นาที · เกิน 20 นาทีจะสแกนใหม่ตอนเปิดหน้าต่าง)'; } }
    return null; };
  // ข้อความสถานะ 🔥 วางที่ว่างด้านล่างหน้าต่าง (เหนือแถวน้ำหนัก/ปุ่มล่าง) ของ bag / shopbag / store
  setInterval(() => { try { const SQ = window.NC && NC.SQ; if (!SQ || !SQ.el) return; const tx = cfg.hotBadge ? hotText() : null;
    for (const w of ['bag', 'shopbag', 'store']) { const el = SQ.el(w); if (!el) continue;
      for (const o of el.querySelectorAll('.tabs .ncb-hot, .tb .ncb-hot')) o.remove();   // (รุ่นก่อนวางที่แถวแท็บ/แถบหัว)
      let sp = el.querySelector('.ncb-hot'); if (!tx) { if (sp) sp.remove(); continue; }
      const grid = el.querySelector('[data-f="grid"]'), host0 = el.querySelector('[data-f="weight"]') || el.querySelector('.ft');
      const flexRow = n => { try { const cs = n && n.parentNode && getComputedStyle(n.parentNode); return cs && cs.display === 'flex' && cs.flexDirection.indexOf('row') === 0; } catch (e) { return false; } };
      const under = w === 'shopbag' || flexRow(host0);   // หน้าต่างที่แถวล่างเป็นแถวแนวนอน (กระเป๋าตอนเปิดร้านลุง) → วางใต้ตารางช่องแทน ไม่ให้ถูกบีบ
      const host = under && grid ? grid.nextSibling : host0, par = under && grid ? grid.parentNode : host0 && host0.parentNode; if (!par || (!host && !(under && grid))) continue;
      if (!sp) { sp = document.createElement('div'); sp.className = 'ncb-hot'; sp.style.cssText = 'padding:2px 10px;font-size:10.5px;font-weight:600;color:#a86400;line-height:1.3;pointer-events:none'; }
      if (sp.parentNode !== par || sp.nextSibling !== host) par.insertBefore(sp, host);
      if (sp.textContent !== tx) sp.textContent = tx; }
    hotMarket(); } catch (e) { } }, 1000);
  // 🔥 ในหน้า "วางขาย" ของตลาดกลาง (ขั้นเลือกของ): ช่องพวกนี้เกมไม่ได้วาดผ่าน cellTags → ใส่ไอคอนทีหลังด้วยตัวตั้งเวลา
  // จับคู่ช่อง (data-cs = ลำดับ) กับของจาก NC.PremiumOnline.held(p, แท็บ) ตัวเดียวกับที่หน้านั้นใช้ (กรองสัตว์เลี้ยง/แฟชั่นเหมือนเกม)
  const hotMarket = () => { const bag = document.querySelector('#sq .cm-bag'), cells = bag ? bag.querySelectorAll('button[data-cs]') : [];
    if (!cfg.hotBadge || !cells.length) { if (!cfg.hotBadge) for (const o of document.querySelectorAll('#sq .cm-bag .ncb-hotf')) o.remove(); return; }
    const tb = document.querySelector('#sq [data-cst].on'), tab = tb && tb.dataset.cst, g = GM(), p = g && g.player, PO = window.NC && NC.PremiumOnline;
    if (!tab || tab === 'pet' || tab === 'look' || !p || !PO || !PO.held) return;
    let list = PO.held(p, tab) || []; if (tab === 'item' || tab === 'mat') list = list.filter(t => !(t && (t.pet || (t.k === 'mat' && /^pc_/.test(t.id)))) && !(t && (t.look || (t.k === 'mat' && /^fc_/.test(t.id)))));
    const rg = RNG[cfg.hotRange] || '24h', sN = Math.max(0, +cfg.hotSales || 0), now = Date.now();
    cells.forEach((b, i) => { const t = list[i], sp0 = b.querySelector('.ncb-hotf'); let on = false, n = 0;
      if (t && t.id && /^(item|mat|pot|rune)$/.test(t.k)) { const k = t.k + ':' + t.id, c = sN > 0 ? CH[k + '|' + rg] : PC[k];
        if (!c || now - c.t > hotTTL) hotWantAdd(k); else { hotSeen[k] = { t: c.t, at: now }; n = sN > 0 ? c.n : c.s; on = n >= Math.max(1, sN); } }
      if (!on) { if (sp0) sp0.remove(); return; }
      const top = b.querySelector('.rf') ? 11 : 2, ttl = 'ขายออกบ่อย · ขายได้ ' + n + ' ชิ้นใน ' + (sN > 0 ? cfg.hotRange : '7 วัน') + ' (จากตลาดกลาง)';
      if (sp0) { if (sp0.title !== ttl) sp0.title = ttl; return; }
      const sp = document.createElement('span'); sp.className = 'ncb-hotf'; sp.title = ttl; sp.textContent = '🔥'; sp.style.cssText = 'position:absolute;right:2px;top:' + top + 'px;font-size:12px;line-height:1;pointer-events:none;filter:drop-shadow(0 0 2px #000)'; b.appendChild(sp); }); };
  // ===== ชี้ไอเทม → เช็คราคาวางขายถูกสุดในตลาดกลาง แล้วโชว์ท้ายการ์ด =====
  // ค้างเมาส์ ≥ 0.5 วิ ที่ไอเทมซึ่งการ์ดขึ้นอยู่ → ส่งคำสั่ง find (เรียงราคา หน้า 0) แบบเดียวกับที่หน้าตลาดของเกมใช้ตอนวางขาย · ผลมากับ ev.seq ตรงกับคำสั่งที่ส่ง
  // (หน้าตลาดของเกมทิ้งคำตอบที่ seq ไม่ใช่ของมัน จึงไม่รบกวนหน้าตลาด) · จำผล 60 วิ · ห่างกัน ≥ 1.5 วิ · ไม่ส่งตอนหน้าตลาดเปิดอยู่
  const HP = { cache: {}, pend: null, id: '', since: 0, lastAsk: 0, hook: false };
  const hpHook = () => { try { const W = window.NC && NC.OnlineWorld; if (HP.hook || !W || !Array.isArray(W.eventHooks)) return; HP.hook = true;
    W.eventHooks.push(ev => { try { const q = HP.pend; if (!q || !ev || ev.type !== 'cmarket' || ev.kind !== 'find' || !ev.seq || W.commandSeq(q.q) !== ev.seq) return;
      const L = (ev.listings && ev.listings.list) || [], ls = L.filter(l => l && !l.mine && +l.price > 0);
      HP.cache[q.id] = { t: Date.now(), v: ls.length ? Math.min(...ls.map(l => +l.price)) : 0, n: ls.length ? (+(ev.listings && ev.listings.total) || ls.length) : 0 }; HP.pend = null; } catch (e) { } }); } catch (e) { } };
  // ข้อมูลเสริมของชิ้นที่ชี้: ราคาขายล่าสุด + ค่ากลาง 7 วัน (คำสั่ง prices) + ค่ากลาง 24 ชม. (คำสั่ง chart 24h · ถ่วงตามจำนวนชิ้นที่ขาย) · จำ 10 นาที (ใช้แคชเดียวกับ 🔥)
  const hpExtra = async k => { const id = k, X = HP.x || (HP.x = {}); if (X[id] && Date.now() - X[id].t < 600000) return; if (HP.xBusy) return; HP.xBusy = true; const prev = S.hotScan; S.hotScan = true;
    try { const ok = await fetchPrices([k]); if (ok) { await fetchChart([k], '24h'); await fetchChart([k], '30d'); await fetchSales([k]); const T = typicalOf(k, '24h'), T30 = typicalOf(k, '30d'), ch30 = CH[k + '|30d'], c = PC[k] || {}, ch = CH[k + '|24h'], nw = ((SC[k] || {}).v || []).reduce((m, z) => (+z.at > (m ? +m.at : 0) ? z : m), null);
      X[id] = { t: Date.now(), med7: c.med > 0 ? c.med : 0, last: nw && (+nw.n || 1) === 1 && +nw.price > 0 ? +nw.price : c.last > 0 ? c.last : 0, lastAt: nw ? +nw.at : 0, h24: T ? T.v : 0, n24: ch ? ch.n : null, s7: c.s > 0 ? c.s : 0, h30: T30 ? T30.v : 0, n30: ch30 ? ch30.n : null }; } } catch (e) { } finally { S.hotScan = prev; HP.xBusy = false; } };
  const ago = t => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? 'เมื่อกี้' : m < 60 ? m + ' นาทีที่แล้ว' : m < 1440 ? Math.floor(m / 60) + ' ชม.ที่แล้ว' : Math.floor(m / 1440) + ' วันที่แล้ว'; };
  // การ์ดที่ชี้ → คีย์ตลาด: อุปกรณ์ item:id · วัตถุดิบ mat:id · ยา pot:id (หาจากชื่อหัวการ์ด) · รูน rune:bl_rune_<ชนิด>_<ขั้น> (หน้าการ์ดรูนของถุงรูน)
  const hpCardId = () => { const SQ = window.NC && NC.SQ; if (!SQ || !SQ.isOpen || !SQ.el) return ''; let txt = '', rn = false;
    for (const w of ['cardfull', 'card', 'runecard']) { try { if (SQ.isOpen(w)) { const el = SQ.el(w); if (el && el.textContent) { txt = el.textContent.trim(); rn = w === 'runecard'; break; } } } catch (x) { } }
    if (!txt) return '';
    if (rn) { const R = (NC.BL && NC.BL.RUNES) || {}; let key = '', bn = 0; for (const kd in R) { const nm = R[kd] && R[kd].n; if (!nm) continue; ['I', 'II', 'III'].forEach((rm, i) => { const full = nm + ' ' + rm; if (full.length > bn && txt.startsWith(full)) { key = 'rune:bl_rune_' + kd + '_' + (i + 1); bn = full.length; } }); } return key; }
    let key = '', bn = 0; const tb = [['item', IT()], ['mat', (window.NC && NC.MATERIALS) || {}], ['pot', (window.NC && NC.POT && NC.POT.DEF) || {}]];
    for (const [kd, T] of tb) for (const k in T) { const n = T[k] && T[k].name; if (n && n.length > bn && txt.startsWith(n)) { key = kd + ':' + k; bn = n.length; } } return key; };
  // วัตถุดิบ: ราคาขายร้านลุงโกโก้ตอนนี้ (% ของราคาเต็ม) + ขายวันนี้ไปแล้ว + ขายได้อีกกี่ชิ้นก่อนต่ำกว่าเกณฑ์ (สูตรเกม: 400 ชิ้นแรกราคาเต็ม แล้วลดชิ้นละ 1/5000 ต่ำสุด 40%)
  const npcLine = id => { try { if (!id.startsWith('mat:')) return ''; const mid = id.slice(4), M = (NC.MATERIALS || {})[mid], pl = GM() && GM().player;
      if (!M || !matHoldable(pl, mid) || !(NC.Online && NC.Online.enabled)) return ''; const sold = matSoldToday(mid), pc = Math.max(40, 100 - Math.max(0, sold - 400) / 50), T = +cfg.matKeepPct > 0 ? +cfg.matKeepPct : 40, left = Math.max(0, K.MAT_FULL + (100 - T) * K.MAT_DROP / 100 - sold), u = +NC.Econ.quote(mid, 1, pl) || 0;
      const cap = K.MAT_FULL + (100 - T) * K.MAT_DROP / 100, GR6 = ['#0a7a2f', '#4f7f00', '#8a7000', '#b45f00', '#c4380f', '#c4141c'], cP = GR6[Math.max(0, Math.min(5, Math.floor((100 - pc) / 10)))], cL = left <= 0 ? GR6[5] : GR6[Math.max(0, Math.min(5, Math.floor((1 - left / cap) * 6)))];   // ไล่สีเขียว→แดง 6 ขั้น: ราคา = ทีละ 10 จุด (100–91 … 50–40) · ที่เหลือขายได้ = ทีละ 1/6 ของโควตา
      return '🏪 ขายร้านลุงโกโก้: ' + (u ? u.toLocaleString() + ' · ' : '') + 'ราคา' + (pc >= 99.5 ? '' : 'เหลือ') + ' {{c:' + cP + '|' + Math.round(pc) + '%}}' + (pc >= 99.5 ? ' ✅' : pc <= 40 ? ' (ต่ำสุดแล้ว)' : '') + '\nขายวันนี้ ' + sold.toLocaleString() + ' ชิ้น · ขายได้อีก {{c:' + cL + '|~' + Math.round(left).toLocaleString() + '}} ก่อนต่ำกว่า ' + T + '%'; } catch (e) { return ''; } };
  const hpHtml = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{\{c:(#[0-9a-f]{6})\|([^}]*)\}\}/g, '<span style="color:$1;font-weight:800">$2</span>');
  // ป้ายชื่อเล็กที่เด้งตอนชี้ช่องของในกระเป๋า/คลัง ("ชื่อ ×จำนวน") → ต่อท้ายบรรทัดราคาร้านลุงโกโก้ (หาป้ายจากข้อความ ไม่รู้คลาสของเกม · ยังไม่ได้ลองในเกมจริง)
  { let nameMap = null; const rx = /^(.+?)\s*×\s*[\d,]+$/;
    const own = el => Array.prototype.filter.call(el.childNodes, n => n.nodeType === 3).map(n => n.nodeValue).join('').trim();
    const fix = el => { try { if (!el || el.nodeType !== 1 || el.closest('.ncb-tip,#ncbot') || el.classList.contains('ncb-tip')) return; const t = own(el); if (!t || t.length > 60) { return; } const m = t.match(rx); if (!m) return;
        if (!nameMap) { nameMap = {}; for (const k in NC.MATERIALS || {}) { const n = NC.MATERIALS[k] && NC.MATERIALS[k].name; if (n && !nameMap[n]) nameMap[n] = k; } }
        const mid = nameMap[m[1].trim()]; let sp = el.querySelector(':scope > .ncb-tip'); const txt = mid && cfg.hotPrice ? npcLine('mat:' + mid) : '';
        if (!txt) { if (sp) sp.remove(); return; }
        if (!sp) { sp = document.createElement('div'); sp.className = 'ncb-tip'; sp.style.cssText = 'margin-top:4px;padding-top:4px;border-top:1px solid #0000002a;font-size:13px;font-weight:700;color:#5a3000;white-space:pre-line;line-height:1.4;pointer-events:none'; el.appendChild(sp); }
        if (sp._t !== txt) { sp._t = txt; sp.innerHTML = hpHtml(txt); } } catch (e) { } };
    try { new MutationObserver(pfWrap(ms => { for (const m of ms) { if (m.type === 'characterData') fix(m.target.parentElement); else for (const n of m.addedNodes) { if (n.nodeType === 1) fix(n); else if (n.nodeType === 3) fix(n.parentElement); } if (m.target && m.target.nodeType === 1) fix(m.target); } }, 'ตัวฟังหน้าเว็บ (ใส่ราคาป้ายของ)')).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) { } }
  // หน้าวางขายรูน: ป้ายระดับของรูนที่เลือก (ต่ำ/ปกติ/ทอง) ใต้ชื่อ · อ่านจากสีจุดมุมของช่องที่เลือก (เกมคำนวณให้แล้ว): เทา=ต่ำ · เขียว=ปกติ · ทองแดง=ทอง
  // หาช่องที่เลือกจากกรอบสีเหลือง แล้วหาจุดกลมเล็กในช่องนั้น · ไม่รู้คลาสของเกม เลยไล่ดู style ที่คำนวณแล้ว · ยังไม่ได้ลองในเกมจริง
  setInterval(() => { try { const B = document.body, old = document.querySelectorAll('.ncb-gr'); if (!B || !B.textContent.includes('ราคาต่อชิ้น')) { old.forEach(e => e.remove()); document.querySelectorAll('.ncb-gre').forEach(x => x.remove()); return; }
    const num = c => (c.match(/[\d.]+/g) || []).map(Number), yel = c => { const v = num(c); return v.length >= 3 && v[0] > 200 && v[1] > 150 && v[2] < 120 && !(v.length > 3 && v[3] === 0); };
    let title = null; const tw = document.createTreeWalker(B, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) { const t = (n.nodeValue || '').trim(); if (t.length < 60 && /^รูน.+\s(I|II|III|IV|V)$/.test(t) && !n.parentElement.closest('#ncbot,.ncb-gr,.ncb-tip') && n.parentElement.getBoundingClientRect().left > innerWidth * 0.4) { title = n.parentElement; break; } }
    if (!title) { old.forEach(e => e.remove()); return; }
    const yel2 = c => { const v = num(c); return v.length >= 3 && v[0] > 215 && v[1] > 150 && v[2] < 140 && !(v.length > 3 && v[3] < 0.3); }, yb = c => (c.match(/rgba?\([^)]*\)/g) || []).some(yel2);
    let sel = null, ycnt = 0; for (const e of document.querySelectorAll('div,button,li,span,label,img')) { if (e.closest('#ncbot')) continue; let r = e.getBoundingClientRect(); if (r.width < 20 || r.width > 95 || r.height < 20 || r.height > 95 || r.left > innerWidth * 0.55) continue;
      const cs = getComputedStyle(e); const hit = ['Top', 'Right', 'Bottom', 'Left'].some(sd => parseFloat(cs['border' + sd + 'Width']) >= 1 && yel2(cs['border' + sd + 'Color'])) || (parseFloat(cs.outlineWidth) >= 1 && yel2(cs.outlineColor)) || yb(cs.boxShadow);
      if (!hit) continue; ycnt++; let x = e; while (x && x.parentElement && (x.getBoundingClientRect().width < 40) && x.parentElement !== document.body) x = x.parentElement; r = x.getBoundingClientRect(); if (r.width >= 40 && r.width <= 95) { sel = x; break; } }
    const cvt = c => { try { if (!/^\s*(rgb|rgba)\(\s*\d+[ ,]+\d+[ ,]+\d+\s*(,|\/|\))/.test(c)) { const cv = (window.__ncCv = window.__ncCv || document.createElement('canvas').getContext('2d', { willReadFrequently: true })); cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; } } catch (e) { } return num(c); };
    const cls = bg => { const v = cvt(bg); if (!v || v.length < 3 || (v.length > 3 && v[3] < 0.5)) return null; const [R, G, Bl] = v, mx = Math.max(R, G, Bl), mn = Math.min(R, G, Bl);
      if (mx - mn < 30 && mx >= 85 && mx <= 195) return 0; if (G > R + 15 && G > Bl + 15 && G > 100) return 1; if (R > G + 15 && G > Bl + 8 && R > 100 && R < 240) return 2; return null; };
    const GR = [['ต่ำ', '#e4e6ee', '#4a5270', '#b4b9cc'], ['ปกติ', '#d7f5df', '#0a6b2c', '#7fd09a'], ['ทอง', '#fff0b3', '#8a5a00', '#e0b030']]; let g = null, dbg = [], vis = true;
    // v1.48.137: อ่านสีจุดจากลูกของช่องที่เลือกโดยตรงก่อน (ไม่ต้องให้ช่องอยู่ในจอ) · เดิมใช้การชี้จุดบนจอ ถ้าช่องที่เลือกเลื่อนอยู่นอกกรอบรายการจะชี้โดนพื้นขาว → "อ่านสีไม่ได้"
    if (sel) { try { const r0 = sel.getBoundingClientRect(), tiny = cs3 => { const w = parseFloat(cs3.width), h = parseFloat(cs3.height); return w > 0 && w <= 18 && h > 0 && h <= 18; };
        let sc = sel.parentElement; while (sc && sc !== document.body && !/(auto|scroll)/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement; if (sc && sc !== document.body) { const ar = sc.getBoundingClientRect(); vis = r0.bottom > ar.top + 2 && r0.top < ar.bottom - 2; }
        scan: for (const e of [sel].concat(Array.prototype.slice.call(sel.querySelectorAll('*')))) { const er = e.getBoundingClientRect(), small = e !== sel && er.width >= 3 && er.width <= 18 && er.height >= 3 && er.height <= 18 && r0.right - er.right <= 16 && er.top - r0.top <= 16 && er.top - r0.top >= -4;
          for (const ps of [null, '::after', '::before']) { if (ps === null && !small) continue; const cs3 = getComputedStyle(e, ps); if (ps && (cs3.content === 'none' || cs3.content === 'normal' || !tiny(cs3))) continue; const k = cls(cs3.backgroundColor); if (k !== null) { g = GR[k]; break scan; } } } } catch (e) { } }
    if (sel && !g) { const r = sel.getBoundingClientRect();
      outer: for (const dy of [5, 7, 9, 11]) for (const dx of [5, 7, 9, 11]) { for (const e of document.elementsFromPoint(r.right - dx, r.top + dy)) { if (e.closest('#ncbot,.ncb-gr')) continue;
          for (const ps of [null, '::after', '::before']) { const cs2 = getComputedStyle(e, ps), bg = cs2.backgroundColor; let k = cls(bg); if (k === null) { for (const c of ((cs2.backgroundImage || '').match(/(?:rgba?|color|oklch|oklab|lab|lch|hsla?)\([^)]*\)/g) || []).concat(cs2.borderTopColor || [])) { k = cls(c); if (k !== null) break; } } if (dx === 7 && dy === 7 && bg && !/rgba\(0, 0, 0, 0\)/.test(bg)) dbg.push((e.tagName + '.' + String(e.className).slice(0, 20) + (ps || '')) + '=' + bg); if (k !== null) { g = GR[k]; break outer; } } } } }
    let dtxt = ''; if (!g) { dtxt = sel ? 'ระดับ ? · อ่านสีไม่ได้: ' + (dbg.join(' | ') || 'ไม่เจอสีที่จุดมุม').slice(0, 160) + ' · ช่องที่เลือก' + (vis ? 'อยู่ในจอ' : 'เลื่อนอยู่นอกจอ') : 'ระดับ ? · ไม่เจอช่องที่เลือก (เจอกรอบเหลือง ' + ycnt + ')'; g = ['?', '#fde2e2', '#8a1c1c', '#e08a8a']; }
    const txt = dtxt || 'ระดับ' + g[0]; let b = title.parentElement && title.parentElement.querySelector(':scope > .ncb-gr');
    if (!b) { b = document.createElement('span'); b.className = 'ncb-gr'; b.style.cssText = 'display:inline-block;margin:4px 0 0 0;padding:2px 11px;border-radius:999px;font-size:14px;font-weight:800;pointer-events:none;border:1px solid'; title.insertAdjacentElement('afterend', b); }
    b.style.background = g[1]; b.style.color = g[2]; b.style.borderColor = g[3]; if (b.textContent !== txt) b.textContent = txt; document.querySelectorAll('.ncb-gre').forEach(x => x.remove()); } catch (e) { try { console.log('[NCB] ป้ายระดับรูน error', e); if (document.body.textContent.includes('ราคาต่อชิ้น') && !document.querySelector('.ncb-gre')) { const d = document.createElement('div'); d.className = 'ncb-gre'; d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;background:#fde2e2;color:#8a1c1c;border:1px solid #e08a8a;border-radius:8px;padding:4px 10px;font:700 12px sans-serif;pointer-events:none'; d.textContent = 'ป้ายระดับรูนพัง: ' + (e && e.message); document.body.appendChild(d); } } catch (e2) { } } }, 500);
  // เก็บค่าสุ่มจริง (qb/qd) ของรูนจากข้อมูลตลาดที่เซิร์ฟเวอร์ส่งมาให้เกม (event cmarket/find) → ใช้ตัดเกรดแบบเป๊ะแทนการคิดจากตัวเลขที่ปัดทศนิยม
  // ไม่รู้ชื่อฟิลด์จริง จึงไล่หา qb/qd ในทุกชั้นของข้อมูลแต่ละรายการ · ถ้าไม่เจอจะบันทึกหน้าตาข้อมูลลง Console (ขึ้นต้น [NCB] ตลาดรูน) ให้ดูต่อ · ยังไม่ได้ลองในเกมจริง
  const RG = window.__ncRG || (window.__ncRG = { list: null, t: 0, hook: false, logT: 0 });
  const rgFind = (o, d) => { if (!o || typeof o !== 'object' || d > 4) return null; if (typeof o.qb === 'number' || typeof o.qd === 'number') { let q = typeof o.qb === 'number' ? o.qb : o.qd; try { const ro = (NC.BL.RUNES[o.kind] || {}).roll || {}; if (ro.bonus && typeof o.qb === 'number') q = o.qb; else if (typeof o.qd === 'number') q = o.qd; } catch (e) { } return { q, qb: o.qb, qd: o.qd, kind: o.kind }; }
    for (const k in o) { const r = rgFind(o[k], d + 1); if (r) return r; } return null; };
  setInterval(() => { try { const W = window.NC && NC.OnlineWorld; if (RG.hook) return; if (!W || !Array.isArray(W.eventHooks)) return; RG.hook = true;
    RG.wait = RG.wait || new Map(); W.eventHooks.push(ev => { try { if (ev && ev.type === 'error' && ev.seq && RG.pq && RG.pq.length) { const i0 = RG.pq.findIndex(p => W.commandSeq(p.q) === ev.seq); if (i0 >= 0) { let why = ''; try { why = W.thaiError ? W.thaiError(ev) : ''; } catch (e) { } RG.pq.splice(i0, 1)[0].res({ refused: why || String(ev.message || 'ปฏิเสธ') }); return; } } if (RG.dbg > 0 && ev) { RG.dbg--; const er = ev.error || ev.err || ev.reason || ev.msg || ev.message; (RG.seen = RG.seen || []).push(ev.type + '/' + ev.kind + '/seq' + ev.seq + (er ? '/' + JSON.stringify(er).slice(0, 80) : '')); console.log('[NCB] ราคารูน เห็นอีเวนต์:', RG.seen[RG.seen.length - 1], Object.keys(ev).join(',')); } if (!ev || ev.type !== 'cmarket' || ev.kind !== 'find') return; if (ev.seq && RG.pq && RG.pq.length) { const i = RG.pq.findIndex(p => W.commandSeq(p.q) === ev.seq); if (i >= 0) { const p = RG.pq.splice(i, 1)[0]; p.res(ev); return; } } const L = (ev.listings && ev.listings.list) || []; if (!L.length) return; const rs = L.map(l => { const r = rgFind(l, 0); if (r) r.seller = String(l.seller || ''); return r; });
      if (rs.some(Boolean)) { RG.list = rs; RG.t = Date.now(); } } catch (e) { } }); } catch (e) { } }, 1000);
  // หน้าวางขายรูน: บรรทัด 'ถูกสุดตอนนี้' แยกตามเกรด (ทอง/ปกติ/ต่ำ) ของรูนชนิด+ขั้นที่เลือก · ขอรายการตลาดเรียงราคา (ครั้งละหน้า ~20 ชิ้น สูงสุด 5 หน้า หยุดเมื่อเจอทอง)
  // ตัดเกรดแต่ละรายการด้วย NC.BL.rollGrade จากค่าสุ่มจริงที่เซิร์ฟเวอร์ส่งมา · ขอเฉพาะตอนเลือกรูน จำผล 60 วิ · id ของรูนในตลาดเดาจากข้อมูลที่เห็น: bl_<ชนิด>_<ขั้น> · ยังไม่ได้ลองในเกมจริง
  const GPN = { gold: 'ทอง', plain: 'ปกติ', grey: 'ต่ำ' }, GPC = { gold: '#8a5a00', plain: '#0a6b2c', grey: '#4a5270' };
  const gpScan = async (W, kind, tier) => { const out = {}; let pages = 0, any = false, idx = 0; const IDS = ['bl_rune_' + kind + '_' + tier]; RG.dbg = 8; RG.seen = []; RG.why = '';
    for (let pg = 0; pg < 5; pg++) { let ev = null, L = [];
      for (; idx < IDS.length; idx++) { const q = { action: 'cmarket', kind: 'find', find: { k: 'rune', ids: [IDS[idx]], sort: 'price', page: pg } };
        ev = await new Promise(res => { const P = { q, res }; RG.pq = RG.pq || []; RG.pq.push(P); try { W.send(q); } catch (e) { RG.why = 'W.send พัง: ' + (e && e.message); RG.pq = RG.pq.filter(x => x !== P); res(null); return; }
          setTimeout(() => { if (RG.pq.includes(P)) { RG.pq = RG.pq.filter(x => x !== P); RG.why = (RG.why ? RG.why + ' · ' : '') + IDS[idx] + ' หมดเวลา 8 วิ' + (W.commandSeq(q) ? ' (ส่งแล้ว seq ' + W.commandSeq(q) + ')' : ' (ยังไม่ถูกส่ง)'); res(null); } }, 8000); });
        L = (ev && ev.listings && ev.listings.list) || []; if (L.length || pg) break; }
      if (idx >= IDS.length) idx = IDS.length - 1;
      if (!ev) return pg ? { out, pages, partial: true } : null; if (!L.length) break; pages = pg + 1;
      for (const l of L) { if (!l || l.mine || !(+l.price > 0)) continue; const r = rgFind(l, 0); if (!r) continue; let gg = ''; try { gg = NC.BL.rollGrade(r.kind || kind, r.qb, r.qd); } catch (e) { } if (!gg) continue; any = true; if (out[gg] == null) out[gg] = +l.price; }
      if (out.gold != null || L.length < 20) break; await new Promise(r => setTimeout(r, 700)); }
    return { out, pages, any }; };
  setInterval(() => { try { const B = document.body, olds = document.querySelectorAll('.ncb-gp'); if (!B || !B.textContent.includes('ราคาต่อชิ้น')) { olds.forEach(e => e.remove()); return; }
    const W = window.NC && NC.OnlineWorld, R = (window.NC && NC.BL && NC.BL.RUNES) || {}; if (!W || !W.send || !W.commandSeq || !RG.wait) return;
    let title = null, kind = '', tier = 0; const tw = document.createTreeWalker(B, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n && !title; n = tw.nextNode()) { const t = (n.nodeValue || '').trim(), pe = n.parentElement; if (t.length > 60 || !/^รูน.+\s(I|II|III)$/.test(t) || pe.closest('#ncbot,.ncb-gr,.ncb-gp,.ncb-tip') || pe.getBoundingClientRect().left < innerWidth * 0.4) continue;
      let bn = 0; for (const kd in R) { const nm = R[kd] && R[kd].n; if (!nm || !t.startsWith(nm + ' ') || nm.length <= bn) continue; const ti = ['I', 'II', 'III'].indexOf(t.slice(nm.length + 1)); if (ti >= 0) { kind = kd; tier = ti + 1; bn = nm.length; title = pe; } } }
    if (!title) { olds.forEach(e => e.remove()); return; }
    const key = kind + '|' + tier, GC = RG.gc || (RG.gc = {}), c = GC[key], now = Date.now(), fresh = c && now - c.t < (c.res ? 60000 : 20000);
    if (!fresh && !RG.gBusy) { RG.gBusy = true; gpScan(W, kind, tier).then(res => { GC[key] = { t: Date.now(), res, why: RG.why + ' · อีเวนต์ที่เห็น: ' + ((RG.seen || []).join(' ; ') || 'ไม่มี') }; }).catch(e => { GC[key] = { t: Date.now(), res: null, why: 'พัง: ' + (e && e.message) }; }).finally(() => { RG.gBusy = false; }); }
    let html = '';
    if (!c) html = 'กำลังหาราคาถูกสุดแต่ละระดับ…';
    else if (!c.res) html = 'หาราคาถูกสุดไม่ได้ (ขอข้อมูลตลาดไม่สำเร็จ)<br><span style="font-size:11px;opacity:.85">' + String(c.why || '').replace(/</g, '&lt;') + '</span>';
    else if (!c.res.pages) html = 'ตอนนี้ไม่มีรูนนี้วางขาย';
    else if (!c.res.any) html = 'รูนนี้ไม่มีระดับให้แยก';
    else { const bits = ['gold', 'plain', 'grey'].filter(g => c.res.out[g] != null).map(g => '<span style="color:' + GPC[g] + ';font-weight:800">' + GPN[g] + ' ' + c.res.out[g].toLocaleString() + '</span>');
      html = 'ถูกสุดตอนนี้ · ' + (bits.join(' · ') || '-') + (c.res.out.gold == null ? ' · <span style="color:' + GPC.gold + '">ทอง ' + (c.res.partial ? 'ยังไม่เจอ' : c.res.pages >= 5 ? 'ไม่เจอใน ~100 รายการแรก' : 'ไม่มีวางขาย') + '</span>' : ''); }
    const host = title.parentElement; if (!host) return; let d = host.querySelector(':scope > .ncb-gp');
    if (!d) { d = document.createElement('div'); d.className = 'ncb-gp'; d.style.cssText = 'margin:6px 0 2px 0;padding:3px 9px;border-radius:8px;font-size:13px;background:#fffaf0;border:1px solid #e6d6a8;color:#5a3000;pointer-events:none;display:inline-block'; const bd = host.querySelector(':scope > .ncb-gr'); (bd || title).insertAdjacentElement('afterend', d); }
    if (d.innerHTML !== html) d.innerHTML = html; } catch (e) { } }, 700);
  // หน้าซื้อรูนในตลาดกลาง (รายชื่อ 'คนที่วางขาย'): ป้ายระดับ (ต่ำ/ปกติ/ทอง) ต่อท้ายกรอบค่าสุ่มของแต่ละคน · หน้านี้ไม่มีจุดสี เลยคิดจากตัวเลข:
  // สัดส่วนในช่วง (ค่า−ต่ำสุด)/(สูงสุด−ต่ำสุด) · ตามช่วงสุ่มของเกม −25%…+10%: ≥0.857 = ทอง · ≥0.714 = ปกติ · ต่ำกว่า = ต่ำ (ตรวจเทียบกับจุดสีในเกม 3 ตัวอย่างตรงกัน)
  // ตัวเลขบนหน้าจอถูกปัดทศนิยม → ถ้าใกล้เส้นแบ่งจนตัดสินไม่ได้ จะขึ้นสองระดับ เช่น ปกติ/ทอง · ทำเฉพาะกรอบแรกของแต่ละแถว · ยังไม่ได้ลองในเกมจริง
  setInterval(() => { try { const B = document.body; if (!B || !B.textContent.includes('คนที่วางขาย')) { document.querySelectorAll('.ncb-gb').forEach(e => e.remove()); return; }
    // ป้ายระดับใช้ได้เฉพาะ "รูน" (คีย์ของหน้าต่างตลาดขึ้นต้น rune:) · อาวุธ/อุปกรณ์เป็น item: ไม่มีระดับแบบนี้ → ไม่แสดง
    { let isRune = false; try { const st = NC.CMarket && NC.CMarket.state && NC.CMarket.state(); isRune = !!(st && st.sheet && st.sheet.kind === 'item' && /^rune:/.test(String(st.sheet.key || ''))); } catch (e) { }
      if (!isRune) { document.querySelectorAll('.ncb-gb').forEach(e => e.remove()); return; } }
    const RX = /([-+]?\d+(?:\.\d+)?)\s*[^\d()·]{0,24}\(\s*([-+]?\d+(?:\.\d+)?)\s*[–-]\s*([-+]?\d+(?:\.\d+)?)[^\d()]{0,24}\)/, T0 = 0.25 / 0.35, T1 = 0.30 / 0.35;
    const NM = ['ต่ำ', 'ปกติ', 'ทอง'], ST = [['#e4e6ee', '#4a5270', '#b4b9cc'], ['#d7f5df', '#0a6b2c', '#7fd09a'], ['#fff0b3', '#8a5a00', '#e0b030']], gr = f => f >= T1 - 1e-9 ? 2 : f >= T0 - 1e-9 ? 1 : 0;
    const rows = new Set(), used = new Set(), tw = document.createTreeWalker(B, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) { const pe = n.parentElement; if (!pe || pe.closest('#ncbot,.ncb-gr,.ncb-gb,.ncb-tip')) continue; const t = (n.nodeValue || '').replace(/\s+/g, ' ').trim(); if (t.length > 80 || t.length < 8 || /^รูน/.test(t) || !/[–-]/.test(t)) continue;
      const m = t.match(RX); if (!m) continue; const row = pe.parentElement && pe.parentElement.parentElement || pe; if (rows.has(row)) continue; rows.add(row);
      const v = +m[1], lo = +m[2], hi = +m[3]; if (!(hi > lo) || !isFinite(v)) continue; const dec = (m[1].split('.')[1] || '').length, e = 0.5 * Math.pow(10, -dec) / (hi - lo), f = (v - lo) / (hi - lo);
      const ri = rows.size - 1, fresh = RG.list && Date.now() - RG.t < 600000, okq = r => r && isFinite(r.q) && Math.abs((r.q + 0.25) / 0.35 - f) <= e + 0.02; let ex = null;
      if (fresh) { let anc = pe, cand = []; for (let i = 0; i < 6 && anc && anc !== document.body; i++, anc = anc.parentElement) { const tx = (anc.textContent || '').replace(/\s+/g, ' ').trim(); cand = RG.list.filter(r => r && r.seller && tx.startsWith(r.seller)); if (!cand.length) cand = RG.list.filter(r => r && r.seller && tx.includes(r.seller)); if (cand.length) break; }
        if (cand.length) { ex = cand.length === 1 ? cand[0] : (cand.filter(r => !used.has(r) && okq(r))[0] || null); if (ex) used.add(ex); } else if (okq(RG.list[ri])) ex = RG.list[ri]; }
      let xg = null; if (ex && isFinite(ex.q)) { xg = ex.q >= 0.05 - 1e-9 ? 2 : ex.q >= 0 ? 1 : 0; try { const gg = NC.BL.rollGrade(ex.kind, ex.qb, ex.qd); if (gg) xg = gg === 'gold' ? 2 : gg === 'plain' ? 1 : 0; } catch (e2) { } }
      const a = xg !== null ? xg : gr(f - e), z = xg !== null ? xg : gr(f + e), txt = a === z ? 'ระดับ' + NM[a] : 'ระดับ ' + NM[a] + ' หรือ ' + NM[z] + ' (ตัดสินไม่ได้)', st = a === z ? ST[a] : ['#f1f1f4', '#555a6b', '#9aa0b4'];
      let b = pe.nextElementSibling; if (!b || !b.classList.contains('ncb-gb')) { b = document.createElement('span'); b.className = 'ncb-gb'; b.style.cssText = 'display:inline-block;margin-left:6px;padding:0 9px;border-radius:999px;font-size:12px;font-weight:800;line-height:18px;vertical-align:middle;pointer-events:none;border:1px solid;white-space:nowrap'; pe.insertAdjacentElement('afterend', b); }
      b.style.background = st[0]; b.style.color = st[1]; b.style.borderColor = st[2]; b.style.borderStyle = a === z ? 'solid' : 'dashed'; if (b.textContent !== txt) b.textContent = txt; }
    document.querySelectorAll('.ncb-gb').forEach(b => { const p = b.previousElementSibling; if (!p || !RX.test((p.textContent || '').replace(/\s+/g, ' '))) b.remove(); }); } catch (e) { } }, 500);
  setInterval(() => { try { const SQ = window.NC && NC.SQ; if (!SQ || !SQ.el) return;
    const rm = () => { for (const w of ['cardfull', 'card', 'runecard']) { try { const el = SQ.el(w), o = el && el.querySelector('.ncb-hp'); if (o) o.remove(); } catch (x) { } } };
    if (!cfg.hotPrice || !GM()) { rm(); return; } hpHook();
    const id = hpCardId(); if (!id) { HP.id = ''; return; }
    const now = Date.now(); if (id !== HP.id) { HP.id = id; HP.since = now; }
    const c = HP.cache[id], fresh = c && now - c.t < 60000;
    if (!fresh && now - HP.since >= 500 && !HP.pend && now - HP.lastAsk >= 1500 && !SQ.isOpen('cmarket')) { const W = NC.OnlineWorld;
      if (W && W.send && W.commandSeq) { const ci = id.indexOf(':'), q = { action: 'cmarket', kind: 'find', find: { k: id.slice(0, ci), ids: [id.slice(ci + 1)], sort: 'price', page: 0 } }; HP.pend = { q, id, t: now }; HP.lastAsk = now; try { W.send(q); } catch (e) { HP.pend = null; } } }
    if (HP.pend && now - HP.pend.t > 8000) HP.pend = null;   // ไม่มีคำตอบ → เลิกรอ
    if (now - HP.since >= 500) hpExtra(id);
    const parts = [];   // แบ่งเป็นกล่องสีคนละสี: m = ตลาดกลาง (เหลืองอุ่น) · n = ร้านลุงโกโก้ (ฟ้า) · k = คีย์ลัด (เทา)
    if (fresh) { const x = (HP.x || {})[id], f = n => Math.round(n).toLocaleString();
      const E = t => hpHtml(t), rowH = (lab, val, cnt) => '<div style="display:flex;align-items:baseline;gap:8px"><span style="min-width:104px">' + E(lab) + '</span><b style="font-size:13px;color:#5a3000">' + E(val) + '</b>' + (cnt ? '<span style="margin-left:auto;background:#ffdf99;border-radius:6px;padding:0 7px;color:#6b3d00;white-space:nowrap">' + E(cnt) + '</span>' : '') + '</div>';
      const mh = '<div style="font-size:12.5px">🛒 ถูกสุดตอนนี้ <b style="font-size:15px;color:#0b4fcf;background:#fffaf0;border-radius:6px;padding:0 6px">' + E(c.v ? f(c.v) : '') + '</b>' + (c.v ? '' : 'ไม่มีคนวางขาย') + '</div>' + (c.v && c.n > 0 ? '<div style="margin-top:2px">มีวางขายอยู่ <b style="color:#5a3000">' + E(c.n.toLocaleString()) + '</b> รายการ</div>' : '') +
        (x ? '<div style="margin-top:2px">ขายล่าสุด: <b style="color:#5a3000">' + E(x.last ? f(x.last) : '-') + '</b>' + (x.lastAt ? ' (' + E(ago(x.lastAt)) + ')' : '') + '</div><div style="height:1px;background:#0000001f;margin:4px 0"></div>' +
          rowH('ราคากลาง 24 ชม.', x.h24 ? f(x.h24) : x.n24 === 0 ? 'ไม่มีขาย' : '-', x.h24 && x.n24 > 0 ? 'ขาย ' + f(x.n24) + ' ชิ้น' : '') +
          rowH('ราคากลาง 7 วัน', x.med7 ? f(x.med7) : '-', x.med7 && x.s7 > 0 ? 'ขาย ' + f(x.s7) + ' ครั้ง' : '') +
          rowH('ราคากลาง 30 วัน', x.h30 ? f(x.h30) : x.n30 === 0 ? 'ไม่มีขาย' : '-', x.h30 && x.n30 > 0 ? 'ขาย ' + f(x.n30) + ' ชิ้น' : '') : '<div>กำลังดึงราคาที่ขายออก…</div>');
      parts.push(['m', '', mh]);   // กล่องตลาดกลาง: ราคาตัวหนา · จำนวนที่ขายเป็นป้ายแยกชิดขวา
      if (cfg.mktHot && cfg.mktKey) parts.push(['k', '⌨ กด ' + cfg.mktKey + ' = เปิดตลาดชิ้นนี้']); }
    else if (now - HP.since >= 500) parts.push(['m', '🛒 กำลังเช็คราคา…']); else return;
    const BS = { m: 'background:#fff1cf;color:#8a4f00', n: 'background:#dcecff;color:#1f3d6b', k: 'background:#eceff6;color:#4a5270' }, html = parts.map(([k, t, raw]) => '<div style="' + BS[k] + ';border-radius:7px;padding:4px 8px;' + (raw ? '' : 'white-space:pre-line') + '">' + (raw || hpHtml(t)) + '</div>').join('');
    for (const w of ['cardfull', 'card', 'runecard']) { try { if (!SQ.isOpen(w)) continue; const el = SQ.el(w); if (!el) continue; let sp = el.querySelector('.ncb-hp');
      if (!sp) { sp = document.createElement('div'); sp.className = 'ncb-hp'; sp.style.cssText = 'padding:6px 8px 7px;font-size:11.5px;font-weight:700;border-top:1px solid #e3e8f1;pointer-events:none;display:flex;flex-direction:column;gap:5px;line-height:1.35'; el.appendChild(sp); }
      if (sp._t !== html) { sp._t = html; sp.innerHTML = html; } } catch (x) { } } } catch (e) { } }, 400);
  const ntp = (...xs) => '<div style="color:' + C.dim + ';font-size:14px;line-height:1.5;margin:3px 0 2px">' + xs.filter(Boolean).map(x => '<div style="display:flex;gap:4px"><span>•</span><span>' + x + '</span></div>').join('') + '</div>';   // คำอธิบายแบบข้อสั้นๆ ทีละบรรทัด (แสดงเต็ม · ใช้ในแผงข้าง)
  // คำอธิบายในแผงตั้งค่า: มี ≥ 2 ข้อ → พับเก็บเป็นแถบ ⓘ กดกาง/พับ (จำสถานะต่อกล่อง) · 1 ข้อ → แสดงเลย · ปุ่มล่างสุด = กาง/พับทั้งหมด
  const nt = (...xs) => { const L = xs.filter(Boolean); if (L.length < 2) return ntp(...L); let h = 0; const sg = L[0].replace(/<[^>]*>/g, ''); for (let i = 0; i < sg.length; i++) h = (h * 31 + sg.charCodeAt(i)) | 0;
    const id = 'n' + (h >>> 0).toString(36), st = (S.noteOpen || {})[id], op = st !== undefined ? st : !!S.noteAll;
    return '<div style="margin:4px 0 2px"><div data-a="note" data-f="' + id + '" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-size:13px;color:#8a93bd;padding:2px 8px;border-radius:999px;background:rgba(138,147,189,.12)">ⓘ คำอธิบาย <span style="opacity:.75">' + (op ? 'ซ่อน ▴' : L.length + ' ข้อ ▾') + '</span></div>' +
      (op ? '<div style="color:' + C.dim + ';font-size:13.5px;line-height:1.6;margin:5px 0 2px;padding-left:2px">' + L.map(x => '<div style="display:flex;gap:5px;margin-bottom:3px"><span style="opacity:.6">•</span><span>' + x + '</span></div>').join('') + '</div>' : '') + '</div>'; };
  const potNote = () => nt('ต้มเมื่อ <b style="color:#cfd6ff">ถูกกว่าซื้อ</b> และ <b style="color:#cfd6ff">คุ้มกว่าขายวัสดุ</b> ไม่งั้นซื้อไซส์เดียวกันแทน' + (cfg.buyPots ? '' : ' <b style="color:#ff8f8f">(ปิดซื้อยาอยู่)</b>'));
  const box = (ic, t, col, inner, rt) => '<div style="margin:10px 0 0;border:1px solid ' + col + '55;border-left:4px solid ' + col + ';border-radius:10px;padding:4px 10px 6px;background:linear-gradient(135deg,' + col + '18,transparent 70%)"><div style="font-size:16px;font-weight:700;color:' + col + ';margin:3px 0 2px;display:flex;align-items:center;gap:6px"><span style="flex:1;min-width:0">' + ic + ' ' + t + '</span>' + (rt || '') + '</div>' + inner + '</div>';   // rt = ปุ่มเล็กชิดขวาของหัวกล่อง (ไม่ใส่ = เหมือนเดิม)   // กล่องสีแยกหมวด กันตั้งค่าผิดช่อง
  // 🔄 คัดกรองของในคลัง: สวิตช์ + สถานะล่าสุด + ปุ่มดูรายการ/ทำตอนนี้ + รายการตัวอย่าง (ดูอย่างเดียว)
  // ⚖️ กล่องฝากขายตลาด: สวิตช์ · หมวด · กติกาตั้งราคา · ปุ่มดู/วางตอนนี้ · รายการพร้อมช่องราคาตั้งเอง
  // แถบพับ (สรุปค่าที่ตั้งไว้ในบรรทัดเดียว) + ปุ่ม ⓘ (คำอธิบายขึ้นตอนชี้เมาส์) · สถานะพับเก็บใน S.fold
  { const st = document.createElement('style'); st.textContent = '.ncfold{transition:filter .12s}.ncfold:hover{filter:brightness(1.35)}@keyframes ncbBlink{0%,100%{box-shadow:0 6px 24px rgba(0,0,0,.45)}50%{box-shadow:0 0 0 3px rgba(217,83,79,.6),0 6px 24px rgba(0,0,0,.45)}}@media (prefers-reduced-motion:reduce){#ncbot{animation:none!important}}'; document.head.appendChild(st); }
  const hexA = (c, a) => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c || ''); return m ? 'rgba(' + parseInt(m[1], 16) + ',' + parseInt(m[2], 16) + ',' + parseInt(m[3], 16) + ',' + a + ')' : 'rgba(124,198,250,' + a + ')'; };
  // v1.48.109 กล่องตั้งค่าต่อประเภท (พับได้): สรุปค่าที่ตั้งอยู่บนหัว · ปุ่มคัดลอกค่าไปทุกประเภท
  const fltSum = g => { const kt = fltKeepTop(g), r = +cfg['fltR_' + g] || 0, sc = +cfg['fltS_' + g] || 0, gr = +cfg['fltG_' + g] || 0, P = [];
    if (kt >= 0) P.push(FLT_RN[kt] + (kt < 3 ? '+' : '')); if (r > 0) P.push('ออปชัน ≥' + r); if (sc > 0) P.push('คะแนน ≥' + sc);
    if (cfg['fltL_' + g] === 'top') P.push('โชคท็อป'); else if (cfg['fltL_' + g] === 'mid') P.push('โชคกลางขึ้นไป'); if (gr > 0) P.push('เกรด ≥' + FLT_GN[gr]);
    return P.length ? P.join(cfg['fltM_' + g] === 'and' ? ' และ ' : ' · ') : 'ไม่เก็บเลย'; };
  const FLT_ICO = { weapon: '⚔️', hat: '🎩', top: '👕', pants: '👖', cape: '🧣', shield: '🛡️', acc: '💍', glasses: '👓' };
  const fltLab = (on, t) => '<span style="color:' + (on ? '#ffd873' : C.dim) + ';font-weight:' + (on ? 700 : 400) + ';opacity:' + (on ? 1 : 0.5) + '">' + t + '</span>';   // ข้อที่เปิดใช้ = ตัวหนังสือเหลืองหนา · ข้อที่ปิด = จาง
  // v1.48.118 ข้อจำกัดช่องกรอกอ่านจากข้อมูลเกมสดๆ (NC.ITEMS · ชิ้นที่มีออปชัน = it.inst ไม่ใช่แฟชั่น): เลเวลต่ำสุด/สูงสุด · ระดับที่มี · ประเภทไม่มีชิ้นมีออปชัน = แสดงหมายเหตุแทนช่องตั้งค่า
  // อ่านไม่ได้ (เกมยังไม่โหลด/เปลี่ยนโครงสร้าง) → ถอยไปช่วงกว้าง (แถว 4 · เลเวล 99) ไม่บล็อกการตั้งค่า
  const FLT_MAXROWS = () => { const G = GR(); return Math.max(1, +(G && G.MAX_ROWS) || 4); }, FLT_MAXLV = () => Math.max(1, +(window.NC && NC.LV_MAX) || 99);
  const fltInfo = (g) => { S.fltInfoC = S.fltInfoC || { t: 0, v: {} }; const c = S.fltInfoC, now = Date.now(); if (now - c.t > 4000) { c.t = now; c.v = {}; }
    if (c.v[g]) return c.v[g]; const I = IT(), slots = (FLT_G.find(x => x[0] === g) || [0, 0, []])[2], keys = Object.keys(I), r = { ready: keys.length > 50, n: 0, lvMin: 0, lvMax: 0, rar: new Set() };
    if (r.ready) for (const id of keys) { const it = I[id]; if (!it || !it.inst || it.rarity === 'fashion' || slots.indexOf(it.slot) < 0) continue; const lv = it.lvReq || 1; if (!r.n || lv < r.lvMin) r.lvMin = lv; if (lv > r.lvMax) r.lvMax = lv; r.n++; r.rar.add(it.rarity); }
    return (c.v[g] = r); };
  const fltLimits = (g) => { const f = fltInfo(g), mr = FLT_MAXROWS(), ml = f.ready && f.n ? Math.min(f.lvMax, FLT_MAXLV()) : FLT_MAXLV(); LIM['fltR_' + g] = [0, mr]; return { f, mr, ml }; };
  const fltNoItemsNote = () => { const L = FLT_G.filter(([g]) => { const f = fltInfo(g); return f.ready && !f.n; }).map(x => x[1]); return L.length ? '<div style="font-size:13px;color:' + C.dim + ';margin:4px 0 2px;line-height:1.4">' + L.join(', ') + ': ตอนนี้ยังไม่มีชิ้นที่มีออปชัน บอทไม่แตะ (ไม่มีอะไรให้ตั้ง) · ถ้าเกมเพิ่มภายหลัง กล่องตั้งค่าจะขึ้นมาเอง</div>' : ''; };
  const fltSlotFold = (g, nm) => { const { f, mr, ml } = fltLimits(g), N = k => +cfg[k + g] || 0, lk = cfg['fltL_' + g] === 'top' || cfg['fltL_' + g] === 'mid';
    if (f.ready && !f.n) return '';   // ประเภทที่ตอนนี้ไม่มีชิ้นมีออปชัน (ตอนนี้คือแว่น): ไม่แสดงกล่อง ตั้งไปก็ไม่มีประโยชน์ · มีหมายเหตุบรรทัดเดียวใต้รายการ · ถ้าเกมเพิ่มชิ้นภายหลัง กล่องกลับมาเอง
    const noItems = false;
    const RK = ['common', 'rare', 'epic', 'legend'], kopts = ['ไม่ใช้'].concat(FLT_KB.filter((o, i) => !f.ready || !f.n || f.rar.has(RK[i]) || cfg['fltK_' + g] === o));
    // แถวตั้งค่าบรรทัดเดียว: ชื่อ (เหลือง+หนาเมื่อเปิดใช้ · จางเมื่อปิด) ซ้าย · ช่องกรอก/เลือกขวา · ป้ายสั้นไม่ให้ตกบรรทัด (ช่วงที่ใส่ได้อยู่ในวงเล็บ) · "0/ไม่ใช้ = ปิดข้อนั้น" บอกที่หัวหมวด
    const W150 = h => h.replace(/<select([^>]*?)style="/, '<select$1style="width:150px;box-sizing:border-box;');
    const noteNo = noItems ? '<div style="font-size:13px;color:#ffd873;opacity:.9;margin:2px 0 4px">ตอนนี้ยังไม่มีชิ้นที่มีออปชันในประเภทนี้ · บอทยังไม่แตะ · ตั้งไว้ล่วงหน้าได้ จะมีผลเมื่อเกมเพิ่มชิ้น</div>' : '';
    return fold('flt_' + g, '<div><b>' + nm + '</b>' + (noItems ? ' <span style="font-size:12px;color:' + C.dim + '">· ยังไม่มีชิ้น</span>' : '') + '</div><div title="' + fltSum(g) + '" style="color:' + C.dim + ';font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + fltSum(g) + '</div>',
      noteNo + row(fltLab(1, 'เก็บเมื่อ'), W150(selk('fltM_' + g, [['or', 'ตรงข้อใดข้อหนึ่ง'], ['and', 'ตรงครบทุกข้อ']]))) +
      row(fltLab(fltKeepTop(g) >= 0, 'เก็บชิ้นระดับ'), W150(sel('fltK_' + g, kopts))) +
      row(fltLab(N('fltR_') > 0, 'ออปชัน (0–' + mr + ' แถว)'), inp('fltR_' + g, 70)) +
      row(fltLab(N('fltS_') > 0, 'คะแนนชิ้น (0–100)'), inp('fltS_' + g, 70)) +
      row(fltLab(lk, 'โชคของชิ้น'), W150(selk('fltL_' + g, [['0', 'ไม่ใช้'], ['mid', 'กลาง ขึ้นไป'], ['top', 'ท็อปเท่านั้น']]))) +
      row(fltLab(N('fltG_') > 0, 'เกรดชิ้น'), W150(selk('fltG_' + g, [['0', 'ไม่ใช้'], ['1', 'เงา ขึ้นไป'], ['2', 'วาว ขึ้นไป'], ['3', 'แวววาว ขึ้นไป'], ['4', 'เจิดจ้า ขึ้นไป'], ['5', 'ราตรีเท่านั้น']]))) +
      '<div style="margin:6px 0 2px"><button data-a="fltcopy" data-g="' + g + '" title="เอาค่าของ ' + nm + ' ไปใส่ทุกประเภท" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">📋 ใช้ค่านี้กับทุกประเภท</button></div>', '#ff9f6b', FLT_ICO[g]); };
  // v1.48.123: ตารางจำนวนแถวออปชันตอนดรอป แบบตัวหนังสือ (อ่านจากโค้ดเกม gradetier.js: แถวขั้นต่ำตามเกรด MIN_ROWS 0/1/1/2/2/3 · เจิดจ้า/ราตรี ได้แถวพิเศษ ◆ (แถวพอแล้ว = แทนแถวธรรมดาที่แย่สุด ไม่งั้นเพิ่มอีกแถว) · ดรอปมีโอกาส 5% ได้เพิ่ม 1 แถว · ไม่เกิน 4) · ตรวจกับการจำลองในเกม 4,000 ชิ้น/ช่อง
  const rowsPic = () => { const GC = ['#ece6d8', '#7fe07a', '#6fb6ff', '#c792ff', '#ffc94d', '#ff4f86'], GN = ['ด้าน', 'เงา', 'วาว', 'แวววาว', 'เจิดจ้า', 'ราตรี'], MR = [0, 1, 1, 2, 2, 3];
    const cats = [['อาวุธทั่วไป', 'เริ่ม 2', 2], ['อาวุธบอส', 'เริ่ม 3', 3], ['ชิ้นอื่น', 'เริ่ม 1', 1]];
    const cell = (g, base) => { let n = Math.min(4, Math.max(base, MR[g])), sp = 0;
      if (g >= 4) { if (n >= Math.min(4, MR[g] + 1)) sp = 1; else if (n < 4) { n++; sp = 1; } }   // ◆: แถวพอแล้ว → แทนแถวที่แย่สุด · ไม่งั้นเพิ่มอีกแถว
      const pl = n - sp; let d = '';
      const L = []; if (g === 3) L.push('เทพ 1', 'ดี ' + (pl - 1)); else if (g === 4) { L.push('เทพ ' + Math.min(2, pl)); if (pl > 2) L.push('ดี ' + (pl - 2)); L.push('◆ 1'); } else if (g === 5) L.push('เทพ ' + pl, '◆ 1');   // แยกบรรทัดละชนิดแถว กันตัดคำ
      d = L.map(x => '<div style="white-space:nowrap">' + x + '</div>').join('');
      return '<td style="padding:4px 1px;text-align:center;border-top:1px solid ' + C.line + ';vertical-align:top"><div style="font-size:14px;font-weight:700;color:#e8eaf6;white-space:nowrap">' + n + ' แถว</div>' + (d ? '<div style="font-size:11.5px;line-height:1.3;color:' + (sp ? '#ffd873' : '#c9b8ff') + '">' + d + '</div>' : '') + '</td>'; };
    let o = '<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:4px 0 2px"><colgroup><col style="width:19%">' + GN.map(() => '<col style="width:13.5%">').join('') + '</colgroup><tr><td></td>' + GN.map((n, g) => '<td style="text-align:center;padding:2px 0;font-size:13px;font-weight:700;color:' + GC[g] + ';white-space:nowrap">' + n + '</td>').join('') + '</tr>';
    for (const [nm, sub, base] of cats) { o += '<tr><td style="padding:4px 2px 4px 0;vertical-align:top;border-top:1px solid ' + C.line + '"><div style="font-size:13px;font-weight:600;color:#e8eaf6;line-height:1.25">' + nm + '</div><div style="font-size:11.5px;color:' + C.dim + '">' + sub + '</div></td>'; for (let g = 0; g < 6; g++) o += cell(g, base); o += '</tr>'; }
    return o + '</table><div style="font-size:13px;line-height:1.5;color:' + C.dim + ';margin:2px 0">◆ = แถวพิเศษ · ตัวเลขใช้กับชิ้นที่ <b>ดรอป/คราฟต์ใหม่</b> · ขัดเกรดทีหลังไม่เพิ่มแถว · เจาะเพิ่มได้ถึง 4 แถว</div>'
      + '<div style="font-size:13px;line-height:1.5;color:#ef9f27;margin:2px 0">ดรอปมีโอกาส 5% ได้เพิ่ม 1 แถว (ไม่เกิน 4) · บางเกรดแถวที่เพิ่มถูกเกมกลืน (เช่น เจิดจ้าอาวุธทั่วไป ยังได้ 3 แถว)</div>'
      + '<div style="font-size:13px;line-height:1.5;color:' + C.dim + ';margin:2px 0">เกรด: ด้าน = สุ่มปกติ · เงา = ดีอย่างน้อย 1 แถว · วาว = ทุกแถวดีขึ้นไป · แวววาว = เทพ 1 ที่เหลือดี · เจิดจ้า = เทพ 2 + ◆ · ราตรี = ทุกแถวเทพ + ◆</div>'; };
  const fold = (id, summary, body, col, ico) => { S.fold = S.fold || {}; const op = !!S.fold[id], c = col || '#7cc6fa';
    return '<div style="margin:6px 0 4px;border:1px solid ' + hexA(c, 0.45) + ';border-radius:9px;background:' + hexA(c, 0.08) + ';overflow:hidden">' +
      '<div class="ncfold" data-a="fold" data-f="' + id + '" style="cursor:pointer;display:flex;align-items:center;gap:6px;padding:6px 9px;font-size:15px;color:#e8eaf6;background:' + hexA(c, 0.12) + '">' + (ico ? '<span style="font-size:22px;line-height:1;width:26px;text-align:center;flex:none">' + ico + '</span>' : '⚙') + ' <span style="min-width:0;flex:1">' + summary + '</span><span style="white-space:nowrap;font-size:14px;color:' + c + '">' + (op ? 'ซ่อน ▴' : 'ตั้งค่า ▾') + '</span></div>' +
      (op ? '<div style="padding:4px 9px 6px">' + body + '</div>' : '') + '</div>'; };
  const info = (...xs) => '<span data-tip="' + xs.filter(Boolean).join('\n').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '" style="cursor:help;color:#8d93b8;font-size:15px;margin-left:6px">ⓘ</span>';
  // กล่องคำอธิบาย ⓘ ของบอทเอง (tooltip ของเบราว์เซอร์/เกมไปโผล่ใต้หน้าต่างบอท) · อยู่บนสุด ไม่ล้นจอ
  const TIP = document.createElement('div'); TIP.style.cssText = 'position:fixed;z-index:2147483647;display:none;max-width:320px;padding:8px 10px;border-radius:8px;background:#1b2140;border:1px solid #3a4166;color:#e8eaf6;font:14px/1.5 sans-serif;white-space:pre-line;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.45)';
  document.body.appendChild(TIP);
  const mkBox = () => { const CT = cfg.mkCats || {}, chip = (k, t) => '<span data-a="mkcat" data-c="' + k + '" style="cursor:pointer;padding:2px 8px;border-radius:12px;font-size:14px;white-space:nowrap;border:1px solid ' + (CT[k] ? '#7cc6fa' : '#3a4166') + ';background:' + (CT[k] ? '#1f3550' : 'transparent') + ';color:' + (CT[k] ? '#e8eaf6' : '#8d93b8') + '">' + (CT[k] ? '☑ ' : '☐ ') + t + '</span>';
    let h = row('⚖️ ฝากขายตลาดอัตโนมัติ', tog('mktSell')) + row('🤖 ให้บอทดูแลของที่วางเองด้วย' + info('เปิด: บอทตัดราคา/ถอนคืนได้ทุกรายการบนชั้น รวมที่คุณวางเอง', 'ปิด: บอทแตะเฉพาะรายการที่บอทวาง (🤖) · ของที่วางเอง (👤) ไม่แตะ แต่นับช่อง', 'ชิ้นที่ใส่ราคาเอง (✎) ไม่ถูกตัดราคาเสมอ'), tog('mkAll'));
    { const g0 = GM(), gt = g0 && g0.player ? mkGate(g0.player) : ''; if (gt) h += '<div style="font-size:14px;color:#ffb454;margin:2px 0 4px">⚠ ' + gt + '</div>'; }
    h += '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0">' + chip('item', 'อุปกรณ์') + chip('card', 'การ์ด') + chip('stone', 'หินออปชัน') + chip('boss', 'ของบอส') + '</div>';
    const cutT = (+cfg.mkCut || 0) + (cfg.mkCutMode === 'เหรียญ' ? ' เหรียญ' : '%'), flT = (+cfg.mkFloor || 0) > 0 ? cfg.mkFloor + '%' : 'ไม่จำกัด';
    const ex = (() => { const pr = mkCutFrom(48000), fl = mkFloorOf(50000); return '<div style="font-size:14px;color:' + C.dim + ';margin:2px 0">ตลาด 50,000 · ถูกสุด 48,000 → ' + (fl && pr < fl ? 'ไม่วาง' : 'วาง ' + pr.toLocaleString()) + (fl ? ' · ไม่ต่ำกว่า ' + fl.toLocaleString() : ' · ⚠ ไม่จำกัดราคาต่ำสุด') + '</div>'; })();
    h += fold('mk', 'ตัด ' + cutT + ' · ต่ำสุด ' + flT + ' · ปรับทุก ' + (+cfg.mkRelistH || 0) + ' ชม.',
      row('<span style="color:' + C.dim + '">ตัดราคา</span>', '<span style="display:flex;gap:4px">' + inp('mkCut', 60) + sel('mkCutMode', ['%', 'เหรียญ']) + '</span>') + row('<span style="color:' + C.dim + '">ต่ำสุด (% ตลาด)</span>', inp('mkFloor', 60)) + row('<span style="color:' + C.dim + '">ปรับทุก (ชม.)</span>', inp('mkRelistH', 60)) + ex, '#7cc6fa');
    h += '<div style="font-size:14px;color:' + C.dim + ';margin:4px 0">' + mkLimit() + ' ช่อง · ภาษี ' + Math.round(mkTax() * 100) + '% · มัดจำ ' + MKR().depositPct + '%' + (S.mkSold ? ' · 💌 ขายแล้ว ' + S.mkSold : '') + (S.mkNow ? (S.running ? ' · ⏳ กำลังกลับค่ายไปวาง' : ' · ⏳ รอเข้าค่าย') : '') +
      info('ตัดราคาปัจจุบัน: ถูกกว่าคนที่วางถูกสุด (ไม่มีคนวาง → ราคาตลาด)', 'ราคาตลาด = ค่ากลาง 7 ครั้งที่ขายล่าสุด', 'วางแล้วไม่ขายครบชั่วโมงที่ตั้ง → ตัดราคาใหม่ (ถอนแล้ววางใหม่ เสียมัดจำ ' + MKR().depositPct + '% ทุกครั้ง)', 'ไม่ต่ำกว่าราคาต่ำสุดที่ยอมขาย · ใส่ราคาเอง (✎) = ไม่ตัดราคาให้', 'เติมช่องว่าง: ตั้งราคาเองก่อน → ได้เพิ่มมากสุด', 'ไม่วาง: เซ็ต · ของล็อก · ของผูกตัว · แฟชั่น', 'ทำตอนอยู่ร้านลุงโกโก้ ก่อนขายอุปกรณ์ให้ร้าน', 'เงินขายและของหมดอายุส่งทางจดหมาย บอทไม่กดรับให้') + '</div>';
    h += '<div style="display:flex;gap:6px;margin:4px 0">' + btnS('mklist', S.mkBusy ? 'กำลังเช็กราคา…' : '👁 ดูรายการ') + btnS('mknow', '⚖️ วางขายตอนนี้') + '</div>';
    const P = S.mkPrev; if (P) { const M = mkManual(), R = P.rows || [];
      h += '<div style="border:1px solid ' + C.line + ';border-radius:8px;padding:6px;margin:4px 0"><div style="font-size:14px;color:' + C.dim + ';margin-bottom:2px">' + (P.err ? 'อ่านชั้นของเราไม่ได้ · ' : 'วางอยู่ ' + P.open + '/' + P.limit + ' · ว่าง ' + Math.max(0, P.limit - P.open) + ' · ') + 'เรียงตามที่บอทจะวาง · ✎ = ราคาตั้งเอง</div>';
      if ((P.onShelf || []).length) h += '<div style="font-size:14px;font-weight:700;margin:2px 0">บนชั้นตอนนี้</div>' + P.onShelf.map(o => '<div style="display:flex;align-items:center;gap:6px;font-size:14px;margin:3px 0"><span>' + (o.own || cfg.mkAll ? '🤖' : '👤') + '</span><span style="min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + o.nm + (o.n > 1 ? ' ×' + o.n : '') + ' · ' + o.price.toLocaleString() + '</span>' +
          (o.own ? '<span data-a="mkunown" data-id="' + o.id + '" style="cursor:pointer;color:#8d93b8;white-space:nowrap">บอทดูแล ✕</span>' : '<span data-a="mkadopt" data-id="' + o.id + '" style="cursor:pointer;color:#7cc6fa;white-space:nowrap">ให้บอทดูแล</span>') + '</div>').join('') + '<div style="font-size:13px;color:' + C.dim + ';margin-bottom:4px">🤖 บอทตัดราคา/ถอนคืนได้ · 👤 วางเอง บอทไม่แตะ (แต่นับช่อง)</div><div style="font-size:14px;font-weight:700;margin:2px 0">รอวางขาย</div>';
      h += R.length ? R.slice(0, 15).map(o => { const x = o.x, man = M[o.mks[0]], trend = o.tp != null && Math.abs(o.tp) >= 10 ? (o.tp < 0 ? ' <span style="color:#ff8f8f">↓' + -o.tp + '%</span>' : ' <span style="color:#5ed39a">↑' + o.tp + '%</span>') : '';
          const act = o.st === '🟢' ? '<b style="color:#5ed39a">→ วาง ' + o.price.toLocaleString() + (x.n > 1 ? '/ชิ้น' : '') + (o.slots > 1 ? ' ×' + o.slots + ' ช่อง' : '') + '</b>' : o.st === '⚪' ? '<span style="color:#9fb3c8">→ รอช่องว่าง</span>' : '<span style="color:#ff8f8f">→ ไม่วาง (' + o.why + ')</span>';
          return '<div style="margin:5px 0;font-size:14px"><div style="display:flex;align-items:center;gap:6px"><span>' + o.st + '</span><span style="min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600">' + x.name + (o.n > 1 ? ' ×' + o.n : x.n > 1 ? ' ×' + x.n : '') + (x.from === 'store' ? ' <span style="color:' + C.dim + ';font-weight:400">(คลัง)</span>' : '') + '</span>' +
            '<input data-mp="' + o.mks.join(',') + '" value="' + (man || '') + '" placeholder="✎" style="width:74px;background:' + C.box + ';color:#e8eaf6;border:1px solid ' + (man ? '#ffd873' : C.line) + ';border-radius:6px;padding:2px 6px;text-align:right;font-size:14px"></div>' +
            '<div style="margin-left:22px;color:' + C.dim + ';line-height:1.4">' + (o.ref > 0 ? 'ตลาด ~' + o.ref.toLocaleString() + trend : 'ไม่มีราคาตลาด') + (man ? '' : ' · ' + (o.cheap > 0 ? 'ถูกสุด ' + o.cheap.toLocaleString() : 'ไม่มีคนวาง')) + ' ' + act + '</div></div>'; }).join('') : '<div style="font-size:14px;color:' + C.dim + '">ไม่มีของที่เข้าเกณฑ์ (ดูหมวดที่ติ๊ก)</div>';
      h += '<div style="display:flex;margin-top:4px">' + btnS('mkclose', 'ปิดรายการ') + '</div></div>'; }
    return h; };
  const rvBox = () => { const RD = (cfg.reviewDay || {})[revKey()], P = S.rvPrev, it = (x, col) => '<div style="display:flex;gap:6px;font-size:14px;margin:2px 0 2px 8px"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + itName(x.c.id) + '</span><span style="margin-left:auto;white-space:nowrap;color:' + col + '">' + x.why + '</span></div>';
    let h = row('🔄 คัดกรองของในคลังวันละครั้ง' + info('ไม่ผ่านเกณฑ์เก็บของแล้ว → เบิกออกมาขายร้าน', 'รอบอัตโนมัติ (หลังเที่ยงคืน) = เฉพาะชิ้นที่บอทฝากเพราะราคา · กดเอง = ทุกชิ้นในคลัง', 'ไม่แตะ: เซ็ต · ของบอส · แฟชั่น · ของล็อก · ชิ้นไม่มีออปชัน', 'อยากเก็บชิ้นไหน → ล็อกในเกม'), tog('storeReview'));
    h += '<div style="font-size:14px;color:' + C.dim + ';margin:2px 0 4px">' + (RD ? 'คัดกรองล่าสุด: ' + (RD.day === bkkDay() ? 'วันนี้ ' : RD.day + ' ') + new Date(RD.t).toTimeString().slice(0, 5) + (RD.all ? ' (กดเอง · ทุกชิ้น)' : ' (อัตโนมัติ · เฉพาะชิ้นที่บอทฝาก)') + ' · เช็ก ' + (RD.checked || 0) + ' ชิ้น · เบิก ' + RD.n + ' ชิ้น' : 'ยังไม่เคยคัดกรอง') + (S.reviewNow ? (S.running ? ' · ⏳ กำลังกลับค่ายไปคัดกรอง' : ' · ⏳ รอทำตอนเข้าค่าย') : '') + '</div>';
    h += '<div style="display:flex;gap:6px;margin:4px 0">' + btnS('rvlist', S.rvBusy ? 'กำลังเช็กราคา…' : '👁 ดูรายการ') + btnS('rvnow', '🔄 คัดกรองตอนนี้') + '</div>';
    if (P) { h += '<div style="border:1px solid ' + C.line + ';border-radius:8px;padding:6px;margin:4px 0">';
      if (P.err) h += '<div style="color:#ff8f8f;font-size:14px">ดึงราคาไม่ได้ ลองใหม่อีกครั้ง</div>';
      else { h += '<div style="font-size:14px;color:' + C.dim + ';margin-bottom:2px">ถ้ากดคัดกรองตอนนี้ (ทุกชิ้นในคลัง)</div><div style="font-size:15px;font-weight:700;color:#ff8f8f">จะเบิกออกมาขาย ' + P.take.length + ' ชิ้น</div>' + P.take.map(x => it(x, '#ff8f8f')).join('');
        h += '<div style="font-size:15px;font-weight:700;color:#5ed39a;margin-top:4px">ยังผ่านเกณฑ์ ' + (P.keep.length + P.unknown.length) + ' ชิ้น</div>' + P.keep.concat(P.unknown).map(x => it(x, '#5ed39a')).join('');
        if (P.skip.length) h += '<div style="font-size:14px;color:' + C.dim + ';margin-top:4px">ไม่แตะ ' + P.skip.length + ' ชิ้น: ' + [...new Set(P.skip.map(x => x.why))].join(' · ') + '</div>'; }
      h += '<div style="display:flex;margin-top:4px">' + btnS('rvclose', 'ปิดรายการ') + '</div></div>'; }
    return h; };
  const btnS = (act, label, primary) => '<button data-a="' + act + '" style="flex:1;padding:7px 10px;border-radius:9px;border:' + (primary ? '0' : '1px solid ' + C.line) + ';background:' + (primary ? C.blue : C.box) + ';color:' + (primary ? '#0b1030' : '#e8eaf6') + ';font-weight:' + (primary ? 700 : 400) + ';font-size:15px;cursor:pointer">' + label + '</button>';
  const selk = (k, opts) => '<select data-s="' + k + '" style="width:150px;box-sizing:border-box;background:' + C.bg2 + ';color:#e8eaf6;border:1px solid ' + C.line + ';border-radius:9px;padding:6px 8px;font-size:15px">' + opts.map(o => '<option value="' + o[0] + '"' + (cfg[k] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
  const altRows = () => { const L = cfg.bossAlt || [], btn = (a, id, t, tt) => '<span data-a="' + a + '" data-id="' + id + '" title="' + tt + '" style="cursor:pointer;padding:0 7px;color:#cfd6ff">' + t + '</span>';
    return '<div style="margin:2px 0 4px">' + (L.length ? L.map((id, i) => { const m = (cfg.mapList || []).find(x => x.id === id); return '<div style="display:flex;align-items:center;gap:4px;padding:4px 6px;border-radius:8px;background:' + C.bg2 + ';margin-bottom:3px"><span style="color:' + C.dim + ';width:16px">' + (i + 1) + '</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (((m && m.name) || mapNameOf(id) || id).replace(/^⤷\s*/, '')) + (m && m.lv ? ' <span style="color:' + C.dim + '">Lv ' + m.lv.join('–') + '</span>' : '') + '</span>' + (i ? btn('altup', id, '↑', 'ขึ้นก่อน') : '') + btn('altdel', id, '✕', 'เอาออก') + '</div>'; }).join('') : '<div style="color:' + C.dim + ';font-size:14px;padding:2px 4px">ยังไม่มีแมพสำรอง · ไม่มีหรือใช้ไม่ได้ = กลับค่ายรอ</div>') +
      '<div data-a="altadd" style="cursor:pointer;text-align:center;padding:6px;border-radius:8px;border:1px dashed ' + C.line + ';color:#cfd6ff">＋ เพิ่มแมพสำรอง</div>' + (L.length > 1 ? '<div style="color:' + C.dim + ';font-size:13.5px;margin-top:3px">ลองตามลำดับบนลงล่าง ข้ามแมพที่มีบอส/ไม่ปลอดภัย</div>' : '') + '</div>'; };
  const fleeToH = () => (!cfg.autoMap ? row('<span style="color:' + C.dim + '">· (เลือกแมพเอง) เมื่อหนี</span>', selk('bossManual', [['camp', 'กลับค่ายรอ'], ['alt', 'ไปแมพสำรอง'], ['auto', 'ไปแมพที่แนะนำอัตโนมัติ'], ['stop', 'หยุดบอท']])) + (cfg.bossManual === 'alt' ? altRows() : '') : '') + (cfg.autoMap || cfg.bossManual === 'auto' ? row('ไปเฉพาะแมพที่วาร์ปได้ <span style="font-size:13px;color:' + C.dim + '">(ไม่เดินไปแมพที่ยังไม่เคยไป)</span>', tog('fleeWarpOnly')) : '') + '<div data-fleeto="1" style="font-size:14.5px;color:#ffd27a;margin:4px 0 2px;line-height:1.5">➡ เมื่อหนี: ' + (cfg.autoMap ? 'ย้ายไปแมพที่แนะนำอัตโนมัติ (แมพนี้พักไว้จนบอสหมดเวลา)' : cfg.bossManual === 'alt' ? 'ไปแมพสำรองที่ตั้งไว้' : cfg.bossManual === 'auto' ? 'ย้ายไปแมพที่แนะนำอัตโนมัติ (แมพนี้พักไว้ · บอสหมดแล้วกลับแมพเดิมที่เลือกไว้)' : cfg.bossManual === 'stop' ? 'หยุดบอท' : 'กลับค่ายรอ') + '</div>';   // ตัวเลือก/คำอธิบาย 'เมื่อหนี' (ใช้ทั้งโหมดหนี และโหมดล่า ถ้าตั้งตายแล้วให้หนี)
  const row = (l, inner) => '<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0;gap:8px;font-size:16px"><span>' + l + '</span>' + inner + '</div>';
  const inp = (k, w) => '<input data-k="' + k + '" value="' + cfg[k] + '" style="width:' + (w || 56) + 'px;background:' + C.box + ';color:#e8eaf6;border:1px solid ' + C.line + ';border-radius:8px;padding:4px 8px;text-align:right;font-size:16px">';
  const sel = (k, opts) => '<select data-s="' + k + '" style="background:' + C.box + ';color:#e8eaf6;border:1px solid ' + C.line + ';border-radius:8px;padding:4px 6px;font-size:16px">' + (opts || ['เล็ก', 'กลาง', 'ใหญ่', 'รวม']).map(o => '<option' + (cfg[k] === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
  const tog = k => '<span data-t="' + k + '" style="cursor:pointer;width:40px;height:22px;border-radius:11px;background:' + (cfg[k] ? C.blue : '#2a3158') + ';position:relative;display:inline-block;flex:none"><span style="position:absolute;top:3px;' + (cfg[k] ? 'right' : 'left') + ':3px;width:16px;height:16px;border-radius:50%;background:#fff"></span></span>';
  const bar = (p, c, h) => { h = h || 7; return '<div style="height:' + h + 'px;background:#2a3158;border-radius:4px;margin:3px 0 ' + (h < 7 ? 6 : 9) + 'px"><div style="width:' + Math.max(0, Math.min(100, p)) + '%;height:' + h + 'px;background:' + c + ';border-radius:4px"></div></div>'; };
  const tabBtn = (id, l) => '<span data-tab="' + id + '" style="flex:1;text-align:center;padding:7px 0;border-radius:9px;cursor:pointer;font-size:15px;background:' + (tab === id ? C.blue : C.box) + ';color:' + (tab === id ? '#0b1030' : C.dim) + ';font-weight:' + (tab === id ? 600 : 400) + '">' + l + '</span>';
  // ---------- หน้าต่างเลือกแมพ (แทนช่องเลือกของเบราว์เซอร์: ค้นหา · กรองตามเลเวล/ธาตุ · คอลัมน์ เลเวล/EXP/ธาตุ) ----------
  let MP = null; S.mp = { q: '', filt: 'fit', hideMine: false, fold: {} };   // fold[ภูมิภาค] = พับเก็บอยู่
  const mpClose = () => { if (MP) MP.style.display = 'none'; if (S.mp) S.mp.alt = false; ui(); };
  const mpPlace = () => { if (!MP) return; const r = root.getBoundingClientRect(), w = MP.offsetWidth || 480; let x = r.right + 8; if (x + w > innerWidth - 8) x = r.left - w - 8; if (x < 8) x = Math.max(8, (innerWidth - w) / 2); MP.style.left = x + 'px'; MP.style.top = Math.max(8, Math.min(r.top, innerHeight - (MP.offsetHeight || 400) - 8)) + 'px'; };
  const mpOpen = alt => {
    if (!MP) { MP = document.createElement('div'); MP.id = 'ncmap';
      MP.style.cssText = 'position:fixed;z-index:100001;width:600px;max-width:calc(100vw - 16px);max-height:80vh;overflow:auto;background:#151a33;border:1px solid #2c3354;border-radius:14px;padding:12px;box-sizing:border-box;font:16px/1.4 "Segoe UI",Tahoma,sans-serif;color:#e8eaf6;box-shadow:0 8px 28px rgba(0,0,0,.5);user-select:none';
      for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel', 'keydown', 'keyup', 'keypress']) MP.addEventListener(ev, e => e.stopPropagation());   // ไม่ส่งการกด/พิมพ์ไปถึงเกม (กันปุ่มลัดเกม)
      MP.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.mpq != null) { S.mp.q = e.target.value; mpDraw(true); } });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && MP && MP.style.display !== 'none') { e.stopPropagation(); mpClose(); } }, true);
      document.body.appendChild(MP); }
    S.mp.q = ''; S.mp.alt = alt === true; MP.style.display = 'block'; mpDraw(); mpPlace(); };
  const WHY_SHORT = w => !w ? '' : /เหมืองหิน|ไม่มีมอน/.test(w) ? 'ไม่มีมอน' : /ขุดแร่ Lv(\d+)/.test(w) ? 'ขุดแร่ Lv' + w.match(/ขุดแร่ Lv(\d+)/)[1] : /^มอนเกิน/.test(w) ? 'มอนแรง' : /ยังไม่เคยไป/.test(w) ? 'ยังไม่เคยไป' : /ทางเดิน/.test(w) ? 'ทางอันตราย' : /ลำบาก/.test(w) ? 'อาชีพลำบาก' : /ตาย/.test(w) ? 'เพิ่งตาย' : w;
  const mpData = () => {   // ข้อมูลแต่ละแมพ: อันดับเดียวกับย้ายแมพอัตโนมัติ (ถ้าติดอันดับ) ไม่งั้นคิด EXP/ธาตุ/เหตุผลเอง
    const ml = cfg.mapList || [], R = recMaps(), C0 = rankCtx(), vis = visitedMaps() || {}, hasVis = Object.keys(vis).length > 0, byId = {};
    if (R) for (const x of R.rows) byId[x.id] = x;
    const top = R ? R.cands.slice(0, 3) : [], topIds = new Set(top.map(x => x.id));
    const rows = ml.map(m => { const g = byId[m.id], ex = g ? g.exp : expOf(m.id), er = elOf(m.id), el = g && g.el != null ? g.el : er ? er.k : null, kpm = g && g.kpm ? (LR.rank ? g.kpm : g.kpm * lrF(m.id)) : er ? er.kpm * lrF(m.id) : null, mi = mineInfo(m.id), high = !!(m.lv && !C0.lvOk(m.lv));
      let why = g ? g.why : (mi && mi.quarry ? 'ไม่มีมอน' : mi && mi.need > mi.me ? 'เหมืองขุดแร่ (ต้องขุดแร่ Lv' + mi.need + ' มี ' + mi.me + ')' : high ? 'มอนเกิน Lv' + (C0.myLv + C0.lim) : (hasVis && m.id !== 'camp' && !vis[m.id]) ? 'ยังไม่เคยไป' : isBad(m.id) ? 'เพิ่งตายที่นี่' : '');
      return { m, ex, el, kpm, mi, high, why, ws: WHY_SHORT(why), top: topIds.has(m.id), fit: ex != null && ex >= 40 && !high, unv: hasVis && m.id !== 'camp' && !vis[m.id] }; });   // unv = ยังไม่เคยไป (ข้อมูลสดจากเกม)
    return { R, top, rows, me: C0.myLv }; };
  const mpKey = () => { const A = myAtk(); return (A ? A.key : '') + '|' + heroLv() + '|' + cfg.lvMargin + '|' + cfg.lvSkip + '|' + cfg.elRank + '|' + cfg.minExp + '|' + cfg.walkMaps + '|' + cfg.farmMap + '|' + DPS.ver() + '|' + (BOSS.at || 0) + '|' + chId() + '|' + (cfg.bossScope || 'ch') + '|' + Object.keys(cfg.bossDown || {}).length + '|' + Object.values(BOSS.rb || {}).map(r => r.at + r.mapId).join(',') + (S.mp && S.mp.filt === 'boss' ? '|' + Math.floor(Date.now() / 5000) : '') + (S.mp && S.mp.filt === 'stat' ? '|' + Math.floor(Date.now() / 2000) + '|' + (S.mp.ss || '') : '') ; };   // ทุกค่าที่เปลี่ยนอันดับแนะนำ ต้องอยู่ในคีย์ (ไม่งั้นหน้าเลือกแมพค้างของเก่า)
  setInterval(() => { try { if (MP && MP.style.display !== 'none' && mpKey() !== S.mp.key) mpDraw(); } catch (e) {} }, 1500);   // เปิดค้างอยู่: สกิล/ช่องที่ติ๊ก/อาวุธ/บัฟ/เลเวลเปลี่ยน → วาดใหม่เอง
  const mpDraw = keepFocus => {
    if (!MP) return; S.mp.key = mpKey(); const D = mpData(), F = S.mp, q = (F.q || '').trim().toLowerCase(), cur = cfg.farmMap, SC = cfg.bossScope === 'all' ? 'all' : 'ch', BL = bossLoc(SC), nLive = (BOSS.list || []).filter(b => b.live && b.end > Date.now() && (SC === 'all' || !bossDown(b))).length, dnL = (BOSS.list || []).filter(b => b.live && b.end > Date.now() && bossDown(b)), dnM = id => !!(BL.out[id] && BL.out[id].length && BL.out[id].every(y => y.down)), nxL = (BOSS.list || []).filter(b => !b.live && b.next > Date.now()).sort((x, y) => x.next - y.next).slice(0, 4), fmtLeft = ms => ms >= 3600000 ? Math.floor(ms / 3600000) + ' ชม. ' + Math.floor(ms % 3600000 / 60000) + ' น.' : mmss(ms), bT = id => (BL.out[id] || []).reduce((m, x) => Math.min(m, x.b.end - Date.now()), 1e12);
    const show = x => { if (F.hideMine && x.mi) return false; if (q) return x.m.name.toLowerCase().includes(q); return F.filt === 'boss' ? !!BL.out[x.m.id] : F.filt === 'all' ? true : F.filt === 'win' ? x.el != null && x.el >= EL_WIN : (x.fit || x.top || x.m.id === cur); };
    const chip = (k, v, l, on) => '<span ' + k + '="' + v + '" style="cursor:pointer;border-radius:7px;padding:2px 9px;' + (on ? 'background:#3b4ca0;color:#fff' : 'background:#232a4d;color:#9aa3d1') + '">' + l + '</span>';
    const lvPill = x => { const c = x.high ? ['#3a1c22', '#ff8f8f'] : x.ex == null ? ['#232a4d', '#9aa3d1'] : x.ex >= 70 ? ['#1d3b2c', '#5ed39a'] : x.ex >= 40 ? ['#3a3220', '#ffd27a'] : ['#232a4d', '#9aa3d1']; return '<span style="background:' + c[0] + ';color:' + c[1] + ';border-radius:6px;padding:0 6px;font-size:14px;white-space:nowrap">' + (x.m.lv ? 'Lv ' + x.m.lv.join('–') : '-') + '</span>'; };
    const dim = x => /ไม่มีมอน|ยังไม่เคยไป|ขุดแร่/.test(x.ws), bad = x => /มอนแรง|ทางอันตราย|เพิ่งตาย|อาชีพลำบาก/.test(x.ws);
    const isOn = id => F.alt ? (cfg.bossAlt || []).includes(id) : id === cur, altNo = id => F.alt ? (cfg.bossAlt || []).indexOf(id) + 1 : 0;
    const row = x => { const on = isOn(x.m.id), nm = x.m.name.replace(/^⤷\s*/, ''), sg = stGet(x.m.id);
      return '<div data-mpid="' + x.m.id + '" title="' + nm + (x.why ? ' · ' + x.why : '') + (x.mi ? ' · ขุดแร่ Lv' + x.mi.need + ' (มี ' + x.mi.me + ')' : '') + '" style="cursor:pointer;display:flex;align-items:center;gap:6px;padding:5px 7px 5px ' + (x.m.d ? 20 : 7) + 'px;border-radius:8px;margin-bottom:2px;' + (on ? 'background:#243066;outline:1px solid #6c8cff;' : '') + (dim(x) ? 'color:#6b748c;' : '') + '">' +
        '<span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (altNo(x.m.id) ? '<b style="color:#ffd166">#' + altNo(x.m.id) + '</b> ' : '') + (x.m.d ? '↳ ' : '') + (BL.out[x.m.id] ? '<span title="' + BL.out[x.m.id].map(y => bossName(y.b) + ' (' + y.how + (y.down ? ' · ล้มแล้วในแนลนี้' : '') + ')').join(' · ') + '">' + '<span style="display:inline-block;filter:hue-rotate(250deg) saturate(1.3)">👑</span></span> ' : '') + (x.top ? '⭐ ' : '') + nm + (dnM(x.m.id) ? ' <span title="บอสตัวนี้ถูกล้มแล้วในแนลนี้ · แนลอื่นยังมีอยู่" style="color:#9aa3d1;font-size:13px">💀 ตายใน CH' + (chId() || '?') + '</span>' : '') + (x.unv && !x.ws ? ' <span title="ยังไม่เคยไป · บอทเดินไปให้ได้">🔒</span>' : '') + '</span>' + lvPill(x) +
        '<span style="font-size:14px;width:86px;text-align:right;white-space:nowrap;color:' + (F.filt === 'boss' && BL.out[x.m.id] ? '#ffd166' : bad(x) ? '#ff8f8f' : dim(x) ? '#6b748c' : '#9aa3d1') + '">' + (F.filt === 'boss' && BL.out[x.m.id] ? '👑 ' + mmss(bT(x.m.id)) : x.ws || (x.ex != null ? 'EXP ' + x.ex + '%' : '—')) + '</span>' +
        '<span title="ฆ่าได้ต่อนาที (คิดจากโค้ดเกม)' + (sg && sg.ok ? ' · วัดจริงล่าสุด ' + fmtK(sg.kpm) + '/นาที (ช่วงที่วัด ' + stDur(sg.w) + ' · ' + stAgo(sg.t) + ')' : '') + '" style="font-size:14px;width:58px;text-align:right;color:' + (x.kpm ? '#cfd6ff' : '#6b748c') + '">' + (x.kpm && !dim(x) ? fmtK(x.kpm) : '—') + '</span>' +
        '<span style="font-size:14px;width:52px;text-align:right;color:' + (x.el != null ? (elCol(x.el) || '#e8eaf6') : '#6b748c') + '">' + (x.el != null ? '×' + x.el.toFixed(2) : '—') + '</span></div>'; };
    const card = (x, n) => { const nm = x.name.replace(/^⤷\s*/, ''), on = isOn(x.id); return '<div data-mpid="' + x.id + '" title="' + nm + '" style="cursor:pointer;background:' + (n === 0 ? '#2a2a1c' : '#1c2140') + ';border:1px solid ' + (on ? '#6c8cff' : n === 0 ? '#ffd87366' : '#2c3354') + ';border-radius:9px;padding:6px 7px;min-width:0">' +
      '<div style="font-size:14px;color:#ffd873">⭐' + (n + 1) + '</div><div style="font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + nm + '</div><div style="font-size:14px;color:#9aa3d1">' + (x.lv ? 'Lv ' + x.lv.join('–') : '') + '</div>' +
      '<div style="height:4px;background:#0d1124;border-radius:2px;margin:4px 0 2px"><div style="width:' + Math.max(0, Math.min(100, x.exp)) + '%;height:4px;background:#8ea2ff;border-radius:2px"></div></div><div style="font-size:14px;color:#9aa3d1">EXP ' + x.exp + '%' + (x.el != null ? ' · <span style="color:' + (elCol(x.el) || '#e8eaf6') + '">×' + x.el.toFixed(2) + '</span>' : '') + '</div>' + (x.kpm ? '<div style="font-size:14px;color:#cfd6ff">⚔️ ฆ่า ' + fmtK(x.kpm) + '/นาที</div>' : '') + '</div>'; };
    const regs = [...new Set(D.rows.map(x => x.m.region))];
    const statList = () => {
      if (!JK.busy && Date.now() - JK.t > 600000) setTimeout(() => { Promise.resolve(junkScan()).then(() => { try { if (MP && MP.style.display !== 'none' && S.mp.filt === 'stat') mpDraw(); } catch (e) { } }, () => { }); }, 0);
      const perOf = {}, byK = F.ss === 'k'; for (const r of JK.rows) perOf[r.id] = r.per;
      const L = D.rows.map(x => { const sg = stGet(x.m.id), lv = stLive(x.m.id); if (!((sg && sg.ok) || lv) || (q && !x.m.name.toLowerCase().includes(q))) return null; const kp = lv ? lv.kpm : sg.kpm; return { x, sg, lv, kp, h: perOf[x.m.id] > 0 ? perOf[x.m.id] * kp * 60 : null }; }).filter(Boolean);
      L.sort((a, b) => byK ? b.kp - a.kp : ((b.h || 0) - (a.h || 0)) || b.kp - a.kp);
      const val = o => byK ? o.kp : (o.h || 0), mx = L.reduce((m, o) => Math.max(m, val(o)), 0) || 1, f0 = n => Math.round(n).toLocaleString(), clr = F.clr && Date.now() - F.clr < 4000, ms = stLeft(), msNm = ms && ((D.rows.find(x => x.m.id === ms.map) || { m: { name: ms.map } }).m.name || ms.map).replace(/^⤷\s*/, '');
      let h = '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:-4px 0 8px;font-size:14px"><span style="color:#9aa3d1">เรียง:</span>' + chip('data-mpss', 'h', 'เงิน/ชม.', !byK) + chip('data-mpss', 'k', 'ฆ่า/นาที', byK) + '<span data-mpgear="1" title="ติ๊กออก = ฿/ชม. นับเฉพาะวัตถุดิบ (ไม่นับอุปกรณ์ที่ดรอป) · ตัวเลือกเดียวกับในแผงดรอป" style="cursor:pointer;border-radius:7px;padding:2px 9px;background:#232a4d;color:#9aa3d1">' + (cfg.dropGear !== false ? '☑' : '☐') + ' นับอุปกรณ์</span><span data-mpclr="1" title="ลบสถิติทั้งหมดของตัวละครนี้" style="cursor:pointer;margin-left:auto;border-radius:7px;padding:2px 9px;background:' + (clr ? '#5a2430' : '#232a4d') + ';color:' + (clr ? '#ffb0b8' : '#9aa3d1') + '">' + (clr ? 'กดอีกครั้งเพื่อล้าง' : '🗑 ล้างสถิติ') + '</span></div>' +
        '<div title="นับเฉพาะเวลาที่กำลังตีมอน (หยุดตี/กลับค่ายเวลาจะไม่เดิน) · ครบ 5 นาทีแล้วเขียนทับค่าเก่าของแมพนั้น · ออกจากแมพก่อนครบ = ทิ้งช่วงนี้ (ค่าเดิมยังอยู่)" style="margin:0 0 8px;padding:5px 9px;border-radius:8px;background:#1c2140;font-size:14px;color:#cfd6ff">' + (ms ? '📏 กำลังวัด <b>' + msNm + '</b> · บันทึกสถิติใหม่ในอีก <b style="color:#8ea2ff">' + mmss(ms.left * 1000) + '</b> นาที' : '<span style="color:#9aa3d1">📏 ยังไม่ได้วัด · เริ่มฟาร์มแล้วบอทจะวัดเอง ครบ 5 นาทีบันทึกใหม่</span>') + '</div>';
      if (!L.length) return h + '<div style="color:#9aa3d1;font-size:15px;margin:10px 0;line-height:1.6">' + (q ? 'ไม่เจอแมพที่ตรงกับที่ค้น' : 'ยังไม่มีสถิติ · ต้องฟาร์มให้ครบ 5 นาที (นับเฉพาะเวลาที่ตีมอน)') + '</div>';
      h += '<div style="display:flex;gap:6px;font-size:13px;color:#6b748c;padding:0 7px 3px"><span style="width:18px"></span><span style="flex:1">แมพ</span><span style="width:52px;text-align:right">ฆ่า/นาที</span><span style="width:66px;text-align:right">฿/ชม.</span><span style="width:104px;text-align:right">ช่วงที่วัด</span></div>';
      L.forEach((o, i) => { const nm = o.x.m.name.replace(/^⤷\s*/, ''), on = o.x.m.id === cur, old = !o.lv && Date.now() - o.sg.t > 7 * 86400000;
        h += '<div data-mpid="' + o.x.m.id + '" title="' + nm + (o.lv ? ' · กำลังวัด: ฆ่า/นาทีชั่วคราวจากช่วงนี้' + (o.sg && o.sg.ok ? ' (ค่าที่บันทึกไว้เดิม ' + fmtK(o.sg.kpm) + ' · ' + stAgo(o.sg.t) + ' จะถูกเขียนทับเมื่อครบ)' : '') : ' · วัดล่าสุด ' + stAgo(o.sg.t) + ' · ฆ่า/นาที วัดจริง ช่วงล่าสุดที่ฟาร์มในแมพนี้') + '" style="cursor:pointer;display:flex;align-items:center;gap:6px;padding:5px 7px;border-radius:8px;margin-bottom:2px;' + (on ? 'background:#243066;outline:1px solid #6c8cff;' : '') + (old ? 'opacity:.6;' : '') + '"><span style="width:18px;color:#6b748c;font-size:14px">' + (i + 1) + '</span>' +
          '<span style="flex:1;min-width:0"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + nm + (o.x.m.lv ? ' <span style="color:#6b748c;font-size:13px">Lv' + o.x.m.lv.join('–') + '</span>' : '') + '</div><div style="height:3px;background:#0d1124;border-radius:2px;margin-top:3px"><div style="height:3px;width:' + Math.max(2, val(o) / mx * 100) + '%;background:#5f7fc4;border-radius:2px"></div></div></span>' +
          '<span style="font-size:14px;width:52px;text-align:right;color:' + (o.lv ? '#8ea2ff' : '#cfd6ff') + '">' + fmtK(o.kp) + '</span><span style="font-size:14px;width:66px;text-align:right;color:' + (o.h ? '#ffd86b' : '#6b748c') + '">' + (o.h ? '~' + f0(o.h) : '–') + '</span><span style="font-size:13px;width:104px;text-align:right;color:' + (o.lv ? '#8ea2ff' : '#9aa3d1') + '">' + (o.lv ? 'กำลังวัด · ' + mmss(o.lv.left * 1000) : stDur(o.sg.w) + ' · ' + stAgo(o.sg.t)) + '</span></div>'; });
      return h + '<div style="color:#6b748c;font-size:13px;margin-top:8px;line-height:1.55">ฆ่า/นาที = ค่าวัดจริงล่าสุดของแมพนั้น (ฟาร์มครบ 5 นาทีแล้วเขียนทับค่าเก่า) · แถวสีฟ้า = กำลังวัด ใช้ค่าชั่วคราวไปก่อน · ฿/ชม. = ราคาร้าน NPC เต็ม (ไม่หักราคาตกโควตา) × ดรอปเฉลี่ยจากตารางดรอป เป็นค่าประมาณ ไม่ใช่เงินที่ได้จริง · เก็บแยกตามตัวละคร · แถวจางๆ = วัดไว้เกิน 7 วันแล้ว · กดแถวเพื่อตั้งเป็นแมพฟาร์ม</div>'; };
    let list = ''; if (F.filt === 'stat') list = statList(); else for (const r of regs) { const vis = D.rows.filter(x => x.m.region === r).filter(show), fold = !q && F.fold[r];   // หัวภูมิภาค = พับ/กาง (ตัวกรองเลือกว่าแมพไหนโชว์)
      if (!vis.length) { if (!q && F.filt !== 'boss') list += '<div style="color:#6b748c;font-weight:700;font-size:15px;margin:8px 0 4px">· ' + r + ' <span style="font-weight:400">' + (F.filt === 'win' ? 'ไม่มีแมพที่ชนะธาตุ' : F.filt === 'fit' ? 'ไม่มีแมพที่เลเวลเหมาะ' : 'ไม่มีแมพ') + '</span></div>'; continue; }
      list += '<div data-mpreg="' + r + '" title="' + (fold ? 'กดเพื่อกาง' : 'กดเพื่อพับเก็บ') + '" style="cursor:pointer;color:#cfd6ff;font-weight:700;font-size:15px;margin:8px 0 4px">' + (fold ? '▸ ' : '▾ ') + r + ' <span style="color:#6b748c;font-weight:400">' + vis.length + ' แมพ</span></div>' + (fold ? '' : vis.map(row).join('')); }
    const keep = MP.scrollTop, ae = document.activeElement, hadFocus = keepFocus || (ae && ae.dataset && ae.dataset.mpq != null);
    MP.innerHTML = '<style>#ncmap div[data-mpid]{transition:background-color .08s,outline-color .08s}#ncmap div[data-mpid]:hover{background-color:#3f4274 !important;outline:1px solid #e3e7ff;color:#fff}#ncmap div[data-mpid]:active{background-color:#4d5190 !important}</style><div style="display:flex;align-items:center;position:sticky;top:-12px;z-index:5;margin:-12px -12px 8px;padding:12px 12px 8px;background:#151a33;border-radius:14px 14px 0 0"><b style="font-size:17px">' + (F.alt ? '👑 เลือกแมพสำรองหนีบอส' : '🗺️ เลือกแมพฟาร์ม') + '</b><span style="margin-left:auto;color:#9aa3d1;font-size:15px">เรา Lv' + D.me + '</span><span data-mpx="1" title="ปิด (Esc)" style="cursor:pointer;margin-left:10px;padding:0 6px;color:#e8eaf6">✕</span></div>' +
      '<input data-mpq="1" placeholder="🔍 ค้นชื่อแมพ…" value="' + (F.q || '').replace(/"/g, '&quot;') + '" style="width:100%;box-sizing:border-box;background:#1c2140;color:#e8eaf6;border:1px solid #3a4475;border-radius:8px;padding:6px 9px;font-size:16px;margin-bottom:7px">' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;font-size:14px">' + chip('data-mpf', 'fit', 'เลเวลเหมาะกับเรา', F.filt === 'fit') + chip('data-mpf', 'all', 'ทั้งหมด', F.filt === 'all') + chip('data-mpf', 'win', '🟢 ชนะธาตุ', F.filt === 'win') + chip('data-mpf', 'boss', '👑 แมพบอส' + (BL.n ? ' ' + BL.n : ''), F.filt === 'boss') + chip('data-mpm', '1', 'ซ่อนเหมือง', F.hideMine) + chip('data-mpf', 'stat', '📊 สถิติ', F.filt === 'stat') + '</div>' +
      (F.filt === 'boss' ? '<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:-4px 0 8px;font-size:14px"><span style="color:#9aa3d1">หาบอส:</span>' + chip('data-mps', 'ch', '📍 เฉพาะแนลนี้' + (chId() ? ' (CH ' + chId() + ')' : ''), SC === 'ch') + chip('data-mps', 'all', '🌐 รวมทุกแนล (ตามตารางแข่ง)', SC === 'all') + '</div><div style="color:#9aa3d1;font-size:13px;margin:-4px 0 8px;line-height:1.5">' + (SC === 'ch' ? 'ตัดบอสที่ล้มแล้วในแนลนี้ออก' + (dnL.length ? ' <span style="color:#ff9a9a">(ซ่อน ' + dnL.length + ' ตัว: ' + dnL.map(bossName).join(', ') + ')</span>' : '') + ' · บอทรู้เฉพาะตัวที่ล้มตอนบอทเปิดอยู่' : 'ตามตารางของเซิร์ฟเวอร์ ทุกแนลนับรวมกัน' + (dnL.length ? ' · 💀 = ตายแล้วในแนลนี้ ' + dnL.length + ' ตัว (แนลอื่นยังมี · ย้ายแนลไปหาได้)' : '')) + '</div>' : '') +
      (F.filt === 'boss' && !q ? '<div style="margin:0 0 6px;padding:6px 9px;border-radius:9px;background:#ffd1661a;border:1px solid #ffd16655;font-size:14px;line-height:1.55"><b style="color:#ffd166">👑 บอสที่ยังไม่รู้ว่าอยู่แมพไหน</b>' + (BL.unk.length ? BL.unk.map(b => '<div>' + bossName(b) + (bossDown(b) ? ' <span style="color:#9aa3d1;font-size:13px">💀 ตายใน CH' + (chId() || '?') + '</span>' : '') + ' <span style="color:#9aa3d1">· ' + bossWhere(b) + '</span> <b style="float:right;color:#ffd166">' + mmss(b.end - Date.now()) + '</b></div>').join('') : (nLive ? '<div style=\"color:#9aa3d1\">ไม่มี — ทุกตัวที่สดอยู่รู้แมพแล้ว</div>' : '<div style=\"color:#ff9a9a\">ตอนนี้ไม่มีบอสสดอยู่เลย (รอบนี้จบแล้ว)</div>' + (nxL.length ? '<div style=\"color:#9aa3d1;margin-top:3px\">รอบถัดไป:</div>' + nxL.map(b => '<div>' + bossName(b) + ' <span style=\"color:#9aa3d1\">· ' + bossWhere(b) + '</span> <b style=\"float:right;color:#cfd6ff\">อีก ' + fmtLeft(b.next - Date.now()) + '</b></div>').join('') : '<div style=\"color:#9aa3d1\">ยังไม่มีข้อมูลรอบถัดไป · บอทดึงข้อมูลบอสทุก ~1 นาที</div>'))) + '<div style="color:#6b748c;margin-top:3px">แมพจะขึ้นเมื่อเกมประกาศตำแหน่งให้คนในย่าน หรือเมื่อเราเข้าไปเห็นตัวบอส</div><div style="color:#6b748c;margin-top:3px;font-size:13px"><span data-mpbr="1" title="ดึงรายการบอสจากเซิร์ฟเวอร์ตอนนี้เลย" style="float:right;cursor:pointer;border-radius:7px;padding:1px 9px;background:#3b4ca0;color:#fff;font-weight:600">' + (BOSS.busy ? '⏳ กำลังดึง…' : '↻ ดึงทันที') + '</span>🔎 ข้อมูลบอส: ' + (BOSS.at ? 'ดึงล่าสุด ' + Math.round((Date.now() - BOSS.at) / 1000) + ' วิที่แล้ว · แข่งล่า' + (BOSS.on === false ? 'ปิดอยู่ที่เซิร์ฟ' : 'เปิด') + ' · ได้ ' + (BOSS.n || 0) + ' ตัว (สด ' + nLive + ')' : 'ยังไม่เคยดึงสำเร็จ') + (BOSS.err ? ' · ดึงพลาด ' + BOSS.err + ' ครั้ง' + (BOSS.msg ? ' (' + BOSS.msg + ')' : '') : '') + '</div></div>' : '') + (D.top.length && !q && F.filt !== 'boss' && F.filt !== 'stat' ? '<div style="color:#ffd873;font-weight:700;font-size:15px;margin-bottom:5px">⭐ แนะนำสำหรับเรา</div><div style="display:grid;grid-template-columns:repeat(' + D.top.length + ',minmax(0,1fr));gap:6px;margin-bottom:6px">' + D.top.map(card).join('') + '</div>' : '') +
      (list || '<div style="color:#9aa3d1;font-size:15px;margin-top:8px">' + ((cfg.mapList || []).length ? 'ไม่เจอแมพที่ตรงกับที่ค้น' : 'ยังไม่มีรายชื่อแมพ · กด "โหลดแมพใหม่" ในแผงก่อน') + '</div>') +
      '<div style="color:#6b748c;font-size:14px;margin-top:8px;line-height:1.5">ป้ายเลเวล: <span style="color:#5ed39a">เขียว</span> = EXP ดี · <span style="color:#ffd27a">เหลือง</span> = ห่างพอควร · <span style="color:#ff8f8f">แดง</span> = มอนแรงกว่าเรา · เทา = EXP น้อย/ไปไม่ได้<br>⚔️ = ฆ่าได้ต่อนาที · ×ตัวเลข = ธาตุชุดเรา · ⭐ เรียงตาม EXP/นาที · 🔒 = ยังไม่เคยไป แต่บอทเดินไปให้ได้ · ชี้ค้างที่แมพเพื่อดูเหตุผล</div>';
    MP.scrollTop = keep;
    if (hadFocus) { const i = MP.querySelector('[data-mpq]'); if (i) { i.focus(); const n = i.value.length; try { i.setSelectionRange(n, n); } catch (e) {} } } };
  const onMpClick = e => { const t = e.target, g = a => { const el = t.closest('[' + a + ']'); return el && el.getAttribute(a); };
    if (g('data-mpx')) { mpClose(); return; }
    if (g('data-mpbr')) { if (!BOSS.busy) { Promise.resolve(bossRefresh(true)).then(() => { try { mpDraw(); } catch (e) { } }, () => { }); setTimeout(() => { try { mpDraw(); } catch (e) { } }, 50); } return; }
    const f = g('data-mpf'); if (f) { S.mp.filt = f; mpDraw(); return; }
    if (g('data-mpgear')) { cfg.dropGear = cfg.dropGear === false; save(); JK.t = 0; Promise.resolve(junkScan()).then(() => { try { if (MP && MP.style.display !== 'none') mpDraw(); } catch (e) { } }, () => { }); mpDraw(); return; }
    const ssv = g('data-mpss'); if (ssv) { S.mp.ss = ssv === 'k' ? 'k' : 'h'; mpDraw(); return; }
    if (g('data-mpclr')) { if (S.mp.clr && Date.now() - S.mp.clr < 4000) { stClear(); S.mp.clr = 0; log('ล้างสถิติแมพของตัวละครนี้แล้ว'); } else { S.mp.clr = Date.now(); setTimeout(() => { try { if (MP && MP.style.display !== 'none' && S.mp.filt === 'stat') mpDraw(); } catch (e) { } }, 4100); } mpDraw(); return; }
    const sc = g('data-mps'); if (sc) { cfg.bossScope = sc === 'all' ? 'all' : 'ch'; save(); mpDraw(); return; }
    if (g('data-mpm')) { S.mp.hideMine = !S.mp.hideMine; mpDraw(); return; }
    const rg = g('data-mpreg'); if (rg != null) { S.mp.fold[rg] = !S.mp.fold[rg]; mpDraw(); return; }
    const id = g('data-mpid'); if (id) { const m = (cfg.mapList || []).find(x => x.id === id), nm = ((m && m.name) || mapNameOf(id) || id).replace(/^⤷\s*/, '');
      if (S.mp.alt) { const L = (cfg.bossAlt || []).slice(), i = L.indexOf(id); if (i >= 0) L.splice(i, 1); else L.push(id); cfg.bossAlt = L; save(); mpDraw(); ui(); return; }   // โหมดแมพสำรอง: กดเพิ่ม/เอาออก (เปิดค้างให้เลือกหลายแมพ)
      cfg.farmMap = id; cfg.farmName = nm; save(); S.autoPick = false; log('ตั้งแมพฟาร์ม = ' + nm); mpClose(); root._last = null; ui(); } };
  // ===== แผงตั้งค่า (⚙): รายชื่อหัวข้อกลางที่เดียว · เมนูซ้ายสร้างจากรายการนี้ · เพิ่มกล่องตั้งค่าใหม่ = เพิ่มหนึ่งแถวที่นี่ =====
  // v1.48.163: เซ็ตที่สะสม → จัดอันดับว่า "ใส่เซ็ตไหน (กี่ชิ้น) แล้วแรงขึ้นสุด" จากของที่มีอยู่จริง (ที่สวม+กระเป๋า+คลัง) · ใช้สูตรเดียวกับแนะนำจากตลาด (ดาเมจ 75% + ความอึด 25% จาก NC.derive ที่คิดโบนัสเซ็ตให้เอง) เทียบกับชุดที่ใส่อยู่
  const gearPut = (h, k, id) => { const it = IT()[id], eq = Object.assign({}, h.eq), wu = Object.assign({}, h.wu); if (k === 'shield' && eq.weapon && (IT()[eq.weapon] || {}).twoHanded) return null;
    eq[k] = id; delete wu[k]; if (['top', 'pants', 'shoes'].includes(k)) eq.robe = null; if (k === 'robe') { eq.top = null; eq.pants = null; eq.shoes = null; } if (k === 'weapon' && it.twoHanded) eq.shield = null; return { eq, wu }; };
  const setOwned = (p, G) => { const loc = {}; for (const k of GSLOTS) if (p.equip[k]) loc[p.equip[k]] = 'worn'; for (const c of G.bag(p)) if (!loc[c.id]) loc[c.id] = 'bag'; for (const c of G.store(p)) if (!loc[c.id]) loc[c.id] = 'store'; return loc; };
  const setSig = (p, G) => { const loc = setOwned(p, G), ids = Object.keys(loc).filter(id => setInfo(id)).sort(); return gearSig(p) + '|' + ids.join(','); };
  const setScan = async () => {
    const g = GM(), p = g && g.player, G = GR(); if (!p || !G || !NC.derive || !NC.gearStats || S.setBusy) return; S.setBusy = true; ui();
    try {
      for (let i = 0; i < 240 && S.gearBusy && Date.now() - S.gearBusy < 120000; i++) await sleep(500);
      const lv = +p.lv || 1, sig = setSig(p, G), loc = setOwned(p, G), base0 = { eq: Object.assign({}, p.equip), wu: Object.assign({}, p.wu || {}) }, B0 = gearBase(p, base0.eq, base0.wu), b = B0.b; if (!b) return;
      const score = gScore(p, b, B0.mid, {}), fams = {};
      for (const id in loc) { const si = setInfo(id), it = IT()[id]; if (!si || !it || !slotsOf(it).length) continue; if (loc[id] !== 'worn' && ((it.lvReq || 1) > lv || !canWear(p, id))) continue; (fams[si.set] = fams[si.set] || { si, ids: [] }).ids.push(id); }
      const combos = (a, n, st = 0, cur = [], out = []) => { if (cur.length === n) { out.push(cur.slice()); return out; } for (let i = st; i < a.length; i++) { cur.push(a[i]); combos(a, n, i + 1, cur, out); cur.pop(); } return out; };
      let tY = performance.now(); const rows = [];
      for (const set in fams) { const f = fams[set], tiers = [];
        for (const T of f.si.tiers || []) { if (!(T.n >= 2) || T.n > f.ids.length) continue; let best = null;
          for (const cb of combos(f.ids, T.n).slice(0, 60)) { if (performance.now() - tY > 12) { await sleep(0); tY = performance.now(); }
            let h = base0; const used = new Set(), pcs = []; let okc = true;
            for (const id of cb) { const k = slotsOf(IT()[id]).find(x => !used.has(x)); const h2 = k && gearPut(h, k, id); if (!h2) { okc = false; break; } h = h2; used.add(k); pcs.push({ id, k, loc: loc[id] }); }
            if (!okc) continue; const sc = score(h); if (!best || sc > best.sc) best = { n: T.n, sc, gain: sc - 1, lock: sc === -1, txt: T.txt, pcs, worn: pcs.every(x => p.equip[x.k] === x.id) }; }
          if (best) tiers.push(best); }
        const ok = tiers.filter(t => !t.lock), top = ok.sort((x, y) => Math.abs(y.gain - x.gain) > 1e-9 ? y.gain - x.gain : y.n - x.n)[0] || null;   // v1.48.176: คะแนนเท่ากัน (ใส่ครบอยู่แล้ว gain=0 ทุกขั้น) → เอาขั้นที่ชิ้นมากสุด ไม่ใช่ 2 ชิ้น
        rows.push({ set, name: f.si.name, tiers: tiers.slice().sort((x, y) => x.n - y.n), best: top, bonus: f.si.tiers || [] }); }
      rows.sort((x, y) => (y.best ? y.best.gain : -9) - (x.best ? x.best.gain : -9));
      S.setRank = { sig, rows, t: Date.now() };
    } catch (e) { log('เซ็ตที่สะสม: คำนวณไม่สำเร็จ ' + (e && e.message)); S.setRank = { sig: '', rows: [], t: Date.now(), err: true }; } finally { S.setBusy = false; try { ui(); } catch (x) { } }
  };
  const gearBody = () => {   // เนื้อหา ที่สวมอยู่ · เซ็ตที่สะสม · แนะนำจากตลาด · เปลี่ยนล่าสุด (เดิมคือแท็บ ของ)
      const g = GM(), p = g && g.player, G = GR(); if (!p || !G) return '<div style="color:' + C.dim + '">ยังไม่เข้าเกม</div>';
      if (!calcFrozen() && Date.now() - (S.hintT || 0) > 15000) { S.hintT = Date.now(); try { const pl = gearPlan(g, false); S.hint = {}; if (pl && pl.gain >= 0.02) for (const ch of pl.changes) S.hint[ch.k] = ch.id; } catch (e) { S.hint = {}; } }
      const worn = {}; for (const k of GSLOTS) { const c = G.wornIn ? G.wornIn(p, k) : null; worn[k] = c; }
      const fam = {}; const add = (id, where) => { const si = setInfo(id); if (!si) return; const f = fam[si.set] = fam[si.set] || { si, have: {} }; const sl = (IT()[id] || {}).slot; if (!f.have[sl] || where === 'worn') f.have[sl] = where; };
      for (const k of GSLOTS) if (p.equip[k]) add(p.equip[k], 'worn'); for (const c of G.bag(p)) add(c.id, 'bag'); for (const c of G.store(p)) add(c.id, 'store');
      if (!calcFrozen() && !S.setBusy && Date.now() - (S.setSigT || 0) > 4000) { S.setSigT = Date.now(); try { const sg = setSig(p, G); if (!S.setRank || S.setRank.sig !== sg) setScan(); } catch (e) { } }
      const SR = S.setRank && !S.setRank.err ? S.setRank : null, rkOf = set => SR && SR.rows.find(r => r.set === set), gp = x => (x >= 0 ? '+' : '') + (x * 100).toFixed(1) + '%';
      const line = myLine(p), tg = (bg, fg, t) => '<span style="font-size:13px;border-radius:6px;padding:1px 6px;font-weight:700;background:' + bg + ';color:' + fg + ';margin-right:3px">' + t + '</span>';
      const slotRow = k => { const id = p.equip[k]; if (!id && !['weapon', 'hat', 'top', 'pants', 'acc1', 'acc2'].includes(k)) return ''; const it = IT()[id] || {}, si = id && setInfo(id), f = si && fam[si.set], cnt = f ? Object.values(f.have).filter(x => x === 'worn').length : 0, old = id && (+p.lv - (it.lvReq || 1) >= 20);
        return '<div style="display:flex;align-items:center;gap:7px;padding:5px 6px;border-radius:8px;background:' + C.box + ';margin:4px 0;font-size:15px"><span style="width:22px;text-align:center">' + SLOT_IC[k] + '</span><div style="min-width:0;flex:1">' +
          (id ? itName(id) + ' <span style="color:' + C.dim + ';font-size:14px">Lv' + (it.lvReq || 1) + ' ' + (worn[k] ? stars(worn[k]) : '') + '</span>' : '<span style="color:' + C.dim + '">ว่าง</span>') +
          ((S.hint || {})[k] || (si && cnt) || old ? '<div style="margin-top:2px">' + ((S.hint || {})[k] ? tg('#1d3b2c', '#5ed39a', '⬆ มีชิ้นดีกว่า: ' + itName(S.hint[k])) : '') + (si ? tg('#3a2f5c', '#c792ff', '🧩 ' + si.name + ' ' + cnt + '/3') : '') + (old ? tg('#3a3220', '#ffd27a', '⚠ Lv ห่างตัวละคร 20+') : '') + '</div>' : '') + '</div></div>'; };
      const fams = Object.values(fam).filter(f => f.si.line === line || Object.values(f.have).includes('worn')).sort((a, b) => { const ra = rkOf(a.si.set), rb = rkOf(b.si.set); return (rb && rb.best ? rb.best.gain : -9) - (ra && ra.best ? ra.best.gain : -9) || b.si.grade - a.si.grade; }).slice(0, 4);
      const famRow = f => { const ps = setPieces(f.si.set).map(id => (IT()[id] || {}).slot), nw = Object.values(f.have).filter(x => x === 'worn').length, on = nw >= 2;
        return '<div style="font-size:15px;margin-top:6px"><b>' + f.si.name + '</b> <span style="color:' + C.dim + ';font-size:14px">' + (LINE_TH[f.si.line] || f.si.line) + ' · ขั้น ' + f.si.grade + '</span><span style="float:right;font-size:14px;color:' + (on ? '#5ed39a' : C.dim) + '">' + (on ? 'ติดโบนัส ✓' : 'ใส่ ' + nw + '/' + ps.length) + '</span></div>' +
          (() => { const r = rkOf(f.si.set); if (!r || !r.tiers.length) return ''; const star = SR && SR.rows[0] === r && r.best && r.best.gain >= 0.005 ? '⭐ ' : ''; return '<div style="font-size:13.5px;color:' + C.dim + ';margin-top:2px">' + star + 'ถ้าใส่: ' + r.tiers.map(t => t.n + ' ชิ้น <b style="color:' + (t.lock ? '#ff8f8f' : t.gain >= 0.005 ? '#5ed39a' : t.gain <= -0.005 ? '#ff8f8f' : C.dim) + '">' + (t.lock ? '🔒 ใช้สกิลไม่ได้' : t.worn ? 'ใส่อยู่ ✓' : gp(t.gain)) + '</b>').join(' · ') + '</div>'; })() +
          '<div style="height:5px;border-radius:3px;background:#0d1124;overflow:hidden;margin:4px 0 3px"><div style="height:100%;width:' + Math.round(Object.keys(f.have).length / Math.max(1, ps.length) * 100) + '%;background:linear-gradient(90deg,#c792ff99,#c792ff)"></div></div>' +
          ps.map(sl => { const w = f.have[sl]; return '<span style="display:inline-block;font-size:13.5px;border-radius:6px;padding:1px 6px;margin:2px 3px 0 0;background:#232a4d;color:' + (w ? '#5ed39a' : '#ff8f8f') + '">' + (w ? '✓ ' : '✗ ') + (sl === 'acc' ? 'เครื่องประดับ' : SLOT_TH[sl] || sl) + (w === 'store' ? ' (คลัง)' : w === 'bag' ? ' (กระเป๋า)' : '') + '</span>'; }).join('') +
          (f.si.bonus.length ? nt(...f.si.bonus.map(x => x.replace(/^ครบ\s*(\d+)\s*ชิ้น\s*/, '$1 ชิ้น '))) : ''); };
      const setReco = () => {
        const bt = '<div style="display:flex;margin:6px 0 2px">' + btnS('setscan', S.setBusy ? 'กำลังคำนวณ…' : '↻ คำนวณเซ็ตใหม่') + '</div>';
        if (!SR) return '<div style="font-size:14.5px;color:' + C.dim + ';margin:4px 0">' + (S.setBusy ? '🔍 กำลังคำนวณว่าเซ็ตไหนแรงสุด…' : calcFrozen() ? '⏸ ตอนฟาร์มยังไม่คำนวณ (กันเกมกระตุก) · กดปุ่มด้านล่างเพื่อคำนวณเอง' : 'ยังไม่ได้คำนวณ') + '</div>' + bt;
        const top = SR.rows[0], B = top && top.best; if (!B) return '<div style="font-size:14.5px;color:' + C.dim + ';margin:4px 0">ยังไม่มีเซ็ตที่มีครบ 2 ชิ้นขึ้นไปให้เทียบ</div>' + bt;
        const lines = top.bonus.map(T => { const on = T.n <= B.n; return '<div style="display:flex;gap:5px;' + (on ? '' : 'opacity:.6') + '"><span style="color:#c792ff;flex:none">•</span><span><b>' + T.n + ' ชิ้น:</b> ' + (T.txt || '-') + (on ? '' : ' <span style="font-size:13px;color:' + C.dim + '">(ยังมีไม่ครบ ' + T.n + ' ชิ้น)</span>') + '</span></div>'; }).join('');
        const wear = B.pcs.map(x => itName(x.id) + (x.loc === 'store' ? ' (ในคลัง)' : x.loc === 'bag' ? ' (ในกระเป๋า)' : '')).join(' · ');
        const good = B.gain >= 0.005 && !B.worn;
        return '<div style="margin:6px 0 2px;padding:8px 10px;border-radius:9px;background:' + (good ? '#1f3a2e' : '#1d2a4d') + ';border:1px solid ' + (good ? '#3fbf86' : '#3c5aa8') + ';font-size:14.5px;line-height:1.45">' +
          (good ? '⭐ <b>แนะนำให้ใส่: ' + top.name + ' (' + B.n + ' ชิ้น)</b> <b style="color:#5ed39a">' + gp(B.gain) + '</b> <span style="color:' + C.dim + ';font-size:13px">เทียบชุดที่ใส่อยู่ · ดาเมจ+ความอึดรวม</span>' : '✓ <b>ชุดที่ใส่อยู่ดีที่สุดแล้ว</b>' + (B.worn ? ' <span style="color:' + C.dim + '">· ' + top.name + ' ' + B.n + ' ชิ้นที่ใส่อยู่</span>' : '')) +
          (good ? '<div style="margin-top:3px">ใส่: ' + wear + '</div>' : '') + '<div style="margin-top:4px;color:#d9c2ff">โบนัสที่ได้:</div>' + lines + '</div>' + bt; };
      return frozenNote() + 
        iso('ที่สวมอยู่', () => box('👕', 'ที่สวมอยู่', '#4fb3ff', GSLOTS.map(slotRow).join(''))) +

      iso('เซ็ตที่สะสม', () => box('🧩', 'เซ็ตที่สะสม', '#c792ff', setReco() + (fams.length ? fams.map(famRow).join('') : '<div style="color:' + C.dim + ';font-size:15px">ยังไม่มีชิ้นส่วนเซ็ต · เซ็ตดรอปจากมอน มีเสื้อ/กางเกง/เครื่องประดับ ใส่ครบ 2 ชิ้นขึ้นไปได้โบนัส</div>'))) +
        iso('แนะนำจากตลาด', mktBox) +
        iso('เปลี่ยนล่าสุด', () => box('🕒', 'เปลี่ยนล่าสุด', '#9aa3d1', '<div style="font-size:14px;line-height:1.7">' + (S.gearLog.length ? S.gearLog.join('<br>') : '<span style="color:' + C.dim + '">ยังไม่มี</span>') + '</div>'));
  };
  const statBody = () => {   // เนื้อหาสถิติ (เดิมคือแท็บ สถิติ)
      const st = S.st; if (!st) return iso('มูลค่าไอดี', valTotalBox) + '<div style="color:' + C.dim + ';margin-top:8px">กด "เริ่มบอท" เพื่อเริ่มนับสถิติ</div>' + iso('มูลค่าของ', valBoxes);
      const f = v => { if (v == null) return '—'; const r = Math.round(v) || 0; return (r >= 0 ? '+' : '') + r.toLocaleString(); };
      const f2 = v => v == null ? '—' : (v >= 0 ? '+' : '') + v.toFixed(1) + '%';
      const hm = ms => { const m = Math.floor(ms / 60000); return Math.floor(m / 60) + ' ชม. ' + (m % 60) + ' นาที'; };
      const w = stRate(600000), a2 = stRate(0), nowv = st.now;
      const net = nowv && st.g0 != null ? nowv.g - st.g0 : 0, hunt = net + st.spent + (st.warp || 0) + (st.death || 0) - S.sold;
      const dur = h => { if (!(h > 0) || !isFinite(h)) return null; const m = Math.round(h * 60); if (m < 1) return 'ไม่ถึง 1 นาที'; if (m >= 2880) return 'มากกว่า 2 วัน'; const H = Math.floor(m / 60), M = m % 60; return (H ? H + ' ชม. ' : '') + (M || !H ? M + ' นาที' : '').trim(); };
      const card = (inner, bc) => '<div style="background:' + C.box + ';border:1px solid ' + (bc || C.line) + ';border-radius:11px;padding:8px 10px;margin-bottom:8px">' + inner + '</div>';
      const xpCard = (ic, name, col, pct, r10, rAll) => { const r = rAll, t = pct != null && r > 0.05 ? dur((100 - pct) / r) : null;
        return card('<div style="display:flex;align-items:center;gap:6px"><span style="font-size:16px">' + ic + '</span><b style="color:' + col + ';font-size:16px">' + name + '</b><span style="margin-left:auto;font-weight:700">' + (pct == null ? '—' : pct.toFixed(2) + '%') + '</span></div>' +
          '<div style="height:6px;border-radius:3px;background:#0d1124;margin:6px 0 4px;overflow:hidden"><div style="height:100%;width:' + Math.max(0, Math.min(100, pct || 0)) + '%;background:linear-gradient(90deg,' + col + '99,' + col + ')"></div></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:15px"><span style="color:' + C.dim + '">เลเวลอัพอีก</span><b style="color:' + (t ? '#fff' : C.dim) + '">' + (t ? '⏱ ' + t : 'กำลังคำนวณ…') + '</b></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:14px;color:' + C.dim + ';margin-top:3px"><span>ต่อชม. (เฉลี่ยตั้งแต่เริ่ม)</span><b style="color:#e8eaf6">' + f2(rAll) + '</b></div>', col + '55'); };
      const line = (ic, l, v, c) => '<div style="display:flex;align-items:center;gap:7px;margin:5px 0;font-size:15px"><span style="width:18px;text-align:center">' + ic + '</span><span style="color:' + C.dim + '">' + l + '</span><b style="margin-left:auto;color:' + (c || (v > 0 ? '#5ed39a' : v < 0 ? '#ff8f8f' : '#e8eaf6')) + '">' + f(v) + '</b></div>';
      return iso('มูลค่าไอดี', valTotalBox) + '<div style="height:8px"></div>' + card('<div style="display:flex;align-items:center"><span style="color:' + C.dim + ';font-size:15px">⏳ เวลารัน</span><b style="margin-left:auto;font-size:17px">' + hm(st.run) + '</b></div>' +
          '<div style="display:flex;align-items:center;margin-top:5px"><span style="color:' + C.dim + ';font-size:15px">💰 เงิน/ชม. <span style="font-size:13px">(เฉลี่ยตั้งแต่เริ่ม)</span></span><b style="margin-left:auto;font-size:17px;color:' + ((a2 && a2.g) >= 0 ? '#ffd873' : '#ff8f8f') + '">' + f(a2 && a2.g) + '</b></div>' +
          '') +
        xpCard('⭐', 'Base EXP', '#8ea2ff', nowv ? nowv.ep : null, w && w.e, a2 && a2.e) +
        xpCard('💼', 'Job EXP', '#c792ff', nowv ? nowv.jp : null, w && w.j, a2 && a2.j) +
        card('<div style="font-size:15px;font-weight:700;margin-bottom:2px">📒 รายรับ-รายจ่าย (ตั้งแต่เริ่ม)</div>' +
          line('🎁', 'หีบ/เควส/รางวัล', hunt) + line('🛒', 'ขายของ', S.sold) + line('🧪', 'ค่าซ่อม/ต้มยา/ซื้อยา', -st.spent) + line('🌀', 'ค่าวาร์ป' + (st.warpN ? ' (' + st.warpN + ' ครั้ง)' : ''), -(st.warp || 0)) + line('💀', 'เสียตอนตาย' + (st.deathN ? ' (' + st.deathN + ' ครั้ง)' : ''), -(st.death || 0)) +
          '<div style="border-top:1px dashed ' + C.line + ';margin:6px 0 4px"></div>' +
          '<div style="display:flex;align-items:center;font-size:16px"><span>💎 เงินสุทธิ</span><b style="margin-left:auto;font-size:18px;color:' + (net >= 0 ? '#ffd873' : '#ff8f8f') + '">' + f(net) + '</b></div>') +
        iso('มูลค่าของ', valBoxes) +
        '<div style="text-align:right;margin-top:6px"><span data-a="strst" style="cursor:pointer;color:' + C.dim + ';border:1px solid ' + C.line + ';border-radius:8px;padding:3px 10px;font-size:15px">รีเซ็ตสถิติ</span></div>';
  };
  const logBody = () => '<div style="display:flex;gap:6px;margin-bottom:6px">' + btnS('logcopy', '📋 คัดลอกล็อก') + '</div>' + (S.logOut ? '<div style="color:#ffd27a;font-size:14px;margin-bottom:4px">⚠ คัดลอกอัตโนมัติไม่ได้ · กดช่องแล้ว Ctrl+A → Ctrl+C</div><textarea readonly data-logbox="1" style="width:100%;height:120px;box-sizing:border-box;background:' + C.bg2 + ';color:#e8eaf6;border:1px solid ' + C.line + ';border-radius:8px;font-size:12px;margin-bottom:6px">' + S.logOut.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</textarea>' : S.logMsg ? '<div style="color:' + C.green + ';font-size:14px;margin-bottom:4px">' + S.logMsg + '</div>' : '') +
      '<div data-keep="log" style="max-height:380px;overflow:auto;border-radius:10px;background:#10152b">' + logHtml() + '</div>';   // เนื้อหา Log (เดิมคือแท็บ Log)
  // ไอคอนเส้น (SVG) ตัวกลาง: x · plus · up · down · ใช้แทนตัวอักษร ✕ ＋ ▴ ที่ในหน้าเกมโดนเปลี่ยนเป็นไอคอนอื่น/แสดงเพี้ยน (v1.48.194)
  const icL = (n, col, sz) => '<svg width="' + (sz || 14) + '" height="' + (sz || 14) + '" viewBox="0 0 14 14" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2px;flex:none;pointer-events:none"><path d="' + ({ x: 'M3 3L11 11M11 3L3 11', plus: 'M7 2.5V11.5M2.5 7H11.5', up: 'M3 9L7 5L11 9', down: 'M3 5L7 9L11 5' })[n] + '"/></svg>';
  const acSeg = (k, opts) => '<div style="display:flex;gap:3px;padding:3px;margin:4px 0 8px;background:' + C.bg2 + ';border:1px solid ' + C.line + ';border-radius:10px">' + opts.map(o => { const on = String(cfg[k]) === o[0]; return '<button data-a="acset" data-k2="' + k + '" data-v="' + o[0] + '" style="flex:1;min-width:0;padding:6px 2px;border:0;border-radius:8px;background:' + (on ? C.blue : 'transparent') + ';color:' + (on ? '#0b1030' : C.dim) + ';font-weight:' + (on ? 700 : 400) + ';font-size:14px;white-space:nowrap;cursor:pointer">' + o[1] + '</button>'; }).join('') + '</div>';
  const acBody = () => { let h = row('ให้บอทคุมค่าออโต้', tog('acOn')); if (!cfg.acOn) return h + '<div style="font-size:14px;color:' + C.dim + '">ปิดอยู่ = บอทไม่แตะสวิตช์ในหน้าออโต้ของเกม</div>';
    const L = acList(), on = AC_SW.filter(x => L.includes(x[0])), off = AC_SW.filter(x => !L.includes(x[0])), lb = s => '<div style="font-size:15px;margin:8px 0 2px">' + s + '</div>', full = [cfg.fullHp ? 'เลือดเต็มตลอด' : '', cfg.fullSp ? 'มานาเต็มตลอด' : ''].filter(Boolean).join(' / ');
    h += '<div style="font-size:14px;color:' + C.dim + '">ปิดสวิตช์ในเกมทั้งหมด เหลือเฉพาะที่เพิ่มไว้</div>' + lb('เปิดไว้ ' + on.length + ' อย่าง') + on.map(x => '<div style="display:flex;align-items:center;gap:8px;margin:5px 0;padding:5px 6px 5px 10px;border-radius:9px;background:#3fbf861f;border:1px solid #3fbf8688;color:#9be7a8;font-size:15px"><span style="flex:1;min-width:0">' + x[1] + '</span><button data-a="acdel" data-v="' + x[0] + '" title="เอาออก" style="flex:none;border:0;background:transparent;cursor:pointer;padding:3px 8px;line-height:1">' + icL('x', '#ff8f8f', 15) + '</button></div>').join('');
    if (off.length) h += '<button data-a="acadd" style="width:100%;margin:5px 0;padding:7px;border-radius:9px;border:1px dashed ' + C.blue + ';background:transparent;color:#aab6ff;font-size:15px;cursor:pointer">' + (S.acAdd ? 'ปิดรายการ ' + icL('up', '#aab6ff') : icL('plus', '#aab6ff') + ' เพิ่ม') + '</button>' + (S.acAdd ? '<div style="border:1px solid ' + C.line + ';border-radius:10px;background:' + C.bg2 + ';padding:3px">' + off.map(x => '<button data-a="acput" data-v="' + x[0] + '" style="display:flex;width:100%;align-items:center;gap:8px;border:0;background:transparent;color:#e8eaf6;font-size:15px;padding:6px 9px;text-align:left;cursor:pointer"><span style="flex:1;min-width:0">' + x[1] + '</span>' + icL('plus', '#7cc7ff') + '</button>').join('') + '</div>' : '');
    h += lb('👾 มอนสเตอร์') + acSeg('acMob', [['all', 'ทั้งหมด'], ['none', 'ไม่เลือก']]) + (cfg.acMob === 'none' && !L.includes('retaliate') ? '<div style="font-size:14px;color:#ffd27a;margin:-3px 0 6px">⚠ ไม่เลือกมอน และไม่ได้เพิ่ม "ตีสวนมอนที่รุม" → ตัวละครอาจยืนเฉย</div>' : '') +
      lb('🎒 ของดรอป') + acSeg('acLoot', [['fight', 'ตีก่อนเก็บ'], ['near', 'เก็บทันที'], ['off', 'ไม่เดินเก็บ']]) + lb('❤️ ดื่มยาแดงเมื่อ HP ต่ำกว่า') + acSeg('acHp', [['0', 'ไม่ใช้'], ['0.3', '30%'], ['0.5', '50%'], ['0.7', '70%']]) + lb('💙 ดื่มยาฟ้าเมื่อ SP ต่ำกว่า') + acSeg('acSp', [['0', 'ไม่ใช้'], ['0.2', '20%'], ['0.4', '40%']]) +
      (full ? '<div style="font-size:14px;color:#ffd27a;margin:-3px 0 4px">เปิด "' + full + '" อยู่ → บอทกดยาเองก่อนถึง % ที่ตั้ง</div>' : '');
    return h; };
  const SETB = [   // กล่องตั้งค่าแต่ละกล่อง (id → วาดเนื้อหา)
    { id: 'auto', ico: '🤖', nm: 'อัตโนมัติ', fn: () => iso('อัตโนมัติ', () => box('🤖', 'อัตโนมัติ', '#4fb3ff', (true ? row('🛡️ ข้ามแมพที่มอนสูงกว่าเรา', tog('lvSkip')) + (cfg.lvSkip ? row('<span style="color:' + C.dim + '">· ไม่เกินกี่เลเวล</span>', inp('lvMargin', 50)) : '') + row('<span style="color:' + C.dim + '">· ไม่เอาแมพที่ EXP ต่ำกว่า (%)</span>', inp('minExp', 60)) : '') +
          (cfg.acOn ? '' : row('✅ ติ๊กมอนทั้งหมดตอนเปิดออโต้', tog('pickAllMobs'))) + row('🚶 เดินไปเองเมื่อวาร์ปไม่ได้<br><span style="font-size:12px;color:' + C.dim + ';font-weight:400">+ วาร์ปไปแมพที่ใกล้สุดก่อน แล้วค่อยเดินต่อ</span>', tog('walkMaps')) + (cfg.walkMaps ? row('<span style="color:' + C.dim + '">· ระหว่างเดิน กินยาแดงเมื่อ HP < (%)</span>', inp('hpPct', 50)) + row('<span style="color:' + C.dim + '">· ระหว่างเดิน กดแดช (Shift) ทุกครั้งที่คูลดาวน์หมด</span>', tog('walkDash')) : '') +
          row('⚡ ประหยัดทรัพยากร (ลดภาพ เครื่องเย็น)', tog('lowPower')) + (cfg.lowPower ? nt('จำกัดเฟรม 30 · คุณภาพ/ความคมต่ำสุด · ปิดเอฟเฟกต์สกิล + ผู้เล่นอื่น', 'ตั้งค่าภาพในตัวเกม ไม่กระทบการเล่นของบอท · ปิดแล้วคืนค่าเดิม') : '') + row('💬 ข้ามป๊อปอัพ NPC', tog('skipNpc')))) },
    { id: 'ac', ico: '⚔️', nm: 'ตั้งค่าออโต้ในเกม', fn: () => iso('ตั้งค่าออโต้ในเกม', () => box('⚔️', 'ตั้งค่าออโต้ในเกม', '#4fb3ff', acBody())) },
    { id: 'use', ico: '🧪', nm: 'ใช้ยา', fn: () => iso('ใช้ยา · เลือด/มานาเต็ม', () => box('🧪', 'ใช้ยา · เลือด/มานา <span style="background:#b9a4ff;color:#14182e;border-radius:6px;padding:1px 8px;margin-left:2px;white-space:nowrap">เต็มตลอดเวลา</span>', '#b9a4ff', row('🔴 เลือดเต็มตลอด', tog('fullHp')) + (cfg.fullHp ? row('<span style="color:' + C.dim + '">· เติมให้ได้ (% ของเลือดเต็ม)</span>', inp('fullHpPct', 60)) : '') + row('🔵 มานาเต็มตลอด', tog('fullSp')) + (cfg.fullSp ? row('<span style="color:' + C.dim + '">· เติมให้ได้ (% ของมานาเต็ม)</span>', inp('fullSpPct', 60)) : '') + ((cfg.fullHp || cfg.fullSp) ? row('ทำงานเมื่อ', selk('fullWhen', [['bot', 'ตอนรันบอท'], ['always', 'ตลอดเวลา']])) : '') + fullNote() + nt('เลือด/มานาเต็มตลอด: ทุกครั้งที่ HP หรือ SP ขาดไป ≥ ที่ยาจะฟื้น บอทกดปุ่ม 1 / 2 ให้ทันที (ไม่เสียยาเกินหลอด) · คำนวณจากยาที่เกมจะดื่มจริง (ขนาดเล็ก/กลาง/ใหญ่ตามที่ตั้งใน ESC หรืออัตโนมัติ) รวมโบนัส VIT / INT ของตัวละคร', 'เติมให้ได้ (%): 100 = เต็มหลอด · ตั้งน้อยกว่า เช่น 70 = เติมให้ถึง ~70% ของหลอด ไม่ดื่มเพิ่มจนเกินเป้า (ขีดขาวขยับตาม)', 'ทำงานเมื่อ: ตอนรันบอท = เฉพาะตอนบอทรัน · ตลอดเวลา = ทุกที่นอกค่าย แม้ไม่ได้รันบอท (เล่นเองก็กดให้) · ใช้ยาถี่ขึ้นแต่จำนวนยาที่ใช้รวมๆ ใกล้เดิม เพราะไม่ทิ้งส่วนที่เกินหลอด'))) },
    { id: 'safe', ico: '🛡️', nm: 'ความปลอดภัย', fn: () => iso('ความปลอดภัย', () => box('🛡️', 'ความปลอดภัย', '#ff8a5c', row('💀 ตายแล้วกลับค่ายเอง', tog('respawn')) + row(cfg.hunt ? '☠️ เลิกฟาร์มดรอปเมื่อตายซ้ำ (ครั้ง)' : cfg.autoMap ? '☠️ เลี่ยงแมพเมื่อตายซ้ำ (ครั้ง)' : '☠️ หยุดบอทเมื่อตายซ้ำ (ครั้ง)', inp('dangerN', 50)) + row('<span style="color:' + C.dim + '">· ภายใน (นาที)</span>', inp('dangerMin', 50)))) },
    { id: 'boss', ico: '👑', nm: 'บอสแข่งล่า', fn: () => iso('บอส', () => box('👑', 'เมื่อบอสเกิดในแมพที่ฟาร์ม', '#ffd166', row('ให้บอททำอะไร', selk('bossMode', [['ignore', 'ไม่สนใจ'], ['hunt', 'ล่า'], ['flee', 'หนี']])) +
          (cfg.bossMode === 'hunt' ? row('<span style="color:' + C.dim + '">· ล่าบอสเลเวล <span style="font-size:13px">(ต่ำสุด – สูงสุด · 0 = ไม่จำกัด)</span></span>', '<span style="display:inline-flex;align-items:center;gap:6px">' + inp('bossHuntMin', 50) + '<span style="color:' + C.dim + '">–</span>' + inp('bossHuntLv', 50) + '</span>') + row('<span style="color:' + C.dim + '">· ถ้าตายตอนล่า</span>', selk('huntDie', [['farm', 'กลับแมพเดิมฟาร์มปกติ'], ['retry', 'กลับไปล่าต่อ'], ['flee', 'หนีบอส (พักแมพ)']])) + row('<span style="color:' + C.dim + '">· ไม่รู้ตำแหน่งบอส → เดินสำรวจแมพหา</span>', tog('huntScout')) + (cfg.huntDie === 'flee' ? fleeToH() : '') + (cfg.huntDie === 'retry' ? '<div style="font-size:13.5px;color:#ffb3b3;margin:3px 0 1px;line-height:1.45">⚠ ตายแล้วกลับไปสู้ใหม่ทันที (มีกฎตายซ้ำในหมวด "ความปลอดภัย" คอยหยุด)</div>' : '') : '') +
          (cfg.bossMode === 'flee' ? row('<span style="color:' + C.dim + '">· หนีเมื่อ</span>', selk('bossFleeIf', [['bad', 'ไม่คุ้มสู้'], ['always', 'ใกล้บอส'], ['spawn', 'เจอบอสในแมพทันที']])) + (cfg.bossFleeIf !== 'always' && cfg.bossFleeIf !== 'spawn' ? row('<span style="color:' + C.dim + '">· เลเวลบอสสูงกว่าเราเกิน</span>', inp('bossLvOver', 50)) : '') + fleeToH() : '') +
          row('🗺️ โชว์ตำแหน่งบอสบนมินิแมพ', tog('mmBoss')) +
          nt(cfg.bossMode === 'hunt' ? '⚔ เมื่อล่า: บอสเกิดในแมพที่ยืนอยู่และเลเวลอยู่ในช่วงที่ตั้ง → บอทพาเดินไปหาบอส (เห็นตัวแล้วตามตัวจริง ยังไม่เห็นไปจุดเกิด) แล้วให้ออโต้สู้ · เลเวลนอกช่วงที่ตั้ง = ฟาร์มต่อเฉยๆ' : '', cfg.bossMode === 'hunt' && cfg.huntDie === 'flee' ? '🚫 หนีบอส: แมพที่ตายถูกพักจนบอสหมดเวลา · เหตุผล "ตายเพราะล่าบอสล้มเหลว" ขึ้นในแผง "แมพที่ถูกพัก"' : '', 'บอสแข่งล่าเกิดพร้อมกันทุกแชนแนล รอบละ ~30 นาที · ไม่คุ้มสู้ = ธาตุเราแพ้ หรือเลเวลบอสสูงเกินที่ตั้ง', cfg.bossMode === 'flee' ? 'หนีเมื่อ: ไม่คุ้มสู้ = หนีเฉพาะบอสที่ไม่คุ้ม (รอเห็นแถบ HP ก่อน) · ใกล้บอส = หนีทุกตัว เมื่อเห็นแถบ HP บอสบนจอ · เจอบอสในแมพทันที = หนีทุกตัวทันทีที่ข้อมูลบอกว่าบอสอยู่ในแมพที่ฟาร์ม ไม่ต้องรอเห็นตัว (บอสที่ไม่ระบุแมพ ต้องรอประกาศ/เห็นตัวก่อน)' : '', 'หนี = พักแมพนั้นไว้จนบอสหมดเวลา แล้วย้ายแมพ (ถ้าเปิดย้ายแมพอัตโนมัติ) หรือกลับค่าย/หยุดบอท · ข้อมูลบอสอ่านจากเกมโดยตรง ยังไม่เคยทดสอบกับบอสจริง'))) },
    { id: 'dodge', ico: '🛡', nm: 'หลบสกิลบอส', fn: () => iso('หลบสกิลบอส', () => box('🛡', 'หลบสกิลบอสด้วยแดช (Shift)', '#5db4ff', row('หลบสกิลบอส<br><span style="font-size:12px;color:' + C.dim + ';font-weight:400">บอสง้างท่า → แดชหนีให้ทันจังหวะโดน</span>', tog('bossDodge')) + (cfg.bossDodge ? row('<span style="color:' + C.dim + '">· หลบเมื่อบอสห่างไม่เกิน (px)</span>', inp('dodgeRange', 56)) + row('<span style="color:' + C.dim + '">· หลบรวมตีธรรมดาด้วย</span>', tog('dodgeAll')) + row('<span style="color:' + C.dim + '">· โชว์วงรัศมีหลบตอนสู้บอส</span>', tog('dodgeRing')) + dgNote() + nt('บอสเริ่มท่า (มีช่วงง้างให้เห็น) และเราอยู่ในระยะ → บอทสั่งแดชของเกมตรงๆ หนีออกจากตัวบอส ตอนใกล้ถึงจังหวะโดน', 'แดชมีคูลดาวน์ ~2–3 วิ (เกมกำหนด) · ปุ่ม 🛡 ในแผง "แมพที่ถูกพัก" ดูท่าที่บันทึกได้') : ''))) },
    { id: 'back', ico: '🏠', nm: 'กลับค่ายเมื่อ', fn: () => iso('กลับค่ายเมื่อ', () => box('🏠', 'กลับค่ายเมื่อ', '#ff8a5c', row('🧪 ยา<span style="color:#ff5a6e">แดง</span>/<span style="color:#4fb3ff">ฟ้า</span> เหลือน้อยกว่า', inp('redMin', 50).replace('data-k="redMin"', 'data-k="redMin" data-k2="blueMin"')) + (+cfg.redMin !== +cfg.blueMin ? '<div style="font-size:14px;color:#ffd27a;margin:-2px 0 2px">ตอนนี้ตั้งไว้ไม่เท่ากัน (แดง ' + cfg.redMin + ' · ฟ้า ' + cfg.blueMin + ') · พิมพ์ใหม่จะใช้ค่าเดียวกันทั้งคู่</div>' : '') + row('<span style="color:#c9a227">🛠 ความทนอาวุธ</span> ต่ำกว่า (%)', inp('repairBelow', 50)) + row('<span style="color:#d9a066">🎒 น้ำหนักกระเป๋า</span> ถึง (%)', inp('weightPct', 50)) +
        nt('กลับค่ายด้วยเหตุอื่น → ซ่อมให้เต็มทุกครั้ง (ถ้าไม่เต็ม 100%)', 'น้ำหนักเกิน 85% กลับเสมอ (เกมห้ามฟาร์มที่ 90%)', 'เกมรีโหลด (อัปเดต/กด F5) ตอนบอทรันอยู่ → พอเข้าตัวละครเดิมได้ บอทเริ่มต่อเอง (ถ้าหยุดบอทเองจะไม่เริ่มให้)', 'เข้าเกมไม่ได้เกิน 3 นาที (เกมปิดปรับปรุง/ค้างหน้าตัวละคร) → บอทรีเฟรชหน้าเองซ้ำจนเข้าได้หรือครบเวลาที่ตั้ง (ไม่พิมพ์รหัสผ่าน/ไม่เลือกตัวละครให้)', isPoor() ? '<b style="color:#ffd27a">ตอนนี้เงินน้อย → กลับเมื่อยา ≤ ' + cfg.poorMin + ' ขวด</b>' : ''))) + iso('อัปเดต · รีเฟรช', () => box('🔄', 'อัปเดต · รีเฟรช', '#4fb3ff', row('🔄 เกมมีอัปเดต · กดอัปเดตให้เอง<br><span style="font-size:13px;color:' + C.dim + '">กลับค่ายก่อน แล้วค่อยกด</span>', tog('autoUpdate')) + row('⬆️ มีบอทเวอร์ชันใหม่ · อัปเดตให้เอง<br><span style="font-size:13px;color:' + C.dim + '">กลับค่ายก่อน แล้วรีเฟรชและเริ่มต่อ</span>', tog('autoBotUpdate')) + row('▶ รีเฟรชแล้วเริ่มบอทต่อให้เอง<br><span style="font-size:13px;color:' + C.dim + '">รีเฟรช/เกมอัปเดต ตอนบอทรันอยู่</span>', tog('resumeOn')) + row('⏳ เข้าเกมไม่ได้ · รีเฟรชซ้ำให้ สูงสุด (นาที · 0 = ปิด)', inp('resumeWaitMin', 50)))) },
    { id: 'do', ico: '🏕️', nm: 'เมื่อกลับค่าย', fn: () => iso('เมื่อกลับค่าย ให้ทำอะไร', () => box('🏕️', 'เมื่อกลับค่าย ให้ทำอะไร', '#3ec6c6', row('🧪 ต้มยา', tog('brew')) + row('🛠 ซ่อมอาวุธ', tog('repair')) + row('💰 ขายวัสดุทั้งหมด', tog('sellMats')) + (cfg.sellMats ? row('<span title="ลุงโกโก้รับวัสดุชนิดละ 400 ชิ้นแรกต่อวันราคาเต็ม แล้วค่อยๆ ลด · ถ้าขายแล้วราคาต่อชิ้นจะเหลือต่ำกว่า % นี้ (ของราคาเต็ม) → ฝากส่วนเกินไว้ในคลังวัสดุ (ไม่คิดน้ำหนัก) · ทุกครั้งที่กลับค่ายจะดูทั้งคลัง (รวมของที่ฝากเอง) เบิกมาขายเท่าที่โควตายังรับได้ราคา ≥ % นี้และกระเป๋ายังไม่หนักเกินเกณฑ์ แล้วขาย เช็กซ้ำจนไม่เหลือของที่เข้าเกณฑ์ (ปรับ % ลง = เบิกมาขายได้เพิ่มทันที) · ราคาของเกมลดต่ำสุดแค่ 40% → ตั้ง 1–40 = ไม่ฝากเลย และเบิกคลังมาขายหมดตามน้ำหนักที่กระเป๋าไหว · 0 = ปิดระบบนี้ทั้งหมด (ขายแต่ในกระเป๋า ไม่แตะคลัง)" style="color:' + C.dim + '">· เก็บคลังถ้าราคาเหลือ &lt;(%)</span>', '<span style="display:flex;align-items:center;gap:8px"><button data-a="sellnow" title="กลับค่ายไปขายเดี๋ยวนี้ (ไม่ต้มยา/ซ่อม) แล้วกลับมาฟาร์มต่อ · ขายตามที่ติ๊กไว้ในกล่องนี้" style="padding:3px 9px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:14px;cursor:pointer;white-space:nowrap">💰 ขายเลย</button>' + inp('matKeepPct', 60) + '</span>') : '') + row('💰 ขายอุปกรณ์ดรอป + ของแจก + เมล็ดพันธุ์', tog('sellEquip')) + row('🛒 ซื้อยาส่วนที่ต้มไม่ครบ', tog('buyPots')) + nt('ไม่ขายยา หินขัดเกรด และของที่สวมอยู่', 'ของแจก: ขายชิ้นละ 1 เหรียญ (ซื้อคืนไม่ได้) · เก็บชิ้นที่ใส่แล้วไม่แย่ลง', 'เมล็ดพันธุ์: "ขายวัสดุทั้งหมด" ของเกมไม่ขาย → บอทขายทีละชนิด (ชิ้นละราว 1 เหรียญ) · ไม่ขายที่ล็อกไว้', 'ยานับรวมทุกไซส์'))) },
    { id: 'pot', ico: '🧪', nm: 'ยา', fn: () => iso('ยา · HP/SP', () => box('🧪', 'ยา · HP / SP', '#b9a4ff', '<div style="font-size:15px;font-weight:700;color:#ff7a8a;margin:6px 0 1px">🔴 ยาแดง · HP</div>' + row('ต้ม/ซื้อไซส์', sel('redSize', ['เล็ก', 'กลาง', 'ใหญ่'])) + row('ต้ม/ซื้อจนยอดรวมได้', inp('redTarget', 50)) + '<div style="font-size:15px;font-weight:700;color:#6cc0ff;margin:10px 0 1px;padding-top:8px;border-top:1px solid #ffffff1a">🔵 ยาฟ้า · SP</div>' + row('ต้ม/ซื้อไซส์', sel('blueSize', ['เล็ก', 'กลาง', 'ใหญ่'])) + row('ต้ม/ซื้อจนยอดรวมได้', inp('blueTarget', 50)) + potNote())) },
    { id: 'gearAuto', ico: '⚔️', nm: 'ใส่ของอัตโนมัติ', fn: () => { const g = GM(), p = g && g.player, line = p ? myLine(p) : null; return iso('ใส่ของอัตโนมัติ', () => box('⚔️', 'ใส่ของอัตโนมัติ', '#6c8cff', row('🔄 ใส่ชิ้นที่ดีกว่าเอง (ตอนกลับค่าย)', tog('gearAuto')) + row('🧩 คิดโบนัสเซ็ตด้วย', tog('gearSets')) + row('📦 เก็บชิ้นเซ็ตเข้าคลัง (ไม่ขาย)', tog('gearKeepSet')) + (cfg.gearKeepSet ? row('<span style="color:' + C.dim + '">· รวมเซ็ตสายอื่นด้วย (เช่น เซ็ตที่ถอดออก)</span>', tog('gearKeepAllLines')) : '') +
          nt('เทียบทั้งชุด (ดาเมจ 75% · อึด 25%) ดีขึ้น ≥ 2% ถึงเปลี่ยน', 'เก็บเซ็ต: ' + (cfg.gearKeepSet ? (cfg.gearKeepAllLines ? 'ทุกสาย' : 'เฉพาะสาย' + (LINE_TH[line] || '-')) + ' · ตัวซ้ำเก็บแค่ตัวดีสุด' : 'ปิด (ขายร้าน)'), 'ไม่แตะแฟชั่นและของติดตัว') + '<div style="display:flex">' + btnS('gearnow', '⚔️ จัดชุดตอนนี้ (จากกระเป๋า)') + '</div>')); } },
    { id: 'hot', ico: '🔎', nm: 'ปุ่มลัดตลาด', fn: () => iso('ปุ่มลัดตลาด', () => box('🔎', 'ปุ่มลัดเปิดตลาด', '#7fd8ff', row('🔥 ติดไอคอนของที่ขายออกบ่อย', tog('hotBadge')) + row('<span style="color:' + C.dim + '">ขายได้อย่างน้อย (ชิ้น · 0 = ขายได้เมื่อไรก็ติด)</span>', inp('hotSales', 60)) + row('<span style="color:' + C.dim + '">ภายใน</span>', sel('hotRange', ['24 ชม.', '7 วัน', '30 วัน'])) + row('เปิดใช้ปุ่มลัด', tog('mktHot')) + row('🛒 ชี้ไอเทมแล้วเช็คราคาถูกสุด', tog('hotPrice')) + row('ปุ่มลัด', '<span data-a="mkcap" style="cursor:pointer;min-width:110px;text-align:center;padding:5px 10px;border-radius:8px;border:1px solid ' + (S.keyCap ? '#e8b64a' : C.line) + ';background:' + (S.keyCap ? '#3a3220' : C.box) + ';color:' + (S.keyCap ? '#ffd27a' : '#e8eaf6') + ';font-size:16px">' + (S.keyCap ? 'กดปุ่มที่ต้องการ… (Esc ยกเลิก)' : String(cfg.mktKey || 'ยังไม่ตั้ง').replace(/[<>&]/g, '')) + '</span>') + nt('กดที่ช่องปุ่ม แล้วกดปุ่มที่ต้องการบนคีย์บอร์ด (ใช้ Alt/Ctrl/Shift ผสมได้) · ชี้ไอเทมในเกมจนการ์ดขึ้น แล้วกดปุ่ม → เปิดหน้าสินค้าชิ้นนั้นในตลาดกลาง', 'ใช้ตอนการ์ดไอเทมขึ้นอยู่ · ไม่พิมพ์ในช่องข้อความ · เปิดให้ดูเท่านั้น ไม่ซื้อ/ไม่ขายเอง'))) },
    { id: 'gearBody', ico: '👕', nm: 'ที่สวมอยู่และเซ็ต', fn: gearBody },
    { id: 'stat', ico: '📊', nm: 'สถิติ', fn: statBody },
    { id: 'log', ico: '📜', nm: 'Log', fn: logBody },
    { id: 'poor', ico: '💰', nm: 'เงินน้อย', fn: () => iso('เงินน้อย', () => box('💰', 'เงินน้อย', '#3ecf8e', row('💰 โหมดเงินน้อย', tog('poorMode')) + (cfg.poorMode ? row('เงินต่ำกว่า', inp('poorGold', 70)) + row('กลับค่ายเมื่อยาแดงเหลือ ≤ (ขวด)', inp('poorMin', 50)) + row('กลับค่ายเมื่อยาฟ้าเหลือ ≤ (ขวด)', inp('poorMinBlue', 50)) + row('ซื้อไม่พอแล้ว รอเงินเพิ่มอีกเท่าไหร่ถึงกลับไปซื้อ', inp('poorHold', 70)) + row('โหมดเลเวลน้อย: เลเวล ≤', inp('poorLv', 50)) : '') + (cfg.poorMode ? nt('เลเวล ≤ ' + cfg.poorLv + ' → ใช้ยาเล็กเสมอ (ต้มก่อน ไม่พอค่อยซื้อ) แม้เงินเกินเกณฑ์', 'เงิน < ' + (+cfg.poorGold).toLocaleString() + ' → ไม่ต้มยา', 'ยาแดง ≤ ' + cfg.poorMin + ' / ยาฟ้า ≤ ' + cfg.poorMinBlue + ' ขวด → กลับขายของ → ซื้อยาเล็กแดง+ฟ้าให้จำนวนรวมเท่ากัน (นับของที่มีอยู่แล้ว) จนเงินหมด', 'กันค่าวาร์ปกลับไว้ (ไม่พอ = เดิน)', 'ซื้อยาแล้วยังไม่พ้นเกณฑ์ (เงินไม่พอ) → ฟาร์มต่อ จนเงิน+ของที่ขายได้เพิ่ม ' + (+cfg.poorHold || 0) + ' ถึงกลับไปซื้อใหม่ (กันวาร์ปไปมาถี่)', 'เงินถึงเกณฑ์ → กลับไปต้มยาปกติ', isPoor() ? '<b style="color:#ffd27a">ตอนนี้อยู่ในโหมดเงินน้อย</b>' : '') : nt('ปิด: กลับค่ายตามจำนวนยาปกติ')))) },
    { id: 'val', ico: '💎', nm: 'เก็บอุปกรณ์มีราคา', fn: () => iso('เก็บอุปกรณ์มีราคา', () => box('👑', 'เก็บของบอส', '#ff9f43', row('👑 เก็บของบอสเสมอ (ไม่ดูเกณฑ์)', tog('keepBoss')) + row('👑 ติดไอคอนอุปกรณ์ของบอส', tog('bossBadge')) + nt('อุปกรณ์ของบอส → ฝากคลังเสมอ ไม่ดูราคา/เกณฑ์', 'ไอคอน 👑 ติดมุมซ้ายบนของช่องในกระเป๋า/คลัง (🔥 อยู่มุมขวาบน)')) + box('💎', 'เก็บอุปกรณ์มีราคา', '#ffd873', row('💎 เก็บของราคาตลาดถึงเกณฑ์', tog('valKeep')) + row('💎 ติดไอคอนชิ้นที่ราคาถึงเกณฑ์', tog('valBadge')) + (cfg.valKeep ? fold('vk', 'ราคา ≥ ' + (+cfg.valMin || 0).toLocaleString() + ((+cfg.valSales || 0) > 0 ? ' · ขาย ≥ ' + cfg.valSales + ' ชิ้น/' + cfg.valRange : ' · ดูแค่ราคา') + info('ราคาตลาด ≥ เกณฑ์ → ฝากคลัง (คลังเต็ม → ล็อก) · ต่ำกว่า → ขายร้าน', 'ราคา = ค่ากลาง 7 ครั้งที่ขายล่าสุด (มีคนวางขายถูกกว่า → ใช้ราคานั้น)', 'ถามรายการขายไม่ได้ → เก็บไว้ก่อน ไม่ขายทิ้ง', 'ตั้งใส่ของ/เก็บเซ็ตที่ ⚙ › พัฒนาตัวละคร'),
          row('<span style="color:' + C.dim + '">ราคาตั้งแต่</span>', inp('valMin', 70)) + row('<span style="color:' + C.dim + '">ขายได้อย่างน้อย (ชิ้น · 0 = ไม่ดู)</span>', inp('valSales', 60)) + row('<span style="color:' + C.dim + '">ภายใน</span>', sel('valRange', ['24 ชม.', '7 วัน', '30 วัน'])), '#ffd873') : '') + rvBox())) },
    { id: 'flt', ico: '🧹', nm: 'เก็บอุปกรณ์ตามเงื่อนไข', fn: () => iso('เก็บอุปกรณ์ตามเงื่อนไข', () => box('🧹', 'เก็บอุปกรณ์ตามเงื่อนไข', '#ff9f6b', row('🧹 เก็บชิ้นที่เข้าเงื่อนไขไว้ ไม่ขาย', tog('fltOn')) +
        (cfg.fltOn ? (() => { const g = GM(), p = g && g.player, c = p ? fltCount(p) : null;
          return nt('ขายทุกชิ้นที่มีออปชันตามเดิม ยกเว้นชิ้นที่เข้าเงื่อนไขด้านล่าง (ตอนขายลุงโกโก้ และตอนเบิกของจากคลังมาขาย)', 'เก็บเสมอ: ที่สวมอยู่ · ล็อก · ผูกตัว · ตีบวก · แสงจันทร์ · ชิ้นในเซ็ตอาวุธ · แฟชั่น/ทรงผม/เครื่องมือ · ของยูนีค', 'ชิ้นที่ไม่มีออปชันร้านไม่รับขายรายชิ้นอยู่แล้ว จึงไม่นับ · ปิดสวิตช์ = ขายทุกชิ้นที่มีออปชันเหมือนเดิม') +
            (c ? '<div style="font-size:14px;margin:4px 0 2px;color:' + C.dim + '">ตอนนี้ในกระเป๋า: <b style="color:#5ed39a">จะขาย ' + c.sell + '</b> · <b style="color:#ffd873">เก็บไว้ ' + c.keep + '</b>' + (c.none ? ' · ไม่มีออปชัน ' + c.none : '') + (c.keep ? '<br><span style="font-size:13px">' + fltWhy(c) + '</span>' : '') + '</div>' : '') +
            row('🧹 ติดไอคอนชิ้นที่เก็บไว้ไม่ขาย', tog('fltBadge')) + row('📦 ฝากชิ้นที่เก็บไว้เข้าคลังด้วย', tog('fltStash')) + (cfg.fltStash ? (() => { const K1 = GKo(), m1 = lockMine(), cand = p ? fltBag(p).filter(c => lockWhy(p, c) && !(K1 && K1.is(c) && !m1.includes(c.u))).length : 0, G0 = GR(), full = (() => { try { return G0 && p && G0.storeCap && G0.store(p).length >= G0.storeCap(p); } catch (e) { return false; } })();
              return '<div style="font-size:14px;margin:4px 0 4px;color:' + C.dim + '">รอฝากคลัง <b style="color:#5ed39a">' + cand + '</b> ชิ้น' + (full ? ' · <span style="color:#ff9a9a">คลังเต็ม</span>' : '') + '</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 6px"><button data-a="fltstash" title="ฝากชิ้นในกระเป๋าที่เข้าเงื่อนไขเก็บเข้าคลังทันที (ต้องยืนใกล้ลุงโกโก้)" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">📦 ฝากตอนนี้</button></div>' + nt('ชิ้นที่เข้าเงื่อนไขเก็บ (ระดับ/ออปชัน/โชคท็อป/ตีบวก/แสงจันทร์/คะแนนสูง) ถูกฝากเข้าคลังตอนเข้าค่าย → กระเป๋าไม่หนัก · บอทไม่เอามาขาย', 'ที่คุณล็อกเองบอทไม่แตะ · ที่บอทล็อกไว้เอง บอทปลดแล้วฝากให้ · คลังเต็ม = ชิ้นที่เหลือเก็บในกระเป๋าตามเดิม (ล็อกต่อถ้าเปิดล็อก)'); })() : '') + row('🔒 ล็อกชิ้นที่เข้าเงื่อนไขในเกมด้วย', tog('fltLock')) + (cfg.fltLock ? (() => { const K = GKo(), cand = K && p ? lockCand(p).length : 0, mine = lockMine().length; const bt = (a, t, tt) => '<button data-a="' + a + '" title="' + tt + '" style="padding:3px 10px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;cursor:pointer">' + t + '</button>';
              return '<div style="font-size:14px;margin:4px 0 4px;color:' + C.dim + '">ล็อกโดยบอทอยู่ <b style="color:#ffd873">' + mine + '</b> ชิ้น · รอล็อก <b style="color:#5ed39a">' + cand + '</b> ชิ้น' + (K ? '' : ' · <span style="color:#ff9a9a">เกมนี้ไม่มีคำสั่งล็อก</span>') + '</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 6px">' + bt('fltlock', '🔒 ล็อกตอนนี้', 'ล็อกชิ้นในกระเป๋าที่เข้าเงื่อนไขเก็บทันที (ใช้คำสั่งล็อกของเกม)') + bt('fltunlock', '🔓 ปลดล็อกที่บอทล็อก', 'ปลดเฉพาะชิ้นที่บอทล็อกเอง · ที่คุณล็อกเองไม่แตะ') + '</div>' + nt('ล็อกในเกมจริง (ไอคอนกุญแจในกระเป๋า) → ขาย ทิ้ง แลกเปลี่ยนไม่ได้ทุกทาง ถึงจะกดเอง', 'ล็อกเฉพาะชิ้นที่เข้าเงื่อนไขด้านล่าง (ระดับ/ออปชัน/โชคท็อป/ตีบวก/แสงจันทร์/คะแนนสูง) · ทำทุกครั้งที่เข้าค่าย · ชิ้นที่เคยล็อกแล้วแก้เกณฑ์จนไม่เข้า = บอทปลดให้ · ที่คุณล็อกเองบอทไม่แตะ', 'ล็อกไม่ติด/เต็มโควตา = ลง Log แล้วพักล็อกอัตโนมัติ 30 นาที (ยังกันไม่ให้ขายด้วยตัวกรองเดิม)'); })() : '') +
            '<div style="font-size:14px;font-weight:700;margin:8px 0 1px;color:#e8eaf6">เก็บเมื่อเข้าเกณฑ์ (ตั้งแยกทีละประเภท)</div>' + '<div style="font-size:14px;color:' + C.dim + ';margin:2px 0 4px;line-height:1.5">ใส่ 0 หรือเลือก "ไม่ใช้" = ปิดข้อนั้น (ไม่นับ) · แต่ละประเภทเลือกได้ว่า ตรงข้อใดข้อหนึ่ง หรือ ตรงครบทุกข้อที่เปิดไว้ ถึงเก็บ</div>' + FLT_G.map(([k, nm]) => fltSlotFold(k, nm)).join('') + fltNoItemsNote() + '<div style="font-size:14px;font-weight:700;margin:8px 0 1px;color:#e8eaf6">ตารางจำนวนแถวออปชัน</div>' + rowsPic() + nt('เกมมีออปชันสูงสุด 4 แถว (เจาะเพิ่มได้ทุกชิ้นที่มีออปชัน) · ช่องออปชันรับ 0–4', 'กางเกง/รองเท้า = ตั้งร่วมกัน · เสื้อรวมชุดคลุม (robe) · ไม่รวมแฟชั่น/ทรงผม/เครื่องมือ'); })() : ''))) },
    { id: 'mk', ico: '⚖️', nm: 'ฝากขายตลาด', fn: () => iso('ฝากขายตลาด', () => box('⚖️', 'ฝากขายตลาดกลาง', '#7cc6fa', mkBox())) },
    { id: 'code', ico: '🔗', nm: 'รหัสตั้งค่า', fn: () => iso('รหัสตั้งค่า', () => box('🔗', 'รหัสตั้งค่า', '#c792ff', '<div style="color:' + C.dim + ';font-size:14px;margin:2px 0 6px">ย้ายค่าตั้งไปเครื่องอื่น (ไม่รวมแมพฟาร์ม แผนบิลด์ และสวิตช์ในหน้าหลัก)</div>' +
        '<div style="display:flex;gap:6px">' + btnS('scopy', '📋 คัดลอกรหัส') + '</div>' +
        '<div style="display:flex;gap:6px;margin-top:6px"><input data-scode="1" placeholder="วางรหัส NCS1:… ตรงนี้" value="' + (S.scodeIn || '').replace(/"/g, '&quot;') + '" style="flex:1;min-width:0;background:' + C.bg2 + ';color:#e8eaf6;border:1px solid ' + C.line + ';border-radius:8px;padding:5px 8px;font-size:15px">' + btnS('spaste', 'ใช้รหัสนี้', true) + '</div>' +
        (S.scodeMsg ? '<div style="font-size:14px;margin-top:5px;color:' + (/^✅/.test(S.scodeMsg) ? '#5ed39a' : '#ff8f8f') + '">' + S.scodeMsg + '</div>' : ''))) },
  ];
  // หัวข้อในเมนูซ้าย = กลุ่มกล่องที่เกี่ยวข้องกัน (อยากย้าย/รวมกล่อง แก้แค่แถวนี้)
  const SETS = [
    { id: 'farm', ico: '🗺️', nm: 'ฟาร์มและแมพ', boxes: ['auto', 'ac', 'use', 'safe'] },
    { id: 'boss', ico: '👑', nm: 'บอส', boxes: ['boss', 'dodge'] },
    { id: 'camp', ico: '🏠', nm: 'กลับค่าย', boxes: ['back', 'do'] },
    { id: 'pot', ico: '🧪', nm: 'ต้มยา/ซื้อ', boxes: ['pot', 'poor'] },
    { id: 'wear', ico: '⚔️', nm: 'พัฒนาตัวละคร', boxes: ['gearAuto', 'gearBody'] },
    { id: 'gear', ico: '💎', nm: 'เก็บของเข้าคลัง', boxes: ['val', 'flt'] },
    { id: 'market', ico: '⚖️', nm: 'เกี่ยวกับตลาด', boxes: ['mk', 'hot'] },
    { id: 'stat', ico: '📊', nm: 'สถิติ', boxes: ['stat'] },
    { id: 'log', ico: '📜', nm: 'Log', boxes: ['log'] },
    { id: 'code', ico: '🔗', nm: 'รหัสตั้งค่า', boxes: ['code'] },
  ];
  const setBody = g => g.boxes.map(id => { const b = SETB.find(x => x.id === id); return b ? b.fn() : ''; }).join('');
  function tabBody() { return iso('แท็บ' + tab, tabBodyInner); }
  function tabBodyInner() {
    if (tab === 'farm') {
      const ml = cfg.mapList || [];
      const curLv = cfg.farmMap ? (((ml.find(m => m.id === cfg.farmMap) || {}).lv) || mapLvRange(cfg.farmMap)) : null;
      const mapBox = ml.length
        ? '<div data-a="mpopen" title="กดเพื่อเลือกแมพ" style="cursor:pointer;display:flex;align-items:center;gap:6px;background:' + C.bg2 + ';border:1px solid ' + C.line + ';border-radius:9px;padding:7px 9px;font-size:16px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (cfg.farmName ? cfg.farmName.replace(/^⤷\s*/, '') : '<span style="color:' + C.dim + '">— เลือกแมพ —</span>') + (curLv ? ' <span style="font-size:14px;color:' + C.dim + '">Lv ' + curLv.join('–') + '</span>' : '') + '</span><span style="color:#8ea2ff;font-size:15px;white-space:nowrap">เลือก ▾</span></div>' + elBox(cfg.farmMap) +
          ((mi => mi ? '<div style="font-size:14px;color:#ffd27a;margin-top:5px;line-height:1.5">⛏ แมพขุดแร่' + (mi.need ? ' · ต้องขุดแร่ Lv' + mi.need + ' (มี ' + mi.me + ')' + (mi.need > mi.me ? ' <b style="color:#ff8f8f">เลเวลยังไม่ถึง</b>' : '') : '') + (mi.quarry ? '<br>ไม่มีมอน · เข้าได้วันละ 3 รอบฟรี (รอบละ 20 นาที) · ต้องเลือกห้องขุดเอง บอทยังเลือกไม่เป็น' : (mi.need > mi.me ? '<br>มีมอนปกติ · เกมไม่ให้เข้าจนกว่าเลเวลขุดแร่จะถึง (ย้ายแมพอัตโนมัติข้าม)' : '<br>มีมอนปกติ · เลเวลขุดถึงแล้ว ย้ายแมพอัตโนมัติก็เลือกได้')) + '</div>' : '')(cfg.farmMap ? mineInfo(cfg.farmMap) : null)) +
          '<div style="display:flex;gap:6px;margin-top:6px">' + btnS('gofarm', 'ไปแมพที่เลือก', true) + btnS('loadmaps', S.scanning ? 'ยกเลิก' : '↻ โหลดแมพใหม่') + '</div>'
        : '<div style="color:' + C.dim + ';font-size:15px;margin-bottom:6px">ยังไม่มีรายชื่อแมพ กดโหลด (ไม่ถึง 1 วินาที)</div>' + btnS('loadmaps', S.scanning ? 'ยกเลิก' : 'โหลดรายชื่อแมพ', true);
      const ml1 = ml.find(m => m.id === cfg.farmMap), lvTxt = ml1 && ml1.lv ? ' <span style="font-size:14px;color:' + C.dim + ';font-weight:400">Lv ' + ml1.lv.join('–') + '</span>' : '';
      const lockBox = '<div style="display:flex;align-items:center;gap:6px;margin:4px 0 2px"><span style="font-size:13px;font-weight:700;color:#0b1020;background:#8ea2ff;border-radius:6px;padding:1px 7px">🤖 อัตโนมัติ</span><span style="font-size:14px;color:' + C.dim + '">บอทเลือกแมพที่เหมาะกับเราที่สุดให้เอง</span></div>' +
        '<div style="font-size:18px;font-weight:700;margin:4px 0 2px">' + (cfg.farmName || '<span style="color:' + C.dim + '">— ยังไม่ได้เลือก —</span>') + lvTxt + '</div>' + elBox(cfg.farmMap) +
        (S.mapScan ? '<div style="color:#ffd166;font-size:15px;margin:3px 0">🔍 กำลังสแกนหาแมพที่เหมาะกับเราที่สุด… (' + Math.round((Date.now() - S.mapScan) / 1000) + ' วิ)</div>' : (S.mapLast ? '<div style="color:' + C.dim + ';font-size:14px;margin:3px 0">🕒 สแกนล่าสุด ' + new Date(S.mapLast).toTimeString().slice(0, 5) + '</div>' : '')) +
        '<div style="display:flex;gap:6px;margin-top:6px">' + btnS('loadmaps', S.scanning ? 'ยกเลิก' : '↻ โหลดแมพใหม่') + '</div>' +
        nt('เช็กแมพตอนกดเริ่ม · กลับค่าย · เลเวลอัพ', 'อยากเลือกเอง → ปิดสวิตช์ "ย้ายไปแมพที่แนะนำอัตโนมัติ" ด้านบน');
      const H = cfg.hunt, huntBox = H ? iso('กำลังฟาร์มดรอป', () => box('🎯', 'กำลังฟาร์มดรอป', '#ffb020', '<div style="font-size:16px;font-weight:700;margin:3px 0">' + (huntSetOn(H) ? 'เซ็ต' + H.set + ' ' + huntProg(H).filter(x => x.ok).length + '/' + H.pieces.length : (H.itemName || H.item)) + '</div>' +
          (() => { const pr = huntProg(H).map(x => Object.assign({ d: dropIn(x.id, H.map) }, x)), need = pr.filter(x => !x.ok), hard = need.filter(x => x.d.pct > 0).sort((a, b) => a.d.pct - b.d.pct)[0], no = need.filter(x => !x.d.pct), mobs = [...new Set(pr.flatMap(x => x.d.mobs))];
            return '<div style="font-size:15px;color:' + C.dim + ';line-height:1.45">ที่ <b style="color:#e8eaf6">' + (H.mapName || H.map) + '</b>' + (mobs.length ? ' · จาก <b style="color:#e8eaf6">' + mobs.slice(0, 3).join(', ') + '</b>' : '') +
              (hard ? '<br>' + (need.length > 1 ? 'ชิ้นที่ยากสุด ' + itName(hard.id) + ' ' : 'ดรอป ') + pctTxt(hard.d.pct) + ' ต่อตัว · เฉลี่ย ~' + Math.round(100 / hard.d.pct).toLocaleString() + ' ตัว' + (mobs.length ? ' (นับเฉพาะ' + mobs[0].replace(/ \(บอส\)$/, '') + (mobs.length > 1 ? ' ฯลฯ' : '') + ')' : '') : '') + '</div>' +
              (no.length ? '<div style="font-size:14px;color:#ff8f8f;margin-top:2px">⚠ ' + no.map(x => itName(x.id)).join(', ') + ' ไม่ดรอปในแมพนี้ — ฟาร์มที่นี่ไม่ครบเซ็ต</div>' : ''); })() +
          '<div style="font-size:15px;margin:4px 0 0">⏱ ' + Math.floor((Date.now() - H.t) / 60000) + (H.max > 0 ? ' / ' + H.max : '') + ' นาที</div>' + nt('จบเมื่อ: ได้ของ' + (H.max > 0 ? ' · ครบเวลา' : '') + ' · ตาย ' + (+cfg.dangerN || 3) + ' ครั้ง/' + (+cfg.dangerMin || 15) + ' นาที', 'จบแล้ว → ' + (cfg.autoMap ? 'ไปแมพที่เหมาะกับเราที่สุด' : 'กลับแมพเดิม') + ' (ไม่บล็อกแมพนี้)') +
          (H.pieces && H.pieces.length > 1 ? row('🧩 ฟาร์มให้ครบเซ็ต' + (H.set ? ' ' + H.set : ''), tog('huntSet')) : '') +
          '<div style="margin:2px 0 4px">' + huntProg(H).map(x => '<span style="display:inline-block;font-size:14px;border-radius:6px;padding:1px 6px;margin:2px 3px 0 0;background:#232a4d;color:' + (x.ok ? '#5ed39a' : '#ff8f8f') + '">' + (x.ok ? '✓ ' : '✗ ') + itName(x.id) + (x.ok ? '' : (d => ' <span style="color:' + (d.pct ? '#ffd873' : C.dim) + '">' + (d.pct ? pctTxt(d.pct) : 'ไม่ดรอปที่นี่') + '</span>')(dropIn(x.id, H.map))) + '</span>').join('') + '</div>' +
          row('<span style="color:' + C.dim + '">· เวลาสูงสุด (นาที, 0 = ไม่จำกัด)</span>', inp('huntMax', 60)) + '<div style="display:flex">' + btnS('huntstop', '⏹ หยุดฟาร์มดรอป') + '</div>')) : '';
      return huntBox + iso('แมพที่จะฟาร์ม', () => box('🗺️', 'แมพที่จะฟาร์ม', '#8ea2ff', row('🗺️ ย้ายไปแมพที่แนะนำอัตโนมัติ', tog('autoMap')) + row('⚖ เลือกแมพที่ธาตุชุดเราชนะ', tog('elRank')) + (cfg.elRank ? nt('เอา 5 อันดับแรกของ EXP/นาที แล้วเลือกแมพที่ธาตุเราชนะที่สุด', 'แมพที่เพิ่งตายซ้ำถูกพัก 1 ชม. อันดับ 6 ขยับขึ้นมาแทน') : '') + bossRowH() + (H ? '<div style="font-size:15px;color:#ffd27a;margin:4px 0">⏸ ' + (cfg.autoMap ? 'หาแมพเองพักไว้' : 'แมพเดิมพักไว้') + ' ระหว่างฟาร์มดรอป</div>' : '') + (S.hereT && Date.now() - S.hereT < 4000 && S.hereMsg ? '<div style="font-size:14px;color:' + (S.hereMsg[1] ? C.green : '#ffd27a') + ';margin:2px 0">' + S.hereMsg[0] + '</div>' : '') + (cfg.autoMap ? lockBox : '<div style="height:4px"></div>' + mapBox), blkChip() + '<button data-a="sethere" title="ตั้งแมพที่ยืนอยู่ตอนนี้เป็นแมพฟาร์ม และปิดย้ายแมพอัตโนมัติ · ถ้ายืนอยู่ค่ายจะไม่เลือกแมพให้ (แต่ยังปิดอัตโนมัติ)" style="flex:none;padding:2px 9px;border-radius:8px;border:1px solid ' + C.line + ';background:' + C.box + ';color:#e8eaf6;font-size:13px;font-weight:400;cursor:pointer">📍 แมพที่ยืนอยู่</button>')) +
'<div style="margin-top:10px">' + btnS('camp', 'ลองวงจรค่ายตอนนี้') + '</div>';
    }
    return '';
  }
  // Log: แถวละเหตุการณ์ · เวลาเล็กทางซ้าย · สีตามชนิด (เตือน/ผิดพลาด/สำเร็จ/ข้อมูล) · บรรทัดยาว (เช่น ผลตรวจแมพ) ย่อไว้ กดเพื่อกาง
  const LOG_CUT = 110;
  const logHtml = () => { if (!S.log.length) return '<div style="padding:10px;color:' + C.dim + ';font-size:14px">ยังไม่มี Log</div>';
    if (!S.logExp) S.logExp = new Set();
    return S.log.map((ln, i) => { const m = /^(\d\d:\d\d(?::\d\d)?) (.*)$/.exec(ln), t = m ? m[1] : '', msg = m ? m[2] : ln;
      const col = /⛔|ตาย!|ผิดพลาด|ล้มเหลว|ไม่สำเร็จ/.test(msg) ? '#ff9a9a' : /⚠|ไม่เจอ|ไม่ได้|ไม่พอ|ลองใหม่|รออีก/.test(msg) ? '#ffd27a' : /✅|✔|สำเร็จ|ซ่อมอาวุธ|ขายของ \+|ต้มยา:|ซื้อยา/.test(msg) ? '#7fe3b0' : /^ตรวจแมพ|^⏱|📦/.test(msg) ? '#8891b5' : '#dfe4ff';
      const long = msg.length > LOG_CUT, ex = S.logExp.has(ln), shown = long && !ex ? msg.slice(0, LOG_CUT).replace(/\s+\S*$/, '') + ' …' : msg;
      return '<div' + (long ? ' data-a="logx" data-i="' + i + '" title="กดเพื่อ' + (ex ? 'ย่อ' : 'ดูทั้งหมด') + '" style="cursor:pointer;' : ' style="') + 'display:flex;gap:8px;padding:5px 9px;border-bottom:1px solid #1b2140;font-size:14px;line-height:1.45;color:' + col + '"><span style="flex:none;color:#6b748c;font-size:12px;padding-top:2px;min-width:34px">' + t + '</span><span style="flex:1;min-width:0;word-break:break-word">' + shown.replace(/&/g, '&amp;').replace(/</g, '&lt;') + (long ? ' <span style="color:#6b748c">' + (ex ? '▾' : '▸') + '</span>' : '') + '</span></div>'; }).join(''); };
  // ข้อความล็อกสำหรับส่งไล่ปัญหา: หัวสถานะ/ค่าตั้ง (ตัวเลขล้วน ไม่มีข้อมูลบัญชี) + ล็อกเก่า→ใหม่
  const logText = () => { const s = readState(), gm = gameMap(), pick = k => k + '=' + cfg[k];
    const head = ['NightCamp Bot v1.48.39 · ' + new Date().toLocaleString('th-TH'), 'แมพตอนนี้: ' + (gm || hudMap() || '-') + ' · แมพฟาร์ม: ' + (cfg.farmMap || '-') + (AM() ? ' (อัตโนมัติ)' : '') + ' · รัน: ' + (S.running ? 'ใช่' : 'ไม่') + ' · สถานะ: ' + (S.status || '-'),
      'น้ำหนัก ' + (s.wMax ? Math.round(s.w / s.wMax * 100) : '-') + '% · ยาแดง ' + s.red + ' · ยาฟ้า ' + s.blue + ' · ความทน ' + (S.dur == null ? '-' : S.dur) + '% · ตาย ' + (S.runDeaths || 0),
      'ค่าตั้ง: ' + ['repair', 'repairBelow', 'brew', 'redMin', 'blueMin', 'redTarget', 'blueTarget', 'weightPct', 'buyPots', 'poorMode', 'autoMap'].map(pick).join(' · '), '---'];
    return head.concat(S.log.slice().reverse()).join('\n'); };
  // หน้าหลัก: สถานะตอนนี้ + ผลงาน 3 ช่อง (ฆ่า/นาที · ขายรอบนี้ · ตาย) เด่นที่สุด · ยาย่อเป็นบรรทัดเดียว (เด่นเฉพาะตอนต่ำกว่าเกณฑ์กลับค่าย)
  // v1.48.133: ตัวเลขใหญ่ในช่องผลงาน (ฆ่า/เงิน/DPS) ยาวแล้วย่อตัวอักษรให้พอดีช่อง ไม่ให้ถูกตัดท้าย (เดิมตัด ... ที่ 21px ตายตัว) · ยาวมากๆ → ย่อเป็น M/B
  const fitBig = h => { const L = String(h).replace(/<[^>]*>/g, '').length; return L <= 7 ? 21 : L <= 8 ? 19 : L <= 9 ? 17 : L <= 10 ? 15.5 : L <= 12 ? 14 : 12.5; };
  const cmpN = n => { n = Math.round(n); return n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e8 ? Math.round(n / 1e6) + 'M' : n.toLocaleString(); };
  // ช่อง DPS ในแถวผลงาน: ตัวเลขรวม + ป้าย "กำลังวัด" ถ้าข้อมูลยังน้อย · กด = เปิด/ปิดแผงละเอียดตามสกิล
  const dpsTile = () => { try { const sm = dpsSum(), op = !!S.dpsOpen, f = n => Math.round(n).toLocaleString();
    const lab = sm ? (sm.enough && sm.dpsM != null ? '⚔️ DPS รวม' : '⚔️ DPS รวม <span style="color:' + C.gold + '">กำลังวัด</span>') : '⚔️ DPS รวม';
    return '<div data-a="dpsop" title="' + (sm ? 'ต่อตัว ' + f(sm.one) + (sm.tgt >= 1.05 ? ' · โดนพร้อมกัน ' + sm.tgt.toFixed(1) + ' ตัว' : '') + ' · ' : '') + 'กดเพื่อ' + (op ? 'ปิด' : 'เปิด') + 'แผงแยกตามสกิล (ด้านข้าง)" style="cursor:pointer;flex:1;min-width:0;background:#10152b;border-radius:10px;padding:6px 8px 5px;text-align:center;' + (op ? 'box-shadow:inset 0 0 0 1px #7fd8ff77' : '') + '"><div style="font-size:' + fitBig(sm ? cmpN(sm.dps) : '-') + 'px;font-weight:700;line-height:1.15;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (sm ? cmpN(sm.dps) : '-') + '</div><div style="font-size:13px;color:' + C.dim + ';white-space:nowrap">' + lab + '</div></div>';
  } catch (e) { return ''; } };
  // 💰 ประมาณเงินต่อชั่วโมงของแมพที่ยืนอยู่: ฆ่า/นาที × มูลค่าดรอปเฉลี่ยต่อตัว × 60
  // มูลค่าดรอปต่อตัว = Σ (สัดส่วนมอนแต่ละชนิดในแมพ × โอกาสดรอป × จำนวนเฉลี่ย × ราคาตลาด) จากตารางดรอปของเกม (วัตถุดิบ + อุปกรณ์) · ราคาตลาดใช้ตัวเดียวกับประเมินราคา
  // เป็นค่าคาดหวัง (ไม่ใช่เงินจริง): ดรอปฝั่งเซิร์ฟเวอร์อาจต่างจากตาราง · ไม่นับเหรียญ/ยา/บอส · ราคาของที่ไม่มีคนซื้อขายไม่นับ · คิดก่อนหักค่าธรรมเนียมตลาด
  const DV = { id: '', t: 0, busy: false, per: null, n: 0, miss: 0, bad: {} };   // bad[แมพ] = แมพที่ไม่ใช่แมพฟาร์ม (ค่าย ฯลฯ) → ใช้แมพฟาร์มที่ตั้งไว้แทน
  const dropScan = async id => { if (DV.busy) return; DV.busy = true;
    try { const J = window.NC && NC.JobFit, D = J && J.digest ? J.digest(J.web(), id) : null; if (!D || !D.mons) { DV.bad[id] = true; DV.id = id; DV.per = null; DV.t = Date.now(); return; }
      const W = [...D.mons].reduce((t, [, m]) => t + (m.w || 0), 0); if (!(W > 0)) { DV.bad[id] = true; DV.id = id; DV.per = null; DV.t = Date.now(); return; }
      const MD = NC.MAT_DROPS || {}, LS = (NC.LOOT_DATA && NC.LOOT_DATA.species) || {}, pl = GM() && GM().player;
      // ราคาขายร้าน NPC ต่อชิ้น (ไม่ใช้ตลาดกลาง · ไม่ต้องยิงคำขอ): วัตถุดิบ = ราคาที่เกมเสนอตอนนี้ · อุปกรณ์ = ราคาฐานของชิ้นที่ยังไม่มีแถวออปชัน (ขั้นต่ำ)
      const npcOf = k => { try { const id2 = k.slice(k.indexOf(':') + 1); if (k.startsWith('mat:')) return +NC.Econ.quote(id2, 1, pl) || 0; return +NC.GEAR.salePrice({ id: id2, rows: [], ref: 0, sh: 0 }) || 0; } catch (e) { return 0; } };
      // ราคาเต็ม = ราคาฐานก่อนเกมลดตามโควตาขายต่อวัน (ขายชนิดเดิมเกิน 400 ชิ้น/วัน ราคาตกลงทีละนิด ต่ำสุด 40%) · วัตถุดิบ = base × โบนัสสัปดาห์ × โบนัสชุด · อุปกรณ์ = GEAR.basePrice · ของราคาตายตัว = เท่าเดิม
      const fullOf = (k, cur) => { try { const id2 = k.slice(k.indexOf(':') + 1); if (k.startsWith('mat:')) { const M = (NC.MATERIALS || {})[id2]; if (!M || M.noNpc) return 0; if (M.handPrice > 0 || !(M.base > 0) || M.keep) return cur || 0; const wk = NC.Econ.week && NC.Econ.week().includes(id2) ? 1.5 : 1, bn = NC.setSellBonus ? NC.setSellBonus(pl) : 0; return Math.max(cur || 0, M.base * wk * (1 + bn / 100)); }
        return Math.max(cur || 0, +NC.GEAR.basePrice({ id: id2, rows: [], ref: 0, sh: 0 }) || 0); } catch (e) { return cur || 0; } };
      const nmOf = k => { const id2 = k.slice(k.indexOf(':') + 1); return k.startsWith('mat:') ? ((NC.MATERIALS[id2] || {}).name || id2) : itName(id2); };
      const mons = []; let v = 0; const seen = new Set(), miss = new Set();
      for (const [sp, m] of D.mons) { const wt = (m.w || 0) / W; if (!wt) continue; const rows = [];
        for (const d of MD[sp] || []) { if (!NC.MATERIALS || !NC.MATERIALS[d[0]]) continue; const q = d[2] > 0 && d[3] >= d[2] ? (d[2] + d[3]) / 2 : 1; rows.push({ k: 'mat:' + d[0], c: d[1] * q }); }
        for (const d of LS[sp] || []) { if (!IT()[d[0]]) continue; rows.push({ k: 'item:' + d[0], c: d[1] / 100 }); }   // ตารางอุปกรณ์เป็น % (เกมสุ่ม random*100 < pct) · วัตถุดิบเป็นความน่าจะเป็น 0–1
        try { const A = NC.BL && NC.BL.arts, cid = A && A.cardId ? A.cardId(sp) : '';   // การ์ดมอน: ดรอป ~0.01%/ตัว (คอมเมนต์ในโค้ดเกม) · เป็นวัตถุดิบ ขายร้านได้
          if (cid && NC.MATERIALS && NC.MATERIALS[cid]) rows.push({ k: 'mat:' + cid, c: 0.0001 }); } catch (e) { }
        try { const RB = NC.RuneBox, rid = RB && RB.ID; if (rid && NC.MATERIALS && NC.MATERIALS[rid] && RB.rateAt && RB.kindOf) { const rc = RB.rateAt(m.lv ? m.lv[1] : 1, RB.kindOf({ type: sp })); if (rc > 0) rows.push({ k: 'mat:' + rid, c: rc }); } } catch (e) { }   // กล่องรูน: ตามเลเวลมอน
        let mv = 0; for (const r of rows) { const u = npcOf(r.k); r.u = u > 0 ? u : null; r.u0 = r.u; r.uf = r.u ? fullOf(r.k, r.u) : 0; try { const M0 = r.k.startsWith('mat:') ? (NC.MATERIALS || {})[r.k.slice(4)] : null; r.flat = !!(M0 && (M0.handPrice > 0 || !(M0.base > 0) || M0.keep)); } catch (e) { } r.nm = nmOf(r.k); if (r.u) { mv += r.c * r.u; seen.add(r.k); } else miss.add(r.k); }
        v += wt * mv; mons.push({ sp, nm: (NC.MONSTERS[sp] || {}).name || sp, lv: m.lv, wt, wf: wt, mv, rows }); }
      mons.sort((a, b) => b.wt * b.mv - a.wt * a.mv);
      DV.wsig = ''; DV.id = id; DV.per = v; DV.n = seen.size; DV.miss = miss.size; DV.mons = mons; DV.rows = mons.length ? [1] : null; DV.t = Date.now();
    } catch (e) { DV.id = id; DV.t = Date.now(); } finally { DV.busy = false; } };
  // โหมดสัดส่วนมอน: สูตร = ตารางเกิดของเกม · เจอจริง = สัดส่วนที่ฆ่าได้จริงในแมพนี้ (ฆ่าน้อยกว่า 30 ตัว = ใช้สูตรไปก่อน · 30–99 ตัว: ชนิดที่ยังไม่เคยฆ่าคงค่าสูตร · ≥100 = ล้วนของจริง)
  const dropReal = () => cfg.dropReal === true;
  const applyWt = () => { try { if (!DV.mons || !DV.id) return;
    const o = KS[DV.id] || {}; let kt = 0; for (const M of DV.mons) { M.kn = o[M.sp] || 0; kt += M.kn; }
    const want = dropReal() && kt >= 30, sig = (want ? 'r' + Math.floor(kt / 5) : 'f') + (dropReal() ? '+' : '-'); DV.kt = kt;
    if (DV.wsig === sig) return; DV.wsig = sig; DV.real = want;
    if (!want) { for (const M of DV.mons) M.wt = M.wf; }
    else { let U = 0; if (kt < 100) for (const M of DV.mons) if (!M.kn) U += M.wf;
      for (const M of DV.mons) M.wt = M.kn ? M.kn / kt * (1 - U) : (kt < 100 ? M.wf : 0); }
    let v = 0; for (const M of DV.mons) v += M.wt * (M.mv || 0); if (v > 0) DV.per = v; } catch (e) { } };
  /* v1.48.132 🏆 อันดับแมพที่ "ขยะ" (ของดรอปที่ขายร้าน NPC) แพงที่สุด · เฉลี่ยต่อมอน 1 ตัว (ไม่ขึ้นกับความเร็วฆ่า) + ต่อชม. ถ้ารู้ฆ่า/นาทีของแมพนั้น (ต้องเปิดอันดับธาตุ)
     ใช้ตารางดรอป/สัดส่วนมอนชุดเดียวกับแผงดรอป · ราคาเต็ม (ก่อนเกมลดตามโควตาขายต่อวัน) เพื่อเทียบแมพกันได้เป็นธรรม · นับเฉพาะแมพที่ไปได้ตอนนี้ */
  const JK = S.junk = S.junk || { t: 0, busy: false, rows: [], hid: 0, err: '' };
  const junkPrice = (k, pl, wk, bn) => { try { const id2 = k.slice(k.indexOf(':') + 1);
    if (k.startsWith('mat:')) { const M = (NC.MATERIALS || {})[id2]; if (!M || M.noNpc) return 0; if (M.handPrice > 0 || !(M.base > 0) || M.keep) return +NC.Econ.quote(id2, 1, pl) || 0; return M.base * (wk.includes(id2) ? 1.5 : 1) * (1 + bn / 100); }
    return +NC.GEAR.basePrice({ id: id2, rows: [], ref: 0, sh: 0 }) || 0; } catch (e) { return 0; } };
  const junkCalc = (id, web, pl, wk, bn) => {
    const J = window.NC && NC.JobFit, D = J && J.digest ? J.digest(web, id) : null; if (!D || !D.mons) return null;
    const W = [...D.mons].reduce((t, [, m]) => t + (m.w || 0), 0); if (!(W > 0)) return null;
    const MD = NC.MAT_DROPS || {}, LS = (NC.LOOT_DATA && NC.LOOT_DATA.species) || {}, gear = cfg.dropGear !== false, by = {}; let per = 0;
    const nmOf = k => { const id2 = k.slice(k.indexOf(':') + 1); return k.startsWith('mat:') ? ((NC.MATERIALS[id2] || {}).name || id2) : itName(id2); };
    for (const [sp, m] of D.mons) { const wt = (m.w || 0) / W; if (!wt) continue; const rows = [];
      for (const d of MD[sp] || []) { if (!NC.MATERIALS || !NC.MATERIALS[d[0]]) continue; const q = d[2] > 0 && d[3] >= d[2] ? (d[2] + d[3]) / 2 : 1; rows.push({ k: 'mat:' + d[0], c: d[1] * q }); }
      if (gear) for (const d of LS[sp] || []) { if (!IT()[d[0]]) continue; rows.push({ k: 'item:' + d[0], c: d[1] / 100 }); }
      try { const A = NC.BL && NC.BL.arts, cid = A && A.cardId ? A.cardId(sp) : ''; if (cid && NC.MATERIALS && NC.MATERIALS[cid]) rows.push({ k: 'mat:' + cid, c: 0.0001 }); } catch (e) { }
      try { const RB = NC.RuneBox, rid = RB && RB.ID; if (rid && NC.MATERIALS && NC.MATERIALS[rid] && RB.rateAt && RB.kindOf) { const rc = RB.rateAt(m.lv ? m.lv[1] : 1, RB.kindOf({ type: sp })); if (rc > 0) rows.push({ k: 'mat:' + rid, c: rc }); } } catch (e) { }
      for (const r of rows) { const u = junkPrice(r.k, pl, wk, bn); if (!(u > 0)) continue; const v = wt * r.c * u; per += v; by[r.k] = (by[r.k] || 0) + v; } }
    const top = Object.keys(by).sort((a, b) => by[b] - by[a])[0];
    return { per, top: top ? nmOf(top) : '', topShare: top && per > 0 ? by[top] / per : 0 }; };
  const junkScan = async () => { if (JK.busy) return; JK.busy = true; JK.err = '';
    try { const R = recMaps(); if (!R || !R.rows || !R.rows.length) { JK.err = 'ยังไม่มีรายชื่อแมพ (รอคำนวณอันดับแมพสักครู่)'; JK.t = Date.now() - 540000; return; }
      const J = window.NC && NC.JobFit; if (!J || !J.web || !J.digest) { JK.err = 'เกมนี้ไม่มีข้อมูลมอนในแมพ'; return; }
      const web = J.web(), pl = GM() && GM().player, wk = (NC.Econ && NC.Econ.week && NC.Econ.week()) || [], bn = NC.setSellBonus ? NC.setSellBonus(pl) : 0;
      const ok = R.rows.filter(x => !x.why), out = []; let i = 0;
      for (const x of ok) { let c = null; try { c = junkCalc(x.id, web, pl, wk, bn); } catch (e) { } if (c && c.per > 0) out.push({ id: x.id, name: x.name, lv: x.lv, per: c.per, top: c.top, share: c.topShare, kpm: x.kpm > 0 ? x.kpm : null, h: x.kpm > 0 ? c.per * x.kpm * 60 : null });
        if (++i % 6 === 0) await sleep(0); }
      JK.rows = out; JK.hid = R.rows.length - ok.length; JK.t = Date.now();
    } catch (e) { JK.err = 'คำนวณไม่ได้: ' + String((e && e.message) || e).replace(/[<>&]/g, ''); JK.t = Date.now() - 540000; } finally { JK.busy = false; try { ui(); } catch (e) { } } };
  const junkBlock = () => { try {
    if (!JK.busy && Date.now() - JK.t > 600000) setTimeout(junkScan, 0);
    const f = n => Math.round(n).toLocaleString(), srt = cfg.junkSort === 'h' ? 'h' : 'p', open = cfg.junkOpen !== false;
    const L = JK.rows.map(x => { const sg = stGet(x.id), k = sg && sg.ok ? sg.kpm : x.kpm; return Object.assign({}, x, { kS: sg && sg.ok ? 1 : 0, h: k > 0 ? x.per * k * 60 : null }); }).sort((a, b) => srt === 'h' ? ((b.h || 0) - (a.h || 0) || b.per - a.per) : b.per - a.per).slice(0, 10), here = cfg.farmMap, G = '16px minmax(0,1fr) 54px 66px 26px';
    const btn = (a, t, tt) => '<span data-a="' + a + '" title="' + tt + '" style="cursor:pointer;font-size:12.5px;color:' + C.dim + ';border:1px solid ' + C.line + ';border-radius:7px;padding:0 7px;white-space:nowrap">' + t + '</span>';
    let h = '<div style="background:#10152b;border:1px solid #2c3354;border-radius:10px;padding:7px 10px;margin:8px 0 6px"><div style="display:flex;align-items:center;gap:8px"><b data-a="junkfold" style="cursor:pointer;font-size:15px;color:#ffd86b">' + (open ? '▾' : '▸') + ' 🏆 แมพที่ขยะแพงที่สุด</b><span style="margin-left:auto;display:flex;gap:6px">' + (open ? btn('junksort', 'เรียง: ' + (srt === 'h' ? 'ต่อชม.' : 'ต่อตัว'), 'สลับเรียงตามเงินต่อมอน 1 ตัว / เงินต่อชั่วโมง (ต้องมี ฆ่า/นาที ของแมพนั้น)') + btn('dropgear', (cfg.dropGear !== false ? '☑' : '☐') + ' อุปกรณ์', 'นับอุปกรณ์ที่ดรอปในมูลค่าด้วย · ติ๊กออก = เฉพาะวัตถุดิบ (ตัวเลือกเดียวกับในแผงดรอป)') + btn('junkrf', '↻', 'คำนวณใหม่') : '') + '</span></div>';
    if (open) {
      if (JK.err) h += '<div style="color:#ff9a9a;font-size:13px;margin-top:4px">' + JK.err + '</div>';
      if (JK.busy && !L.length) h += '<div style="color:' + C.dim + ';font-size:13px;margin-top:4px">กำลังคำนวณ…</div>';
      else if (!L.length) h += '<div style="color:' + C.dim + ';font-size:13px;margin-top:4px">ยังไม่มีข้อมูล</div>';
      else {
        h += '<div style="display:grid;grid-template-columns:' + G + ';gap:4px;font-size:12px;color:' + C.dim + ';border-bottom:1px solid ' + C.line + ';margin:4px 0 2px;padding-bottom:2px"><span></span><span>แมพ</span><span style="text-align:right">฿/ตัว</span><span style="text-align:right">฿/ชม.</span><span></span></div>';
        L.forEach((x, i) => { h += '<div title="ของที่ทำเงินสุด: ' + x.top + ' (' + Math.round(x.share * 100) + '% ของมูลค่า)" style="display:grid;grid-template-columns:' + G + ';gap:4px;align-items:baseline;font-size:14px;padding:1px 0;font-variant-numeric:tabular-nums' + (x.id === here ? ';color:#ffd873;font-weight:700' : '') + '"><span style="color:' + C.dim + '">' + (i + 1) + '</span><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + x.name + (x.lv ? ' <span style="color:' + C.dim + ';font-size:12px">Lv' + x.lv.join('–') + '</span>' : '') + '</span><span style="text-align:right;color:#ffd86b">' + (x.per >= 100 ? f(x.per) : x.per.toFixed(1)) + '</span><span title="' + (x.kS ? 'ใช้ ฆ่า/นาที ที่วัดจริงล่าสุดของแมพนั้น' : 'ยังไม่มีสถิติวัดจริง · ใช้ค่าที่บอทคาดไว้') + '" style="text-align:right;color:' + (x.kS ? '#8fe3b0' : '#6f9a84') + '">' + (x.h ? (x.kS ? '' : '≈') + f(x.h) : '–') + '</span><span style="text-align:right">' + (x.id === here ? '◀' : '<span data-a="junkgo" data-m="' + x.id + '" title="ตั้งเป็นแมพฟาร์ม" style="cursor:pointer;color:#9ad7ff;font-size:12.5px">ไป</span>') + '</span></div>'; }); }
      h += '<div style="color:' + C.dim + ';font-size:12px;margin-top:4px;line-height:1.5">ราคาขายร้าน NPC ที่ราคาเต็ม (ยังไม่หักราคาตกตามโควตาวัน) · เฉลี่ยตามสัดส่วนมอนในแมพ · นับเฉพาะแมพที่ไปได้ตอนนี้' + (JK.hid ? ' (ซ่อน ' + JK.hid + ' แมพที่ไปไม่ได้)' : '') + ' · ฿/ชม. ใช้ ฆ่า/นาที ที่วัดจริงล่าสุดของแมพนั้น (เขียวสด) · ถ้ายังไม่มีสถิติใช้ค่าที่บอทคาดไว้ (≈ สีจาง) · ว่าง = ไม่มีค่า · เอาเมาส์วางที่แถวเพื่อดูของที่ทำเงินสุด</div>';
    }
    return h + '</div>'; } catch (e) { return ''; } };
  const dropPerH = kpm => { try { const gm = gameMap(), id = gm && gm !== cfg.campMap && gm !== 'camp' && !DV.bad[gm] ? gm : ''; if (!id || !(kpm > 0)) return null; if (!DV.busy && (DV.id !== id || Date.now() - DV.t > 600000)) { DV.t = Date.now(); setTimeout(() => dropScan(id), 0); }
    applyWt();
    if (DV.id !== id || !(DV.per > 0)) return null;
    try { const kk = Math.round(kpm * 5) / 5; if (DV.adjK !== kk || DV.adjT !== DV.t || DV.adjW !== DV.wsig) { DV.adjK = kk; DV.adjT = DV.t; DV.adjW = DV.wsig;   // ราคาเฉลี่ยถ้าขายของดรอปในชั่วโมงหน้าทั้งหมด: เกมลดราคาหลังขายชนิดเดิมเกินโควตาวัน (ราคาตกต่อชิ้น) → quote ทั้งกอง ÷ จำนวน
        const pl = GM() && GM().player, nh = {};
        for (const M of DV.mons || []) for (const r of M.rows) if (r.k.startsWith('mat:')) nh[r.k] = (nh[r.k] || 0) + kpm * 60 * M.wt * r.c;
        let v = 0;
        for (const M of DV.mons || []) { let mv = 0; for (const r of M.rows) { if (r.u0 > 0) { const n = Math.round(nh[r.k] || 0); let ua = r.u0; if (r.k.startsWith('mat:') && n >= 2) { const tot = +NC.Econ.quote(r.k.slice(4), n, pl) || 0; if (tot > 0) ua = Math.min(r.u0, tot / n); } r.u = ua; mv += r.c * ua; } } M.mv = mv; v += M.wt * mv; }
        DV.perAdj = v; } } catch (e) { DV.perAdj = null; }
    const per = DV.perAdj > 0 ? DV.perAdj : DV.per; DV.perNow = per;
    return { h: Math.round(kpm * 60 * per), per, k: kpm, src: 'วัดจริง', map: id, here: true }; } catch (e) { return null; } };   // เหมือน ฆ่า/นาที กับ DPS: วัดจริงในแมพที่ยืนอยู่เท่านั้น · อยู่ค่าย/เปลี่ยนแมพ = ว่าง
  // กดช่อง 💰 → รายการดรอปของแมพนี้: ชื่อ · ชิ้น/ชม. · ราคา · เงิน/ชม. (เรียงตามเงินมาก→น้อย · ของที่ไม่มีราคาตลาดอยู่ท้าย)
  // ฆ่า/นาที ขึ้นทันทีตั้งแต่ฆ่าได้ตัวแรก (เหมือน DPS) · ok = วัดครบ ≥ 1 นาทีและฆ่า ≥ 3 ตัว (ก่อนหน้านั้นขึ้นป้าย "กำลังวัด" ตัวเลขอาจแกว่ง)
  const kpmInfo = () => { try { const m = measSum(); if (!m || !(m.kpm > 0) || !(m.deathN >= 1)) return null; return { k: m.kpm, ok: measEl() >= 60000 && m.deathN >= 3 }; } catch (e) { return null; } };
  const curKpm = () => { const r = kpmInfo(); return r ? r.k : null; };
  // แผงดรอป: จัดเป็นหมวด (อุปกรณ์ / วัตถุดิบ) แบบชิปเหมือนหน้าสมุดมอนของเกม · ไอคอนจากเกมเอง · ชื่อ + โอกาสต่อตัว + ชิ้น/ชม. + เงิน/ชม. (ราคาขายร้าน)
  const dropIc = k => { DV.ic = DV.ic || {}; if (DV.ic[k]) return DV.ic[k]; let u = ''; try { const id2 = k.slice(k.indexOf(':') + 1); u = k.startsWith('mat:') ? (NC.matIcon ? NC.matIcon(id2) : '') : (NC.itemIconURL ? NC.itemIconURL(id2, 40) : ''); } catch (e) { } if (typeof u === 'string' && u) DV.ic[k] = u; return typeof u === 'string' ? u : ''; };
  // ── ราคาตลาดของของดรอป (กดปุ่ม "ดึงราคาตลาด" เองเท่านั้น · ไม่มีเช็กเบื้องหลัง) ──
  // ราคากลาง 7 วัน: คำขอ rpc 'nc_market' op 'prices' ชุดเดียวกับที่หน้าตลาดของเกมใช้ (รวมหลายชิ้นต่อคำขอ)
  // ถูกสุดตอนนี้: คำขอ cmarket find เรียงราคา 1 หน้าต่อชิ้น (คำสั่งเดียวกับที่เกมใช้เอง) ห่าง ~1.5 วิ · เรียงชิ้นที่มีผลต่อรายได้มากก่อน สูงสุด 30 ชิ้น
  const MK = { busy: false, id: '', t: 0, med: {}, cur: {}, n: 0, tot: 0, msg: '', err: '' };
  const mkAsk = q => new Promise(res => { const W = NC.OnlineWorld; if (!W || !W.send) { res(null); return; } const P = { q, res }; RG.pq = RG.pq || []; RG.pq.push(P);
    try { W.send(q); } catch (e) { RG.pq = RG.pq.filter(x => x !== P); res(null); return; }
    setTimeout(() => { if (RG.pq.includes(P)) { RG.pq = RG.pq.filter(x => x !== P); res(null); } }, 8000); });
  const mkRun = async () => { if (MK.busy || !DV.mons || !DV.id) return; const id = DV.id; MK.busy = true; MK.err = ''; MK.msg = 'กำลังดึงราคาตอนนี้…'; MK.n = 0; MK.tot = 0;
    if (MK.id !== id) { MK.id = id; MK.med = {}; MK.cur = {}; MK.t = 0; }
    MK.t = Date.now();
    const alive = () => DV.id === id && S.dropBd; const slp = ms => new Promise(r => setTimeout(r, ms));
    try { ui();
      const imp = new Map(); for (const M of DV.mons) for (const r of M.rows) imp.set(r.k, (imp.get(r.k) || 0) + M.wt * r.c * (r.u0 > 0 ? r.u0 : 1));
      const keys = [...imp.keys()].sort((a, b) => imp.get(b) - imp.get(a));
      if (!alive()) return;
      const todo = keys.slice(0, 80); MK.tot = todo.length;
      for (const k of todo) { if (!alive()) return; MK.msg = 'กำลังดึงราคาตอนนี้ ' + MK.n + '/' + MK.tot; ui();
        const q = { action: 'cmarket', kind: 'find', find: { k: k.slice(0, k.indexOf(':')), ids: [k.slice(k.indexOf(':') + 1)], sort: 'price', page: 0 } };
        let ev = await mkAsk(q); if (ev && ev.refused) { MK.msg = 'เซิร์ฟขอให้ช้าลง รอ 6 วิ…'; ui(); await slp(6000); if (!alive()) return; ev = await mkAsk(q); if (ev && ev.refused) { MK.err = 'เซิร์ฟปฏิเสธ: ' + ev.refused + ' · หยุดแล้ว ลองใหม่ทีหลัง'; return; } }
        if (!ev) { MK.err = 'เซิร์ฟไม่ตอบ · หยุดแล้ว ลองใหม่อีกครั้ง'; return; }
        const L = (ev.listings && ev.listings.list) || [], l = L.find(x => x && !x.mine && +x.price > 0); MK.cur[k] = l ? +l.price : 0; MK.n++; await slp(1500); }
      MK.t = Date.now();
    } catch (e) { MK.err = 'ดึงไม่ได้: ' + (e && e.message ? e.message : e); }
    finally { MK.busy = false; MK.msg = ''; try { ui(); } catch (e) { } } };
  const dropSide = () => { try { const dp = dropPerH(curKpm()), col = '#d9c48a', f = n => Math.round(n).toLocaleString();
    const head = '<div data-pdrag="1" title="ลากเพื่อย้าย · ดับเบิลคลิกเพื่อคืนที่" style="display:flex;align-items:center;gap:8px;cursor:move;position:sticky;top:-12px;z-index:5;margin:-12px -12px 8px;padding:12px 12px 8px;background:#14182b;border-radius:14px 14px 0 0"><b style="font-size:17px;color:' + col + '">💰 ดรอปของแมพนี้</b><span data-a="dropmode" title="สลับวิธีนับสัดส่วนมอนในแมพ&#10;สูตร = ตารางเกิดมอนของเกม (ใช้ได้ทันที)&#10;จริง = นับจากมอนที่บอทฆ่าได้จริงในแมพนี้ (ยอดเงินรวมด้านบนจะเปลี่ยนตามโหมด)" style="margin-left:auto;display:inline-flex;cursor:pointer;font-size:13px;border:1px solid ' + C.line + ';border-radius:8px;overflow:hidden;white-space:nowrap"><span style="padding:0 8px;' + (dropReal() ? 'color:' + C.dim : 'background:#2c3354;color:#fff;font-weight:700') + '">สูตร</span><span style="padding:0 8px;' + (dropReal() ? 'background:#2c3354;color:#fff;font-weight:700' : 'color:' + C.dim) + '">จริง</span></span><span data-a="dropbd" title="ปิด" style="margin-left:2px;cursor:pointer;color:' + C.dim + ';border:1px solid ' + C.line + ';border-radius:7px;padding:0 8px">✕</span></div>';
    if (!dp || !DV.mons) return head + junkBlock() + '<div style="color:' + C.dim + ';font-size:14px">ยังไม่มีข้อมูลดรอปของแมพนี้ (รอฆ่า/นาที สักครู่)</div>';
    const pc = c => { const x = c * 100; return (x >= 10 ? x.toFixed(0) : x >= 1 ? x.toFixed(1) : x >= 0.1 ? x.toFixed(2) : x >= 0.01 ? x.toFixed(3) : x.toFixed(4)) + '%'; };
    const MI = (window.NC && NC.ASSET_MANIFEST_MONSTERS) || {};
    // ราคาตลาด (ถ้ากดดึงแล้ว): ต่อชิ้น + รายได้รวม 3 แบบ · หักภาษีตลาด · ชิ้นที่ไม่มีราคาตลาดนับราคา NPC
    const mk = MK.t && MK.id === DV.id ? MK : null; let tax = 10; try { tax = Math.round(mkTax() * 100); } catch (e) { } const tx = 1 - tax / 100;
    // ยอดที่ควรจะเป็น (ราคาเต็ม ไม่มีส่วนลดซีซั่น): คิดตามกติกาโควตาขายต่อวันของเกม ฟาร์มต่อเนื่อง 24 ชม. → ราคาเฉลี่ยต่อชิ้นทั้งวัน
    //   วัตถุดิบ: เต็ม 400 ชิ้นแรกต่อชนิดต่อวัน แล้วตกจนต่ำสุด 40% · อุปกรณ์: เต็ม 15 ชิ้นแรกของวัน (รวมทุกชนิด) แล้วตกชิ้นละ 2.5% ต่ำสุด 20% · ของราคาตายตัว = เท่าเดิม
    const HD = 24, flM = n => { if (!(n > 400)) return 1; const m = Math.min(n, 3400) - 400; return (400 + m - m * m / 10000 + Math.max(0, n - 3400) * 0.4) / n; };
    const flG = N => { if (!(N > 0)) return 1; const n = Math.min(Math.ceil(N), 6000); let t = 0; for (let i = 0; i < n; i++) t += i < 15 ? 1 : Math.max(0.2, 1 - (i - 14) / 40); return t / n; };
    const vol = {}; let gN = 0; for (const M of DV.mons) for (const r of M.rows) { const v = r.c * dp.k * 60 * M.wt; vol[r.k] = (vol[r.k] || 0) + v; if (r.k.startsWith('item:')) gN += v; }
    const avgG = flG(gN * HD);
    const ufr = r => { const b = r.uf > 0 ? r.uf : 0, u = r.u > 0 ? r.u : 0; if (!(b > 0)) return u; if (r.flat) return Math.max(b, u); return Math.max(u, b * (r.k.startsWith('mat:') ? flM((vol[r.k] || 0) * HD) : avgG)); };
    const gearOn = cfg.dropGear !== false;
    let tF = 0, tU = 0, fM = 0, uM = 0, fG = 0, uG = 0; for (const M of DV.mons) { const kh0 = dp.k * 60 * M.wt; for (const r of M.rows) { if (!gearOn && r.k.startsWith('item:')) continue; const u = r.u > 0 ? r.u : 0, uf = ufr(r), a = r.c * kh0 * u, b = r.c * kh0 * uf; tU += a; tF += b; if (r.k.startsWith('mat:')) { uM += a; fM += b; } else { uG += a; fG += b; } } }
    const dropPct = tF > 0 ? Math.round((1 - tU / tF) * 1000) / 10 : 0, pc1 = (u, F) => F > 0 ? Math.round((1 - u / F) * 1000) / 10 : 0;
    let gf = null; try { gf = NC.Econ && NC.Econ.gearFlow ? NC.Econ.gearFlow() : null; } catch (e) { }
    const rp = x => x < 10 ? x.toFixed(1) : String(Math.round(x));
    const cmpTip = 'ยอดที่ควรจะเป็น = ขาย NPC ราคาเต็ม (ไม่มีส่วนลดซีซั่น) คิดตามโควตาขายต่อวันของเกม สมมติฟาร์มต่อเนื่อง 24 ชม. แล้วเฉลี่ยราคาต่อชิ้นทั้งวัน · วัตถุดิบ: เต็ม 400 ชิ้นแรกต่อชนิดต่อวัน แล้วตกจนต่ำสุด 40% · อุปกรณ์: เต็ม 15 ชิ้นแรกของวัน แล้วตกชิ้นละ 2.5% ต่ำสุด 20% (ปกติเฉลี่ยทั้งวัน ~' + Math.round(avgG * 100) + '% ของราคาเต็ม' + (typeof gf === 'number' ? ' · ตอนนี้เกมจ่ายอุปกรณ์ ' + (gf * 100 >= 10 ? Math.round(gf * 100) : (gf * 100).toFixed(1)) + '%' : '') + ') · ตอนนี้ = ราคาที่เกมจ่ายจริง (รวมของที่ขายไปแล้ววันนี้และส่วนลดของเซิร์ฟเวอร์) · สูตรอ่านจากโค้ดเกม';
    const npcFull = '<div title="' + cmpTip + '" style="background:#10152b;border:1px solid #2c3354;border-radius:10px;padding:7px 10px;margin:8px 0 6px;white-space:nowrap;font-variant-numeric:tabular-nums">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:14px;overflow:hidden;text-overflow:ellipsis">ยอดที่ควรจะเป็น <b style="color:#9ad7ff">~' + f(tF) + '</b></span>' +
      '<span data-a="dropgear" title="ติ๊กออก = เทียบเฉพาะวัตถุดิบ (ยอดประมาณด้านบนไม่เปลี่ยน)" style="flex:none;cursor:pointer;font-size:12.5px;color:' + C.dim + ';border:1px solid ' + C.line + ';border-radius:7px;padding:0 7px">' + (gearOn ? '☑' : '☐') + ' นับอุปกรณ์</span></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:3px">' + (dropPct >= 0.5 ? '<span style="font-size:15px;font-weight:700;color:' + (dropPct >= 15 ? '#ffb27a' : '#ffd86b') + '">ได้น้อยลง ' + dropPct.toFixed(1) + '%</span><span style="font-size:12.5px;color:' + C.dim + ';overflow:hidden;text-overflow:ellipsis">วัตถุดิบ −' + rp(pc1(uM, fM)) + '%' + (gearOn ? ' อุปกรณ์ −' + rp(pc1(uG, fG)) + '%' : '') + '</span>' : '<span style="font-size:15px;font-weight:700;color:#8fe3b0">ได้ตามปกติ</span>') + '</div></div>';
    const mkChip = r => { if (!mk) return ''; const c = mk.cur[r.k]; return c > 0 ? '<div style="font-size:12.5px;white-space:nowrap;color:#8fe3b0">ตลาด ตอนนี้ ' + f(c) + '</div>' : '<div style="font-size:12.5px;color:' + C.dim + '">' + (c === 0 ? 'ตลาด: ไม่มีขาย' : 'ตลาด: ยังไม่ได้ดึง') + '</div>'; };
    let tC = 0; const noCur = new Set();
    if (mk) for (const M of DV.mons) { const kh0 = dp.k * 60 * M.wt; for (const r of M.rows) { const npc = r.u > 0 ? r.u : 0, cu = mk.cur[r.k] > 0 ? mk.cur[r.k] * tx : 0; if (!cu) noCur.add(r.k); tC += r.c * kh0 * (cu || npc); } }
    const pctOf = (a, b) => b > 0 ? (a >= b ? '+' : '') + Math.round((a / b - 1) * 100) + '%' : '';
    const mkTile = (t, v, sub, c2) => '<div style="flex:1;min-width:0;background:#10152b;border:1px solid #2c3354;border-radius:10px;padding:5px 6px;text-align:center"><div style="font-size:12.5px;color:' + C.dim + ';white-space:nowrap">' + t + '</div><div style="font-size:18px;font-weight:700;color:' + c2 + ';white-space:nowrap">~' + f(v) + '</div><div style="font-size:12px;color:' + C.dim + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + sub + '</div></div>';
    const mkAge = mk ? Math.round((Date.now() - mk.t) / 60000) : 0;
    const realNote = dropReal() ? (() => { const kt = DV.kt || 0, armed = Date.now() - (S.ksArm || 0) < 3000; return '<div style="font-size:12.5px;color:' + (DV.real ? '#8fe3b0' : C.gold) + ';margin:2px 0 6px;display:flex;gap:6px;align-items:baseline"><span style="flex:1;min-width:0">' + (DV.real ? 'โหมดจริง: นับจากมอนที่ฆ่าในแมพนี้ ' + kt.toLocaleString() + ' ตัว' + (kt < 100 ? ' · ชนิดที่ยังไม่เคยฆ่าใช้ค่าสูตรไปก่อน' : '') : 'โหมดจริง: ฆ่าแมพนี้ไป ' + kt + ' ตัว (ต้อง ≥ 30) · ใช้ค่าสูตรไปก่อน') + '</span>' + (kt > 0 ? '<span data-a="dropkclr" title="ล้างค่านับมอนของแมพนี้แล้วเริ่มนับใหม่ (กด 2 ครั้ง)" style="flex:none;cursor:pointer;color:' + (armed ? '#ff8f8f' : C.dim) + ';border:1px solid ' + C.line + ';border-radius:7px;padding:0 7px">' + (armed ? 'กดอีกครั้งเพื่อล้าง' : 'ล้างค่านับ') + '</span>' : '') + '</div>'; })() : '';
    const mkBar = '<div style="display:flex;align-items:center;gap:8px;margin:0 0 6px;white-space:nowrap"><span data-a="dropmk" title="' + (mk && !MK.busy ? 'ดึงเมื่อ ' + (mkAge < 1 ? 'เมื่อกี้' : mkAge + ' นาทีที่แล้ว') + ' · ' : '') + 'ดึงราคาถูกสุดตอนนี้ของทุกชิ้นที่ดรอป (~1.5 วิ/ชิ้น เรียงชิ้นมูลค่าสูงก่อน) · กดเองเท่านั้น ไม่เช็กเบื้องหลัง" style="' + (MK.busy ? 'opacity:.7' : 'cursor:pointer') + ';background:#1b2447;border:1px solid #3a4780;border-radius:8px;padding:2px 10px;font-size:13px;color:#cfe0ff">' + (MK.busy ? '⏳ ' + MK.msg : mk ? '🔄 ดึงราคาตลาดใหม่' : '📈 ดึงราคาตลาด') + '</span>' + (MK.err ? '<span style="font-size:12px;color:#ffb0b0;overflow:hidden;text-overflow:ellipsis">' + String(MK.err).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>' : '') + '</div>';
    const mkSum = mk ? '<div style="display:flex;gap:6px;margin:4px 0 6px">' + mkTile('ขาย NPC', dp.h, '/ชม. (ค่าเดิม)', col) + mkTile('ตลาด ตอนนี้', tC, pctOf(tC, dp.h) + ' จาก NPC', tC >= dp.h ? '#8fe3b0' : '#ffb27a') + '</div>' : '';
    const monBlock = M => { const kh = dp.k * 60 * M.wt, hr = c => { const x = c * kh; return x >= 10 ? f(x) : x >= 1 ? x.toFixed(1) : x.toFixed(2); }, val = r => r.u ? r.c * r.u : -1, by = (a, b2) => val(b2) - val(a) || b2.c - a.c;
      const chip = r => { const ic = dropIc(r.k); return '<div title="' + r.nm + ' · โอกาสดรอปต่อตัว ' + pc(r.c) + ' · ' + hr(r.c) + ' ชิ้น/ชม. · ' + (r.u ? 'ขายร้าน ' + f(r.u) + '/ชิ้น = ' + f(r.c * r.u * kh) + '/ชม.' : 'ขายร้านไม่ได้') + '" style="display:flex;align-items:center;gap:6px;background:#0d1124;border:1px solid #2c3354;border-radius:9px;padding:4px 9px 4px 5px;min-width:0;' + (r.u ? '' : 'opacity:.55') + '">' +
        (ic ? '<img src="' + ic + '" alt="" style="width:32px;height:32px;object-fit:contain;flex:none">' : '<span style="width:32px;flex:none;text-align:center">' + (r.k.startsWith('mat:') ? '🧱' : '⚔️') + '</span>') +
        '<div style="min-width:0;line-height:1.3"><div style="font-size:14px;font-weight:700;color:#eef0ff;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + r.nm + '</div><div style="font-size:12.5px;color:' + C.dim + ';white-space:nowrap">ดรอป ' + pc(r.c) + ' · ' + hr(r.c) + ' ชิ้น/ชม.</div>' + (r.u ? '<div style="font-size:12.5px;white-space:nowrap"><span style="color:#9ad7ff">ชิ้นละ ' + f(r.u) + (ufr(r) > r.u * 1.01 ? ' <span style="opacity:.7">(ควรได้ ' + f(ufr(r)) + ')</span>' : '') + '</span> <span style="color:' + col + '">· ≈' + f(r.c * r.u * kh) + '/ชม.</span></div>' : '<div style="font-size:12.5px;color:' + C.dim + '">ขายร้านไม่ได้</div>') + mkChip(r) + '</div></div>'; };
      const grp = (t, L) => L.length ? '<div style="color:' + C.dim + ';font-size:13px;margin:6px 0 3px">' + t + '</div><div style="display:flex;flex-wrap:wrap;gap:5px">' + L.slice().sort(by).map(chip).join('') + '</div>' : '';
      const src = (MI[M.sp] || {}).src, mon = M.mv > 0 ? M.wt * M.mv * dp.k * 60 : 0;
      return '<div style="background:#10152b;border:1px solid #2c3354;border-radius:11px;padding:8px 10px;margin-top:8px' + (DV.real && !(M.wt > 0) ? ';opacity:.55' : '') + '"><div style="display:flex;align-items:center;gap:8px">' +
        (src ? '<img src="' + src + '" alt="" style="width:40px;height:40px;object-fit:contain;flex:none" onerror="this.style.display=\'none\'">' : '') +
        '<div style="min-width:0;flex:1"><div style="font-size:15px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + M.nm + (M.lv ? ' <span style="font-size:12.5px;font-weight:400;color:' + C.dim + '">Lv ' + M.lv[0] + '–' + M.lv[1] + '</span>' : '') + '</div><div style="font-size:12.5px;color:' + C.dim + '">เจอ ' + Math.round(M.wt * 100) + '%' + (DV.real ? ' (ฆ่าจริง ' + M.kn.toLocaleString() + ' ตัว' + (M.kn ? '' : ' · สูตร ' + Math.round(M.wf * 100) + '%') + ')' : ' ของมอนในแมพ') + ' · ฆ่า ~' + f(kh) + ' ตัว/ชม.' + (mon > 0 ? ' · <span style="color:' + col + '">≈' + f(mon) + '/ชม.</span>' : '') + '</div></div></div>' +
        grp('วัตถุดิบ', M.rows.filter(r => r.k.startsWith('mat:'))) + grp('อุปกรณ์', M.rows.filter(r => r.k.startsWith('item:'))) + (M.rows.length ? '' : '<div style="color:' + C.dim + ';font-size:13px;margin-top:6px">ไม่มีดรอปในตาราง</div>') + '</div>'; };
    const estRow = '<div title="ฆ่า ' + dp.k.toFixed(1) + '/นาที (' + dp.src + ')" style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;white-space:nowrap;font-variant-numeric:tabular-nums"><span style="font-size:20px;font-weight:700;color:' + col + '">~' + dp.h.toLocaleString() + ' <span style="font-size:13px;font-weight:400;color:' + C.dim + '">/ชม.</span></span><span style="color:' + C.dim + ';font-size:13px">ฆ่า ' + dp.k.toFixed(1) + '/นาที</span></div>';
    const npcTip = 'ราคาขายร้าน NPC (เฉลี่ยถ้าขายของชั่วโมงหน้าทั้งหมด รวมราคาตกหลังเกินโควตาวัน) · อุปกรณ์นับราคาฐาน ไม่รวมแถวออปชัน · ไม่นับเหรียญ(เซิร์ฟเวอร์ไม่บอกสูตร)/ยา(เกมไม่รับซื้อ)/บอส/ตลาดกลาง · การ์ดนับ 0.01%/ตัว · เรียงตามมอนที่ทำเงินมาก→น้อย';
    const nS = 'color:' + C.dim + ';font-size:12px;margin-top:8px';
    const foot = '<div title="' + npcTip + '" style="' + nS + '">ⓘ ราคาขายร้าน NPC · เรียงมอนที่ทำเงินมาก→น้อย</div>' + (mk ? '<div title="ตลาดหักภาษี ' + tax + '% แล้ว (มัดจำคืนเมื่อขายได้ ไม่นับ) · อุปกรณ์ราคาตลาดคละออปชัน · ชิ้นที่ไม่ได้ดึงหรือไม่มีขายตอนนี้ นับราคา NPC แทน" style="' + nS + ';margin-top:2px">ⓘ ตลาดหักภาษี ' + tax + '% · ตลาดคือเพดาน ไม่ใช่ยอดที่ขายได้จริง' + (noCur.size ? ' · ' + noCur.size + ' ชิ้นไม่มีขาย/ยังไม่ได้ดึง (นับราคา NPC)' : '') + '</div>' : '');
    return head + junkBlock() + estRow + realNote + npcFull + mkBar + mkSum + DV.mons.map(monBlock).join('') + foot;
  } catch (e) { return ''; } };
  const heroHtml = () => { const on = S.running || S.busy; let kpm = null, kE = false; try { const r = kpmInfo(); if (r) { kpm = r.k; kE = !r.ok; } } catch (e) { }
    const mSub = '<div style="font-size:12px;color:' + C.gold + ';white-space:nowrap">กำลังวัด</div>';
    if (S._stTxt !== S.status) { S._stTxt = S.status; S._stAt = Date.now(); } const stSec = Math.round((Date.now() - (S._stAt || Date.now())) / 1000), stNote = on && S.status !== 'กำลังฟาร์ม' && stSec >= 8 ? ' <span style="font-size:13px;font-weight:400;color:' + (stSec >= 60 ? '#ffd27a' : C.dim) + '">' + (stSec >= 60 ? Math.floor(stSec / 60) + ' นาที ' + (stSec % 60) + ' วิ' : stSec + ' วิ') + '</span>' : '';
    const el = S.running && S.runAt ? Date.now() - S.runAt : 0, perH = el >= 180000 && S.sold > 0 ? Math.round(S.sold / (el / 3600000)) : null, dth = S.runDeaths || 0;
    const tile = (ic, big, lab, col, tip, sub, act) => '<div ' + (act ? 'data-a="' + act + '" ' : '') + 'title="' + tip + '" style="' + (act ? 'cursor:pointer;' : '') + 'flex:1;min-width:0;background:#10152b;border-radius:10px;padding:6px 8px 5px;text-align:center"><div style="font-size:' + fitBig(big) + 'px;font-weight:700;line-height:1.15;color:' + col + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + big + '</div>' + (lab ? '<div style="font-size:13px;color:' + C.dim + ';white-space:nowrap">' + ic + ' ' + lab + '</div>' : '') + (sub || '') + '</div>';
    const UT = { min: { m: 1, t: 'นาที' }, hr: { m: 60, t: 'ชม.' }, day: { m: 1440, t: 'วัน' } }, RK = UT[cfg.unitK] || UT.min, RM = UT[cfg.unitM] || UT.hr;   // หน่วยแยกรายช่อง: K = ฆ่า · M = เงิน
    const unitLab = (pre, u, R) => pre + '<span data-a="unit" data-u="' + u + '" title="กดเพื่อสลับหน่วย นาที → ชม. → วัน" style="cursor:pointer;border-bottom:1px dotted ' + C.dim + '">' + R.t + '</span>';
    const dp = dropPerH(kpm); S.hasDp = !!dp; const dpTip = dp ? ' · ประมาณ ~' + dp.h.toLocaleString() + '/ชม. = ฆ่า ' + dp.k.toFixed(1) + '/นาที (' + dp.src + ') × ดรอปเฉลี่ย ~' + Math.round(dp.per).toLocaleString() + '/ตัว (จากตารางดรอปของเกม × ราคาขายร้าน NPC เฉลี่ยถ้าขายของดรอปในชั่วโมงหน้าทั้งหมด รวมราคาตกหลังเกินโควตาขายต่อวัน · นับของ ' + DV.n + ' ชิ้น' + (DV.miss ? ' · ขายร้านไม่ได้ ' + DV.miss + ' ชิ้นไม่นับ' : '') + ' · ไม่นับเหรียญ(เซิร์ฟเวอร์ไม่บอกสูตร)/ยา(เกมไม่รับซื้อ)/บอส/ตลาดกลาง)' : '';
    return '<div style="display:flex;align-items:center;gap:7px;font-size:18px;font-weight:700;margin:2px 0 8px;color:' + (on ? '#8fe3b0' : C.gold) + '"><span style="font-size:13px">' + (on ? '🟢' : '⚪') + '</span><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (on ? S.status : 'หยุด') + '</span>' + stNote + '</div>' +
      '<div style="display:flex;gap:6px;margin-bottom:10px">' + tile('⚔️', kpm != null ? (RK.m === 1 ? kpm.toFixed(1) : Math.round(kpm * RK.m).toLocaleString()) : '-', unitLab('ฆ่า/', 'K', RK), '#fff', 'ฆ่ามอนต่อนาที (วัดจากแมพที่ยืนอยู่ · ขึ้นตั้งแต่ฆ่าได้ตัวแรก) · กดป้ายหน่วยเพื่อสลับ นาที/ชม./วัน' + (kE ? ' · ตอนนี้กำลังวัด (ฆ่าได้ยังน้อย ตัวเลขอาจแกว่ง)' : ''), kE ? mSub : '') +
      tile('💰', dp ? '~' + cmpN(dp.h / 60 * RM.m) + ' <span style="font-size:12px;opacity:.7">' + (S.dropBd ? '▴' : '▾') + '</span>' : '-', unitLab('/', 'M', RM), dp ? '#ffd86b' : '#fff', dp ? 'ประมาณเงินที่ได้จากการขายของร้านต่อชั่วโมง (' + (dp.h).toLocaleString() + '/ชม.' + (RM.m > 60 ? ' · ต่อวัน = ฟาร์มต่อเนื่อง 24 ชม. ไม่หักเวลากลับค่าย/ขายของ จึงสูงกว่าที่ได้จริง' : '') + ')' + ' ในแมพนี้' + ' (กดดูว่ามาจากมอนตัวไหน)' + dpTip + ' · ขายได้จริงตั้งแต่กดเริ่มบอท ' + (S.sold || 0).toLocaleString() + (perH ? ' (เฉลี่ย ' + perH.toLocaleString() + '/ชม.)' : '') : 'ประมาณเงินต่อชั่วโมง · ขึ้นเมื่อยืนฟาร์มในแมพและฆ่ามอนได้ตัวแรก (อยู่ค่ายหรือเปลี่ยนแมพ = ว่าง เหมือนฆ่า/นาทีกับ DPS)', dp && kE ? mSub : '', dp ? 'dropbd' : '') +
      dpsTile() + '</div>'; };
  // กระเป๋า/น้ำหนัก: ใช้ไอคอนกระเป๋าของเกมเอง (ic_bag) แทนอีโมจิ · แถบมีขีดบอกจุดที่บอทกลับค่าย
  const bagIc = px => { try { const mf = (NC.ASSET_MANIFEST || {}).ic_bag; if (mf && mf.src) return '<img src="' + mf.src + '" alt="" style="width:' + px + 'px;height:' + px + 'px;object-fit:contain;vertical-align:-' + Math.round(px * 0.2) + 'px">'; } catch (e) { } return '🎒'; };
  const bagBar = wp => { const c = v => Math.max(0, Math.min(100, v)), tg = +cfg.weightPct || 0; return '<div style="position:relative;height:5px;background:#2a3158;border-radius:3px;margin:4px 0 6px"><div style="width:' + c(wp) + '%;height:5px;background:' + (wp >= tg ? C.gold : '#5f7fc4') + ';border-radius:3px"></div>' + (tg > 0 && tg < 100 ? '<div title="กลับค่ายเมื่อน้ำหนักถึง ' + tg + '%" style="position:absolute;left:' + c(tg) + '%;top:-3px;width:2px;height:11px;background:#ffd27a;border-radius:1px"></div>' : '') + '</div>'; };
  const potLine = s => '<div style="display:flex;gap:10px;margin-top:8px;font-size:14px">' + [['แดง', '#ff7a8a', s.red, 'redTarget', potMin('red'), 'ic_potion', cfg.redSize], ['ฟ้า', '#6cc0ff', s.blue, 'blueTarget', potMin('blue'), 'ic_sppotion', cfg.blueSize]].map(([n, col, tot, tk, mn, ic0, zs]) => { let img = '🧪'; try { const sfx = zs === 'ใหญ่' ? '_l' : zs === 'กลาง' ? '_m' : ''; const mf = (NC.ASSET_MANIFEST || {})[ic0 + sfx]; if (mf && mf.src) img = '<img src="' + mf.src + '" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:-4px;margin-right:3px;image-rendering:auto">'; } catch (e) { } const tg = +cfg[tk], low = tot != null && tot < mn, pct = tot == null || !tg ? 0 : Math.max(0, Math.min(100, tot / tg * 100));
    return '<div title="ยา' + n + ' · เป้า ' + tg + ' · กลับค่ายเมื่อน้อยกว่า ' + mn + '" style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;white-space:nowrap"><span style="color:' + (low ? C.gold : col) + '">' + img + n + (low ? ' ⚠ ต่ำ' : '') + '</span><span style="color:' + (low ? C.gold : '#dfe4ff') + '">' + (tot == null ? '-' : tot.toLocaleString()) + '<span style="color:' + C.dim + '">/' + tg + '</span></span></div><div style="height:3px;border-radius:2px;background:#0d1124;margin-top:3px;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:' + (low ? C.gold : col + '99') + '"></div></div></div>'; }).join('') + '</div>';
  function ui() { const o = S._inUi; S._inUi = true; try { return ui0(); } finally { S._inUi = o; } }
  function ui0() {
    const a = document.activeElement;
    if (a && root.contains(a) && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) return;
    if (a && sp.contains(a) && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) { try { spPos(); } catch (e) { } return; }   // กำลังกรอกในแผงตั้งค่า → ไม่วาดทับ
    if (S.pressing) return;
    let html; try {
    const s = readState(); const wp = s.wMax ? Math.round(s.w / s.wMax * 100) : 0;
    // ตอนพับ: ระดับเตือน (สีกรอบ) · แถบสรุปสั้น · ป๊อปอัปสรุปตอนชี้
    const lowP = ['red', 'blue'].some(c => { const v = s[c]; return v != null && v < potMin(c); }), nearW = s.w != null && wp >= (+cfg.weightPct || 90) - 5, runN = !!(S.running || S.busy);
    S._lvl = s.dead || /^หยุด:/.test(S.status || '') ? 'bad' : runN ? (lowP || nearW ? 'warn' : 'ok') : '';
    let peekAttr = '', strip = '';
    if (!open) { let k = null, dp = null, sm = null; try { k = curKpm(); dp = dropPerH(k); } catch (e) { } try { sm = dpsSum(); } catch (e) { }
      const lc = S._lvl === 'bad' ? '#ff8f8f' : S._lvl === 'warn' ? '#ffd27a' : '#8fe3b0', dth = S.runDeaths || 0;
      const peek = [runN ? S.status : 'หยุด', dp ? 'เงินประมาณ ~' + dp.h.toLocaleString() + '/ชม.' : '', k ? 'ฆ่า ' + k.toFixed(1) + '/นาที' : '', sm ? 'DPS รวม ' + Math.round(sm.dps).toLocaleString() + ' (ต่อตัว ' + Math.round(sm.one).toLocaleString() + ')' : '', 'ตาย ' + dth + ' ครั้ง (ตั้งแต่กดเริ่ม)',
        'ยาแดง ' + (s.red == null ? '-' : s.red) + '/' + cfg.redTarget + ' · ฟ้า ' + (s.blue == null ? '-' : s.blue) + '/' + cfg.blueTarget, s.w != null ? 'น้ำหนัก ' + wp + '% (' + s.w.toLocaleString() + '/' + s.wMax.toLocaleString() + ')' : '', S.sold > 0 ? 'ขายแล้ว +' + S.sold.toLocaleString() : '', 'ลากเพื่อย้าย · กด ▸ เพื่อขยาย'].filter(Boolean).join('\n');
      peekAttr = '';   // v1.48.108 ตอนพับ ไม่โชว์กล่องสรุปตอนเลื่อนเมาส์ไปที่แถบหัวอีกแล้ว
      if (runN) { const tg = +cfg.weightPct || 90, wc = wp >= tg ? '#ff8f8f' : wp >= tg - 15 ? '#ffd27a' : '#8fe3b0', cell = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0';
        strip = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;font-size:14px;margin:-2px 0 2px;color:' + lc + '">' +
          '<span style="' + cell + '">💰 ' + (dp ? '~' + dp.h.toLocaleString() + '/ชม.' : '-') + '</span>' +
          '<span style="' + cell + '">⚔ DPS ' + (sm ? Math.round(sm.dps).toLocaleString() : '-') + '</span>' +
          '<span style="' + cell + '">ฆ่า ' + (k ? k.toFixed(1) + '/นาที' : '-') + ' <b style="color:' + (dth > 0 ? '#ff8f8f' : 'inherit') + '" title="ตายกี่ครั้ง (ตั้งแต่กดเริ่ม)">💀 ' + dth + '</b>' + '</span>' +
          '<span style="display:flex;align-items:center;gap:5px;color:' + wc + '">' + bagIc(18) + '<span style="position:relative;flex:1;max-width:60px;height:6px;border-radius:3px;background:#2a3158"><span style="position:absolute;left:0;top:0;height:6px;border-radius:3px;width:' + Math.max(0, Math.min(100, wp)) + '%;background:' + wc + '"></span></span>' + (s.w != null ? wp + '%' : '-') + '</span></div>'; }
      // ปุ่มลัดตอนพับ: 🏠 วาร์ปกลับบ้าน + เริ่ม/หยุดบอท (ใช้ data-a เดียวกับตอนกางแผง)
      strip += '<div style="display:flex;gap:6px;margin:' + (runN ? '6' : '0') + 'px 0 2px"><button data-a="runhome" title="' + (S.running ? 'หยุดบอท แล้ววาร์ปกลับบ้าน (ค่าย)' : 'วาร์ปกลับบ้าน (ค่าย)') + '" style="flex:none;width:40px;padding:4px 0;border-radius:9px;border:0;background:#2c3354;color:#fff;font-size:17px;line-height:1.2;cursor:pointer">🏠</button><button data-a="rununcle" title="' + (S.running ? 'หยุดบอท แล้วเดินไปหาลุงโกโก้ (ร้านค้าในค่าย)' : 'เดินไปหาลุงโกโก้ (ร้านค้าในค่าย)') + '" style="flex:none;width:40px;padding:4px 0;border-radius:9px;border:1px solid #3a4475;background:#2c3354 url(assets/kui/shop_coco.jpg) 40% 41%/260% auto no-repeat;color:#fff;font-size:17px;line-height:1.2;cursor:pointer">&nbsp;</button><button data-a="run" style="flex:1;min-width:0;padding:5px 8px;border-radius:9px;border:0;background:' + (S.running ? '#c9534f' : '#3fbf86') + ';color:#fff;font-weight:700;font-size:15px;line-height:1.2;cursor:pointer">' + (S.running ? '■  หยุดบอท' : '▶  เริ่มบอท') + '</button><button data-a="setop" title="ตั้งค่า" style="flex:none;width:40px;padding:4px 0;border-radius:9px;border:0;background:' + (S.setOpen ? '#7a8cff' : '#2c3354') + ';color:#fff;font-size:17px;line-height:1.2;cursor:pointer">⚙</button></div>';
      strip += bossRowH();   // v1.48.107 ตอนพับ: เตือนบอสแบบเดียวกับในแผง (มีบอสถึงขึ้น · ไม่มีก็ไม่เห็น)
    }
    html =
      '<div data-drag="1" data-head="1" ' + (open ? 'title="ลากเพื่อย้าย"' : peekAttr) + ' style="display:flex;' + (open ? '' : 'flex-wrap:wrap;') + 'justify-content:space-between;align-items:center;cursor:move;position:sticky;top:-12px;z-index:5;margin:-12px -12px 8px;padding:12px 12px 8px;background:#14182b;border-radius:14px 14px 0 0;' + (root.scrollTop > 4 ? 'box-shadow:0 1px 0 #2c3354,0 4px 10px rgba(0,0,0,.4)' : '') + '">' + (open ? '<b style="font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0"><span style="opacity:.55;margin-right:4px">✥</span>NightCamp Bot <span style="font-size:14px;opacity:.6">v' + BOT_VER + '</span>' + iso('IP', ipChip) + '</b>'
        : '<span style="display:flex;align-items:center;min-width:0"><span style="opacity:.55;margin-right:6px;font-size:17px">✥</span><span style="line-height:1.15;min-width:0"><b style="font-size:17px;white-space:nowrap;display:block">NightCamp Bot</b></span></span>') + '<span style="display:flex;align-items:center;gap:6px;flex-shrink:0;white-space:nowrap">' + (open ? '' : (function () { const g = readState().gold; return '<span data-a="gostat" title="เงินสดตอนนี้ · กดดูมูลค่าไอดีที่ ⚙ › สถิติ" style="background:#2e2a16;color:#ffd76a;padding:3px 9px;border-radius:9px;font-size:15px;cursor:pointer;white-space:nowrap">💰 ' + (g != null && isFinite(g) ? (+g).toLocaleString() : '–') + '</span>'; })()) + ' <button data-a="toggle" title="ย่อ/ขยาย" style="background:' + C.box + ';color:#e8eaf6;border:0;border-radius:6px;padding:1px 8px;cursor:pointer">' + (open ? '▾' : '▸') + '</button></span>' + (open ? '' : '<span style="flex-basis:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:4px;min-width:0"><span style="white-space:nowrap;min-width:0;overflow:hidden"><span style="font-size:13px;opacity:.6">v' + BOT_VER + '</span>' + iso('IP', ipChip) + '</span>' + '<span style="background:' + ((S.running || S.busy) ? '#1d3b2c' : '#3b2a1d') + ';color:' + ((S.running || S.busy) ? '#8fe3b0' : C.gold) + ';padding:2px 10px;border-radius:9px;font-size:15px;display:inline-block;max-width:170px;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle" title="' + ((S.running || S.busy) ? S.status : 'หยุด') + '">' + ((S.running || S.busy) ? S.status : 'หยุด') + '</span>' + '</span>') + '</div>' + strip +   /* v1.48.193: ตอนย่อ แยก 2 บรรทัด (ชื่อ+เงิน / เวอร์ชัน+IP+สถานะ) กันเงินหลักล้านทับป้าย IP */
      (open ? '<div style="display:flex;gap:6px;margin-bottom:10px"><button data-a="runhome" title="' + (S.running ? 'หยุดบอท แล้ววาร์ปกลับบ้าน (ค่าย)' : 'วาร์ปกลับบ้าน (ค่าย)') + '" style="flex:none;width:46px;padding:0;border-radius:11px;border:0;background:#2c3354;color:#fff;font-size:20px;cursor:pointer">🏠</button><button data-a="rununcle" title="' + (S.running ? 'หยุดบอท แล้วเดินไปหาลุงโกโก้ (ร้านค้าในค่าย)' : 'เดินไปหาลุงโกโก้ (ร้านค้าในค่าย)') + '" style="flex:none;width:46px;padding:0;border-radius:11px;border:1px solid #3a4475;background:#2c3354 url(assets/kui/shop_coco.jpg) 40% 41%/260% auto no-repeat;color:#fff;font-size:20px;cursor:pointer">&nbsp;</button><button data-a="run" style="flex:1;min-width:0;padding:11px;border-radius:11px;border:0;background:' + (S.running ? '#c9534f' : '#3fbf86') + ';color:#fff;font-weight:700;font-size:17px;cursor:pointer">' + (S.running ? '■  หยุดบอท <span data-f="runT" style="font-weight:400;opacity:.85;font-size:16px">· ' + hms(Date.now() - (S.runAt || Date.now())) + '</span>' : '▶  เริ่มบอท' + (S.lastRun ? ' <span style="font-weight:400;opacity:.75;font-size:15px">(รอบก่อน ' + hms(S.lastRun) + ')</span>' : '')) + '</button><button data-a="setop" title="ตั้งค่า · สถิติ · Log (เปิด/ปิดแผงข้างๆ)" style="flex:none;width:46px;padding:0;border-radius:11px;border:0;background:' + (S.setOpen ? C.blue : '#2c3354') + ';color:' + (S.setOpen ? '#0b1030' : '#fff') + ';font-size:20px;cursor:pointer">⚙</button></div>' + (S.newVer ? '<div style="margin:8px 0 0;padding:9px 11px;border-radius:11px;background:#1f3a2e;border:1px solid #3fbf86;color:#d6f5e6;font-size:15px;display:flex;align-items:center;gap:8px"><span style="font-size:18px">🆕</span><span style="flex:1"><b>มีบอทเวอร์ชันใหม่ v' + S.newVer + '</b><br><span style="font-size:13px;opacity:.8">' + (S.botUpdWant ? 'รอกลับค่ายก่อน แล้วรีเฟรช…' : S.running ? 'กดแล้วจะกลับค่ายก่อน แล้วรีเฟรชและเริ่มต่อให้' : 'กดแล้วหน้าเกมจะรีเฟรช') + '</span></span><button data-a="botupd" style="flex:none;padding:6px 12px;border-radius:9px;border:0;background:#3fbf86;color:#08210f;font-weight:700;font-size:15px;cursor:pointer">' + (S.botUpdWant ? 'ยกเลิก' : 'อัปเดต') + '</button></div>' : '') + (S.running && S.waitSince ? '<div style="margin:8px 0 0;padding:9px 11px;border-radius:11px;background:#1d2a4d;border:1px solid #3c5aa8;color:#cfe0ff;font-size:15px;display:flex;align-items:center;gap:8px"><span style="font-size:18px">⏳</span><span style="flex:1"><b>รอเข้าเกม…</b> บอทจะเริ่มทำงานเมื่อเข้าเกมแล้ว</span><span style="color:#8fa6d8">รอมา ' + hms(Date.now() - S.waitSince) + '</span></div>' : '') +
        '<div style="background:' + C.box + ';border-radius:12px;padding:11px 12px;margin-bottom:10px">' +
        '<div style="font-size:15px;color:' + C.dim + ';margin-bottom:8px">📍 ' + (function () { const tg = cfg.farmName || cfg.farmMap || 'ยังไม่ได้เลือกแมพฟาร์ม', gm = gameMap(), at = gm ? (gm === cfg.farmMap ? '' : (mapNameOf(gm) || gm)) : (hudMap() === tg ? '' : hudMap()); return at ? 'อยู่ที่ ' + at + ' <span style="opacity:.7">→ เป้าหมาย ' + tg + '</span>' : tg; })() + '</div>' +
        heroHtml() +
        '<div style="display:flex;justify-content:space-between;font-size:15px"><span>' + bagIc(20) + ' น้ำหนัก</span><span>' + (s.w != null ? wp + '%' : '-') + ' <span style="color:' + C.dim + '">' + (s.w != null ? '(' + s.w.toLocaleString() + '/' + s.wMax.toLocaleString() + ')' : '') + '</span></span></div>' + bagBar(wp) +
        potLine(s) +
        '<div style="display:flex;gap:14px;margin-top:8px;color:' + C.dim + ';font-size:14px;white-space:nowrap"><span title="ความทนอาวุธ">🛠 ทน ' + (S.dur == null ? '-' : S.dur + '%') + '</span><span title="ตายตั้งแต่กดเริ่มบอท" style="' + ((S.runDeaths || 0) > 0 ? 'color:#ff8f8f;font-weight:700' : '') + '">💀 ตาย ' + (S.runDeaths || 0) + '</span>' + '<span title="เงินที่ขายของได้จริงตั้งแต่กดเริ่มบอท" style="margin-left:auto;color:' + (S.sold > 0 ? '#ffd86b' : C.dim) + '">💰 ขายแล้ว ' + (S.sold > 0 ? '+' : '') + (S.sold || 0).toLocaleString() + '</span>' + '</div>' + iso('มูลค่าไอดี', valRow) + '</div>' +
        '<div style="background:' + (cfg.plan ? C.box : '#241f14') + ';border:1px solid ' + (cfg.plan ? 'transparent' : '#5c4a1c') + ';border-radius:10px;padding:' + (cfg.plan ? '7px 10px' : '5px 9px') + ';margin-bottom:10px;font-size:' + (cfg.plan ? 15 : 14) + 'px;display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0;line-height:1.4">' + (cfg.plan ? planLine() : '<span style="color:#d9b45f">⚠ ยังไม่มีแผนบิลด์</span> <span style="color:' + C.dim + ';font-size:13px" title="บอทไม่แตะสกิล สเตตัส และอาชีพ จนกว่าจะบันทึกแผน">· บอทไม่แตะสกิล/สเตตัส</span>') + '</div><button data-a="plan" style="cursor:pointer;background:' + (cfg.plan ? C.blue : '#8a6a1f') + ';color:' + (cfg.plan ? '#0b1030' : '#fff') + ';border:0;border-radius:8px;padding:4px 9px;font-weight:700;font-size:14px;white-space:nowrap">📋 วางแผน</button></div>' +
        '<div style="min-height:150px">' + tabBody() + '</div>' +
        '<div style="text-align:right;margin-top:8px"><span data-a="noteall" style="cursor:pointer;font-size:13px;color:#8a93bd">ⓘ ' + (S.noteAll ? 'พับคำอธิบายทั้งหมด' : 'กางคำอธิบายทั้งหมด') + '</span></div>' +
        '<div style="margin-top:10px;color:#7f89bb;font-size:14px;border-top:1px solid ' + C.line + ';padding-top:8px">ล่าสุด: ' + (S.log[0] || '-') + '</div>' : '');
    } catch (e) {   // ส่วนหัวพัง → ยังมีปุ่มเริ่ม/หยุดและลากย้ายได้เสมอ
      html = '<div data-drag="1" style="display:flex;align-items:center;cursor:move;margin-bottom:8px"><b>NightCamp Bot</b><span style="margin-left:auto;font-size:14px;color:#ffd27a">⚠ แผงแสดงผลขัดข้อง</span></div>' +
        '<button data-a="run" style="width:100%;padding:11px;border-radius:11px;border:0;background:' + (S.running ? '#c9534f' : '#3fbf86') + ';color:#fff;font-weight:700;font-size:17px;cursor:pointer">' + (S.running ? '■  หยุดบอท' : '▶  เริ่มบอท') + '</button>' +
        '<div style="font-size:14px;color:#9aa3d1;margin-top:8px">บอทยังทำงานต่อตามปกติ · ' + String((e && e.message) || e).replace(/[<>&]/g, '') + '</div>';
    }
    try { sideUi(); } catch (e) { }
    try { const L = S._lvl; root.style.borderColor = L === 'bad' ? '#d9534f' : L === 'warn' ? '#d9a441' : L === 'ok' ? '#2f6b4f' : '#2c3354'; root.style.animation = L === 'bad' && !open ? 'ncbBlink 1.3s ease-in-out infinite' : ''; } catch (e) { }
    if (html === root._last) return;
    root._last = html; root.innerHTML = html; try { posAll(); } catch (e) { }
  }
  const onClick = async e => {
    if (e.type === 'click' && e.target.closest && e.target.closest('[data-a="run"]') && Date.now() - (S.runPD || 0) < 1500) return;   // ปุ่มเริ่ม/หยุดทำงานตั้งแต่ตอนกดลง (pointerdown) ไปแล้ว
    S.pressing = false; root._last = null;
    { const ae = document.activeElement; if (ae && (root.contains(ae) || sp.contains(ae)) && /INPUT|SELECT/.test(ae.tagName) && !e.target.closest('input,select')) ae.blur(); }   // ช่องตัวเลขยังโฟกัสค้าง = แผงไม่ยอมวาดใหม่ → ดูเหมือนกดไม่ติด
    const t = e.target, ab = t.closest('[data-a]'), a = ab && ab.dataset.a, tg = t.closest('[data-t]'), tb = t.closest('[data-tab]');   // กดโดนตัวหนังสือ/ตัวจับเวลาข้างในปุ่มก็นับ
    if (tg) { const k = tg.dataset.t; cfg[k] = !cfg[k]; save(); if (k === 'acOn') acNow(); ui(); if (k === 'hotBadge' || k === 'bossBadge' || k === 'valBadge' || k === 'fltBadge') hotRefresh(); if (k === 'lowPower') { try { applyLowPower(cfg.lowPower); } catch (e) {} log(cfg.lowPower ? '⚡ เปิดโหมดประหยัดทรัพยากร → ลดคุณภาพภาพในเกมให้เครื่องเย็นลง' : 'ปิดโหมดประหยัดทรัพยากร → คืนค่าภาพเดิม'); } if (k === 'pickAllMobs' && cfg[k] && !S.busy) { S.busy = true; try { await pickAllMobs(true); } catch (er) { } finally { S.busy = false; ui(); } } return; }
    if (tb) { tab = tb.dataset.tab; ui(); return; }
    if (a === 'acadd') { S.acAdd = !S.acAdd; ui(); return; }
    if (a === 'acput' || a === 'acdel') { const v = ab.dataset.v; if (AC_SW.some(x => x[0] === v)) { cfg.acList = acList().filter(x => x !== v).concat(a === 'acput' ? [v] : []); save(); acNow(); } ui(); return; }
    if (a === 'acset') { const k = ab.dataset.k2, v = ab.dataset.v; if (['acMob', 'acLoot', 'acHp', 'acSp'].includes(k)) { cfg[k] = v; save(); acNow(); } ui(); return; }
    if (a === 'ipchk') { ipCheck(true); return; }
    if (a === 'gostat') { S.setSec = 'stat'; S.setOpen = true; S.blkOpen = false; S.dpsOpen = false; S.labOpen = false; S.dropBd = false; ui(); return; }
    if (a === 'lropen') { S.lrOpen = !S.lrOpen; ui(); return; }
    if (a === 'lron') { LR.on = !LR.on; lrSave(); recCache.key = ''; ui(); return; }
    if (a === 'mdon') { MD.on = !MD.on; mdSave(); recCache.key = ''; for (const k in elCache) delete elCache[k]; ui(); return; }
    if (a === 'lrrank') { LR.rank = !LR.rank; lrSave(); recCache.key = ''; ui(); return; }
    if (a === 'lrsave') { if (lrRecord()) { S.lrSavedAt = Date.now(); S.lrSavedMap = MS.map; log('🧠 บันทึกเพื่อเรียนรู้แล้ว (' + MS.map + ') · เริ่มวัดรอบใหม่'); MS.key = ''; MS.map = ''; } ui(); return; }
    if (a === 'lrundo') { let i = LR.recs.length; const bk0 = lrBkNow(); while (i-- > 0) if (LR.recs[i].bk === bk0 && lrOk(LR.recs[i])) break; const x = i >= 0 ? LR.recs.splice(i, 1)[0] : null; if (x) { lrSave(); recCache.key = ''; S.lrSavedAt = 0; log('🧠 ย้อนบันทึกล่าสุด (' + x.map + ')'); } ui(); return; }
    if (a === 'kkreset') { if (S.kkConf > Date.now()) { try { const ck = ekKey(); delete MD.kk[ck]; delete MD.ek[ck]; MD.dirty = true; mdSave(); for (const k in elCache) delete elCache[k]; log('🧠 ล้างตัวคูณที่ตัวละครนี้เรียนไว้ → เริ่มเรียนใหม่'); } catch (e) { } S.kkConf = 0; } else { S.kkConf = Date.now() + 4000; setTimeout(() => { try { ui(); } catch (e) { } }, 4200); } ui(); return; }
    if (a === 'lrreset') { if (S.lrConf > Date.now()) { LR.recs = []; MD.xs = {}; mdSave(); for (const k in elCache) delete elCache[k]; S.lrConf = 0; S.lrSavedAt = 0; lrSave(); recCache.key = ''; log('🧠 รีเซ็ตค่าเรียนรู้ → ใช้สูตรดั้งเดิม'); } else { S.lrConf = Date.now() + 4000; setTimeout(() => { try { ui(); } catch (e) { } }, 4200); } ui(); return; }
    if (a === 'calcnow') { S.calcUntil = Date.now() + 15000; S.hintT = 0; log('คำนวณคาดการณ์ใหม่ 15 วินาที (กดเอง)'); ui(); setTimeout(() => { try { diagReport(); } catch (e) { } }, 3500); setTimeout(() => { try { ui(); } catch (e) { } }, 15500); return; }
    if (a === 'toggle' || (t.closest('[data-drag]') && !S.moved && !t.closest('button[data-a="run"]'))) { open = !open; ui(); return; }
    if (t.closest('[data-a="adv"]')) { S.adv = !S.adv; ui(); return; }
    if (a === 'plan') { openPlanner(); return; }
    if (a === 'altadd') { mpOpen(true); return; }
    if (a === 'altdel' || a === 'altup') { const id = ab.dataset.id, L = (cfg.bossAlt || []).slice(), i = L.indexOf(id); if (i >= 0) { if (a === 'altdel') L.splice(i, 1); else if (i > 0) { L.splice(i, 1); L.splice(i - 1, 0, id); } cfg.bossAlt = L; save(); } ui(); return; }
    if (a === 'mpopen') { if (MP && MP.style.display !== 'none') mpClose(); else mpOpen(); return; }
    if (a === 'mknear') { S.mkNear = !S.mkNear; ui(); return; }
    if (a === 'rvlist') { if (S.rvBusy) return; S.rvBusy = 1; S.rvPrev = null; ui(); reviewList(true).then(R => { S.rvPrev = R || { err: 1 }; }).catch(() => { S.rvPrev = { err: 1 }; }).finally(() => { S.rvBusy = 0; ui(); }); return; }
    if (a === 'rvclose') { S.rvPrev = null; ui(); return; }
    if (a === 'mklist') { if (S.mkBusy) return; S.mkBusy = 1; S.mkPrev = null; ui(); mkPreview().then(L => { S.mkPrev = L; }).catch(() => { S.mkPrev = { rows: [], err: 1 }; }).finally(() => { S.mkBusy = 0; ui(); }); return; }
    if (a === 'mkclose') { S.mkPrev = null; ui(); return; }
    if (a === 'mkadopt' || a === 'mkunown') { const id = isNaN(+ab.dataset.id) ? ab.dataset.id : +ab.dataset.id, L = mkOwn(); if (a === 'mkadopt') mkOwnAdd(id); else { const i = L.indexOf(id); if (i >= 0) L.splice(i, 1); save(); }
      if (S.mkPrev && S.mkPrev.onShelf) for (const o of S.mkPrev.onShelf) if (o.id === id) o.own = a === 'mkadopt'; ui(); return; }
    if (a === 'unit') { const kk = ab.dataset.u === 'K' ? 'unitK' : 'unitM', cu = cfg[kk]; cfg[kk] = cu === 'min' ? 'hr' : cu === 'hr' ? 'day' : 'min'; save(); ui(); return; }
    if (a === 'setop') { S.setBack = false; S.setOpen = !S.setOpen; if (S.setOpen) { S.blkOpen = false; S.dpsOpen = false; S.labOpen = false; S.dropBd = false; } ui(); return; }
    if (a === 'setgo') { S.setSec = ab.dataset.sec; S.setOpen = true; S.blkOpen = false; S.dpsOpen = false; S.labOpen = false; S.dropBd = false; ui(); return; }
    if (a === 'setsec') { S.setSec = ab.dataset.sec; sp._last = ''; ui(); return; }
    if (a === 'dropbd') { S.dropBd = !S.dropBd; if (S.dropBd) { S.blkOpen = false; S.labOpen = false; if (S.setOpen) S.setBack = true; S.setOpen = false; } ui(); return; }
    if (a === 'labop') { S.labOpen = !S.labOpen; if (S.labOpen) { S.blkOpen = false; S.dpsOpen = false; S.dropBd = false; if (S.setOpen) S.setBack = true; S.setOpen = false; } ui(); return; }
    if (a === 'note') { S.noteOpen = S.noteOpen || {}; const f = ab.dataset.f, cur = S.noteOpen[f] !== undefined ? S.noteOpen[f] : !!S.noteAll; S.noteOpen[f] = !cur; ui(); return; }
    if (a === 'noteall') { S.noteAll = !S.noteAll; S.noteOpen = {}; ui(); return; }
    if (a === 'fold') { S.fold = S.fold || {}; const f = ab.dataset.f; S.fold[f] = !S.fold[f]; ui(); return; }
    if (a === 'mkcat') { const c = ab.dataset.c; cfg.mkCats = Object.assign({}, cfg.mkCats || {}); cfg.mkCats[c] = !cfg.mkCats[c]; save(); ui(); return; }
    if (a === 'sellnow') { if (S.running) { S.sellNow = 1; log('💰 ขายเดี๋ยวนี้: กลับค่ายไปขาย (ไม่ต้มยา/ซ่อม) แล้วกลับมาฟาร์มต่อ'); ui(); return; }
      if (!inCampHud()) { log('💰 ขายเดี๋ยวนี้: ต้องอยู่ในค่ายก่อน (หรือเริ่มบอทแล้วกดใหม่)'); return; }
      if (S.busy) { log('💰 รอขั้นตอนเดิมเสร็จก่อน แล้วค่อยกดใหม่'); return; } S.busy = true; log('💰 ขายเดี๋ยวนี้ → เดินไปหาลุงโกโก้'); doSell().catch(e => log('ขายเดี๋ยวนี้: ผิดพลาด ' + (e && e.message))).finally(() => { S.busy = false; ui(); }); return; }
    if (a === 'mknow') { S.mkNow = 1; if (S.running) { log('⚖️ กลับค่ายไปวางขายตลาด แล้วกลับมาฟาร์มต่อ'); ui(); return; }
      if (!inCampHud()) { log('⚖️ จะวางขายตลาดตอนเข้าค่ายรอบหน้า'); ui(); return; }
      if (S.busy) { log('⚖️ รอขั้นตอนเดิมเสร็จก่อน แล้วค่อยกดใหม่'); return; } S.busy = true; log('⚖️ วางขายตลาด → เดินไปหาลุงโกโก้'); doSell().catch(e => log('วางขายตลาด: ผิดพลาด ' + (e && e.message))).finally(() => { S.busy = false; ui(); }); return; }
    if (a === 'rvnow') { S.reviewNow = 1; if (S.running) { log('🔄 กลับค่ายไปคัดกรองของในคลัง (ทุกชิ้น) แล้วกลับมาฟาร์มต่อ'); ui(); return; }
      if (!inCampHud()) { log('🔄 จะคัดกรองของในคลัง (ทุกชิ้น) ตอนเข้าค่ายรอบหน้า (ต้องยืนใกล้ลุงโกโก้)'); ui(); return; }
      if (S.busy) { log('🔄 รอขั้นตอนเดิมเสร็จก่อน แล้วค่อยกดใหม่'); return; } S.busy = true; log('🔄 คัดกรองของในคลัง (ทุกชิ้น) → เดินไปหาลุงโกโก้'); doSell().catch(e => log('คัดกรองคลัง: ผิดพลาด ' + (e && e.message))).finally(() => { S.busy = false; ui(); }); return; }
    if (a === 'setscan') { S.setRank = null; S.setSigT = 0; setScan(); return; }
    if (a === 'mkt') { S.mkt = S.mkt ? Object.assign({}, S.mkt, { t: 0 }) : null; for (const k in PC) if (k.startsWith('item:')) PC[k].t = 0; mktScan({ live: true }); return; }
    if (a === 'mkbuy') { const id = ab.dataset.id; S.buyQ = S.buyQ || [];
      const qi = S.buyQ.findIndex(o => o.id === id); if (qi >= 0) { S.buyQ.splice(qi, 1); log('🛒 ยกเลิกรอซื้อ ' + itName(id)); ui(); return; }
      { const L0 = liveOf('item:' + id); if (!((L0 && L0.v) || valOf('item:' + id))) { log('🛒 ' + itName(id) + ': ยังไม่รู้ราคา → กด 🔍 เพื่ออ่านราคาที่วางขายจริงก่อน แล้วค่อยกดซื้อ'); ui(); return; } }
      if (!(S.buyArm && S.buyArm.id === id && Date.now() - S.buyArm.t < 3000)) { S.buyArm = { id, t: Date.now() }; root._last = null; ui(); setTimeout(() => { root._last = null; ui(); }, 3100); return; }
      S.buyArm = null; const L = liveOf('item:' + id), seen = (L && L.v) || valOf('item:' + id) || 0;
      if (!seen) { log('🛒 ' + itName(id) + ': ยังไม่รู้ราคา → กด 🔍 เพื่ออ่านราคาที่วางขายจริงก่อน แล้วค่อยกดซื้อ'); ui(); return; }
      S.buyQ.push({ id, seen });
      log('🛒 สั่งซื้อ ' + itName(id) + (seen ? ' (เห็นราคา ~' + seen.toLocaleString() + ')' : '') + (S.running ? ' → กลับค่ายไปซื้อ' : ' → กลับค่ายไปซื้อตอนนี้')); ui();
      if (!S.running && !S.busy) { S.abort = false; S.busy = true; S.campStay = true; try { await campCycle('ซื้อของจากตลาด'); } catch (e) { if (!(e && e.message === 'STOP')) log('ผิดพลาด: ' + (e && e.message)); } finally { S.busy = false; S.campStay = false; ui(); } }
      return; }
    if (a === 'mkview') { const key = ab.dataset.k; try { NC.CMarket.view(key); } catch (e) { log('เปิดตลาดไม่ได้: ' + (e && e.message)); return; } liveRead(key); return; }
    if (a === 'mkcopy') { const n = ab.dataset.n; let ok = false; try { await navigator.clipboard.writeText(n); ok = true; } catch (e) { } if (!ok) { try { const t = document.createElement('textarea'); t.value = n; document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove(); } catch (e) { } }
      log(ok ? '📋 คัดลอกชื่อ: ' + n : 'คัดลอกไม่ได้: ' + n); const o = ab.textContent; ab.textContent = ok ? '✓' : '✗'; setTimeout(() => { ab.textContent = o; }, 900); return; }
    if (a === 'huntstop') { endHunt('หยุดเอง'); return; }
    if (a === 'mkdrop') { const id = ab.dataset.id; S.dropOpen = S.dropOpen === id ? null : id; ui(); return; }
    if (a === 'farmhere') { const id = ab.dataset.m, it = ab.dataset.it, m = (NC.MAPS || {})[id] || {}; if (!id) return;
      const prev = cfg.hunt ? { prevMap: cfg.hunt.prevMap, prevName: cfg.hunt.prevName } : { prevMap: cfg.farmMap, prevName: cfg.farmName };
      const si = setInfo(it), pcs = si ? setPieces(si.set) : [], h0 = {}; for (const x of [it].concat(pcs)) h0[x] = ownCount(x);
      cfg.hunt = Object.assign(prev, { item: it, itemName: itName(it), map: id, mapName: m.name || id, t: Date.now(), have0: h0, max: +cfg.huntMax || 0, pct: +ab.dataset.p || 0, set: si ? si.name : '', pieces: pcs, got: [] });
      cfg.farmMap = id; cfg.farmName = m.name || id; save(); S.dropOpen = null;
      log('🎯 ฟาร์มดรอป ' + itName(it) + ' ที่ ' + (m.name || id) + (cfg.huntMax > 0 ? ' (สูงสุด ' + cfg.huntMax + ' นาที)' : '') + ' · ได้ของแล้วบอทกลับไปทำแบบเดิมเอง'); ui();
      if (S.busy) { log('🗺️ บอทกำลังทำอย่างอื่นอยู่ → จะไปแมพนี้รอบถัดไปที่ออกจากค่าย'); return; }
      S.abort = false; S.busy = true; S.status = 'ไปแมพที่เลือก'; ui();
      try { let ok = await warp(id);
        if (!ok && cfg.walkMaps) { let pth = null; try { pth = NC.MapRoute && NC.MapRoute.pathTo ? NC.MapRoute.pathTo(gameMap() || 'camp', id) : null; } catch (e) { }
          if (!pth || !pth.length) log('🗺️ ไม่มีทางเดินไป ' + (m.name || id) + ' (อาจต้องเข้าทางประตูดันเจี้ยน) → ไปเองก่อน 1 ครั้ง แล้วครั้งต่อไปบอทวาร์ปให้ได้');
          else { log('🗺️ วาร์ปไม่ได้ (ยังไม่เคยไป) → เดินไป ' + (pth.length - 1) + ' แมพ · กดควบคุมเกมเมื่อไรบอทหยุดเดินให้'); const r = await travel(id); ok = r === true; } }
        if (ok) { await autoCfg(true); await ensureAuto(); } else log('🗺️ ไปแมพนี้ไม่สำเร็จ'); }
      catch (er) { if (!(er && er.message === 'STOP')) log('ผิดพลาด: ' + (er && er.message)); } finally { S.busy = false; S.status = ''; ui(); } return; }
    if (a === 'mkbuyset') { const i = +ab.dataset.i, n = +ab.dataset.n, M = S.mkt, st = M && M.sets && M.sets[i], t = st && (st.tiers || []).find(x => x.n === n); if (!t) return;
      if (setBuyOn() && S.setBuy.name === st.name && S.setBuy.n === n) { S.setBuy = null; S.buyQ = (S.buyQ || []).filter(o => !t.pcs.some(x => x.id === o.id)); log('🧩 ยกเลิกซื้อเซ็ต ' + st.name); ui(); return; }
      const need = t.pcs.filter(x => !ownLive(x.id)), pr = x => { const L = liveOf('item:' + x.id); return L ? (L.v || 0) : valOf('item:' + x.id) || 0; }, noP = need.filter(x => !pr(x));
      if (noP.length) { log('🧩 ' + st.name + ': ' + noP.map(x => itName(x.id)).join(', ') + (noP.some(x => liveOf('item:' + x.id)) ? ' ไม่มีคนวางขายตอนนี้' : ' ยังไม่รู้ราคา → กด ↻ ค้นใหม่ หรือ 🔍 ที่ชิ้นนั้น') + ' → ซื้อครบเซ็ตไม่ได้'); ui(); return; }
      const key = 'set:' + i + ':' + n;
      if (!(S.buyArm && S.buyArm.id === key && Date.now() - S.buyArm.t < 3000)) { S.buyArm = { id: key, t: Date.now() }; root._last = null; ui(); setTimeout(() => { root._last = null; ui(); }, 3100); return; }
      S.buyArm = null; S.buyQ = S.buyQ || []; let tot = 0; for (const x of need) { const seen = pr(x); tot += seen; if (!S.buyQ.some(o => o.id === x.id)) S.buyQ.push({ id: x.id, seen }); }
      S.setBuy = { name: st.name, n, pcs: t.pcs.map(x => ({ id: x.id, k: x.k })), t: Date.now() };
      log('🧩 สั่งเซ็ต ' + st.name + ' (' + n + ' ชิ้น): ' + (need.length ? 'ซื้อ ' + need.map(x => itName(x.id)).join(' + ') + ' ~' + tot.toLocaleString() + ' · มีแล้ว ' + (t.pcs.length - need.length) + ' ชิ้น ข้าม' : 'มีครบทุกชิ้นแล้ว') + ' → กลับค่ายไป' + (need.length ? 'ซื้อแล้ว' : '') + 'ใส่ให้'); ui();
      if (!S.running && !S.busy) { S.abort = false; S.busy = true; S.campStay = true; try { await campCycle(need.length ? 'ซื้อของจากตลาด' : 'ใส่เซ็ต'); } catch (e) { if (!(e && e.message === 'STOP')) log('ผิดพลาด: ' + (e && e.message)); } finally { S.busy = false; S.campStay = false; ui(); } }
      return; }
    if (a === 'mkset') { const i = +ab.dataset.i; S.mkOpen = S.mkOpen === i ? null : i; ui(); return; }
    if (a === 'vx') { const k = 'vx' + ab.dataset.vx; S[k] = !S[k]; ui(); return; }
    if (a === 'gearnow') { if (S.busy) { log('อุปกรณ์: บอทกำลังทำงานอื่นอยู่ ลองใหม่อีกครั้ง'); return; } S.busy = true; try { const n = await autoEquip(GM(), false); if (!n) log('อุปกรณ์: ชุดที่ใส่อยู่ดีที่สุดแล้ว (จากของในกระเป๋า)'); S.hintT = 0; } catch (e) { log('อุปกรณ์: ผิดพลาด ' + (e && e.message)); } finally { S.busy = false; ui(); } return; }
    if (a === 'scopy') { const c = setEncode(); let ok = false; try { await navigator.clipboard.writeText(c); ok = true; } catch (er) { } S.scodeIn = ok ? '' : c; S.scodeMsg = ok ? '✅ คัดลอกรหัสตั้งค่าแล้ว (' + setKeys().length + ' ค่า) ไปวางในหน้าต่างอื่นได้เลย' : '⚠ คัดลอกอัตโนมัติไม่ได้ · รหัสอยู่ในช่องด้านล่าง กด Ctrl+A แล้ว Ctrl+C'; ui(); return; }
    if (a === 'spaste') { const o = setDecode(S.scodeIn); if (!o) { S.scodeMsg = '❌ รหัสไม่ถูกต้อง (ต้องขึ้นต้นด้วย NCS1:)'; ui(); return; } const n = setApply(o); S.scodeIn = ''; S.scodeMsg = '✅ ใช้รหัสแล้ว ตั้งค่า ' + n + ' ค่า'; log('นำเข้ารหัสตั้งค่า ' + n + ' ค่า'); ui(); return; }
    if (a === 'strst') { stReset(); ui(); return; }
    if (a === 'logcopy') { const c = logText(); let ok = false; try { await navigator.clipboard.writeText(c); ok = true; } catch (er) { } S.logOut = ok ? '' : c; S.logMsg = ok ? '✅ คัดลอกล็อก ' + S.log.length + ' บรรทัดแล้ว วางส่งได้เลย' : ''; ui(); return; }
    if (a === 'measop') { S.measOpen = !S.measOpen; ui(); return; }
    if (a === 'logx') { const ln = S.log[+ab.dataset.i]; if (ln) { if (!S.logExp) S.logExp = new Set(); if (S.logExp.has(ln)) S.logExp.delete(ln); else S.logExp.add(ln); ui(); } return; }
    if (a === 'measdet') { S.measDet = !S.measDet; ui(); return; }
    if (a === 'measinfo') { S.measInfo = !S.measInfo; ui(); return; }
    if (a === 'mapdet') { S.mapDet = !S.mapDet; ui(); return; }
    if (a === 'dpsop') { S.dpsOpen = !S.dpsOpen; if (S.dpsOpen) { S.blkOpen = false; S.labOpen = false; if (S.setOpen) S.setBack = true; S.setOpen = false; } ui(); return; }
    if (a === 'rkfold') { S.rkFold = !S.rkFold; ui(); return; }
    if (a === 'mkcap') { S.keyCap = !S.keyCap; ui(); return; }
    if (a === 'measrst') { MS.key = ''; MS.map = ''; log('📏 ล้างข้อมูลวัดจริง → เริ่มวัดใหม่'); ui(); return; }
    if (a === 'loadmaps' && S.scanning) { S.abort = true; return; }
    if (a === 'loadmaps') { if (S.busy) return; S.abort = false; S.busy = true; S.scanning = true; S.status = 'โหลดรายชื่อแมพ'; ui(); try { const r = await scanAllMaps(); if (r && r.length) { cfg.mapList = r; cfg.mapListD = r.some(x => x.o != null) ? 4 : 2; save(); log('โหลดรายชื่อแมพ ' + r.length + ' แมพ (อ่านชื่อไม่ได้ ' + (S.scanSkipped || 0) + ' แมพ) (ตัวอย่าง: ' + r.slice(0, 3).map(x => x.name + (x.lv ? ' Lv' + x.lv.join('-') : '')).join(', ') + ')'); } else log('โหลดรายชื่อแมพไม่สำเร็จ'); } catch (er) { if (er && er.message === 'STOP') { S.abort = false; try { await closeAll(); } catch (e2) { } log('ยกเลิกการโหลดรายชื่อแมพ'); } else log('ผิดพลาด: ' + (er && er.message)); } finally { S.busy = false; S.scanning = false; ui(); } return; }
    if (a === 'recgo') { const id = ab.dataset.m; if (!id || S.busy) return; cfg.farmMap = id; cfg.farmName = mapNameOf(id) || id; save(); S.autoPick = false; log('💡 ไปแมพที่แนะนำ: ' + cfg.farmName); }
    if (a === 'rbtest') { rbTest(); return; }
    if (a === 'bpread') { bpRead(); return; }
    if (a === 'dgrec') { dgShow(); return; }
    if (a === 'dgring') { DGR.pv = Date.now() + 6000; const ok = dgRingEnsure(), n0 = DGR.n; log('👁 โชว์วงรัศมีหลบ 6 วินาที (รัศมี ' + (+cfg.dodgeRange > 0 ? +cfg.dodgeRange : 350) + ' px) · ระบบเอฟเฟกต์ ' + (ok ? 'พร้อม' : 'ใช้ไม่ได้')); setTimeout(() => log('👁 วงรัศมี: เกมเรียกวาด ' + (DGR.n - n0) + ' เฟรมใน 1.5 วิ' + (DGR.n - n0 < 3 ? ' · น้อยผิดปกติ (ถ้าไม่เห็นวง แจ้งผมพร้อมข้อความบรรทัดนี้)' : '')), 1500); return; }
    if (a === 'fltcopy') { const g0 = ab.dataset.g; for (const [g] of FLT_G) if (g !== g0) { for (const f of ['fltK_', 'fltR_', 'fltS_', 'fltL_', 'fltG_', 'fltM_']) cfg[f + g] = cfg[f + g0]; fltLimits(g); for (const f of ['fltR_']) cfg[f + g] = Math.min(cfg[f + g], LIM[f + g][1]); } save(); log('🧹 คัดลอกค่าตัวกรองของ ' + g0 + ' ไปทุกประเภทแล้ว'); ui(); return; }
    if (a === 'fltstash') { Promise.resolve(fltStashPass(GM())).then(n => { if (!n) log('📦 ไม่มีชิ้นที่ต้องฝากตอนนี้ (หรือฝากไม่ได้ · ต้องยืนใกล้ลุงโกโก้)'); ui(); }); return; }
    if (a === 'fltlock') { Promise.resolve(fltLockPass(GM(), true)).then(n => { if (!n) log('🔒 ไม่มีชิ้นที่ต้องล็อกตอนนี้ (หรือล็อกไม่ได้)'); ui(); }); return; }
    if (a === 'fltunlock') { Promise.resolve(fltUnlockMine(GM(), 'all')).then(n => { if (!n) log('🔓 ไม่มีชิ้นที่บอทล็อกค้างอยู่'); ui(); }); return; }
    if (a === 'bossnow') { if (!BOSS.busy) Promise.resolve(bossRefresh(true)).then(() => { try { ui(); } catch (e) { } }, () => { }); return; }
    if (a === 'blkun') { const id = ab.dataset.m; if (!id) return; unblockMap(id); save(); log('🚫 ปลดบล็อกแมพ ' + (mapNameOf(id) || id)); ui(); return; }
    if (a === 'blkall') { const L = blockedMaps(); L.forEach(x => unblockMap(x.id)); save(); log('🚫 ปลดบล็อกทั้งหมด ' + L.length + ' แมพ'); ui(); return; }
    if (a === 'blkopen') { S.blkOpen = !S.blkOpen; if (S.blkOpen) { S.dpsOpen = false; S.labOpen = false; S.dropBd = false; if (S.setOpen) S.setBack = true; S.setOpen = false; } ui(); return; }
    if (a === 'sethere') { const wasAuto = !!cfg.autoMap; cfg.autoMap = false; save(); ui();   // กดเมื่อไหร่ = เลือกเอง → ปิดย้ายแมพอัตโนมัติทันที
      const h = await here(), nm = S.hereName || '', pre = wasAuto ? 'ปิดย้ายแมพอัตโนมัติแล้ว · ' : '';   // ตั้งแมพที่ยืนอยู่เป็นแมพฟาร์ม (ค่ายไม่เลือก)
      if (!h) S.hereMsg = [pre + 'อ่านตำแหน่งไม่ได้ ลองใหม่', 0]; else if (h === cfg.campMap || h === 'camp' || inCampHud()) S.hereMsg = [pre + 'ยืนอยู่ค่าย ไม่เลือกเป็นแมพฟาร์ม', 0];
      else { cfg.farmMap = h; cfg.farmName = nm; save(); S.autoPick = false; log('ตั้งแมพฟาร์ม = ' + (nm || h)); S.hereMsg = [pre + '✓ ตั้งเป็นแมพฟาร์มแล้ว: ' + (nm || h), 1]; }
      S.hereT = Date.now(); ui(); setTimeout(ui, 4200); return; }
    if (a === 'gofarm' || a === 'recgo') { if (!cfg.farmMap) { log('ไปแมพนี้เลย: ยังไม่ได้เลือกแมพ'); return; }
      if (S.busy) {   // บอทกำลังทำอย่างอื่น → รอให้ว่างแล้วไปเอง (ไม่เงียบหาย)
        const want = cfg.farmMap, t0 = Date.now(); if (S.goWait) clearInterval(S.goWait); log('⏳ บอทกำลังทำอย่างอื่นอยู่ (' + (S.status || '-') + ') → จะไป ' + (cfg.farmName || want) + ' ทันทีที่ว่าง');
        S.goWait = setInterval(() => { if (S.busy && Date.now() - t0 < 60000) return; clearInterval(S.goWait); S.goWait = 0; if (S.busy) { log('ไปแมพนี้เลย: รอเกิน 1 นาทีแล้วบอทยังไม่ว่าง → กดใหม่อีกครั้ง หรือหยุดบอทก่อน'); return; } if (cfg.farmMap === want) onClick({ type: 'click', target: ab }); }, 500); return; }
      if (gameMap() === cfg.farmMap) { log('อยู่ที่ ' + (cfg.farmName || cfg.farmMap) + ' แล้ว' + (readState().auto ? '' : ' → เปิดออโต้')); if (!readState().auto) { S.busy = true; try { await ensureAuto(); } catch (er) { } finally { S.busy = false; ui(); } } return; }
      S.abort = false; S.busy = true; S.status = 'ไปแมพที่เลือก'; log('🗺️ ไป ' + (cfg.farmName || cfg.farmMap)); ui(); try { let ok = await warp(cfg.farmMap); if (!ok && cfg.walkMaps) { const r = await travel(cfg.farmMap); ok = r === true; if (ok) { await autoCfg(true); await ensureAuto(); } } else if (!ok) log('ไปแมพนี้เลย: วาร์ปไม่ได้ (เปิด "เดินไปเมื่อวาร์ปไม่ได้" ถ้าต้องการให้เดิน)'); } catch (er) { if (!(er && er.message === 'STOP')) log('ผิดพลาด: ' + (er && er.message)); } finally { S.busy = false; ui(); } return; }
    if (a === 'botupd') { if (S.botUpdWant) { S.botUpdWant = false; ui(); return; } if (!S.newVer) return; if (S.running) { S.botUpdWant = true; S.botUpdTry = 0; log('🆕 อัปเดตบอท: จะกลับค่ายก่อนแล้วรีเฟรช'); ui(); } else { S.botUpdTry = Date.now(); botReload(); } return; }
    if (a === 'runhome') {   // หยุดบอท (ถ้าทำงานอยู่) + วาร์ปกลับบ้าน (ค่าย) · ปุ่มเริ่ม/หยุดเดิมไม่เปลี่ยน
      if (S.homeBusy) return; S.homeBusy = true;
      try { log('กดปุ่ม: ' + (S.running ? 'หยุดบอท + ' : '') + 'วาร์ปกลับบ้าน');
        if (S.running) { S.running = false; S.status = 'หยุด'; if (S.runAt) S.lastRun = Date.now() - S.runAt; log('หยุดบอท (รันไป ' + hms(S.lastRun) + ' · ตาย ' + (S.runDeaths || 0) + ' ครั้ง)'); S.abort = true; if (S.st) { const v = curVals(); S.st.stop = v; } }
        ui(); const t0 = Date.now(); await new Promise(r => setTimeout(r, 800)); while (S.busy && Date.now() - t0 < 8000) await new Promise(r => setTimeout(r, 200));
        S.abort = false; S.busy = true; S.status = 'วาร์ปกลับบ้าน'; ui();
        // v1.48.144: ปิดออโต้ของเกมก่อน (หยุดบอทอย่างเดียวออโต้ยังฟาร์มต่อ) · วาร์ปไม่ได้/เงินไม่พอค่าวาร์ป → เดินกลับค่ายเอง (กินยาแดงระหว่างทาง)
        try { if (gameMap() !== cfg.campMap && readState().auto) { keyZ(); await waitFor(() => !readState().auto, 2000, 80); } } catch (e) { }
        const hid = cfg.campMap, hfee = warpFee(hid), hg = readState().gold; let ok = false;
        if (gameMap() === hid) ok = true;
        else {
          if (hfee != null && hg != null && hg < hfee) { log('🏠 เงิน ' + hg.toLocaleString() + ' ไม่พอค่าวาร์ป ' + hfee.toLocaleString() + ' → เดินกลับค่าย'); const r = await travel(hid); ok = r === true; }
          else { ok = await warp(hid); if (!ok && gameMap() !== hid && !readState().dead) { log('🏠 วาร์ปไม่สำเร็จ → เดินกลับค่าย'); const r = await travel(hid); ok = r === true; } }
        }
        log(ok ? '🏠 กลับบ้านแล้ว' : '🏠 กลับบ้านไม่สำเร็จ');
      } catch (e) { if (!(e && e.message === 'STOP')) log('🏠 ผิดพลาด: ' + String((e && e.message) || e).slice(0, 80)); }
      finally { S.busy = false; S.homeBusy = false; S.status = 'หยุด'; ui(); }
      return; }
    if (a === 'rununcle') {   // v1.47.236: หยุดบอท (ถ้าทำงานอยู่) + กลับค่าย (ถ้าอยู่แมพอื่น) + เดินไปหาลุงโกโก้ แล้วเปิดร้านค้าค้างไว้ · ใช้ปุ่ม "พาเดินไปหาลุงโกโก้" ของเกมเอง (ตัวเดียวกับตอนขายของ)
      if (S.homeBusy) return; S.homeBusy = true;
      try { log('กดปุ่ม: ' + (S.running ? 'หยุดบอท + ' : '') + 'เดินไปหาลุงโกโก้');
        if (S.running) { S.running = false; S.status = 'หยุด'; if (S.runAt) S.lastRun = Date.now() - S.runAt; log('หยุดบอท (รันไป ' + hms(S.lastRun) + ' · ตาย ' + (S.runDeaths || 0) + ' ครั้ง)'); S.abort = true; if (S.st) { const v = curVals(); S.st.stop = v; } }
        ui(); const t0 = Date.now(); await new Promise(r => setTimeout(r, 800)); while (S.busy && Date.now() - t0 < 8000) await new Promise(r => setTimeout(r, 200));
        S.abort = false; S.busy = true;
        const near = () => { const g = GM(), n = window.NC && NC.Shop && NC.Shop.npc; return !!(g && g.player && n && Math.hypot(g.player.x - n.x, g.player.y - (n.y + 90)) < 170); };
        if (gameMap() !== cfg.campMap) { S.status = 'วาร์ปกลับบ้าน'; ui(); let okc = await warp(cfg.campMap); if (!okc && gameMap() !== cfg.campMap && !readState().dead) { log('🛒 วาร์ปไม่ได้ → เดินกลับค่าย'); const r = await travel(cfg.campMap); okc = r === true; } if (!okc) { log('🛒 กลับค่ายไม่สำเร็จ'); return; } await sleep(600); }
        if (near()) { log('🛒 อยู่ข้างลุงโกโก้อยู่แล้ว'); }
        else {
          S.status = 'เดินไปหาลุงโกโก้'; ui();
          let w = await openShop(); if (!w) { log('🛒 เปิดร้านไม่ได้ (ไม่เจอปุ่มเมนู/ร้านค้า)'); return; }
          const walk = btn(w, /พาเดินไปหาลุงโกโก้/);
          if (walk) { fire(walk); const ok = await waitFor(() => near(), 30000, 300); log(ok ? '🛒 ถึงลุงโกโก้แล้ว' : '🛒 เดินไม่ถึงลุงโกโก้ใน 30 วิ'); }
          else log('🛒 ไม่เจอปุ่มพาเดิน (อาจอยู่ใกล้พอแล้ว หรือเกมเปลี่ยนหน้าต่าง)');
        }
      } catch (e) { if (!(e && e.message === 'STOP')) log('🛒 ผิดพลาด: ' + String((e && e.message) || e).slice(0, 80)); }
      finally { S.busy = false; S.homeBusy = false; S.status = 'หยุด'; ui(); }
      return; }
    if (a === 'run') {
      try { syncChar(); } catch (e) {}
      if (Date.now() - (S.runClickAt || 0) < 700) return;   // กันกดซ้ำเร็วๆ แล้วสลับเริ่ม/หยุดกลับไปมา
      S.runClickAt = Date.now(); log('กดปุ่ม: ' + (S.running ? 'หยุด' : 'เริ่ม') + 'บอท');
      S.running = !S.running; S.status = S.running ? 'เริ่มทำงาน' : 'หยุด'; if (S.running) { S.runAt = Date.now(); S.runDeaths = 0; S.lastRun = 0; } else if (S.runAt) S.lastRun = Date.now() - S.runAt; log(S.running ? 'เริ่มบอท' : 'หยุดบอท (รันไป ' + hms(S.lastRun) + ' · ตาย ' + (S.runDeaths || 0) + ' ครั้ง)');
      if (!S.running) { S.abort = true; if (S.st) { const v = curVals(); S.st.stop = v; } try { bossBackNow(); } catch (e) { } ui(); return; }   // ถ้างานเดิมยังค้างแล้วเขียนค่าทับ ตัวเช็ก 10 วิ (ตอนหยุด) คืนให้อีกรอบ
      if (!S.st) stReset(); else { const v = curVals(); if (v && S.st.stop && S.st.g0 != null) { S.st.off.g += v.g - S.st.stop.g; S.st.off.e += v.e - S.st.stop.e; S.st.off.j += v.j - S.st.stop.j; } S.st.last = Date.now(); }
      ui();
      if (S.busy) { S.status = 'รอขั้นตอนเดิมหยุดก่อน…'; ui(); }
      for (let i = 0; i < 40 && S.busy; i++) await new Promise(r => setTimeout(r, 250));
      S.abort = false; S.deadFlag = false;   // กดเริ่มใหม่ = ล้างธงตายค้างจากรอบก่อน (ไม่งั้นตายครั้งถัดไปไม่ถูกนับ)
      if (S.busy) { log('ขั้นตอนเดิมยังทำอยู่ → ให้รอบหลักทำต่อ'); return; }   // กันสองงานทำพร้อมกัน
      if (S.running) {
        S.busy = true;
        try {
          { const rd = () => { const q = readState(); return q.w != null || q.dead; };   // ยังไม่เข้าเกม (หน้าเลือกตัวละคร/กำลังโหลด) → รอก่อน ไม่ทำขั้นตอนเริ่มต้นจากข้อมูลตัวละครจำลอง
            if (!rd()) { log('เริ่มบอท: ยังไม่เข้าเกม → รอเข้าเกมก่อนค่อยเริ่ม'); S.status = 'รอเข้าเกม…'; S.enterForce = true; S.enterN = 0; S.enterTry = 0; ui(); const t0 = Date.now(); S.waitSince = t0; ui(); while (S.running && !S.abort && !rd() && Date.now() - t0 < 600000) await sleep(1000);
              S.enterForce = false;   // จบการรอ (เข้าเกมแล้ว/กดหยุด/หมดเวลา) → เลิกกดเข้าเล่นให้
              if (!S.running || S.abort) { S.busy = false; ui(); return; }
              if (!rd()) { log('รอเข้าเกมเกิน 10 นาที → ปล่อยให้รอบหลักรอต่อ'); S.busy = false; ui(); return; }
              S.waitSince = 0; await sleep(2500); log('เข้าเกมแล้ว → เริ่มทำงาน'); } }
          try { bossBackCfg(); } catch (e) { }   // v1.48.127: เคยหนีบอสไปแมพอื่น แล้วบอสหมดเวลาระหว่างหยุดบอท → คืนแมพฟาร์มเดิมก่อนเริ่ม
          if (readState().dead) { S.preDead = true; log('เริ่มบอทตอนตายอยู่ → กลับค่ายก่อน แล้วทำวงจรค่ายตามปกติ'); S.status = 'ตายอยู่ → กลับค่าย'; ui(); S.busy = false; return; }   // ปล่อยให้รอบตรวจหลักจัดการ (กลับค่าย → ต้มยา/ซ่อม/ขาย → ไปฟาร์ม)
          { const s0 = readState(), why0 = retWhy(s0);   // เกณฑ์ชุดเดียวกับตอนฟาร์ม (v1.47.191)
            if (why0 && (cfg.farmMap || cfg.autoMap)) { log('เริ่มบอท: ' + why0 + ' → กลับค่ายก่อน'); await campCycle(why0); S.busy = false; ui(); return; } }
          { const v = readVitals().hp; if (v && v.max && v.v / v.max < 0.85) { key('1', 'Digit1'); log('เริ่มบอท: HP ' + Math.round(v.v / v.max * 100) + '% → กินยาแดง 1 ขวดก่อนออกฟาร์ม'); await sleep(300); } }   // ทางลัดไม่เข้าค่าย → เช็ก HP เอง (เหมือนท้ายวงจรค่าย)
          if (AM()) { S.status = 'หาแมพที่เหมาะกับเราที่สุด'; ui(); try { await mapSwitch(); } catch (er) { if (er && er.message === 'STOP') throw er; log('ย้ายแมพตอนเริ่ม: ' + (er && er.message)); } }
          if (AM() && cfg.farmMap && gameMap() === cfg.farmMap) { await ensureAuto(); }
          else if (!cfg.farmMap) {
            const h = await here(); if (h === cfg.campMap || h === 'camp') log('ยืนอยู่ค่าย และยังไม่มีแมพฟาร์ม → ' + (cfg.autoMap ? 'หาแมพที่ไปได้ไม่เจอ ดูเหตุผลในประวัติ' : 'เลือกแมพในแท็บฟาร์ม หรือเปิด "ย้ายไปแมพที่แนะนำอัตโนมัติ"'));
            else if (h) { cfg.farmMap = h; cfg.farmName = S.hereName || ''; save(); log('ตั้งแมพฟาร์ม = ' + (cfg.farmName || h)); }
          } else if (!AM() && (((S.bossBad || {})[cfg.farmMap] || {}).end > Date.now() || S.bossHold > Date.now()) && isBad(cfg.farmMap)) {   // v1.48.127: กดหยุด→เริ่มใหม่ ตอนแมพฟาร์มถูกพักเพราะบอส (หนีไปแล้ว · อยู่ในแมพนั้นหรืออยู่ค่ายก็ตาม) → เดิมบอทฟาร์ม/พุ่งกลับแมพนั้นเลย · ตอนนี้รอในค่ายจนบอสหมดเวลา (กด "ปลด" ที่รายการแมพที่ถูกพักถ้าจะเข้าเลย)
            { const bbe = ((S.bossBad || {})[cfg.farmMap] || {}).end; if (bbe > Date.now() && !(S.bossHold > bbe)) S.bossHold = bbe; }   // ค่ายรอตามเวลาที่แมพนี้ถูกพัก แม้ตัวจับเวลารอจะหาย (เช่นรีเฟรชหน้า/หนีด้วยทางอื่น)
            let went = false; try { went = await bossRestStart(); } catch (er) { if (er && er.message === 'STOP') throw er; log('เริ่มบอท: ผิดพลาด ' + (er && er.message)); }
            if (!went) { log('เริ่มบอท: แมพฟาร์มถูกพักเพราะบอส (เหลือ ' + mmss(S.bossHold - Date.now()) + ' นาที) → รอในค่ายก่อน · กด "ปลด" ที่แมพที่ถูกพักถ้าอยากเข้าเลย'); S.status = '👑 หนีบอส · รอ'; ui(); try { await campCycle('หนีบอส'); } catch (er) { if (er && er.message === 'STOP') throw er; log('รอในค่าย: ผิดพลาด ' + (er && er.message)); } }
          } else {
            S.status = 'ไปแมพที่ตั้งไว้'; ui();
            if (await goFarm(cfg.farmMap)) { await ensureAuto(); } else log('ไปแมพที่ตั้งไว้ไม่สำเร็จ' + (cfg.walkMaps ? '' : ' (วาร์ปไม่ได้ และปิด "เดินไปเอง" ไว้)'));
          }
        } catch (e) { if (!(e && e.message === 'STOP')) log('ผิดพลาด: ' + (e && e.message)); } finally { S.busy = false; ui(); }
      }
    }
    if (a === 'camp') { if (S.busy) return; S.abort = false; S.busy = true; S.campStay = true; try { await campCycle('ทดสอบ'); } catch (e) { if (!(e && e.message === 'STOP')) log('ผิดพลาด: ' + (e && e.message)); } finally { S.busy = false; S.campStay = false; ui(); } }
  };
  // รับคลิกของแผงบอท/หน้าวางแผนที่ window ช่วงจับ (capture) ก่อนเกม · เกมมีตัวดักคลิกที่ document บางช่วงกินคลิกทิ้ง (เช่นหลังลากจอ) → ปุ่มบอทต้องกดซ้ำ
  window.addEventListener('click', e => {
    const t = e.target; if (!t || !t.closest) return;
    if (root.contains(t)) { e.stopImmediatePropagation(); onClick(e); }
    else if (PW && PW.contains(t)) { e.stopImmediatePropagation(); onPlanClick(e); }
    else if (MP && MP.contains(t)) { e.stopImmediatePropagation(); onMpClick(e); }
  }, true);
  root.addEventListener('pointerdown', e => {   // ปุ่มเริ่ม/หยุด: ตอบสนองทันทีที่กดลง ไม่ต้องรอคลิกครบจังหวะ (กันคลิกหายเวลาเกมหน่วง/แผงวาดใหม่)
    if (e.button !== 0 || !e.target.closest('[data-a="run"]')) return;
    e.preventDefault(); S.runPD = Date.now(); onClick({ type: 'pointerdown', target: e.target });
  });
  root.addEventListener('scroll', () => { const h = root.querySelector('[data-head]'); if (h) h.style.boxShadow = root.scrollTop > 4 ? '0 1px 0 #2c3354,0 4px 10px rgba(0,0,0,.4)' : ''; }, { passive: true });   // แถบหัวค้างบนสุด: มีเงาเมื่อเลื่อนลง
  let drag = null;
  // ผู้เล่นกด/คลิกในเกมเอง (เหตุการณ์จริง ไม่ใช่ที่บอทกด) → จำเวลาไว้ ให้การเดินอัตโนมัติยอมหยุดให้ ไม่แย่งควบคุม
  for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, e => { if (!e.isTrusted) return; const t = e.target; if ((t && t.closest && (root.contains(t) || (PW && PW.contains(t)) || (MP && MP.contains(t)))) || (ev === 'keydown' && /^(Shift|Control|Alt|Meta)$/.test(e.key))) return; S.userAct = Date.now(); }, true);
  for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'wheel']) root.addEventListener(ev, e => e.stopPropagation());   // ไม่ส่งการกดบนแผงบอทไปถึงเกม (กันเกมแย่งคลิก/เดินตามคลิก)
  root.addEventListener('mousedown', e => {
    S.pressing = true;
    if (!e.target.closest('[data-drag]') || e.target.closest('button')) return;
    S.moved = false; const r = root.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top }; e.preventDefault();
  });
  document.addEventListener('mousemove', e => {
    if (!drag) return;
    S.moved = true;
    const x = Math.max(0, Math.min(innerWidth - 60, e.clientX - drag.dx)), y = Math.max(0, Math.min(innerHeight - 40, e.clientY - drag.dy));
    root.style.left = x + 'px'; root.style.top = y + 'px'; try { posAll(); } catch (e) { }
  });
  document.addEventListener('mouseup', () => {
    setTimeout(() => { S.pressing = false; }, 50);
    if (!drag) return; drag = null;
    cfg.pos = { x: parseInt(root.style.left, 10) || 0, y: parseInt(root.style.top, 10) || 0 }; save();
  });
  for (const ev of ['keydown', 'keyup', 'keypress']) root.addEventListener(ev, e => { if (e.target.closest('input,select')) e.stopPropagation(); });   // พิมพ์ตัวเลขในแผงบอท ไม่ให้เกมเอาไปกดปุ่มลัด (1 = กินยา, M = แผนที่…)
  const onInput = e => {   // ตัวเลขมีผลทันทีขณะพิมพ์ (ไม่ต้องรอกด Enter/คลิกออก)
    if (e.target.dataset && e.target.dataset.scode) { S.scodeIn = e.target.value; return; }
    const k = e.target.dataset && e.target.dataset.k;
    if (k && e.target.tagName === 'INPUT' && e.target.value.trim() !== '') { const v = e.target.value, k2 = e.target.dataset.k2; S.inTm = S.inTm || {}; clearTimeout(S.inTm[k]);   // รอพิมพ์เสร็จ (0.8 วิ) ค่อยมีผล · ไม่ใช้ค่าครึ่งๆ กลางๆ ระหว่างพิมพ์
      S.inTm[k] = setTimeout(() => { cfg[k] = num(v); if (LIM[k]) cfg[k] = Math.max(LIM[k][0], Math.min(LIM[k][1], Math.round(+cfg[k] || 0))); if (k2) cfg[k2] = cfg[k]; save(); setTimeout(() => { if (S.running && !S.busy) tick(); }, 300); }, 800); }
  };
  root.addEventListener('input', onInput); sp.addEventListener('input', onInput);
  const LIM = { fullHpPct: [1, 100], fullSpPct: [1, 100], valSales: [0, 1e9], hotSales: [0, 1e9], lvMargin: [0, 30], minExp: [0, 100], hpPct: [1, 100], dangerN: [1, 99], dangerMin: [1, 999], bossLvOver: [0, 50], bossHuntLv: [0, 999], bossHuntMin: [0, 999], dodgeRange: [100, 1500] };   // ช่องที่มีขอบเขต
  for (const [g] of FLT_G) { LIM['fltR_' + g] = [0, 4]; LIM['fltS_' + g] = [0, 100]; }
  // กล่องคำอธิบายกลางของบอท: ทุกอย่างที่มี data-tip หรือ title="..." (แผงหลัก + แผงด้านข้าง) แสดงที่นี่ที่เดียว · ใต้ตัวที่ชี้ (ไม่มีที่ → ขึ้นบน) · ไม่ใช้ tooltip ของเบราว์เซอร์ที่ลอยทับตัวเลข
  const tipOver = e => { let t = e.target.closest && e.target.closest('[data-tip],[title]'); if (t && !t.dataset.tip && t.getAttribute('title')) { t.dataset.tip = t.getAttribute('title'); t.removeAttribute('title'); }
    if (!t || !t.dataset.tip) { TIP.style.display = 'none'; return; }
    const lines = t.dataset.tip.split('\n'); TIP.textContent = lines.length > 1 ? lines.map(x => '• ' + x).join('\n') : lines[0]; TIP.style.display = 'block'; const atRoot = t.dataset.tipat === 'root', r = (atRoot ? root : t).getBoundingClientRect(), w = TIP.offsetWidth, h = TIP.offsetHeight;   // tipat=root: ป๊อปอัปไปอยู่ใต้ทั้งแผงพับ ไม่ทับแถบสรุป
    TIP.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, atRoot ? r.left : r.left - w / 2)) + 'px'; TIP.style.top = (r.bottom + 6 + h > window.innerHeight ? Math.max(8, r.top - h - 6) : r.bottom + 6) + 'px'; };
  for (const el of [root, side, dside, lab, sp]) { el.addEventListener('mouseover', tipOver); el.addEventListener('mouseleave', () => { TIP.style.display = 'none'; }); }
  // แผงวาดใหม่ทุกวินาทีตอนบอททำงาน → title ใหม่โผล่หลังเมาส์วางอยู่แล้ว (ไม่เกิด mouseover) แล้วกล่องของเบราว์เซอร์ลอยทับ · แปลง title → data-tip ทันทีที่วาดเสร็จ (ก่อนเบราว์เซอร์เห็น) ที่เดียวครอบคลุมทุกแผง
  const tipConv = el => { try { for (const x of el.querySelectorAll('[title]')) { const v = x.getAttribute('title'); if (v) { if (!x.dataset.tip) x.dataset.tip = v; x.removeAttribute('title'); } } } catch (e) { } };
  for (const el of [root, side, dside, lab, sp]) { try { new MutationObserver(() => tipConv(el)).observe(el, { childList: true, subtree: true }); tipConv(el); } catch (e) { } }

  const onChange = e => {
    if (e.target.dataset.mp) { const v = num(e.target.value); const M = mkManual(); for (const mk of e.target.dataset.mp.split(',')) { if (v > 0) M[mk] = Math.round(v); else delete M[mk]; } save(); ui(); return; }   // ✎ ราคาตั้งเอง (ว่าง/0 = กลับไปใช้ราคาแนะนำ)
    const k = e.target.dataset.k, sz = e.target.dataset.s; if (k && S.inTm) clearTimeout(S.inTm[k]);
    if (sz === 'farmMap') { const m = (cfg.mapList || []).find(x => x.id === e.target.value); cfg.farmMap = e.target.value; cfg.farmName = m ? m.name : cfg.farmName; save(); S.autoPick = false; log('ตั้งแมพฟาร์ม = ' + (cfg.farmName || cfg.farmMap)); }
    else if (sz) { cfg[sz] = e.target.value; save(); if ((sz === 'bossMode' || sz === 'huntDie') && S.huntSkip && Object.keys(S.huntSkip).length) { S.huntSkip = {}; S.huntNoLog = null; log('⚔ เปลี่ยนตั้งค่าบอส → ล้างรายการ "ข้ามบอสตัวนี้" ให้ล่าใหม่ได้'); } }
    if (k) { cfg[k] = num(e.target.value); if (LIM[k]) cfg[k] = Math.max(LIM[k][0], Math.min(LIM[k][1], Math.round(+cfg[k] || 0))); if (e.target.dataset.k2) cfg[e.target.dataset.k2] = cfg[k]; save(); }
    if (e.target.blur) e.target.blur();
    setTimeout(ui, 250);   // ช้านิด: ถ้าผู้ใช้กำลังคลิกช่องถัดไป จะไม่ถูกวาดทับจนคลิกหลุด
    if (/^hot/.test(k || sz || '')) hotRefresh();
  };
  root.addEventListener('change', onChange); sp.addEventListener('change', onChange);
  root.addEventListener('focusout', () => setTimeout(ui, 150)); sp.addEventListener('focusout', () => setTimeout(ui, 150));
  window.__ncBot = { IPS, ipCheck, autoCfg, acApply, setEncode, setApply, setDecode, BOSS, DG, DGR, dgRingEnsure, PC, WD: wdState, stageWarp, logGet: () => S.log, logAdd: log, FAST, dbgOn: () => (DBGX = {}), dbgGet: () => DBGX, planCompare, leafPaths, selfTest, freeResetPass, planPhases, pickBar, planBuilds, pathLv, aoeCap, resetCheck, evalCtx: (...a) => DPS.evalCtx(...a), skBest, planRun, planPath, planScore, planMids, baseWeapons, skAuto, shopWin, buyPots, mkPass, mkPlan, sellMatsDirect, mktBuyPass, wearSetPass, ownLive, mktBuyOne, sellSeeds, matPut, matTake, bkkDay, pickAllMobs, sellKits, MS, measSum, DPS, elOf, myAtk, scanAllMaps, readVitals, mapSwitch, recMaps, fltVerdict, fltKeep, fltCount, travel, stReset, stSample, parseXp, cfg, S, tick, warp, campCycle, readState, here, doSell, doBrew, doRepair, readDur, autoEquip, keepPass, valScan, gearPlan, mktScan, huntCheck, applyLowPower };
  { const dT = setInterval(() => { if (!(window.NC && NC.MAPS && GM())) return; clearInterval(dT); const ml = cfg.mapList || [];   // รายชื่อแมพที่โหลดไว้ก่อนเวอร์ชันนี้ไม่มีชั้นดัน → เติมให้เองไม่ต้องกดโหลดใหม่
      if (cfg.mapListD !== 4) { const L = buildMapList(); if (L) { cfg.mapList = L; cfg.mapListD = 4; save(); log('อัปเดตรายชื่อแมพจากข้อมูลเกม: ' + L.length + ' แมพ (ชั้นดัน/เหมือง ' + L.filter(x => x.d).length + ' ชั้น)'); ui(); }
        else if (ml.length && cfg.mapListD !== 2) { cfg.mapList = withDungeons(ml); cfg.mapListD = 2; save(); ui(); } } }, 2000); setTimeout(() => clearInterval(dT), 120000); }
  if (cfg.lowPower) { const lpT = setInterval(() => { if (window.NC && NC.MENU_SETTINGS) { clearInterval(lpT); try { applyLowPower(true); } catch (e) {} } }, 1000); setTimeout(() => clearInterval(lpT), 60000); }   // เปิดค้างไว้จากครั้งก่อน → ตั้งค่าภาพต่ำทันทีที่เข้าเกม
  ui(); setInterval(ui, 3000);
  { PF.boot = performance.now() - PF.t0;
    const pfReport = tag => { try { const nv = (performance.getEntriesByType('navigation') || [])[0] || {}, r0 = x => Math.round(x || 0), top = Object.entries(PF.lab).filter(([, r]) => r.sum >= 30 || r.over).sort((a, b) => b[1].sum - a[1].sum).slice(0, 5).map(([k, r]) => k + ' ×' + r.n + ' รวม ' + r0(r.sum) + 'ms (ช้าสุด ' + r0(r.max) + (r.over ? ' · เกิน50ms ' + r.over + ' ครั้ง' : '') + ')');
        log('🐢 ความหน่วง ' + tag + ': หน้าโหลด DOM ' + r0(nv.domContentLoadedEventEnd) + 'ms · โหลดครบ ' + r0(nv.loadEventEnd) + 'ms · บอทเริ่มที่ ' + r0(PF.t0) + 'ms · บอทตั้งตัว ' + r0(PF.boot) + 'ms · งานหน่วง(>50ms)ทั้งหน้า ' + PF.ltN + ' งาน รวม ' + r0(PF.ltSum) + 'ms ใหญ่สุด ' + r0(PF.ltMax) + 'ms · งานของบอท: ' + (top.length ? top.join(' | ') : 'ไม่มีตัวหนัก') + (() => { try { const m = performance.memory, ls = Object.keys(localStorage).reduce((t, k) => t + k.length + (localStorage.getItem(k) || '').length, 0); return ' · หน่วยความจำ JS ' + (m ? Math.round(m.usedJSHeapSize / 1048576) + 'MB' : '?') + ' · โหนดหน้าเว็บ ' + document.getElementsByTagName('*').length.toLocaleString() + ' · localStorage ' + Math.round(ls / 1024) + 'KB'; } catch (e) { return ''; } })()); } catch (e) { } };
    setTimeout(() => pfReport('ที่ 20 วิ'), 20000); setTimeout(() => pfReport('ที่ 3 นาที'), 180000);
    let pfN = 0; setInterval(() => { pfN++; if (pfN <= 16) pfReport('เปิดมา ' + (pfN * 30 >= 60 ? (pfN * 30 / 60) + ' ชม.' : '30 นาที')); }, 30 * 60000); }   // v1.48.168: ทุก 30 นาที (สูงสุด 8 ชม.) · ดูว่าหน้าบวม/งานหนักขึ้นเมื่อเปิดนาน
  // v1.48.145: เริ่มบอทต่อเองหลังเกมรีโหลด · ตอนบอทรัน จดเวลาไว้ทุก 5 วิ · หยุดบอท/บอทหยุดเอง = ลบ · โหลดหน้าใหม่แล้วมีบันทึกอายุไม่เกิน resumeMin นาที → รอเข้าตัวละครเดิม แล้วกดเริ่มให้
  { let RS0 = null; try { RS0 = JSON.parse(localStorage.getItem(RS_KEY) || 'null'); } catch (e) { }
    const mins = cfg.resumeOn === false ? 0 : 10, wmin = +cfg.resumeWaitMin, nowT = Date.now(), waiting = !!(RS0 && RS0.w0), W0 = waiting ? RS0.w0 : nowT;   // waiting = โหลดหน้าซ้ำเพราะเข้าเกมไม่ได้ (นับเพดานจากครั้งแรกที่รอ)
    S.resumeDone = !(RS0 && RS0.t && mins > 0 && (waiting ? (wmin > 0 && nowT - RS0.w0 < wmin * 60000) : nowT - RS0.t < mins * 60000));
    setInterval(() => { try { if (S.running) resumeMark(); else if (S.resumeDone) localStorage.removeItem(RS_KEY); else localStorage.setItem(RS_KEY, JSON.stringify({ t: Date.now(), ck: RS0.ck, w0: W0 })); } catch (e) { } }, 5000);
    window.addEventListener('pagehide', () => { try { if (!S.running && S.resumeDone) localStorage.removeItem(RS_KEY); } catch (e) { } });
    if (!S.resumeDone) { const t0 = Date.now(); log('▶ เกมเพิ่งรีโหลดตอนบอทรันอยู่ → รอเข้าตัวละครเดิมแล้วเริ่มบอทต่อให้เอง' + (waiting ? ' (รอมาแล้ว ' + Math.round((nowT - W0) / 60000) + ' นาที)' : ''));
      const iv = setInterval(() => { try {
        if (S.running) { clearInterval(iv); S.resumeDone = true; return; }
        if (Date.now() - W0 > (wmin > 0 ? wmin : 4) * 60000) { clearInterval(iv); S.resumeDone = true; log('▶ เริ่มต่อเอง: รอเข้าเกมนานเกินเวลาที่ตั้ง → ยกเลิก (กดเริ่มเอง)'); return; }
        const ck = charKey(), st = readState();
        if (!(GM() && GM().player && st && st.w != null)) { S.resumeOk = 0;
          if (wmin > 0 && Date.now() - t0 > (S.rsReloadMs || 300000)) { clearInterval(iv); log('▶ เข้าเกมไม่ได้เกิน 5 นาที → รีเฟรชหน้าเกมเอง (รอมาแล้ว ' + Math.round((Date.now() - W0) / 60000) + ' นาที จากสูงสุด ' + wmin + ')');
            try { localStorage.setItem(RS_KEY, JSON.stringify({ t: Date.now(), ck: RS0.ck, w0: W0 })); } catch (e) { } (S.rsReloadFn || (() => location.reload()))(); }
          return; }
        if (RS0.ck && ck && RS0.ck !== ck) { clearInterval(iv); S.resumeDone = true; log('▶ เริ่มต่อเอง: เข้าตัวละครคนละตัวกับตอนก่อนรีโหลด → ไม่เริ่มให้'); return; }
        if (!S.resumeOk) S.resumeOk = Date.now(); if (Date.now() - S.resumeOk < 5000 || S.busy || updBtn()) return;   // เข้าเกมนิ่งๆ 5 วิก่อน · ถ้าหน้าต่างอัปเดตยังค้างไม่เริ่ม
        clearInterval(iv); S.resumeDone = true; log('▶ เข้าเกมแล้ว → เริ่มบอทต่อ (บอทรันอยู่ก่อนเกมรีโหลด)');
        const fake = document.createElement('button'); fake.setAttribute('data-a', 'run'); onClick({ type: 'click', target: fake });
      } catch (e) { } }, 1000); } }
  // v1.48.153: อยู่หน้าเลือกตัวละคร (บอทรันอยู่/รอเริ่มต่อหลังรีเฟรช) → กดปุ่ม "เข้าเล่น" ให้ เฉพาะเมื่อตัวละครที่เลือกค้างอยู่ (ชื่อในแผงขวา) ตรงกับตัวที่บอทจำไว้ · ไม่ล็อกอิน/ไม่พิมพ์อะไร · ลองซ้ำห่าง 15 วิ สูงสุด 6 ครั้งต่อการโหลดหน้า · ปิดด้วย cfg.autoEnter = false
  setInterval(() => { try {
    if (!S.enterForce && (cfg.autoEnter === false || !(S.running || S.resumeDone === false))) return;
    const lb = S.enterForce ? lobbyRaw() : inLobby(), os = (() => { try { return NC.Online.getState() || {}; } catch (e) { return {}; } })();   // กดเริ่มเองที่หน้าเลือกตัว (enterForce) → ไม่รอ 20 วิ
    if (!lb) { S._lobbyLog = 0; if (os.matchId) S.enterN = 0; }   // เข้าเกมจริง (มี matchId) → เริ่มนับครั้งกดเข้าเล่นใหม่
    const st = readState(); if (!lb && GM() && GM().player && st && st.w != null) { S.enterForce = false; return; }   // เข้าเกมแล้ว
    if (lb && !S._lobbyLog) { S._lobbyLog = Date.now(); log('🚪 อยู่หน้าเลือกตัวละคร (เกมหลุด/ถูกเตะ · สถานะเกม ' + (os.status || '-') + ')' + (S.running ? ' → รอกดเข้าเล่นให้' : '')); }
    if (Date.now() - (S.enterTry || 0) < 15000 || (S.enterN || 0) >= 6) return;
    const nm = (cfg.charName || '').trim(); if (!nm && !S.enterForce) return;   // enterForce = ผู้ใช้กด "เริ่มบอท" เองที่หน้าเลือกตัวละคร → กดเข้าเล่นตัวที่เลือกอยู่ (ไม่เช็กชื่อ)
    const vis = e => e && e.getClientRects().length;
    let b = btn(document, /^เข้าเล่น$/); if (b && !vis(b)) b = null;
    if (!b) { const el = [...document.querySelectorAll('div,span,a')].find(x => !x.children.length && (x.textContent || '').trim() === 'เข้าเล่น' && vis(x)); if (el) b = el.closest('button,[role=button],a') || el; }
    if (!b) return;
    const sel = [...document.querySelectorAll('div,span,b,h1,h2,h3')].find(x => !x.children.length && (x.textContent || '').trim() === nm && vis(x) && x.getBoundingClientRect().left > innerWidth * 0.55 && !x.closest('#ncbot,#ncbot-side'));   // ชื่อตัวละครที่เลือกอยู่ (แผงด้านขวา)
    if (!sel && !S.enterForce) { if (!S.enterSkipLog || Date.now() - S.enterSkipLog > 120000) { S.enterSkipLog = Date.now(); log('🎮 หน้าเลือกตัวละคร: ตัวที่เลือกค้างอยู่ไม่ใช่ ' + nm + ' → ไม่กดเข้าเล่นให้ (เลือกตัวเองแล้วกดเข้าเล่น)'); } return; }
    S.enterTry = Date.now(); S.enterN = (S.enterN || 0) + 1; log('🎮 หน้าเลือกตัวละคร: กดเข้าเล่น (' + (nm || 'ตัวที่เลือกอยู่') + ') ครั้งที่ ' + S.enterN + (S.enterForce ? ' · ตามที่กดเริ่มบอท' : '')); fire(b);
  } catch (e) { } }, 2000);
  // v1.48.154: ตรวจบอทเวอร์ชันใหม่ในโฟลเดอร์ (ผ่าน bridge.js ↔ bg.js) → ขึ้นแจ้งที่แดชบอร์ด · เปิด autoBotUpdate = กลับค่ายก่อนแล้วโหลดส่วนขยายใหม่+รีเฟรชหน้า (บอทเริ่มต่อเองด้วยระบบเริ่มต่อ)
  const verCmp = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 4; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
  const bridgePost = d => { try { window.postMessage(Object.assign({ src: 'ncb-bot' }, d), location.origin); } catch (e) { } };
  const botReload = () => {   // กัน reload วน: ลองไปแล้ว 2 ครั้งใน 10 นาทีแต่เวอร์ชันที่โหลดอยู่ยังเดิม → หยุด
    let h = []; try { h = JSON.parse(localStorage.getItem('ncbot_updtry') || '[]').filter(x => x && x.v === BOT_VER && Date.now() - x.t < 600000); } catch (e) { }
    if (h.length >= 2) { S.botUpdTry = Date.now() + 3600000; S.botUpdWant = false; log('⛔ อัปเดตบอท: รีเฟรชไปแล้ว 2 ครั้งแต่เวอร์ชันยังเป็น v' + BOT_VER + ' → หยุดลอง (ไป reload ส่วนขยายที่หน้าส่วนขยายของเบราว์เซอร์เอง)'); return false; }
    h.push({ t: Date.now(), v: BOT_VER }); try { localStorage.setItem('ncbot_updtry', JSON.stringify(h)); } catch (e) { }
    if (S.running) resumeMark(); log('🆕 อัปเดตบอท v' + BOT_VER + ' → v' + S.newVer + ' · โหลดส่วนขยายใหม่และรีเฟรชหน้าเกม'); bridgePost({ t: 'reload' }); return true; };
  window.addEventListener('message', e => { try { const d = e.data; if (e.source !== window || !d || d.src !== 'ncb-bridge') return;
    if (d.t === 'hello') { S.bridge = true; S.verAsk = Date.now(); bridgePost({ t: 'ver' }); return; }
    if (d.t === 'ip') { if (IPS.wait) IPS.wait(d.ip); return; }
    if (d.t !== 'ver') return; S.bridge = true;
    const nv = verCmp(d.disk, d.loaded) > 0 ? String(d.disk) : '';
    if (nv !== (S.newVer || '')) { S.newVer = nv; if (nv) log('🆕 มีบอทเวอร์ชันใหม่ในโฟลเดอร์ v' + nv + ' (ที่โหลดอยู่ v' + d.loaded + ')'); try { ui(); } catch (x) { } }
    if (nv && cfg.autoBotUpdate && !S.running && !S.busy && S.resumeDone !== false && Date.now() - (S.botUpdTry || 0) > 120000) { S.botUpdTry = Date.now(); botReload(); }   // ไม่ได้รันอยู่ → รีเฟรชได้เลย
  } catch (x) { } });
  setInterval(() => { if (Date.now() - (S.verAsk || 0) >= (S.verMs || 60000)) { S.verAsk = Date.now(); bridgePost({ t: 'ver' }); } }, 1000);
  // v1.48.147: เฝ้าระหว่างรัน — บอทรันอยู่แต่อ่านค่าตัวละครไม่ได้ต่อเนื่อง 3 นาที (เกมหลุด/ปิดปรับปรุง/ค้าง · ไม่นับตอนหน้าจอ "ตาย") → รีเฟรชหน้าเอง แล้วให้ระบบเริ่มต่อด้านบนรอเข้าเกม (ต้องเปิด resumeOn และ resumeWaitMin > 0)
  setInterval(() => { try {
    if (!S.running || cfg.resumeOn === false || !(+cfg.resumeWaitMin > 0)) { S.lostSince = 0; return; }
    const st = readState(); if ((GM() && GM().player && st && st.w != null) || (st && st.dead)) { S.lostSince = 0; return; }
    if (!S.lostSince) S.lostSince = Date.now();
    if (Date.now() - S.lostSince > (S.lostMs || 180000)) {
      S.lostSince = 0; log('⚠ อ่านค่าตัวละครไม่ได้เกิน 3 นาทีทั้งที่บอทรันอยู่ (เกมหลุด/ปิดปรับปรุง?) → รีเฟรชหน้าเกมเอง แล้วเริ่มบอทต่อเมื่อเข้าเกมได้');
      try { localStorage.setItem(RS_KEY, JSON.stringify({ t: Date.now(), ck: charKey(), w0: Date.now() })); } catch (e) { }
      (S.rsReloadFn || (() => location.reload()))(); }
  } catch (e) { } }, 3000);
  setInterval(() => { const e = S.running && S.runAt && document.querySelector('#ncbot [data-f="runT"]'); if (e) e.textContent = '· ' + hms(Date.now() - S.runAt); }, 1000);
})();

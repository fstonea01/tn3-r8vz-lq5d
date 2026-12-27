// NightCamp Bot · สะพานระหว่างบอท (ในหน้าเกม) กับตัวทำงานเบื้องหลัง · บอทอยู่ในโลกเดียวกับหน้าเกมเรียก chrome.* ไม่ได้ จึงส่งข้อความผ่านตัวนี้
(() => {
  const post = d => window.postMessage(Object.assign({ src: 'ncb-bridge' }, d), location.origin);
  const alive = () => { try { return !!chrome.runtime.id && !!chrome.runtime.getManifest(); } catch (e) { return false; } };
  window.addEventListener('message', e => {
    if (e.source !== window || !e.data || e.data.src !== 'ncb-bot') return;
    try {
      if (e.data.t === 'ver') chrome.runtime.sendMessage({ t: 'ncb-ver' }, r => { if (chrome.runtime.lastError) return; if (r && r.loaded) post({ t: 'ver', loaded: r.loaded, disk: r.disk }); });
      else if (e.data.t === 'ip') chrome.runtime.sendMessage({ t: 'ncb-ip' }, r => { if (chrome.runtime.lastError) return post({ t: 'ip', err: 1 }); post({ t: 'ip', ip: (r && r.ip) || '', err: (r && r.err) || '' }); });
      else if (e.data.t === 'reload') {
        chrome.runtime.sendMessage({ t: 'ncb-reload' }, () => { void chrome.runtime.lastError; });
        const t0 = Date.now(), iv = setInterval(() => {   // รอจนส่วนขยายโหลดใหม่ (ตัวนี้ถูกตัดขาด) แล้วเว้นอีกนิดค่อยรีเฟรชหน้า ให้บอทตัวใหม่เข้าหน้าใหม่
          if (!alive() || Date.now() - t0 > 12000) { clearInterval(iv); setTimeout(() => location.reload(), 1500); } }, 200);
      }
    } catch (err) { }
  });
  post({ t: 'hello' });
})();

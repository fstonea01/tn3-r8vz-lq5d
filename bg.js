// NightCamp Bot · ตัวทำงานเบื้องหลัง: อ่านเวอร์ชันของไฟล์ในโฟลเดอร์ (manifest.json บนดิสก์) เทียบกับเวอร์ชันที่โหลดอยู่ · สั่งโหลดส่วนขยายใหม่เมื่อบอทขอ
chrome.runtime.onMessage.addListener((m, s, send) => {
  if (!m) return;
  if (m.t === 'ncb-ver') {
    fetch(chrome.runtime.getURL('manifest.json'), { cache: 'no-store' }).then(r => r.json())
      .then(j => send({ loaded: chrome.runtime.getManifest().version, disk: j.version }))
      .catch(e => send({ err: String(e) }));
    return true;
  }
  if (m.t === 'ncb-reload') { send({ ok: 1 }); setTimeout(() => chrome.runtime.reload(), 300); }
});

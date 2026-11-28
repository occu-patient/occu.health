/**
 * occu.health 健康生活地圖｜瀏覽人次與線上人數計數器（Google Apps Script）
 * © 2026 Gwen（occu.patient）All rights reserved.
 *
 * 部署方式：見 README「五、真實瀏覽人次：Google Apps Script」
 * - 瀏覽人次：每個使用者分頁工作階段計 1 次
 * - 線上人數：最近 3 分鐘內有回報的使用者數
 * - 只接收網站隨機產生的工作階段代碼，不含任何個人資料
 */

var ONLINE_WINDOW_MS = 3 * 60 * 1000;   // 幾分鐘內有活動算「線上」
var MAX_ONLINE_KEYS = 400;              // 線上名單上限（避免超過儲存空間限制）

function doGet(e) {
  var p = (e && e.parameter) || {};
  var action = p.action || 'get';
  var sid = String(p.sid || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  var props = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  var locked = lock.tryLock(5000);

  var views = Number(props.getProperty('views') || 0);
  var online = {};
  try { online = JSON.parse(props.getProperty('online') || '{}'); } catch (err) { online = {}; }
  var now = Date.now();

  if (locked) {
    if (action === 'hit') views += 1;
    if (sid && (action === 'hit' || action === 'ping')) online[sid] = now;
    var keys = Object.keys(online);
    for (var i = 0; i < keys.length; i++) {
      if (now - online[keys[i]] > ONLINE_WINDOW_MS) delete online[keys[i]];
    }
    keys = Object.keys(online);
    if (keys.length > MAX_ONLINE_KEYS) {
      keys.sort(function (a, b) { return online[a] - online[b]; });
      for (var j = 0; j < keys.length - MAX_ONLINE_KEYS; j++) delete online[keys[j]];
    }
    props.setProperties({ views: String(views), online: JSON.stringify(online) });
    lock.releaseLock();
  }

  var body = JSON.stringify({ views: views, online: Object.keys(online).length });
  // 網站以 JSONP（callback）方式讀取，避免瀏覽器跨網域限制；名稱只允許英數字與底線
  var cb = String(p.callback || '');
  if (/^[A-Za-z_$][A-Za-z0-9_$]{0,63}$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + body + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

/** 選用：在編輯器執行一次，可設定瀏覽人次起始值（例如 0）。 */
function resetViews() {
  PropertiesService.getScriptProperties().setProperties({ views: '0', online: '{}' });
}

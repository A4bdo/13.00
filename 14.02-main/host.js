var match = navigator.userAgent.match(/PlayStation 4[\/ ]([0-9]+\.[0-9]+)/);
var supported = !!match && match[1] === '14.02';
var runningPage = /exploit\.html$/.test(location.pathname);
var payload = './includes/payloads/HEN/goldhen_v2.4b18.14.bin';
function isPayloadElf() { return false; }
function jailbreakSuccess() {
 document.body.classList.remove('fail'); document.body.classList.add('done');
 document.getElementById('state').textContent = 'İşlem tamamlandı. Sol üstte GoldHEN bildirimini gördükten sonra tarayıcıdan çıkabilirsiniz.';
 sessionStorage.removeItem('payload_path');
}
function fail(text) { document.body.classList.add('fail'); document.getElementById('state').textContent = text; }
if (runningPage) {
 var armed = sessionStorage.getItem('black1402-armed') === 'yes';
 sessionStorage.removeItem('black1402-armed');
 if (!supported || !armed || location.search) { location.replace('index.html'); }
 else {
  sessionStorage.setItem('payload_path', payload);
  window.addEventListener('error', function(){fail('İşlem sırasında hata oluştu. Cihazı yeniden başlatıp tekrar deneyiniz.');});
  window.addEventListener('unhandledrejection', function(){fail('İşlem sırasında hata oluştu. Cihazı yeniden başlatıp tekrar deneyiniz.');});
  var script = document.createElement('script'); script.type = 'module'; script.src = './src/slopkit-afterglow/jb.js';
  script.onerror = function(){fail('Gerekli dosyalar yüklenemedi. Bağlantıyı kontrol ediniz.');};
  document.body.appendChild(script);
 }
} else {
 var start = document.getElementById('start');
 document.getElementById('device').textContent = supported ? 'PS4 14.02 algılandı. Başlatmak için X tuşuna basınız.' : 'Bu sayfa yalnızca PS4 14.02 içindir.';
 start.disabled = !supported;
 start.onclick = function(){ if(!supported)return; start.disabled=true; sessionStorage.setItem('black1402-armed','yes'); location.href='exploit.html'; };
 if(supported)start.focus();
 var cacheStatusEl = document.getElementById('cache-status');
 var cache = window.applicationCache;
 if(!cache)cacheStatusEl.textContent='Bu tarayıcı çevrimdışı önbelleği desteklemiyor.';
 else {
  function ready(){cacheStatusEl.textContent='Önbellek hazır. Sayfa çevrimdışı kullanılabilir.';}
  cache.addEventListener('checking',function(){cacheStatusEl.textContent='Önbellek kontrol ediliyor…';});
  cache.addEventListener('downloading',function(){cacheStatusEl.textContent='Çevrimdışı kullanım için dosyalar kaydediliyor…';});
  cache.addEventListener('progress',function(e){if(e.total)cacheStatusEl.textContent='Önbelleğe alınıyor: %'+Math.round(e.loaded/e.total*100);});
  cache.addEventListener('cached',ready);cache.addEventListener('noupdate',ready);
  cache.addEventListener('updateready',function(){try{cache.swapCache();}catch(e){}location.reload();});
  cache.addEventListener('error',function(){cacheStatusEl.textContent='Önbellek güncellenemedi. Çevrimdışı kullanım hazır olmayabilir.';});
  if(cache.status===1)ready();
 }
}

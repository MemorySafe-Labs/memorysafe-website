(function () {
  var me = document.currentScript, id = me && me.getAttribute('data-gtm');
  var box = document.getElementById('ms-consent'), reset = document.getElementById('ms-consent-reset');
  if (!id || !box) return;
  var NAME = 'ms_consent', loaded = false;
  function read() {
    var m = document.cookie.match(/(?:^|; )ms_consent=(granted|denied)(?:;|$)/);
    return m ? m[1] : '';
  }
  function write(value) {
    document.cookie = NAME + '=' + value + '; Max-Age=15552000; Path=/; SameSite=Lax' +
      (location.protocol === 'https:' ? '; Secure' : '');
  }
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }
  function forgetPartners() {
    var parts = location.hostname.split('.'), domains = [''];
    for (var i = 0; i < parts.length - 1; i++) domains.push('; Domain=.' + parts.slice(i).join('.'));
    document.cookie.split('; ').forEach(function (pair) {
      var name = pair.split('=')[0];
      if (!name || name === NAME) return;
      domains.forEach(function (d) { document.cookie = name + '=; Max-Age=0; Path=/' + d; });
    });
  }
  var choice = read();
  if (choice === 'granted') load();
  else if (!choice) box.hidden = false;
  reset.hidden = !choice;
  document.addEventListener('click', function (event) {
    var target = event.target.closest ? event.target.closest('[data-consent]') : null;
    if (!target) return;
    var value = target.getAttribute('data-consent');
    if (value === 'reset') { box.hidden = false; reset.hidden = true; return; }
    var before = read();
    write(value);
    box.hidden = true;
    reset.hidden = false;
    if (value === 'granted') load();
    else if (before === 'granted') { forgetPartners(); location.reload(); }
  });
})();

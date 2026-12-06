/* New Year 2027 edition: snowfall, garland, festive ribbon.
   Active from Dec 1 (release of 1.4.0) to Jan 15 only; add ?ny=1 to the URL to preview at any time, ?ny=0 to switch off. */
(function () {
  var q = location.search;
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  var season = (m === 11 && day >= 1) || (m === 0 && day <= 15);
  if (/[?&]ny=0/.test(q) || !(season || /[?&]ny=1/.test(q))) return;

  document.documentElement.classList.add('ny');

  var TEXT = {
    ru: '<b>С Новым 2027 годом!</b> Зимнее обновление: новая тема «Зима» со снегом',
    uk: '<b>З Новим 2027 роком!</b> Зимове оновлення: нова тема «Зима» зі снігом',
    en: '<b>Happy New Year 2027!</b> Winter update: new “Winter” theme with snowfall'
  };

  function lang() {
    var on = document.querySelector('#lang .on');
    return (on && on.getAttribute('data-lang')) || document.documentElement.lang || 'ru';
  }

  function ribbon() {
    var pitch = document.querySelector('.pitch');
    if (!pitch) return;
    var r = document.createElement('div');
    r.className = 'ny-ribbon';
    r.innerHTML = '<span class="ny-tree">🎄</span><span class="ny-t"></span>';
    pitch.insertBefore(r, pitch.firstChild);
    var set = function () { r.querySelector('.ny-t').innerHTML = TEXT[lang()] || TEXT.ru; };
    set();
    var sw = document.getElementById('lang');
    if (sw) sw.addEventListener('click', function () { setTimeout(set, 0); });
  }

  function garland() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    var g = document.createElement('div');
    g.className = 'ny-garland';
    var n = Math.max(8, Math.round(window.innerWidth / 70)), html = '';
    html += '<svg preserveAspectRatio="none" viewBox="0 0 100 22"><path d="M0 4 ' ;
    for (var k = 0; k < n; k++) { var x = (k + .5) * 100 / n; html += 'Q' + (x) + ' 14 ' + ((k + 1) * 100 / n) + ' 4 '; }
    html += '" fill="none" stroke="rgba(30,60,40,.9)" stroke-width=".6"/></svg>';
    for (var i = 0; i < n; i++) html += '<i style="left:calc(' + ((i + .5) * 100 / n) + '% - 4px)"></i>';
    g.innerHTML = html;
    nav.appendChild(g);
  }

  function snow() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'); c.id = 'nySnow'; document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), flakes = [];
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var N = Math.min(140, Math.round(W * H / 14000));
    for (var i = 0; i < N; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6,
      s: .3 + Math.random() * .9, d: Math.random() * 6.28, a: .35 + Math.random() * .55 });
    var last = performance.now();
    (function tick(now) {
      var dt = Math.min(50, now - last) / 16.7; last = now;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s * dt * (1 + f.r * .25); f.d += .01 * dt; f.x += Math.sin(f.d) * .35 * dt;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.globalAlpha = f.a; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fillStyle = '#fff'; x.fill();
      }
      if (!document.hidden) requestAnimationFrame(tick); else document.addEventListener('visibilitychange', function v() {
        if (!document.hidden) { document.removeEventListener('visibilitychange', v); last = performance.now(); requestAnimationFrame(tick); } });
    })(last);
  }

  function hats() {
    var imgs = document.querySelectorAll('img[src$="icon.png"]');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.parentNode.classList && im.parentNode.classList.contains('ny-hat')) continue;
      var s = document.createElement('span'); s.className = 'ny-hat';
      im.parentNode.insertBefore(s, im); s.appendChild(im);
    }
    // all three hero screenshots show the app header with the logo in the same place
    var win = document.getElementById('heroWin');
    if (win) {
      var h = document.createElement('span'); h.className = 'ny-shot-hat';
      win.appendChild(h); win.classList.add('ny-first');
    }
  }

  function go() { hats(); ribbon(); garland(); snow(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

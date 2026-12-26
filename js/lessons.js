/* Slide lessons: the Learn step of a stop. Slides come from NF.lessons[stop id].
   A researched state's own Laws stop has no hand-written slides, so its lesson is built from its cards.
   Progress lives in nf.lessons as { id: { at, done } }. Quick checks never touch readiness.
   Big-screen mode is for a room: larger type, a question to ask, answers on a button, nothing saved. */
var Lessons = (function () {
  var keyFn = null;
  function onKey(e) { if (keyFn) keyFn(e); }
  function stop() { keyFn = null; document.removeEventListener('keydown', onKey); document.body.classList.remove('is-big'); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} }

  function shows(s) { return !s.state || (s.state === '!va' ? !isVA() : s.state === (curState() || 'va')); }
  function fromCards(m) {
    var out = [];
    m.cards.forEach(function (c, i) {
      out.push({ h: c.h, p: c.b, check: c.check });
      var q = (NF.cardQuiz[m.id] || [])[i];
      if (q && i % 2 === 1) out.push({ q: q[0], a: q[1][q[2]], no: q[1].map(function (x, n) { return [x, (q[3] || [])[n] || '']; }).filter(function (x, n) { return n !== q[2]; }), why: c.b });
    });
    if (m.truck) out.push({ h: 'On your truck', p: m.truck });
    return out;
  }
  function slidesFor(id) {
    var m = modById(id); if (!m) return null;
    var own = (NF.lessons || {})[id];
    if (!own && !(m.exam === 'core' && /^laws-/.test(id))) return null;
    var body = (own || fromCards(m)).filter(shows);
    return [{ title: true }].concat(body, [{ recap: true }]);
  }
  function has(id) { return !!slidesFor(id); }
  function get(id) { return Store.get('lessons', {})[id] || { at: 0, done: null }; }
  function save(id, patch) { var all = Store.get('lessons', {}), s = all[id] || { at: 0, done: null }; Object.keys(patch).forEach(function (k) { s[k] = patch[k]; }); all[id] = s; Store.set('lessons', all); }
  function done(id) { return !!get(id).done; }
  function total() { return NF.modules.filter(function (m) { return forState(m) && has(m.id); }).length; }
  function doneCount() { return NF.modules.filter(function (m) { return forState(m) && has(m.id) && done(m.id); }).length; }

  function visual(s) {
    if (s.pic && LessonPics[s.pic]) return '<div class="ls__pic">' + LessonPics[s.pic]() + '</div>';
    if (s.img) return '<figure class="ls__img"><img src="' + s.img[0] + '" alt="' + esc(s.img[1]) + '"><figcaption>' + esc(s.img[1]) + '</figcaption></figure>';
    if (s.big) return '<p class="ls__big"><b>' + esc(s.big[0]) + '</b>' + (s.big[1] ? '<span>' + esc(s.big[1]) + '</span>' : '') + '</p>';
    if (s.vs) return '<div class="ls__vs">' + s.vs.map(function (v) { return '<div><b>' + esc(v[0]) + '</b><p>' + esc(v[1]) + '</p></div>'; }).join('') + '</div>';
    if (s.steps) return '<ol class="ls__steps">' + s.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    if (s.time) return '<ol class="ls__time">' + s.time.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ol>';
    if (s.tbl) return '<table class="ls__tbl"><tbody>' + s.tbl.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
    if (s.l) return '<ul class="ls__list">' + s.l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    return '';
  }

  function view_(el, exam, id, mode) {
    stop();
    var m = modById(id), S = m && forState(m) && slidesFor(id); if (!S) return go('stop/' + exam + '/' + id + '/inspect', true);
    var big = mode === 'big', base = '#learn/' + m.exam + '/' + id, began = Date.now(), answered = {}, choices = {};
    STUDY_TAB = m.exam;
    var i = big || done(id) ? 0 : Math.min(get(id).at || 0, S.length - 1);
    if (big) { document.body.classList.add('in-game', 'is-big'); try { var fs = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (fs && fs.catch) fs.catch(function () {}); } catch (e) {} }
    else Store.set('last', id);

    el.innerHTML = (big ? '' : backLink('#study/' + m.exam, 'All stops') + phaseTabs(m, 'learn')) +
      '<section class="ls" aria-label="Slides: ' + esc(m.title) + '"><div class="ls__top"><span class="ls__name">' + esc(m.title) + '</span><span class="ls__count" id="lsCount"></span>' +
      '<a class="ls__mode" href="' + base + (big ? '' : '/big') + '" data-force="1">' + (big ? 'Exit big screen' : 'Big screen') + '</a></div>' +
      '<div class="ls__bar" aria-hidden="true"><span id="lsBar"></span></div><div class="ls__slide" id="lsSlide" tabindex="-1"></div>' +
      '<div class="pair ls__nav"><button class="btn" id="lsPrev" type="button">Back</button><button class="btn btn--go" id="lsNext" type="button">Next</button></div></section>';
    var box = $('#lsSlide', el);

    function check(s) {
      /* Shuffled once per visit, so going back shows the same order. */
      var c = choices[i] || (choices[i] = shuffle([[s.a, null]].concat(s.no)));
      box.innerHTML = '<p class="ls__kind">Quick check</p><h2 class="ls__h ls__q">' + esc(s.q) + '</h2><ul class="choices">' + c.map(function (x, n) {
        return '<li><button class="choice" type="button" data-n="' + n + '"><span class="choice__k">' + 'ABCD'[n] + '</span><span>' + esc(x[0]) + '</span>' + icon('check') + '</button></li>';
      }).join('') + '</ul>' + (big ? '<button class="btn mt3" id="lsShow" type="button">Show the answer</button>' : '') + '<div id="lsFb" aria-live="polite"></div>';
      function reveal(n) {
        answered[i] = n;
        $$('.choice', box).forEach(function (b, k) {
          b.disabled = true;
          if (c[k][0] === s.a) b.classList.add('is-right');
          else if (k === n) { b.classList.add('is-miss'); $('use', b).setAttribute('href', '#i-x'); }
          else b.classList.add('is-dim');
        });
        var right = n < 0 || c[n][0] === s.a, sh = $('#lsShow', box); if (sh) sh.remove();
        $('#lsFb', box).innerHTML = '<div class="verdict ' + (right ? 'verdict--right' : 'verdict--miss') + ' mt3">' + icon(right ? 'check' : 'x') + '<span><b>' + (n < 0 ? 'Answer:' : right ? 'Right.' : 'Not quite.') + '</b> ' + (right ? '' : esc(c[n][1]) + ' ') + esc(s.why) + '</span></div>';
        $('#lsNext', el).disabled = false;
      }
      box.querySelector('.choices').addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('.choice') : null; if (b && !b.disabled) { reveal(+b.getAttribute('data-n')); if (!big) $('#lsNext', el).focus({ preventScroll: true }); } });
      if (big) $('#lsShow', box).addEventListener('click', function () { reveal(-1); });
      if (answered[i] !== undefined) reveal(answered[i]); else if (!big) $('#lsNext', el).disabled = true;
    }

    function paint(moved) {
      var s = S[i], last = i === S.length - 1;
      box.classList.toggle('has-pic', !!(s.pic || s.img));
      $('#lsCount', el).textContent = (i + 1) + ' of ' + S.length; $('#lsBar', el).style.width = Math.round((i + 1) / S.length * 100) + '%';
      $('#lsPrev', el).disabled = i === 0; $('#lsNext', el).disabled = false;
      $('#lsNext', el).textContent = last ? (big ? 'Start over' : 'Go to the questions') : i === 0 ? 'Start' : 'Next';
      if (s.title) box.innerHTML = '<div class="ls__title"><p class="ls__kind">' + examName(m.exam) + '</p><h1>' + esc(m.title) + '</h1><p class="lead">' + esc(m.goal) + '</p><p class="muted small">' + (S.length - 2) + ' slides. About ' + Math.max(3, Math.round(S.length / 2.5)) + ' minutes.' + (big ? ' Arrow keys or a clicker move the slides.' : ' You can stop and pick up where you left off.') + '</p></div>';
      else if (s.recap) box.innerHTML = '<p class="ls__kind">Recap</p><h2 class="ls__h">Remember this</h2><p class="ls__aid">' + esc(m.aid) + '</p>' + (NF.aidWhy[id] ? '<p>' + esc(NF.aidWhy[id]) + '</p>' : '') +
        '<h3 class="ls__sub">Easy to get wrong</h3><ul class="ls__list">' + (m.traps || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      else if (s.q) check(s);
      else box.innerHTML = '<h2 class="ls__h">' + esc(s.h) + checkTag(s) + '</h2><p class="ls__p">' + esc(s.p) + '</p>' + visual(s) + (big && s.ask ? '<p class="ls__ask"><b>Ask the room</b>' + esc(s.ask) + '</p>' : '');
      if (!big && !done(id)) save(id, { at: i });
      if (!big && last && !done(id)) { save(id, { at: 0, done: new Date().toISOString().slice(0, 10) }); Progress.addTime(Math.min(1200, (Date.now() - began) / 1000)); var tab = $('.phase a', el); if (tab) tab.classList.add('is-done'); }
      if (moved) { try { box.focus({ preventScroll: true }); var y = el.querySelector('.ls').getBoundingClientRect().top; if (y < 0) window.scrollBy(0, y - 8); } catch (e) {} }
    }
    function step(d) {
      if (d > 0 && $('#lsNext', el).disabled) return;
      if (d > 0 && i === S.length - 1) { if (big) { i = 0; answered = {}; choices = {}; return paint(true); } return go('stop/' + m.exam + '/' + id + '/inspect', true); }
      var n = clamp(i + d, 0, S.length - 1); if (n !== i) { i = n; paint(true); }
    }
    $('#lsPrev', el).addEventListener('click', function () { step(-1); });
    $('#lsNext', el).addEventListener('click', function () { step(1); });
    keyFn = function (e) {
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); step(-1); }
    };
    document.addEventListener('keydown', onKey);
    /* Swipe, only when the finger moves clearly sideways. */
    var sx = null, sy = 0;
    box.addEventListener('touchstart', function (e) { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) step(dx < 0 ? 1 : -1); }, { passive: true });
    paint(false);
  }

  return { view: view_, stop: stop, has: has, done: done, get: get, total: total, doneCount: doneCount };
})();

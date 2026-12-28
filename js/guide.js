/* Field guide: pest lookup, product list, "which pest is this" quiz and the every-visit checklist.
   Reference only. Nothing here moves a readiness gauge. */
var Guide = (function () {
  var G = NF.guide, find = { pests: '', products: '' }, group = { pests: '', products: '' };
  var STATUS = { n: 'Native to Virginia', g: 'Some kinds are native to Virginia', i: 'Brought to Virginia from elsewhere', v: 'Brought here and invasive', u: 'Uncommon in Virginia' };
  var PICS = NF.guidePics || {}, ORDER = NF.guidePicOrder || [];
  /* Small list photo, cut from one shared image so the list loads fast. */
  function thumb(id) {
    var n = ORDER.indexOf(id); if (n < 0) return icon('bug');
    return '<span class="gthumb" aria-hidden="true" style="background-position:' + (n % 12) * 100 / 11 + '% ' + Math.floor(n / 12) * 100 / 9 + '%"></span>';
  }
  function credit(x) {
    return x.by ? '<small>Photo: <a href="' + esc(x.src) + '" target="_blank" rel="noopener">' + esc(x.by) + '</a>, ' + (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.lic) + '</a>' : esc(x.lic)) + '. Resized.</small>' : '';
  }
  function img(p, alt) {
    var x = PICS[p[0]];
    return '<img src="' + (x.file || 'img/guide/' + p[0] + '.jpg') + '" alt="' + esc(alt) + '" width="' + x.w + '" height="' + x.h + '">';
  }
  function photo(p) {
    var x = PICS[p[0]]; if (!x) return '<p class="muted small">No photo of this one yet.</p>';
    return '<figure class="gphoto">' + img(p, p[1]) + '<figcaption>' + (x.note ? '<span>' + esc(x.note) + '</span>' : '') + credit(x) + '</figcaption></figure>';
  }
  function row(list, id) { return list.filter(function (x) { return x[0] === id; })[0]; }
  function tabs(on) {
    return '<nav class="seg seg--4" aria-label="Field guide">' + [['', 'Pests'], ['products', 'Products'], ['quiz', 'Quiz'], ['checklist', 'Checklist']].map(function (t) {
      return '<a href="#guide' + (t[0] ? '/' + t[0] : '') + '"' + (t[0] === on ? ' aria-current="true"' : '') + '>' + t[1] + '</a>';
    }).join('') + '</nav>';
  }
  function head(on, sub) { return pagehead('Field guide', sub) + tabs(on); }
  function card(title, text) { return '<section class="ticket"><div class="ticket__head"><span>' + title + '</span></div><div class="ticket__body"><p>' + esc(text) + '</p></div></section>'; }

  function list(el, kind) {
    var pests = kind === 'pests', rows = pests ? G.pests : G.products, groups = pests ? G.groups : G.productGroups;
    el.innerHTML = head(pests ? '' : 'products', pests ? 'Look up a pest: how to spot it, where to check and what to do.' : 'What is in each product and how it works.') +
      (pests ? '' : '<div class="gs__note gs__note--call mb3"><b>Not checked against labels.</b> ' + esc(G.productNote) + '</div>') +
      '<label class="field__k" for="gFind">Search</label><input class="input mb3" id="gFind" type="search" autocomplete="off" placeholder="' + (pests ? 'Name, color, crawl space...' : 'Name or ingredient...') + '" value="' + esc(find[kind]) + '">' +
      '<label class="field__k" for="gGroup">Type</label><select class="input" id="gGroup"><option value="">All types</option>' + groups.map(function (g) { return '<option value="' + g[0] + '"' + (group[kind] === g[0] ? ' selected' : '') + '>' + esc(g[1]) + '</option>'; }).join('') + '</select>' +
      '<p class="muted small mt3" id="gCount" aria-live="polite"></p><div id="gList"></div>';
    function paint() {
      var words = find[kind].toLowerCase().split(/\s+/).filter(Boolean), n = 0;
      var html = groups.map(function (g) {
        if (group[kind] && group[kind] !== g[0]) return '';
        var hit = rows.filter(function (p) {
          if (p[2] !== g[0]) return false;
          var hay = (p[1] + ' ' + g[1] + ' ' + p[3] + ' ' + p[4]).toLowerCase();
          return words.every(function (w) { return hay.indexOf(w) >= 0; });
        });
        n += hit.length;
        return hit.length ? '<h2 class="sectitle mt4">' + esc(g[1]) + '</h2><nav class="list' + (pests ? ' list--pics' : '') + '" aria-label="' + esc(g[1]) + '">' + hit.map(function (p) {
          if (!pests) return listRow('#guide/product-' + p[0], 'tank', p[1], p[4]);
          return '<a href="#guide/pest-' + p[0] + '">' + thumb(p[0]) + '<span><b>' + esc(p[1]) + '</b><small>' + esc(p[3].split('. ')[0].replace(/\.$/, '')) + '</small></span>' + icon('chev', 'chev') + '</a>';
        }).join('') + '</nav>' : '';
      }).join('');
      $('#gCount').textContent = n + (pests ? (n === 1 ? ' pest' : ' pests') : (n === 1 ? ' product' : ' products'));
      $('#gList').innerHTML = html || '<p class="muted">Nothing matches that. Try one word, like "tan" or "attic".</p>';
    }
    $('#gFind').addEventListener('input', function (e) { find[kind] = e.target.value; paint(); });
    $('#gGroup').addEventListener('change', function (e) { group[kind] = e.target.value; paint(); });
    paint();
  }

  function pest(el, id) {
    var p = row(G.pests, id); if (!p) return go('guide', true);
    var g = row(G.groups, p[2]), sop = G.sops[id] || g[2];
    el.innerHTML = backLink('#guide', 'All pests') + pagehead(p[1], g[1]) + '<div class="stack">' + photo(p) +
      (sop ? '<div class="gs__note"><b>Ninefold has an SOP for this.</b> Follow the SOP and the label over this page.<br><a class="btn btn--sm mt3" href="#sop/' + sop + '">Open the SOP</a></div>' : '') +
      card('What it looks like', p[3]) + card('Where it lives', p[4]) + card('What to check', p[5]) + card('What to do', p[6]) + card('Avoid', p[7]) +
      (p[9].length ? '<section><h2 class="sectitle">Products to look into</h2><p class="muted small mb3">From the training manual, not checked against labels. Confirm this pest and place are on the label first.</p><div class="chips">' + p[9].map(function (x) { return '<a class="chip" href="#guide/product-' + x + '">' + esc(row(G.products, x)[1]) + '</a>'; }).join('') + '</div></section>' : '') +
      card('Follow up', 'Write down what you found, what you did and where. Look again next visit, and change the plan if it is still active.') +
      (isVA() && STATUS[p[8]] ? '<p class="muted small">' + STATUS[p[8]] + '. Not sure what you have? Virginia Cooperative Extension can identify a sample.</p>' : '') + '</div>';
  }

  function product(el, id) {
    var p = row(G.products, id); if (!p) return go('guide/products', true);
    var used = G.pests.filter(function (x) { return x[9].indexOf(id) >= 0; });
    el.innerHTML = backLink('#guide/products', 'All products') + pagehead(p[1], p[3]) + '<div class="stack">' +
      '<div class="gs__note gs__note--call"><b>Not checked against the label.</b> Read the label for pests, places, rates and PPE.' + (p[6] ? ' ' + esc(p[6]) : '') + '</div>' + card('What is in it', p[4]) +
      (p[5].length ? '<section class="ticket"><div class="ticket__head"><span>How it works</span></div><div class="ticket__body"><ul class="plain">' + p[5].map(function (m) {
        var x = G.moa[m], num = /^\d/.test(m) ? ' (group ' + m + ')' : m === 'H4' ? ' (herbicide group 4)' : '';
        return '<li><b>' + esc(x[0]) + num + '.</b> ' + esc(x[1]) + '</li>';
      }).join('') + '</ul>' + (p[5].some(function (m) { return /^\d/.test(m); }) ? '<p class="muted small mt3">Switching to a different group number helps stop pests from building resistance.</p>' : '') + '</div></section>' : '') +
      (used.length ? '<section><h2 class="sectitle">Pests that mention it</h2><div class="chips">' + used.map(function (x) { return '<a class="chip" href="#guide/pest-' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('') + '</div></section>' : '') + '</div>';
  }

  function quiz(el) {
    var pool = G.pests.filter(function (p) { return p[10] !== 0 && PICS[p[0]]; }), set = shuffle(pool).slice(0, 10), i = 0, right = 0;
    function paint() {
      var q = set[i], same = shuffle(pool.filter(function (p) { return p !== q && p[2] === q[2]; })).slice(0, 1);
      var opts = shuffle([q].concat(same, shuffle(pool.filter(function (p) { return p[2] !== q[2]; })).slice(0, 3 - same.length)));
      el.innerHTML = head('quiz', 'Look at the photo, read the clues, pick the pest.') + '<article class="ticket"><div class="ticket__head"><span>Which pest is this?</span><span>' + (i + 1) + ' of ' + set.length + '</span></div><div class="ticket__body">' +
        /* The credit and caption can give the pest away, so they wait until it is answered. */
        (PICS[q[0]] ? '<div class="gphoto gquiz mb3">' + img(q, 'Photo of the pest to name') + '</div>' : '') +
        '<p class="work__complaint">' + esc(q[3]) + '</p><p class="muted">Found in: ' + esc(q[4]) + '</p><ul class="choices mt3" id="gq">' + opts.map(function (o, n) {
          return '<li><button class="choice" type="button" data-p="' + o[0] + '"><span class="choice__k">' + 'ABCD'[n] + '</span><span>' + esc(o[1]) + '</span>' + icon('check') + '</button></li>';
        }).join('') + '</ul><div id="gf" aria-live="polite"></div></div></article>';
      $('#gq').addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.choice') : null; if (!b || b.disabled) return;
        var pick = b.getAttribute('data-p'), good = pick === q[0], o = row(G.pests, pick); if (good) right++;
        $$('.choice', $('#gq')).forEach(function (c) {
          var id = c.getAttribute('data-p'); c.disabled = true;
          if (id === q[0]) c.classList.add('is-right');
          else if (id === pick) { c.classList.add('is-miss'); $('use', c).setAttribute('href', '#i-x'); }
          else c.classList.add('is-dim');
        });
        $('#gf').innerHTML = '<div class="gs__note mt3 ' + (good ? 'gs__note--good"><b>Right.</b> ' : 'gs__note--call"><b>Not this one.</b> The answer is <b>' + esc(q[1]) + '</b>. You picked ' + esc(o[1]) + '. Here is how that one looks: ' + esc(o[3]) + (PICS[pick] ? '<div class="gphoto gquiz gquiz--sm mt3">' + img(o, o[1]) + '</div>' + '<div class="gphoto">' + credit(PICS[pick]) + '</div>' : '')) +
          '<br><b>On the job:</b> ' + esc(q[5]) + (PICS[q[0]] ? '<div class="gphoto mt3">' + (PICS[q[0]].note ? '<span>' + esc(PICS[q[0]].note) + '</span><br>' : '') + credit(PICS[q[0]]).replace('Photo:', 'Top photo:') + '</div>' : '') + '</div><button class="btn btn--go btn--wide mt3" id="gNext" type="button">' + (i + 1 < set.length ? 'Next' : 'See your score') + '</button>';
        $('#gNext').addEventListener('click', function () {
          i++; if (i < set.length) { paint(); window.scrollTo(0, 0); return; }
          el.innerHTML = head('quiz', 'Look at the photo, read the clues, pick the pest.') + '<div class="stack"><h2>' + right + ' of ' + set.length + ' right</h2><p class="muted">This is practice. It does not change your readiness score.</p><button class="btn btn--go btn--wide" id="gAgain" type="button">Go again</button></div>';
          $('#gAgain').addEventListener('click', function () { quiz(el); });
        });
      });
    }
    paint();
  }

  function checklist(el) {
    el.innerHTML = head('checklist', 'The basics for any pest job. If there is an SOP for it, use the SOP.') + '<div class="stack">' + G.checklist.map(function (s) {
      return '<section class="ticket"><div class="ticket__head"><span>' + esc(s[0]) + '</span></div><div class="ticket__body">' + s[1].map(function (t) { return '<label class="sopstep"><input type="checkbox"><span>' + esc(t) + '</span></label>'; }).join('') + '</div></section>';
    }).join('') + '<button class="btn btn--wide" id="gClear" type="button">Clear checks</button><p class="muted small">Checks are not saved. They clear when you leave this page.</p></div>';
    $('#gClear').addEventListener('click', function () { $$('.sopstep input', el).forEach(function (c) { c.checked = false; }); });
  }

  function route(el, a) {
    a = a || '';
    if (a.indexOf('pest-') === 0) return pest(el, a.slice(5));
    if (a.indexOf('product-') === 0) return product(el, a.slice(8));
    if (a === 'quiz') return quiz(el);
    if (a === 'checklist') return checklist(el);
    list(el, a === 'products' ? 'products' : 'pests');
  }
  return { route: route };
})();

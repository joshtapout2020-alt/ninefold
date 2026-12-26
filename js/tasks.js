/* Tasks managers assign to techs. Needs sign-in and the tables from supabase/tasks.sql.
   Training tasks check themselves off from the tech's own saved progress. Typed tasks get a Done button.
   Tasks live in memory only, never in nf.*, so they are not copied into anyone's progress row. */
var Tasks = (function () {
  var tasks = [], dones = {}, loadedAt = 0, err = null, busy = {}, flash = '';
  var KINDS = [['lesson', 'Slide lesson'], ['stop', 'Study stop'], ['mock', 'Mock exam'], ['bug', 'Bug of the Month'], ['season', 'Seasonal training'], ['sop', 'SOP to review'], ['cond', 'Conducive Conditions topic'], ['custom', 'Something else (type it)']];
  var SEASONS = ['spring', 'summer', 'fall', 'winter'];
  /* What finishes each kind. Shown to the manager under the form. */
  var RULE = {
    lesson: 'Checks off when they reach the last slide. If they already finished it, it checks off right away.',
    stop: 'Checks off when they pass the stop\'s five-question check. If they already passed it, it checks off right away.',
    mock: 'Checks off when they finish a mock exam after you assign it. Any length counts, so ask for a longer one in the note if you want it.',
    bug: 'Checks off when they finish that month\'s quiz. If they already did it this year, it checks off right away.',
    season: 'Checks off when they finish that season\'s quiz. If they already did it this year, it checks off right away.',
    sop: 'Checks off when they tap Mark reviewed, on or after today.',
    cond: 'Checks off when they open the topic. If they already read it, it checks off right away.',
    custom: 'They tap Done when it is finished.'
  };

  function db() { return Auth.db(); }
  function key(t, u) { return t + '|' + u; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function todayISO() { return iso(new Date()); }
  function nice(s) { var d = new Date(s.length === 10 ? s + 'T12:00:00' : s); return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate(); }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* ---- Loading. Never rejects: a missing table or no signal just means no tasks to show. ---- */
  function all(table, orders) {
    var out = [];
    function page(from) {
      var q = db().from(table).select('*');
      orders.forEach(function (o) { q = q.order(o); });
      return q.range(from, from + 999).then(function (r) {
        if (r.error) throw r.error;
        out = out.concat(r.data || []);
        return (r.data || []).length === 1000 ? page(from + 1000) : out;
      });
    }
    return page(0);
  }
  function load(force) {
    if (!Auth.me()) return Promise.resolve();
    if (!force && loadedAt && Date.now() - loadedAt < 30000) return Promise.resolve();
    return Promise.all([all('tasks', ['created_at', 'id']), all('task_done', ['task_id', 'user_id'])]).then(function (r) {
      tasks = r[0]; dones = {}; r[1].forEach(function (d) { dones[key(d.task_id, d.user_id)] = d; });
      err = null; loadedAt = Date.now();
    }, function (e) { err = e || {}; });
  }
  function problem() {
    if (!err) return '';
    return '<p class="gs__note gs__note--call">' + (/PGRST205|42P01/.test(err.code || '') ? 'Tasks are not set up in the database yet. Run supabase/tasks.sql in the Supabase SQL Editor.' : 'Could not load tasks. Check your connection and try again.') + '</p>';
  }

  /* ---- Who a task is for ---- */
  function appliesTo(t, p) {
    if (t.assign_to) return t.assign_to === p.id;
    if (p.role === 'manager' || !p.active || (t.branch && t.branch !== p.branch)) return false;
    /* Someone who joins later does not inherit group tasks that were already over. */
    return !(t.due && p.created_at && t.due < iso(new Date(p.created_at)));
  }
  function status(t, p) { return dones[key(t.id, p.id)] ? 'done' : t.due && t.due < todayISO() ? 'late' : 'open'; }
  function forPerson(p) { return tasks.filter(function (t) { return appliesTo(t, p); }); }
  function byDue(a, b) { return (a.due || '9') < (b.due || '9') ? -1 : (a.due || '9') > (b.due || '9') ? 1 : a.created_at < b.created_at ? -1 : 1; }

  /* ---- What a task points at ----
     Each state has its own Laws stop, so a Laws task opens the one for the tech's state. */
  function modOf(t) {
    var id = t.target.split('/')[1] || '';
    if (/^laws(-|$)/.test(id)) id = isVA() ? 'laws' : 'laws-' + curState();
    var m = modById(id); return m && forState(m) ? m : null;
  }
  function mockOf(t) { return t.target === 'rt' && !isVA() ? 'core' : t.target; }
  function find(list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; }
  /* Where tapping it goes. Empty means there is nothing to open here, so it gets a Done button. */
  function hrefOf(t) {
    var m;
    if (t.kind === 'lesson') { m = modOf(t); return m && Lessons.has(m.id) ? '#learn/' + m.exam + '/' + m.id : ''; }
    if (t.kind === 'stop') { m = modOf(t); return m ? '#stop/' + m.exam + '/' + m.id : ''; }
    if (t.kind === 'mock') return CONFIG.mock[t.target] ? '#mock/' + mockOf(t) : '';
    if (t.kind === 'bug') return '#bug/' + t.target;
    if (t.kind === 'season') return '#season/' + t.target;
    if (t.kind === 'sop') return NF.sops && !find(NF.sops, t.target) ? '' : '#sop/' + t.target;
    if (t.kind === 'cond') return find(NF.conditionTopics, t.target) ? '#cond/t/' + t.target : '';
    return '';
  }
  /* Finished on this device? Returns '' or a short result such as "84%". */
  function finished(t) {
    var day = t.created_at.slice(0, 10), m, no = null;
    if (t.kind === 'lesson') { m = modOf(t); return m && Lessons.done(m.id) ? '' : no; }
    if (t.kind === 'stop') { m = modOf(t); return m && Stops.get(m.id).prove ? '' : no; }
    if (t.kind === 'mock') {
      var k = mockOf(t), since = new Date(t.created_at).getTime();
      var hit = Store.get('mockres', []).filter(function (h) { return h.kind === k && (h.at ? h.at >= since : h.on > day) && h.pct >= (t.min_score || 0); })[0];
      return hit ? hit.pct + '%' : no;
    }
    if (t.kind === 'bug' || t.kind === 'season') {
      var recs = Store.get(t.kind === 'bug' ? 'botm' : 'season', {}), end = '-' + (t.kind === 'bug' ? parseInt(t.target, 10) : t.target), found = no;
      Object.keys(recs).forEach(function (r) {
        var x = recs[r];
        if (r.slice(4) === end && x && x.done && (r.slice(0, 4) === day.slice(0, 4) || x.on >= day)) found = x.quiz + ' of ' + x.of;
      });
      return found;
    }
    if (t.kind === 'sop') return (Store.get('sopread', {})[t.target] || '') >= day ? '' : no;
    if (t.kind === 'cond') return Store.get('condRead', {})[t.target] ? '' : no;
    return no;
  }

  function mark(t, detail) {
    var me = Auth.me(), k = key(t.id, me.id);
    if (busy[k]) return Promise.resolve(false);
    busy[k] = 1;
    return db().from('task_done').upsert({ task_id: t.id, user_id: me.id, detail: detail || '' }, { onConflict: 'task_id,user_id', ignoreDuplicates: true }).then(function (r) {
      delete busy[k]; if (r.error) return false;
      dones[k] = { task_id: t.id, user_id: me.id, detail: detail || '', done_at: new Date().toISOString() }; return true;
    }, function () { delete busy[k]; return false; });
  }
  /* Checks off any training the tech has finished. Runs on Home and after each progress upload. */
  function check() {
    var me = Auth.me(); if (!me || !tasks.length) return Promise.resolve();
    return Promise.all(forPerson(me).filter(function (t) { return t.kind !== 'custom' && !dones[key(t.id, me.id)]; }).map(function (t) {
      var d = finished(t); return d === null ? false : mark(t, d);
    })).then(function (r) { if (r.some(Boolean)) paintHome(); });
  }

  /* ---- The tech's box on Home ---- */
  function slot() { return '<section class="ticket ticket--raised" id="myTasks" aria-labelledby="myTasksH" hidden></section>'; }
  function home() { paintHome(); load().then(function () { paintHome(); check(); }); }
  function dueText(t) {
    if (!t.due) return '';
    var n = todayISO(), tm = new Date(); tm.setDate(tm.getDate() + 1);
    return t.due < n ? 'Was due ' + nice(t.due) : t.due === n ? 'Due today' : t.due === iso(tm) ? 'Due tomorrow' : 'Due ' + nice(t.due);
  }
  function subLine(bits) { return bits.filter(Boolean).map(esc).join(' · '); }
  function paintHome(msg) {
    var el = $('#myTasks'), me = Auth.me(); if (!el || !me) return;
    var mine = forPerson(me).sort(byDue), week = Date.now() - 7 * 864e5;
    var open = mine.filter(function (t) { return !dones[key(t.id, me.id)]; });
    var recent = mine.filter(function (t) { var d = dones[key(t.id, me.id)]; return d && new Date(d.done_at).getTime() > week; });
    var late = open.filter(function (t) { return status(t, me) === 'late'; }).length;
    el.hidden = !open.length && !recent.length; if (el.hidden) return;
    el.innerHTML = '<div class="ticket__head"><h2 class="tasks__h" id="myTasksH">Your tasks</h2><span>' + (open.length ? open.length + ' open' + (late ? ', ' + late + ' late' : '') : 'All done') + '</span></div>' +
      '<div class="tasks">' + open.map(function (t) {
        var href = hrefOf(t), isLate = status(t, me) === 'late';
        var main = '<span class="task__main"><b>' + esc(t.title) + '</b><small>' + (isLate ? '<span class="tag tag--sample">Late</span> ' : '') + subLine([dueText(t), t.from_name && 'From ' + t.from_name]) + '</small>' + (t.note ? '<span class="task__note">' + esc(t.note) + '</span>' : '') + '</span>';
        return href ? '<a class="task" href="' + href + '" data-kind="' + t.kind + '" data-target="' + esc(t.target) + '">' + main + icon('chev', 'chev') + '</a>'
          : '<div class="task">' + main + '<button class="btn btn--sm" type="button" data-done="' + t.id + '">Done</button></div>';
      }).join('') + '</div>' +
      (msg ? '<p class="gs__note gs__note--call tasks__msg" role="alert">' + esc(msg) + '</p>' : '') +
      (recent.length ? '<details class="tasks__done"><summary>' + recent.length + ' finished this week</summary>' + recent.map(function (t) {
        var d = dones[key(t.id, me.id)];
        return '<div class="task"><span class="task__main"><b>' + esc(t.title) + '</b><small>' + subLine(['Done ' + nice(d.done_at), d.detail]) + '</small></span>' + (hrefOf(t) ? '<span class="tag tag--pass">Done</span>' : '<button class="btn btn--sm" type="button" data-undo="' + t.id + '">Undo</button>') + '</div>';
      }).join('') + '</details>' : '');
    el.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-done],[data-undo],a.task') : null; if (!b) return;
      if (b.tagName === 'A') {
        /* The lawn mock is hidden when that test is turned off in Settings. Being assigned it turns it on. */
        if (b.getAttribute('data-kind') === 'mock' && b.getAttribute('data-target') === 'lawn' && !lawnOn()) Store.set('lawnTest', true);
        return;
      }
      var id = b.getAttribute('data-done') || b.getAttribute('data-undo'), t = find(tasks, id);
      b.disabled = true;
      var fail = 'That did not save. Check your signal and try again.';
      if (b.hasAttribute('data-done')) mark(t, '').then(function (ok) { paintHome(ok ? '' : fail); });
      else db().from('task_done').delete().eq('task_id', id).eq('user_id', me.id).then(function (r) { if (!r.error) delete dones[key(id, me.id)]; paintHome(r.error ? fail : ''); }, function () { paintHome(fail); });
    };
  }

  /* ---- Manager: rows for the Team page ---- */
  function tally(list, p) {
    var o = { done: 0, late: 0, open: 0 }; list.forEach(function (t) { o[status(t, p)]++; }); return o;
  }
  function teamRow(people) {
    var o = { done: 0, late: 0, open: 0 };
    people.forEach(function (p) { if (!p.active) return; var x = tally(forPerson(p), p); o.done += x.done; o.late += x.late; o.open += x.open; });
    return '<nav class="list mb3" aria-label="Tasks">' + listRow('#team/tasks', 'check', 'Tasks', err || !tasks.length ? 'Assign training or a job to a tech, a branch or everyone' : (o.open + o.late) + ' to do' + (o.late ? ', ' + o.late + ' late' : '') + ', ' + o.done + ' done') + '</nav>';
  }
  function personLine(p) {
    var l = forPerson(p); if (!l.length) return '';
    var o = tally(l, p); return 'Tasks ' + o.done + ' of ' + l.length + (o.late ? ', ' + o.late + ' late' : '');
  }
  function tag(s) { return s === 'done' ? '<span class="tag tag--pass">Done</span>' : s === 'late' ? '<span class="tag tag--sample">Late</span>' : '<span class="tag">Open</span>'; }
  function memberSection(p) {
    var l = forPerson(p).sort(byDue), rank = { late: 0, open: 1, done: 2 };
    l.sort(function (a, b) { return rank[status(a, p)] - rank[status(b, p)]; });
    return '<section class="ticket"><div class="ticket__head"><span>Tasks</span><span>' + (l.length ? tally(l, p).done + ' of ' + l.length + ' done' : '') + '</span></div>' +
      (err ? '<div class="ticket__body">' + problem() + '</div>' : (l.length ? '<div class="tasks">' + l.map(function (t) {
        var d = dones[key(t.id, p.id)];
        return '<div class="task"><span class="task__main"><b>' + esc(t.title) + '</b><small>' + subLine(d ? ['Done ' + nice(d.done_at), d.detail] : [dueText(t) || 'No due date', t.assign_to ? '' : t.branch || 'Everyone']) + '</small></span>' + tag(status(t, p)) + '</div>';
      }).join('') + '</div>' : '<div class="ticket__body"><p class="muted">No tasks yet.</p></div>') +
      (p.active ? '<div class="ticket__body"><a class="btn btn--wide" href="#team/assign/' + p.id + '">Assign a task</a></div>' : '')) + '</section>';
  }

  /* ---- Manager: every task ---- */
  function who(t, people) {
    if (t.branch) return t.branch + ' branch';
    if (!t.assign_to) return 'Everyone';
    var p = find(people, t.assign_to); return p ? p.full_name || p.email : 'Someone no longer on the team';
  }
  function listView() {
    view.innerHTML = backLink('#team', 'Team') + pagehead('Tasks', 'Training tasks check themselves off. Typed tasks wait for the tech to tap Done.') + '<div id="tk"><p class="muted">Loading...</p></div>';
    Promise.all([Auth.loadTeam(), load(true)]).then(function (r) { paintList(r[0]); }, function () { if ($('#tk')) $('#tk').innerHTML = '<p class="gs__note gs__note--call">Could not load the team. Check your connection and try again.</p>'; });
  }
  function paintList(people, openId) {
    var el = $('#tk'); if (!el) return;
    if (err) { el.innerHTML = problem(); return; }
    var rows = tasks.map(function (t) {
      var ps = people.filter(function (p) { return p.active && appliesTo(t, p); }), n = { done: 0, late: 0, open: 0 };
      ps.forEach(function (p) { n[status(t, p)]++; });
      return { t: t, ps: ps, n: n, over: ps.length > 0 && n.done === ps.length };
    }).sort(function (a, b) { return byDue(a.t, b.t); });
    function card(r) {
      var t = r.t, rank = { late: 0, open: 1, done: 2 };
      var ps = r.ps.slice().sort(function (a, b) { return rank[status(t, a)] - rank[status(t, b)]; });
      return '<details class="tcard"' + (openId === t.id ? ' open' : '') + '><summary><span class="task__main"><b>' + esc(t.title) + '</b><small>' + subLine([who(t, people), !t.due ? 'No due date' : r.over ? 'Due ' + nice(t.due) : dueText(t)]) + '</small></span>' +
        (r.ps.length === 1 ? tag(status(t, r.ps[0])) : '<span class="tag' + (r.n.late ? ' tag--sample' : r.over ? ' tag--pass' : '') + '">' + (r.n.late ? r.n.late + ' late' : r.n.done + ' of ' + r.ps.length + ' done') + '</span>') + icon('chev', 'chev') + '</summary>' +
        '<div class="tcard__body">' + (t.note ? '<p class="mb2">' + esc(t.note) + '</p>' : '') +
        (ps.length ? ps.map(function (p) {
          var d = dones[key(t.id, p.id)];
          return '<div class="tcard__p"><a href="#team/' + p.id + '">' + esc(p.full_name || p.email) + '</a><span>' + (d ? '<small class="muted">' + subLine([nice(d.done_at), d.detail]) + '</small> ' : '') + tag(status(t, p)) + '</span></div>';
        }).join('') : '<p class="muted">Nobody has this task right now.</p>') +
        '<button class="btn btn--sm mt3" type="button" data-rm="' + t.id + '">Remove task</button></div></details>';
    }
    var open = rows.filter(function (r) { return !r.over; }), over = rows.filter(function (r) { return r.over; });
    el.innerHTML = (flash ? '<p class="gs__note gs__note--good mb3" role="status">' + esc(flash) + '</p>' : '') + '<a class="btn btn--go btn--wide mb4" href="#team/assign">Assign a task</a><div id="tkFb" aria-live="polite"></div>' +
      (open.length ? '<h2 class="sectitle">To do</h2><div class="tcards">' + open.map(card).join('') + '</div>' : '<p class="muted">' + (rows.length ? 'Nothing open. Everyone is caught up.' : 'No tasks yet. Assign the first one.') + '</p>') +
      (over.length ? '<h2 class="sectitle mt5">Finished</h2><div class="tcards">' + over.map(card).join('') + '</div>' : '');
    flash = '';
    el.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-rm]') : null; if (!b) return;
      if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Tap again to remove it for everyone'; return; }
      var id = b.getAttribute('data-rm'); b.disabled = true;
      function bad() { b.disabled = false; $('#tkFb').innerHTML = '<p class="gs__note gs__note--call mb3">That did not save. Check your connection and try again.</p>'; }
      db().from('tasks').delete().eq('id', id).then(function (r) {
        if (r.error) return bad();
        tasks = tasks.filter(function (t) { return t.id !== id; }); flash = 'Task removed.'; paintList(people);
      }, bad);
    };
  }

  /* ---- Manager: assign form ---- */
  function opt(v, label) { return '<option value="' + esc(v) + '">' + esc(label) + '</option>'; }
  function group(label, html) { return html ? '<optgroup label="' + esc(label) + '">' + html + '</optgroup>' : ''; }
  function targets(kind) {
    if (kind === 'lesson' || kind === 'stop') return ['core', 'wdo', 'lawn'].map(function (ex) {
      return group(examName(ex), modsFor(ex).filter(function (m) { return kind === 'stop' || Lessons.has(m.id); }).map(function (m) { return opt(ex + '/' + m.id, m.title); }).join(''));
    }).join('');
    if (kind === 'mock') return Object.keys(CONFIG.mock).map(function (k) { return opt(k, k === 'rt' ? 'RT exam (Virginia)' : CONFIG.mock[k].title); }).join('');
    if (kind === 'bug') return MONTHS_LONG.map(function (m, i) { return opt(('0' + (i + 1)).slice(-2), m); }).join('');
    if (kind === 'season') return SEASONS.map(function (s) { return opt(s, cap(s)); }).join('');
    if (kind === 'sop') return (NF.sopCats || []).map(function (c) { return group(c, (NF.sops || []).filter(function (s) { return s.cat === c; }).map(function (s) { return opt(s.id, s.t); }).join('')); }).join('');
    if (kind === 'cond') return (NF.conditionTopics || []).map(function (t) { return opt(t.id, t.t); }).join('');
    return '';
  }
  var PREFIX = { lesson: 'Slides: ', stop: 'Study stop: ', mock: 'Mock exam: ', bug: 'Bug of the Month: ', season: 'Seasonal training: ', sop: 'Review SOP: ', cond: 'Conditions: ' };
  function assignView(personId) {
    var back = personId ? '#team/' + personId : '#team/tasks';
    view.innerHTML = backLink(back, personId ? 'Back' : 'Tasks') + pagehead('Assign a task') + '<div id="tk"><p class="muted">Loading...</p></div>';
    Promise.all([Auth.loadTeam(), load(true)]).then(function (r) {
      var el = $('#tk'); if (!el) return;
      if (err) { el.innerHTML = problem(); return; }
      var people = r[0].filter(function (p) { return p.active; }), B = Auth.branches(), wk = new Date(); wk.setDate(wk.getDate() + 7);
      function crew(b) { return people.filter(function (p) { return p.role !== 'manager' && (!b || p.branch === b); }).length; }
      el.innerHTML = '<form class="ticket ticket__body stack" id="tkForm" novalidate>' +
        '<label class="field__k" for="tkWho">Who</label><select class="input" id="tkWho"><option value="">Choose...</option>' +
        group('People', people.map(function (p) { return opt('p:' + p.id, (p.full_name || p.email) + (p.branch ? ', ' + p.branch : '')); }).join('')) +
        group('Whole branch', Object.keys(B).map(function (s) { return B[s].map(function (b) { return opt('b:' + b, b + ' (' + plural(crew(b), 'tech') + ')'); }).join(''); }).join('')) +
        group('Everyone', opt('all', 'Every tech (' + crew() + ')')) + '</select>' +
        '<label class="field__k" for="tkKind">Task</label><select class="input" id="tkKind">' + KINDS.map(function (k) { return opt(k[0], k[1]); }).join('') + '</select>' +
        '<div class="stack" id="tkWhat"></div>' +
        '<label class="field__k" for="tkDue">Due date (leave empty for none)</label><input class="input" id="tkDue" type="date" min="' + todayISO() + '" value="' + iso(wk) + '">' +
        '<label class="field__k" for="tkNote">Note (optional)</label><input class="input" id="tkNote" type="text" maxlength="500" autocomplete="off">' +
        '<p class="muted small" id="tkRule"></p><button class="btn btn--go btn--wide" id="tkGo" type="submit">Assign task</button><div id="tkFb" aria-live="polite"></div></form>';
      if (personId) $('#tkWho').value = 'p:' + personId;
      function what() {
        var k = $('#tkKind').value;
        $('#tkWhat').innerHTML = k === 'custom' ? '<label class="field__k" for="tkText">What needs doing</label><input class="input" id="tkText" type="text" maxlength="200" autocomplete="off" placeholder="Ride along with Josh Friday">'
          : '<label class="field__k" for="tkTarget">Which one</label><select class="input" id="tkTarget">' + targets(k) + '</select>' +
            (k === 'mock' ? '<label class="field__k" for="tkMin">Score to reach, % (optional)</label><input class="input" id="tkMin" type="number" inputmode="numeric" min="1" max="100" placeholder="' + CONFIG.passLine + '">' : '');
        if (k === 'bug') $('#tkTarget').selectedIndex = new Date().getMonth();
        if (k === 'season') $('#tkTarget').value = seasonKey(new Date().getMonth());
        $('#tkRule').textContent = RULE[k];
      }
      function say(t) { $('#tkFb').innerHTML = '<p class="gs__note gs__note--call">' + esc(t) + '</p>'; }
      $('#tkKind').addEventListener('change', what); what();
      $('#tkForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var w = $('#tkWho').value, k = $('#tkKind').value, due = $('#tkDue').value, sel = $('#tkTarget'), min = $('#tkMin') ? $('#tkMin').value.trim() : '';
        var row = { kind: k, target: '', title: '', note: $('#tkNote').value.trim(), due: due || null, min_score: null, assign_to: null, branch: null, from_name: Auth.me().full_name || '' };
        if (!w) return say('Choose who this is for.');
        if (w.indexOf('p:') === 0) row.assign_to = w.slice(2); else if (w.indexOf('b:') === 0) row.branch = w.slice(2);
        if (k === 'custom') { row.title = $('#tkText').value.trim(); if (!row.title) return say('Type what needs doing.'); }
        else {
          if (!sel.value) return say('There is nothing to pick here. Reload the page and try again.');
          row.target = sel.value; row.title = (PREFIX[k] + sel.options[sel.selectedIndex].textContent).slice(0, 200);
        }
        if (k === 'mock' && ($('#tkMin').validity.badInput || min)) {
          if (!/^\d+$/.test(min) || +min < 1 || +min > 100) return say('The score needs to be a whole number from 1 to 100.');
          row.min_score = +min; row.title += ', ' + min + '% or better';
        }
        if ($('#tkDue').validity.badInput) return say('Finish the due date, or clear it.');
        if (due && due < todayISO()) return say('The due date has already passed.');
        if (!row.assign_to && !crew(row.branch)) return say(row.branch ? 'That branch has no techs yet.' : 'There are no techs yet.');
        var name = $('#tkWho').options[$('#tkWho').selectedIndex].textContent;
        $('#tkGo').disabled = true; $('#tkGo').textContent = 'Assigning...';
        function bad() { $('#tkGo').disabled = false; $('#tkGo').textContent = 'Assign task'; say('That did not save. Check your connection and try again.'); }
        db().from('tasks').insert(row).then(function (x) {
          if (x.error) return bad();
          flash = 'Assigned to ' + name + '.';
          try { location.hash = 'team/tasks'; } catch (z) {}
          go('team/tasks');
        }, bad);
      });
    }, function () { if ($('#tk')) $('#tk').innerHTML = '<p class="gs__note gs__note--call">Could not load the team. Check your connection and try again.</p>'; });
  }

  return { load: load, check: check, slot: slot, home: home, teamRow: teamRow, personLine: personLine, memberSection: memberSection, listView: listView, assignView: assignView };
})();

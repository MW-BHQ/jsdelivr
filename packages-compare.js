/* Bangkok Hospital – Check-up package compare v1.0.0. Data comes from <script type="application/json" id="bhc-compare-data">. */
(function () {
  'use strict';
  var root = document.getElementById('bhc-compare');
  var src = document.getElementById('bhc-compare-data');
  if (!root || !src) return;
  var D;
  try { D = JSON.parse(src.textContent); } catch (e) { console.error('[bhc-compare] bad JSON', e); return; }

  var P = D.packages, G = D.groups, T = D.text;
  var SEX = { both: T.sexBoth, m: T.male, f: T.female };
  var mq = window.matchMedia('(min-width: 768px)');
  var S = { age: D.defaultAge, sex: 'all', picks: null, diff: true, closed: {} };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
  var byId = function (id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; };
  var rows = [];
  G.forEach(function (g) { g.rows.forEach(function (r) { rows.push(r); }); });
  var has = function (id, r) { return r[1].indexOf(id) > -1; };
  var n = function () { return mq.matches ? 3 : 2; };

  function autoPick() {
    var ok = function (p) { return S.sex === 'all' || p.sex === 'both' || p.sex === S.sex; };
    var m = P.filter(function (p) { return p.ages.indexOf(S.age) > -1 && ok(p); }).map(function (p) { return p.id; });
    var last = m.length ? m[m.length - 1] : P[0].id;
    var rest = P.filter(function (p) { return ok(p) && m.indexOf(p.id) < 0; });
    var after = rest.filter(function (p) { return p.id > last; }).map(function (p) { return p.id; });
    var before = rest.filter(function (p) { return p.id < last; }).map(function (p) { return p.id; }).reverse();
    return m.concat(after, before);
  }
  function picks() {
    var k = n(), a = (S.picks || autoPick()).slice(0, k);
    for (var i = 0; a.length < k && i < P.length; i++) if (a.indexOf(P[i].id) < 0) a.push(P[i].id);
    return a;
  }
  var check = '<svg role="img" aria-label="' + esc(T.yes) + '" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E7C4A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var dash = '<span class="bhc__no" role="img" aria-label="' + esc(T.no) + '">–</span>';
  var chev = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function render() {
    var pk = picks(), k = pk.length;
    root.className = 'bhc' + (k === 2 ? ' bhc--2' : '');
    var chips = function (list, key) {
      return list.map(function (c) {
        return '<button type="button" class="bhc__chip" data-' + key + '="' + esc(c[0]) + '" aria-pressed="' + (S[key] === c[0]) + '">' + esc(c[1]) + '</button>';
      }).join('');
    };
    var opts = P.map(function (p) { return '<option value="' + p.id + '">' + esc(p.name + ' · ' + p.age) + '</option>'; }).join('');

    var h = '<section class="bhc__hero"><div class="bhc__wrap">' +
      '<h1 class="bhc__h1">' + esc(T.title) + '</h1><p class="bhc__lead">' + esc(T.lead) + '</p>' +
      '<div class="bhc__filters"><div><span class="bhc__flabel" id="bhc-age">' + esc(T.age) + '</span><div class="bhc__chips" role="group" aria-labelledby="bhc-age">' + chips(D.ageChips, 'age') + '</div></div>' +
      '<div><span class="bhc__flabel" id="bhc-sex">' + esc(T.sex) + '</span><div class="bhc__chips" role="group" aria-labelledby="bhc-sex">' + chips([['all', T.all], ['f', T.female], ['m', T.male]], 'sex') + '</div></div></div></div></section>';

    h += '<div class="bhc__sticky"><div class="bhc__wrap bhc__grid"><div class="bhc__lblcol"></div>';
    pk.forEach(function (id, i) {
      var p = byId(id);
      h += '<div class="bhc__slot"><label><span class="bhc__slotlbl">' + esc(T.slot) + ' ' + (i + 1) + '</span>' +
        '<select class="bhc__select" data-slot="' + i + '">' + opts.replace('value="' + id + '"', 'value="' + id + '" selected') + '</select></label>' +
        '<div><span class="bhc__price">฿' + fmt(p.price) + '</span><span class="bhc__save">-' + Math.round((1 - p.price / p.full) * 100) + '%</span></div>' +
        '<span class="bhc__meta">' + esc(T.normal) + ' <s>฿' + fmt(p.full) + '</s> · ' + esc(SEX[p.sex]) + ' · ' + esc(p.age) + '</span>' +
        '<a class="bhc__btn" href="' + esc(p.book || D.bookUrl) + '" data-bhc-book="' + esc(p.name) + '">' + esc(T.book) + '</a></div>';
    });
    h += '</div></div>';

    h += '<div class="bhc__wrap bhc__body"><section class="bhc__card" aria-labelledby="bhc-hl"><div class="bhc__grid">' +
      '<div class="bhc__span"><h2 class="bhc__h2" id="bhc-hl">' + esc(T.highlights) + '</h2><span class="bhc__meta">' + esc(T.highlightsSub) + '</span></div>';
    pk.forEach(function (id) {
      var p = byId(id);
      var ex = rows.filter(function (r) { return has(id, r) && pk.some(function (o) { return o !== id && !has(o, r); }); }).map(function (r) { return r[0]; });
      var total = rows.filter(function (r) { return has(id, r); }).length;
      h += '<div><span class="bhc__sr">' + esc(p.name) + ': </span><div class="bhc__big">' + total + '</div><span class="bhc__meta">' + esc(T.items) + ' · ' + esc(p.hrs) + ' ' + esc(T.hrs) + '</span>' +
        (p.nonEst ? '<div><span class="bhc__tag">' + esc(T.nonEst) + '</span></div>' : '') +
        (ex.length ? '<ul class="bhc__extras">' + ex.slice(0, 4).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          (ex.length > 4 ? '<span class="bhc__meta">' + esc(T.andMore.replace('{n}', ex.length - 4)) + '</span>' : '')
          : '<p class="bhc__meta">' + esc(T.baseline) + '</p>') + '</div>';
    });
    h += '</div></section>';

    h += '<section aria-labelledby="bhc-all"><div class="bhc__bar"><h2 class="bhc__h2" id="bhc-all">' + esc(T.allTests) + '</h2>' +
      '<button type="button" class="bhc__switch" role="switch" aria-checked="' + S.diff + '" data-diff><span class="bhc__track" aria-hidden="true"></span>' + esc(T.diffOnly) + '</button></div>' +
      '<div class="bhc__list" style="margin-top:12px">';
    G.forEach(function (g, gi) {
      var vis = g.rows.filter(function (r) {
        var c = pk.filter(function (id) { return has(id, r); }).length;
        return c > 0 && (!S.diff || c < k);
      });
      if (!vis.length) return;
      var open = !S.closed[gi];
      h += '<div><button type="button" class="bhc__gbtn" aria-expanded="' + open + '" aria-controls="bhc-g' + gi + '" data-group="' + gi + '">' + chev + esc(g.title) + '<span class="bhc__gn">' + vis.length + ' ' + esc(T.itemsShort) + '</span></button>' +
        '<div id="bhc-g' + gi + '"' + (open ? '' : ' hidden') + '>';
      vis.forEach(function (r) {
        h += '<div class="bhc__grid bhc__row"><div class="bhc__span">' + esc(r[0]) + '</div>' +
          pk.map(function (id) { return '<div class="bhc__cell">' + (has(id, r) ? check : dash) + '</div>'; }).join('') + '</div>';
      });
      h += '</div></div>';
    });
    h += '</div></section>';

    h += '<section class="bhc__help"><div><strong style="font-size:20px">' + esc(T.helpTitle) + '</strong><br><span>' + esc(T.helpSub) + '</span></div><div style="display:flex;flex-wrap:wrap;gap:10px">' +
      '<a class="bhc__primary" href="tel:' + esc(D.phone) + '">' + esc(T.call) + ' ' + esc(D.phone) + '</a>' +
      (D.chatUrl ? '<a href="' + esc(D.chatUrl) + '">' + esc(T.chat) + '</a>' : '') +
      '<a href="' + esc(D.pdfUrl) + '" target="_blank" rel="noopener">' + esc(T.pdf) + '</a></div></section></div>';

    var focusKey = document.activeElement && root.contains(document.activeElement) ? keyOf(document.activeElement) : null;
    root.innerHTML = h;
    if (focusKey) { var el = root.querySelector(focusKey); if (el) el.focus(); }
  }
  function keyOf(el) {
    var a = ['data-age', 'data-sex', 'data-slot', 'data-group', 'data-diff'];
    for (var i = 0; i < a.length; i++) if (el.hasAttribute(a[i])) return '[' + a[i] + (el.getAttribute(a[i]) ? '="' + el.getAttribute(a[i]) + '"' : '') + ']';
    return null;
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !root.contains(b)) return;
    if (b.dataset.age) { S.age = b.dataset.age; S.picks = null; }
    else if (b.dataset.sex) { S.sex = b.dataset.sex; S.picks = null; }
    else if (b.hasAttribute('data-diff')) S.diff = !S.diff;
    else if (b.dataset.group) S.closed[b.dataset.group] = !S.closed[b.dataset.group];
    else return;
    render();
  });
  root.addEventListener('change', function (e) {
    var s = e.target;
    if (!s.matches('select[data-slot]')) return;
    var cur = picks(), i = Number(s.dataset.slot), v = Number(s.value), j = cur.indexOf(v);
    if (j > -1) cur[j] = cur[i]; /* already in another slot: swap */
    cur[i] = v; S.picks = cur; render();
  });
  (mq.addEventListener ? mq.addEventListener('change', render) : mq.addListener(render));
  render();
})();

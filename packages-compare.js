/* Bangkok Hospital – Check-up package compare v1.6.1
   Data comes live from Google Sheet (tabs: packages, tests, settings).
   CMS markup (optional): <div id="bhc-compare"></div>   — override sheet with data-sheet="SHEET_ID" */
(function () {
  'use strict';
  var me = document.currentScript;
  var SHEET_ID = '1BEa5rbVkOIxW-_tHWt_r6iyp01E7JGWHxIgZbBBgdZk';
  var F = 'font-family: var(--font-aktiv), var(--font-satoshi);';

  var EN = /^\/en(\/|$)/.test(location.pathname) || /^en/i.test(document.documentElement.lang || '');
  /* UI labels (not content) */
  var T_EN = { age: 'Age', sex: 'Sex', all: 'All', female: 'Female', male: 'Male', sexBoth: 'Female & Male', slot: 'Slot', normal: 'Regular', book: 'View package',
    pkgTitle: 'Packages', pkgSub: 'Choose the packages you want to compare',
    highlights: 'Package highlights', approx: 'approx.', highlightsSub: 'Overview and what each package adds compared with the others in the table', items: 'tests', itemsShort: 'tests',
    nonEst: 'No exercise stress test', andMore: '+ {n} more', less: 'Show less', baseline: 'All the essential tests at the best value', allTests: 'All tests',
    diffOnly: 'Show differences only', yes: 'Included', no: 'Not included', chat: 'Chat with us', pdf: 'Download PDF', loading: 'Loading packages…', error: 'Could not load the packages. See the full table in the PDF.' };
  var T = { age: 'อายุ', sex: 'เพศ', all: 'ทั้งหมด', female: 'หญิง', male: 'ชาย', sexBoth: 'หญิง & ชาย', slot: 'ช่องที่', normal: 'ปกติ', book: 'เลือกดู',
    highlights: 'จุดเด่นแพ็กเกจ', approx: 'ประมาณ', highlightsSub: 'ภาพรวมและสิ่งที่ได้เพิ่ม เมื่อเทียบกับแพ็กเกจอื่นในตาราง', items: 'รายการตรวจ', itemsShort: 'รายการ',
    nonEst: 'ไม่รวมวิ่งสายพาน', andMore: 'และอีก {n} รายการ', less: 'ย่อ', baseline: 'รายการพื้นฐานครบ ในราคาที่คุ้มที่สุด', allTests: 'รายการตรวจทั้งหมด',
    diffOnly: 'แสดงเฉพาะที่แตกต่าง', yes: 'มี', no: 'ไม่มี', chat: 'แชทกับเจ้าหน้าที่', pdf: 'ดาวน์โหลด PDF', loading: 'กำลังโหลดข้อมูลแพ็กเกจ…', error: 'โหลดข้อมูลไม่สำเร็จ ดูตารางฉบับเต็มได้ที่ PDF',
    pkgTitle: 'แพ็กเกจ', pkgSub: 'เลือกแพ็กเกจที่ต้องการเปรียบเทียบ' };
  if (EN) T = T_EN;
  var AGES = EN ? [['u30', 'Under 30'], ['30-40', '30–40'], ['40-50', '40–50'], ['50-59', '50–59'], ['60+', '60+']] : [['u30', 'ต่ำกว่า 30'], ['30-40', '30–40'], ['40-50', '40–50'], ['50-59', '50–59'], ['60+', '60 ขึ้นไป']];

  var CSS = `/* Bangkok Hospital – Check-up package compare v1.0.0 (scoped: .bhc) */
.bhc{--bhc-accent:#0B3D91;--bhc-accent-ink:#fff;--bhc-ink:#1A2233;--bhc-muted:#4B5565;--bhc-line:#E3E8F0;--bhc-soft:#F4F7FB;--bhc-ok:#0E7C4A;--bhc-save-bg:#FFEDD5;--bhc-save-ink:#9A3412;--bhc-sticky-top:0px;
  font-family:inherit;color:var(--bhc-ink);line-height:1.6;background:transparent}
.bhc *,.bhc *::before,.bhc *::after{box-sizing:border-box}
.bhc button,.bhc select{font:inherit;color:inherit}
.bhc__wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.bhc__hero{padding:32px 0 24px}
.bhc__h1{text-align:center;margin:0 0 6px;font-size:clamp(26px,4vw,38px);line-height:1.3;color:var(--bhc-accent);font-weight:700}
.bhc__lead{text-align:center;margin:0 0 18px;color:#3A4456;font-size:17px}
.bhc__filters{display:flex;flex-wrap:wrap;gap:16px 36px}
.bhc__flabel{display:block;font-size:14px;font-weight:600;color:var(--bhc-muted);margin-bottom:8px}
.bhc__chips{display:flex;flex-wrap:wrap;gap:8px}
.bhc__chip{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #C9D2E0;background:#fff;font-weight:600;cursor:pointer}
.bhc__chip[aria-pressed="true"]{background:var(--bhc-accent);border-color:var(--bhc-accent);color:var(--bhc-accent-ink)}
.bhc__grid{display:grid;gap:24px;grid-template-columns:minmax(180px,1fr) repeat(2,minmax(0,1.6fr))}
.bhc--2 .bhc__grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.bhc--2 .bhc__span{grid-column:1/-1}
.bhc--2 .bhc__lblcol{display:none}
.bhc__sticky{position:relative;z-index:50;background:#fff;border-bottom:1px solid var(--bhc-line);box-shadow:0 4px 14px rgba(16,24,40,.06);padding:14px 0}
.bhc__slot{display:flex;flex-direction:column;gap:6px;min-width:0}
.bhc__slotlbl{font-size:12px;color:var(--bhc-muted)}
.bhc__select{width:100%;min-height:44px;padding:0 10px;border:1px solid #C9D2E0;border-radius:10px;background:#fff;font-weight:600}
.bhc__price{font-size:24px;font-weight:700;color:var(--bhc-accent)}
.bhc--2 .bhc__price{font-size:20px}
.bhc__save{font-size:12px;font-weight:700;padding:1px 6px;border-radius:6px;background:var(--bhc-save-bg);color:var(--bhc-save-ink);margin-left:6px;vertical-align:middle}
.bhc__meta{font-size:13px;color:#5B6475}
.bhc__btn{min-height:40px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;background:var(--bhc-accent);color:var(--bhc-accent-ink)!important;font-weight:600;text-decoration:none;padding:0 16px}
.bhc__body{padding:24px 0 56px;display:flex;flex-direction:column;gap:24px}
.bhc__card{background:#fff;border:1px solid var(--bhc-line);border-radius:16px;padding:20px}
.bhc__h2{margin:0;font-size:20px;font-weight:700}
.bhc__big{font-size:26px;font-weight:700;line-height:1.2}
.bhc__tag{display:inline-block;font-size:11px;font-weight:600;line-height:18px;padding:0 7px;border-radius:999px;background:#F3EEFA;color:#5B2E91;vertical-align:1px;white-space:nowrap}
.bhc__extras{margin:8px 0 0;padding:0;list-style:none;font-size:14px}
.bhc__extras li::before{content:"+ ";color:var(--bhc-ok);font-weight:700}
.bhc__bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px}
.bhc__switch{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 14px;border:1px solid #C9D2E0;border-radius:999px;background:#fff;cursor:pointer}
.bhc__track{position:relative;width:36px;height:20px;border-radius:999px;background:#C9D2E0;transition:background .15s}
.bhc__track::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
.bhc__switch[aria-checked="true"] .bhc__track{background:var(--bhc-accent)}
.bhc__switch[aria-checked="true"] .bhc__track::after{left:18px}
.bhc__list{background:#fff;border:1px solid var(--bhc-line);border-radius:16px;overflow:hidden}
.bhc__gbtn{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:0 20px;border:0;border-top:1px solid var(--bhc-line);background:#F8FAFD;font-weight:700;color:var(--bhc-accent);text-align:left;cursor:pointer}
.bhc__list>div:first-child .bhc__gbtn{border-top:0}
.bhc__gbtn svg{transition:transform .15s}
.bhc__gbtn[aria-expanded="true"] svg{transform:rotate(90deg)}
.bhc__gn{margin-left:auto;font-weight:500;font-size:14px;color:var(--bhc-muted)}
.bhc__row{padding:10px 20px;border-top:1px solid #EEF1F5;align-items:center}
.bhc__cell{display:flex;justify-content:center}
.bhc__no{color:#9AA3B2;font-size:18px;line-height:22px}
.bhc__help{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:24px;border-radius:16px;background:var(--bhc-accent);color:var(--bhc-accent-ink)}
.bhc__help a{min-height:44px;display:inline-flex;align-items:center;padding:0 20px;border-radius:10px;border:1px solid #fff;color:#fff;font-weight:600;text-decoration:none}
.bhc__help a.bhc__primary{background:#fff;color:var(--bhc-accent)}
.bhc :focus-visible{outline:3px solid #F5A524;outline-offset:2px}
.bhc__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.bhc *{transition:none!important}}
.page-wrapper .tw-max-w-2xl:has(#bhc-compare){max-width:1000px}

.bhc a.bhc__btn{display:inline-flex!important;align-items:center;justify-content:center;min-height:40px!important;padding:0 16px!important;background:var(--bhc-accent)!important;color:#fff!important;border-radius:10px;text-decoration:none!important;border:0!important}
.bhc a.bhc__btn span{color:#fff!important}
.bhc .bhc__lblcol h2,.bhc h2.bhc__h2{margin:0 0 4px!important;font-size:20px!important;line-height:1.3!important;font-weight:700!important;color:var(--bhc-accent)}
.bhc__sticky.is-stuck{position:fixed;top:var(--bhc-sticky-top);padding:8px 0}
.bhc__sticky.is-stuck .bhc__lblcol .bhc__meta,.bhc__sticky.is-stuck .bhc__slotmeta{display:none!important}
.bhc__sticky.is-stuck .bhc__price{font-size:18px}
.bhc__sticky.is-stuck .bhc__slot{gap:4px}
.bhc__sticky.is-stuck a.bhc__btn{min-height:34px!important}
.bhc__imgwrap{display:block;width:100%;border-radius:12px;overflow:hidden;line-height:0}
.bhc__img{display:block;width:100%;height:auto;transition:transform .2s}
.bhc__sticky.is-stuck .bhc__slot:has(.bhc__imgwrap){display:grid;grid-template-columns:56px minmax(0,1fr);column-gap:10px;row-gap:4px;align-items:center}
.bhc__sticky.is-stuck .bhc__slot>*{grid-column:2}
.bhc__sticky.is-stuck .bhc__imgwrap{grid-column:1;grid-row:1/span 3;align-self:start;width:56px;border-radius:8px}
.bhc--2 .bhc__sticky.is-stuck .bhc__slot:has(.bhc__imgwrap){grid-template-columns:40px minmax(0,1fr)}
.bhc--2 .bhc__sticky.is-stuck .bhc__imgwrap{width:40px;border-radius:6px}
.bhc__save,.bhc__price{white-space:nowrap}
.bhc--2 .bhc__sticky.is-stuck .bhc__tag{display:none}
.bhc--2 .bhc__sticky.is-stuck .bhc__price{font-size:16px}
.bhc--2 .bhc__sticky.is-stuck .bhc__save{margin-left:4px}
.bhc__imgwrap:hover .bhc__img{transform:scale(1.02)}
.bhc__totrow{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.bhc__gbtn .bhc__gn{color:var(--bhc-muted)}
.bhc select.bhc__select,.bhc select.bhc__select option{font-family:var(--font-aktiv),var(--font-satoshi)!important;font-size:15px!important;line-height:1.4!important;font-weight:600}
.bhc .bhc__gbtn{color:var(--bhc-accent);font-weight:700;font-size:16px}
.bhc .bhc__more{color:var(--bhc-accent);font-weight:600;font-size:14px}
.bhc__more{border:0;background:none;padding:6px 0;margin-top:4px;color:var(--bhc-accent);font-weight:600;font-size:14px;cursor:pointer;text-decoration:underline;text-underline-offset:3px;min-height:36px}
.bhc__state{padding:40px 20px;text-align:center;color:var(--bhc-muted)}
`;

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sp = function (cls, txt, extra) { return '<span' + (cls ? ' class="' + cls + '"' : '') + ' style="' + F + (extra || '') + '">' + txt + '</span>'; };
  var pp = function (cls, txt) { return '<p' + (cls ? ' class="' + cls + '"' : '') + ' style="' + F + '">' + txt + '</p>'; };
  var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
  var truthy = function (v) { return /^(true|1|yes|y|✓|x)$/i.test(String(v).trim()); };
  var link = function (u) { u = String(u || '').trim(); return EN ? u.replace(/(bangkokhospital\.com)\/th\//i, '$1/en/') : u; };
  var num = function (v) { return Number(String(v).replace(/[^\d.]/g, '')) || 0; };

  function csv(text) {
    var rows = [], row = [], cur = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
  }
  function getTab(id, name) {
    var url = 'https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?tqx=out:csv&headers=1&sheet=' + encodeURIComponent(name) + '&_=' + Math.floor(Date.now() / 60000);
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(name + ' ' + r.status); return r.text(); }).then(function (t) {
      if (/^\s*</.test(t)) throw new Error(name + ': sheet not public');
      return csv(t);
    });
  }
  function build(pk, ts, st) {
    var col = function (head, name) { for (var i = 0; i < head.length; i++) if (String(head[i]).trim().toLowerCase().indexOf(name) === 0) return i; return -1; };
    var pick = function (r, i, fb) { var v = i > -1 ? String(r[i] || '').trim() : ''; return EN && v ? v : fb; };
    var sh = st[0] || [], sEn = col(sh, 'value_en'), S = {};
    st.slice(1).forEach(function (r) { if (r[0]) S[r[0].trim()] = pick(r, sEn, (r[1] || '').trim()); });
    var ph = pk[0] || [], cName = col(ph, 'name_en'), cAge = col(ph, 'age_label_en'), cDur = col(ph, 'duration_en'), cImg = col(ph, 'image_url'), cImgEn = col(ph, 'image_url_en'), P = [];
    pk.slice(1).forEach(function (r, i) {
      if (!r[0] || (r[10] !== undefined && r[10] !== '' && !truthy(r[10]))) return;
      P.push({ id: i, key: r[0].trim(), name: pick(r, cName, r[1]), sex: (r[2] || 'both').trim().toLowerCase(), age: pick(r, cAge, r[3]),
        ages: String(r[4] || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean),
        hrs: pick(r, cDur, r[5]), full: num(r[6]), price: num(r[7]), nonEst: truthy(r[8]), book: (r[9] || '').trim(), img: pick(r, cImgEn, cImg > -1 ? String(r[cImg] || '').trim() : '') });
    });
    var head = ts[0].map(function (h) { return String(h).trim(); }), cG = col(head, 'group_en'), cT = col(head, 'test_en'), G = [], gi = {};
    ts.slice(1).forEach(function (r) {
      if (!r[1]) return;
      var g = pick(r, cG, (r[0] || '').trim() || '-');
      if (!(g in gi)) { gi[g] = G.length; G.push({ title: g, rows: [] }); }
      var has = P.filter(function (p) { var c = head.indexOf(p.key); return c > -1 && truthy(r[c] || ''); }).map(function (p) { return p.id; });
      G[gi[g]].rows.push([pick(r, cT, r[1]), has]);
    });
    return { P: P, G: G, S: S };
  }

  function boot() {
    if (!document.getElementById('bhc-compare-css')) {
      var st = document.createElement('style'); st.id = 'bhc-compare-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var root = document.getElementById('bhc-compare');
    if (!root) { root = document.createElement('div'); root.id = 'bhc-compare'; if (me && me.parentNode) me.parentNode.insertBefore(root, me); else document.body.appendChild(root); }
    root.className = 'bhc';
    root.innerHTML = '<div class="bhc__state">' + sp('', esc(T.loading)) + '</div>';
    var id = root.getAttribute('data-sheet') || SHEET_ID;
    Promise.all([getTab(id, 'packages'), getTab(id, 'tests'), getTab(id, 'settings')])
      .then(function (r) { var d = build(r[0], r[1], r[2]); if (!d.P.length) throw new Error('no packages'); run(root, d); })
      .catch(function (e) {
        console.error('[bhc-compare]', e);
        root.innerHTML = '<div class="bhc__state">' + pp('', esc(T.error)) + '</div>';
      });
  }

  function run(root, data) {
    var P = data.P, G = data.G, C = data.S;
    var SEX = { both: T.sexBoth, m: T.male, f: T.female };
    var mq = window.matchMedia('(min-width: 768px)');
    var S = { age: C.default_age || '40-50', sex: 'all', picks: null, diff: true, closed: {}, more: {} };
    var byId = function (id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; };
    var rows = []; G.forEach(function (g) { g.rows.forEach(function (r) { rows.push(r); }); });
    var has = function (id, r) { return r[1].indexOf(id) > -1; };
    var n = function () { return Math.min(2, P.length); };

    var ok = function (p) { return S.sex === 'all' || p.sex === 'both' || p.sex === S.sex; };
    function autoPick() {
      var m = P.filter(function (p) { return p.ages.indexOf(S.age) > -1 && ok(p); }).map(function (p) { return p.id; });
      var last = m.length ? m[m.length - 1] : P[0].id;
      var rest = P.filter(function (p) { return ok(p) && m.indexOf(p.id) < 0; });
      var after = rest.filter(function (p) { return p.id > last; }).map(function (p) { return p.id; });
      var before = rest.filter(function (p) { return p.id < last; }).map(function (p) { return p.id; }).reverse();
      return m.concat(after, before);
    }
    function picks() {
      var k = n(), a = (S.picks || autoPick()).filter(function (id) { var p = byId(id); return p && ok(p); }).slice(0, k);
      for (var i = 0; a.length < k && i < P.length; i++) if (ok(P[i]) && a.indexOf(P[i].id) < 0) a.push(P[i].id);
      return a;
    }
    var check = '<svg role="img" aria-label="' + esc(T.yes) + '" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E7C4A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var dash = sp('bhc__no', '–', '" role="img" aria-label="' + esc(T.no));
    var chev = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

    function render() {
      var pk = picks(), k = pk.length;
      root.className = 'bhc' + (mq.matches ? '' : ' bhc--2');
      var chips = function (list, key) {
        return list.map(function (c) { return '<button type="button" class="bhc__chip" data-' + key + '="' + esc(c[0]) + '" aria-pressed="' + (S[key] === c[0]) + '">' + sp('', esc(c[1])) + '</button>'; }).join('');
      };
      var opts = P.filter(ok).map(function (p) { return '<option value="' + p.id + '">' + esc(p.name + ' · ' + p.age) + '</option>'; }).join('');

      var h = '<section class="bhc__hero"><div class="bhc__wrap">' +
        (C.title ? '<h1 class="bhc__h1">' + esc(C.title) + '</h1>' : '') + (C.lead ? pp('bhc__lead', esc(C.lead)) : '') +
        '<div class="bhc__filters"><div>' + sp('bhc__flabel', esc(T.age), '" id="bhc-age') + '<div class="bhc__chips" role="group" aria-labelledby="bhc-age">' + chips(AGES, 'age') + '</div></div>' +
        '<div>' + sp('bhc__flabel', esc(T.sex), '" id="bhc-sex') + '<div class="bhc__chips" role="group" aria-labelledby="bhc-sex">' + chips([['all', T.all], ['f', T.female], ['m', T.male]], 'sex') + '</div></div></div></div></section>';

      h += '<div class="bhc__pin"><div class="bhc__sticky"><div class="bhc__wrap bhc__grid"><div class="bhc__lblcol"><h2>' + esc(T.pkgTitle) + '</h2>' + sp('bhc__meta', esc(T.pkgSub)) + '</div>';
      pk.forEach(function (id, i) {
        var p = byId(id);
        h += '<div class="bhc__slot">' + (p.img ? '<a class="bhc__imgwrap" href="' + esc(link(p.book || C.book_url) || '#') + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img class="bhc__img" src="' + esc(p.img) + '" alt="" loading="lazy" decoding="async"></a>' : '') + '<label><span class="bhc__sr" style="' + F + '">' + esc(T.pkgTitle) + ' ' + (i + 1) + '</span>' +
          '<select class="bhc__select" data-slot="' + i + '">' + opts.replace('value="' + id + '"', 'value="' + id + '" selected') + '</select></label>' +
          '<div>' + sp('bhc__price', '฿' + fmt(p.price)) + (p.full > p.price ? sp('bhc__save', '-' + Math.round((1 - p.price / p.full) * 100) + '%') : '') + (p.nonEst ? ' ' + sp('bhc__tag', esc(T.nonEst), 'margin-left:4px;') : '') + '</div>' +
          (p.full > p.price ? sp('bhc__meta bhc__slotmeta', esc(T.normal) + ' <s>฿' + fmt(p.full) + '</s>', 'display:block;margin-top:-4px;') : '') +
          sp('bhc__meta bhc__slotmeta', esc(SEX[p.sex] || p.sex) + ' · ' + esc(p.age), 'display:block;') +
          '<a class="bhc__btn" href="' + esc(link(p.book || C.book_url) || '#') + '" target="_blank" rel="noopener" data-bhc-book="' + esc(p.name) + '">' + sp('', esc(T.book)) + '</a></div>';
      });
      h += '</div></div></div>';

      h += '<div class="bhc__wrap bhc__body"><section class="bhc__card" aria-labelledby="bhc-hl"><div class="bhc__grid">' +
        '<div class="bhc__span"><h2 class="bhc__h2" id="bhc-hl">' + esc(T.highlights) + '</h2>' + sp('bhc__meta', esc(T.highlightsSub)) + '</div>';
      pk.forEach(function (id, i) {
        var p = byId(id);
        var ex = rows.filter(function (r) { return has(id, r) && pk.some(function (o) { return o !== id && !has(o, r); }); }).map(function (r) { return r[0]; });
        var total = rows.filter(function (r) { return has(id, r); }).length;
        var open = !!S.more[id], shown = open ? ex : ex.slice(0, 4);
        h += '<div>' + sp('bhc__sr', esc(p.name) + ': ') + '<div class="bhc__totrow">' + sp('bhc__big', total) + sp('bhc__meta', esc(T.items) + ' · ' + esc(T.approx) + ' ' + esc(p.hrs)) + '</div>' +
          (ex.length ? '<ul class="bhc__extras" id="bhc-ex' + i + '">' + shown.map(function (x) { return '<li>' + sp('', esc(x)) + '</li>'; }).join('') + '</ul>' +
            (ex.length > 4 ? '<button type="button" class="bhc__more" data-more="' + id + '" aria-expanded="' + open + '" aria-controls="bhc-ex' + i + '">' + sp('', esc(open ? T.less : T.andMore.replace('{n}', ex.length - 4))) + '</button>' : '')
            : '<p class="bhc__baseline" style="' + F + 'margin:8px 0 0;font-size:14px;color:var(--bhc-ink)">' + esc(T.baseline) + '</p>') + '</div>';
      });
      h += '</div></section>';

      h += '<section aria-labelledby="bhc-all"><div class="bhc__bar"><h2 class="bhc__h2" id="bhc-all">' + esc(T.allTests) + '</h2>' +
        '<button type="button" class="bhc__switch" role="switch" aria-checked="' + S.diff + '" data-diff>' + sp('bhc__track', '', '" aria-hidden="true') + sp('', esc(T.diffOnly)) + '</button></div>' +
        '<div class="bhc__list" style="margin-top:12px">';
      G.forEach(function (g, gi) {
        var vis = g.rows.filter(function (r) { var c = pk.filter(function (id) { return has(id, r); }).length; return c > 0 && (!S.diff || c < k); });
        if (!vis.length) return;
        var open = !S.closed[gi];
        h += '<div><button type="button" class="bhc__gbtn" aria-expanded="' + open + '" aria-controls="bhc-g' + gi + '" data-group="' + gi + '">' + chev + sp('', esc(g.title)) + sp('bhc__gn', vis.length + ' ' + esc(T.itemsShort)) + '</button>' +
          '<div id="bhc-g' + gi + '"' + (open ? '' : ' hidden') + '>';
        vis.forEach(function (r) {
          h += '<div class="bhc__grid bhc__row"><div class="bhc__span">' + sp('', esc(r[0])) + '</div>' + pk.map(function (id) { return '<div class="bhc__cell">' + (has(id, r) ? check : dash) + '</div>'; }).join('') + '</div>';
        });
        h += '</div></div>';
      });
      h += '</div></section>';

      h += '<section class="bhc__help"><div>' + (C.help_title ? sp('', esc(C.help_title), 'font-size:20px;font-weight:700;display:block;') : '') + (C.help_sub ? sp('', esc(C.help_sub)) : '') + '</div><div style="display:flex;flex-wrap:wrap;gap:10px">' +
        (C.phone ? '<a class="bhc__primary" href="tel:' + esc(C.phone.replace(/[^\d+]/g, '')) + '">' + sp('', esc(C.phone_label || C.phone)) + '</a>' : '') +
        (C.chat_url ? '<a href="' + esc(link(C.chat_url)) + '">' + sp('', esc(T.chat)) + '</a>' : '') +
        (C.pdf_url ? '<a href="' + esc(C.pdf_url) + '" target="_blank" rel="noopener">' + sp('', esc(T.pdf)) + '</a>' : '') + '</div></section></div>';

      var fk = document.activeElement && root.contains(document.activeElement) ? keyOf(document.activeElement) : null;
      root.innerHTML = h;
      if (fk) { var el = root.querySelector(fk); if (el) el.focus(); }
      pin();
    }
    function pin() {
      var wrap = root.querySelector('.bhc__pin'), st = wrap && wrap.firstChild;
      if (!st) return;
      var top = parseFloat(getComputedStyle(root).getPropertyValue('--bhc-sticky-top')) || 0;
      if (!st.classList.contains('is-stuck')) wrap.style.minHeight = st.offsetHeight + 'px';
      var w = wrap.getBoundingClientRect(), r = root.getBoundingClientRect();
      var stuck = w.bottom < top + 80 && r.bottom > top + 200;
      st.classList.toggle('is-stuck', stuck);
      if (stuck) { st.style.left = r.left + 'px'; st.style.width = r.width + 'px'; }
      else { st.style.left = ''; st.style.width = ''; }
    }
    var raf = 0;
    var onScroll = function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; pin(); }); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    function keyOf(el) {
      var a = ['data-age', 'data-sex', 'data-slot', 'data-group', 'data-diff', 'data-more'];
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
      else if (b.dataset.more) S.more[b.dataset.more] = !S.more[b.dataset.more];
      else return;
      render();
    });
    root.addEventListener('error', function (e) {
      var t = e.target; if (t && t.tagName === 'IMG' && t.parentNode) t.parentNode.style.display = 'none';
    }, true);
    root.addEventListener('change', function (e) {
      var s = e.target; if (!s.matches('select[data-slot]')) return;
      var cur = picks(), i = Number(s.dataset.slot), v = Number(s.value), j = cur.indexOf(v);
      if (j > -1) cur[j] = cur[i];
      cur[i] = v; S.picks = cur; render();
    });
    (mq.addEventListener ? mq.addEventListener('change', render) : mq.addListener(render));
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* Bangkok Hospital – Check-up package compare v1.1.0 (single file: data + CSS + logic)
   CMS markup:  <div id="bhc-compare"></div>   (optional — if missing, the widget renders where this script is embedded) */
(function () {
  'use strict';
  var me = document.currentScript;

  /* ===== DATA: edit prices / tests here ==== */
  var D = {
 "defaultAge": "40-50",
 "phone": "1719",
 "chatUrl": "",
 "bookUrl": "https://www.bangkokhospital.com/th/bangkok/appointment",
 "pdfUrl": "https://static.bangkokhospital.com/uploads/2026/02/HDC-Package-Check-up-2026-TH-V2-76-63.pdf",
 "ageChips": [
  [
   "u30",
   "ต่ำกว่า 30"
  ],
  [
   "30-40",
   "30–40"
  ],
  [
   "40-50",
   "40–50"
  ],
  [
   "50-59",
   "50–59"
  ],
  [
   "60+",
   "60 ขึ้นไป"
  ]
 ],
 "packages": [
  {
   "id": 0,
   "name": "Essence",
   "sex": "both",
   "age": "< 30 ปี",
   "ages": [
    "u30"
   ],
   "hrs": "1–2",
   "full": 12355,
   "price": 5500
  },
  {
   "id": 1,
   "name": "Superior",
   "sex": "both",
   "age": "30–40 ปี",
   "ages": [
    "30-40"
   ],
   "hrs": "2",
   "full": 24655,
   "price": 13500
  },
  {
   "id": 2,
   "name": "Prestige Male (NON EST)",
   "sex": "m",
   "age": "40–50 ปี",
   "ages": [
    "40-50"
   ],
   "hrs": "3",
   "full": 35265,
   "price": 15900,
   "nonEst": true
  },
  {
   "id": 3,
   "name": "Prestige Female (NON EST)",
   "sex": "f",
   "age": "40–50 ปี",
   "ages": [
    "40-50"
   ],
   "hrs": "4",
   "full": 42255,
   "price": 22000,
   "nonEst": true
  },
  {
   "id": 4,
   "name": "Prestige Male",
   "sex": "m",
   "age": "40–50 ปี",
   "ages": [
    "40-50"
   ],
   "hrs": "4",
   "full": 40655,
   "price": 18900
  },
  {
   "id": 5,
   "name": "Prestige Female",
   "sex": "f",
   "age": "40–50 ปี",
   "ages": [
    "40-50"
   ],
   "hrs": "4",
   "full": 47655,
   "price": 25000
  },
  {
   "id": 6,
   "name": "Signature Male",
   "sex": "m",
   "age": "50+ ปี",
   "ages": [
    "50-59",
    "60+"
   ],
   "hrs": "4",
   "full": 53005,
   "price": 28000
  },
  {
   "id": 7,
   "name": "Signature Female",
   "sex": "f",
   "age": "50+ ปี",
   "ages": [
    "50-59",
    "60+"
   ],
   "hrs": "4",
   "full": 59995,
   "price": 33500
  },
  {
   "id": 8,
   "name": "Longevity Male",
   "sex": "m",
   "age": "60+ ปี",
   "ages": [
    "60+"
   ],
   "hrs": "5",
   "full": 58953,
   "price": 31500
  },
  {
   "id": 9,
   "name": "Longevity Female",
   "sex": "f",
   "age": "60+ ปี",
   "ages": [
    "60+"
   ],
   "hrs": "6",
   "full": 64425,
   "price": 35000
  }
 ],
 "groups": [
  {
   "title": "หัวใจและหลอดเลือด",
   "rows": [
    [
     "คลื่นไฟฟ้าหัวใจ (EKG)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ความแข็งตัวของหลอดเลือด",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "วิ่งสายพาน หรือ Echo หัวใจ",
     [
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "หลอดเลือดคอที่ไปเลี้ยงสมอง",
     [
      6,
      7,
      8,
      9
     ]
    ]
   ]
  },
  {
   "title": "คัดกรองมะเร็ง",
   "rows": [
    [
     "มะเร็งต่อมลูกหมาก (PSA)",
     [
      2,
      4,
      6,
      8
     ]
    ],
    [
     "มะเร็งลำไส้ใหญ่ (CEA)",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "มะเร็งตับ (AFP)",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "มะเร็งปากมดลูก",
     [
      3,
      5,
      7,
      9
     ]
    ],
    [
     "แมมโมแกรม + อัลตราซาวนด์เต้านม",
     [
      3,
      5,
      7,
      9
     ]
    ]
   ]
  },
  {
   "title": "รังสีวิทยา",
   "rows": [
    [
     "เอกซเรย์ปอดและหัวใจ",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "อัลตราซาวนด์ช่องท้อง",
     [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ภาวะกระดูกพรุน",
     [
      6,
      7,
      8,
      9
     ]
    ],
    [
     "มวลกล้ามเนื้อและองค์ประกอบร่างกาย",
     [
      8,
      9
     ]
    ]
   ]
  },
  {
   "title": "การตรวจพื้นฐาน",
   "rows": [
    [
     "สัญญาณชีพ และดัชนีมวลกาย",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ตรวจร่างกายโดยแพทย์",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ตรวจตาโดยจักษุแพทย์",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "คัดกรองการได้ยิน",
     [
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ความสมบูรณ์ของเม็ดเลือด (CBC)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ปัสสาวะ",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "เลือดแฝงในอุจจาระ",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "แรงบีบกล้ามเนื้อมือ",
     [
      8,
      9
     ]
    ]
   ]
  },
  {
   "title": "น้ำตาลและไขมัน",
   "rows": [
    [
     "น้ำตาลในเลือด (FBS)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "น้ำตาลสะสม (HbA1c)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "คอเลสเตอรอล",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ไขมันดี (HDL)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ไขมันเลว (LDL)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ไตรกลีเซอไรด์",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ]
   ]
  },
  {
   "title": "ไต ตับ และกรดยูริก",
   "rows": [
    [
     "BUN",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "Creatinine (plus GFR)",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "กรดยูริก",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "SGPT",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "SGOT",
     [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "Alkaline phosphatase",
     [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "GGT",
     [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "Bilirubin",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "Total Protein",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ]
   ]
  },
  {
   "title": "ไทรอยด์และฮอร์โมน",
   "rows": [
    [
     "TSH",
     [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "Free T4",
     [
      6,
      7,
      8,
      9
     ]
    ],
    [
     "Free T3",
     [
      6,
      7,
      8,
      9
     ]
    ],
    [
     "ฮอร์โมนเพศชาย",
     [
      8
     ]
    ]
   ]
  },
  {
   "title": "วิตามินและแร่ธาตุ",
   "rows": [
    [
     "วิตามิน B12",
     [
      8,
      9
     ]
    ],
    [
     "วิตามิน D",
     [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
     ]
    ],
    [
     "แคลเซียม",
     [
      8,
      9
     ]
    ],
    [
     "ฟอสเฟต",
     [
      8,
      9
     ]
    ]
   ]
  }
 ],
 "text": {
  "title": "เปรียบเทียบแพ็กเกจตรวจสุขภาพ 2569",
  "lead": "บอกอายุและเพศ เราจะเลือกแพ็กเกจมาเทียบให้ เปลี่ยนแพ็กเกจในแต่ละช่องได้ตลอด",
  "age": "อายุ",
  "sex": "เพศ",
  "all": "ทั้งหมด",
  "female": "หญิง",
  "male": "ชาย",
  "sexBoth": "หญิง & ชาย",
  "slot": "ช่องที่",
  "normal": "ปกติ",
  "book": "ทำนัด",
  "highlights": "ไฮไลต์",
  "highlightsSub": "ภาพรวมและสิ่งที่ได้เพิ่ม เมื่อเทียบกับแพ็กเกจอื่นในตาราง",
  "items": "รายการตรวจ",
  "itemsShort": "รายการ",
  "hrs": "ชม.",
  "nonEst": "ไม่รวมวิ่งสายพาน",
  "andMore": "และอีก {n} รายการ",
  "baseline": "รายการพื้นฐานครบ ในราคาที่คุ้มที่สุด",
  "allTests": "รายการตรวจทั้งหมด",
  "diffOnly": "แสดงเฉพาะที่แตกต่าง",
  "yes": "มี",
  "no": "ไม่มี",
  "helpTitle": "ยังเลือกไม่ได้? ให้เราช่วย",
  "helpSub": "คุยกับเจ้าหน้าที่ หรือดาวน์โหลดตารางฉบับเต็ม",
  "call": "โทร",
  "chat": "แชทกับเจ้าหน้าที่",
  "pdf": "ดาวน์โหลด PDF"
 }
};

  /* ===== CSS (scoped to .bhc) ===== */
  var CSS = `/* Bangkok Hospital – Check-up package compare v1.0.0 (scoped: .bhc) */
.bhc{--bhc-accent:#0B3D91;--bhc-accent-ink:#fff;--bhc-ink:#1A2233;--bhc-muted:#4B5565;--bhc-line:#E3E8F0;--bhc-soft:#F4F7FB;--bhc-ok:#0E7C4A;--bhc-save-bg:#FFEDD5;--bhc-save-ink:#9A3412;--bhc-sticky-top:0px;
  font-family:inherit;color:var(--bhc-ink);line-height:1.6;background:var(--bhc-soft)}
.bhc *,.bhc *::before,.bhc *::after{box-sizing:border-box}
.bhc button,.bhc select{font:inherit;color:inherit}
.bhc__wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.bhc__hero{background:#fff;border-bottom:1px solid var(--bhc-line);padding:32px 0 24px}
.bhc__h1{margin:0 0 6px;font-size:clamp(26px,4vw,38px);line-height:1.3;color:var(--bhc-accent);font-weight:700}
.bhc__lead{margin:0 0 18px;color:#3A4456;font-size:17px}
.bhc__filters{display:flex;flex-wrap:wrap;gap:16px 36px}
.bhc__flabel{display:block;font-size:14px;font-weight:600;color:var(--bhc-muted);margin-bottom:8px}
.bhc__chips{display:flex;flex-wrap:wrap;gap:8px}
.bhc__chip{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #C9D2E0;background:#fff;font-weight:600;cursor:pointer}
.bhc__chip[aria-pressed="true"]{background:var(--bhc-accent);border-color:var(--bhc-accent);color:var(--bhc-accent-ink)}
.bhc__grid{display:grid;gap:16px;grid-template-columns:minmax(200px,1.2fr) repeat(3,minmax(0,1fr))}
.bhc--2 .bhc__grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.bhc--2 .bhc__span{grid-column:1/-1}
.bhc--2 .bhc__lblcol{display:none}
.bhc__sticky{position:sticky;top:var(--bhc-sticky-top);z-index:20;background:rgba(255,255,255,.97);border-bottom:1px solid var(--bhc-line);box-shadow:0 4px 14px rgba(16,24,40,.06);padding:14px 0}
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
.bhc__tag{display:inline-block;font-size:12px;font-weight:600;padding:2px 8px;border-radius:999px;background:#F3EEFA;color:#5B2E91}
.bhc__extras{margin:8px 0 0;padding:0;list-style:none;font-size:14px}
.bhc__extras li::before{content:"+ ";color:var(--bhc-ok);font-weight:700}
.bhc__bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px}
.bhc__switch{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 14px;border:1px solid #C9D2E0;border-radius:999px;background:#fff;cursor:pointer}
.bhc__track{position:relative;width:36px;height:20px;border-radius:999px;background:#C9D2E0;transition:background .15s}
.bhc__track::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
.bhc__switch[aria-checked="true"] .bhc__track{background:var(--bhc-accent)}
.bhc__switch[aria-checked="true"] .bhc__track::after{left:18px}
.bhc__list{background:#fff;border:1px solid var(--bhc-line);border-radius:16px;overflow:hidden}
.bhc__gbtn{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:0 20px;border:0;border-top:1px solid var(--bhc-line);background:#F8FAFD;font-weight:700;text-align:left;cursor:pointer}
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
`;

  function boot() {
  if (!document.getElementById('bhc-compare-css')) {
    var st = document.createElement('style'); st.id = 'bhc-compare-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  var root = document.getElementById('bhc-compare');
  if (!root) {
    root = document.createElement('div'); root.id = 'bhc-compare';
    if (me && me.parentNode) me.parentNode.insertBefore(root, me); else document.body.appendChild(root);
  }
  root.className = 'bhc';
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

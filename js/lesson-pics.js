/* Drawings for the slide lessons. Plain SVG on a 320-wide grid so labels stay readable on a phone.
   Colors come from tokens.css through the lp- classes, so both themes work. */
var LessonPics = (function () {
  function svg(h, label, body) { return '<svg class="lpic" viewBox="0 0 320 ' + h + '" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" class="lp-t' + (o.c ? ' ' + o.c : '') + '"' + (o.s ? ' style="font-size:' + o.s + 'px"' : '') + '>' + s + '</text>'; }
  function dots(list, r, c) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" class="' + c + '"/>'; }).join(''); }
  function arrow(d, c) { return '<path d="' + d + '" class="' + (c || 'lp-arrow') + '" marker-end="url(#lpA)"/>'; }
  var defs = '<defs><marker id="lpA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="lp-red"/></marker></defs>';

  /* Head, body, arms, legs, feet. Drawn once, reused by two diagrams. */
  function person(x) {
    return '<g transform="translate(' + x + ' 0)" class="lp-body"><circle cx="0" cy="34" r="17"/><path d="M-22 58Q0 50 22 58L27 122L22 122L22 128L-22 128L-22 122L-27 122Z"/>' +
      '<path d="M-22 60L-42 112L-33 117L-18 84Z"/><path d="M22 60L42 112L33 117L18 84Z"/><path d="M-22 126L-19 200L-4 200L0 142L4 200L19 200L22 126Z"/></g>';
  }

  return {
    label: function () {
      function row(y, h, s, c) { return '<rect x="20" y="' + y + '" width="150" height="' + h + '" class="' + (c || 'lp-fill') + '"/>' + t(95, y + h / 2 + 4, s, { s: 12 }); }
      function note(y, s) { return '<path d="M172 ' + y + 'H186" class="lp-line"/>' + t(190, y + 4, s, { a: 'start', c: 'lp-soft', s: 12 }); }
      return svg(268, 'A made-up label showing the order of its parts', '<rect x="14" y="8" width="162" height="252" rx="6" class="lp-card"/>' +
        row(16, 28, 'Product name') + row(48, 26, 'Active ingredient') + row(78, 28, 'CAUTION', 'lp-call') + row(110, 24, 'EPA Reg. No.') + row(138, 24, 'First Aid') +
        row(166, 24, 'Precautions, PPE') + row(194, 28, 'Directions for Use') + row(226, 26, 'Storage, Disposal') +
        note(61, 'What does the killing') + note(92, 'The signal word') + note(122, 'Goes on your record') + note(150, 'If it gets on you') + note(178, 'What to wear') + note(208, 'Where and how much') + note(239, 'After the job'));
    },
    tanks: function () {
      function tank(x) { return '<path d="M' + x + ' 24V150Q' + x + ' 162 ' + (x + 12) + ' 162H' + (x + 108) + 'Q' + (x + 120) + ' 162 ' + (x + 120) + ' 150V24" class="lp-wall"/>'; }
      var hang = [[196, 64], [222, 58], [250, 70], [278, 60], [210, 84], [238, 92], [268, 86], [194, 104], [226, 112], [256, 108], [284, 102]];
      var sunk = []; for (var i = 0; i < 26; i++) sunk.push([188 + (i % 13) * 8.4, 150 + Math.floor(i / 13) * 6 + (i % 2)]);
      return svg(216, 'Two tanks: a clear solution that stays mixed, and a cloudy suspension with product settling on the bottom',
        '<rect x="22" y="46" width="116" height="114" class="lp-liquid"/><rect x="182" y="46" width="116" height="114" class="lp-liquid lp-cloud"/>' + dots(hang, 2.6, 'lp-dot') + dots(sunk, 3.2, 'lp-dot') + tank(20) + tank(180) +
        t(80, 184, 'Clear: a solution') + t(240, 184, 'Cloudy: a suspension') + t(80, 204, 'Mix once. It stays.', { c: 'lp-soft', s: 12 }) + t(240, 204, 'Sinks if it sits.', { c: 'lp-soft', s: 12 }));
    },
    resist: function () {
      /* 15 bugs a panel. Dark ones survive the spray. */
      function panel(x, tough) { var o = '<rect x="' + x + '" y="10" width="92" height="106" rx="6" class="lp-card"/>'; for (var i = 0; i < 15; i++) { var cx = x + 18 + (i % 4) * 19 + (Math.floor(i / 4) % 2) * 3, cy = 28 + Math.floor(i / 4) * 24; o += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5.5" ry="8" class="' + (tough.indexOf(i) >= 0 ? 'lp-red' : 'lp-bug') + '"/>'; } return o; }
      return svg(178, 'Three groups of insects. One survivor in the first, several in the second, most in the third', defs + panel(4, [6]) + panel(114, [1, 4, 6, 9, 12]) + panel(224, [0, 1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 14]) +
        arrow('M98 62H110') + arrow('M208 62H220') + t(50, 136, 'First spray') + t(160, 136, 'Same spray') + t(270, 136, 'Same again') +
        '<ellipse cx="92" cy="162" rx="5" ry="7" class="lp-red"/>' + t(102, 166, 'survives the spray', { a: 'start', c: 'lp-soft', s: 12 }));
    },
    gaps: function () {
      return svg(158, 'Two gaps drawn to the same scale: a mouse needs a quarter inch, a rat half an inch', '<rect x="10" y="10" width="140" height="92" rx="6" class="lp-card"/><rect x="170" y="10" width="140" height="92" rx="6" class="lp-card"/>' +
        '<circle cx="80" cy="56" r="15" class="lp-hole"/><circle cx="240" cy="56" r="30" class="lp-hole"/>' + t(80, 124, 'Mouse: 1/4 inch') + t(240, 124, 'Rat: 1/2 inch') + t(160, 148, 'Drawn bigger than life, to the same scale', { c: 'lp-soft', s: 12 }));
    },
    routes: function () {
      function lab(x, y, tx, ty, s, a) { return '<path d="M' + x + ' ' + y + 'L' + tx + ' ' + ty + '" class="lp-line"/><circle cx="' + x + '" cy="' + y + '" r="5" class="lp-red"/>' + t(tx + (a === 'start' ? 5 : -5), ty + 5, s, { a: a }); }
      return svg(212, 'A person with four marked routes: eyes, nose and lungs, mouth, and skin', person(160) + lab(154, 30, 104, 20, 'Eyes', 'end') + lab(160, 37, 212, 24, 'Breathing it in', 'start') + lab(160, 44, 104, 58, 'Swallowing', 'end') + lab(197, 108, 236, 108, 'Skin', 'start'));
    },
    ppe: function () {
      function lab(x, y, tx, s, a) { return '<path d="M' + x + ' ' + y + 'H' + tx + '" class="lp-line"/>' + t(tx + (a === 'start' ? 5 : -5), y + 5, s, { a: a }); }
      return svg(222, 'A technician wearing safety glasses, long sleeves, gloves, long pants and boots', person(160) +
        '<rect x="146" y="28" width="28" height="9" rx="4" class="lp-red"/><circle cx="122" cy="117" r="9" class="lp-red"/><circle cx="198" cy="117" r="9" class="lp-red"/><path d="M137 192H157V206H132Q132 196 137 192ZM163 192H183Q188 196 188 206H163Z" class="lp-red"/>' +
        lab(178, 32, 214, 'Safety glasses', 'start') + lab(124, 78, 100, 'Long sleeves', 'end') + lab(210, 117, 226, 'Gloves', 'start') + lab(136, 162, 100, 'Long pants', 'end') + lab(192, 200, 214, 'Boots', 'start'));
    },
    airgap: function () {
      function tank(x) { return '<rect x="' + (x + 2) + '" y="92" width="112" height="62" class="lp-liquid"/><path d="M' + x + ' 66V156H' + (x + 116) + 'V66" class="lp-wall"/>'; }
      return svg(206, 'Left: hose end above the water with an air gap. Right: hose end under the water, which can siphon back', tank(20) + tank(184) +
        '<path d="M78 14V62" class="lp-hose"/><path d="M78 66V90" class="lp-drip"/><path d="M242 14V126" class="lp-hose lp-bad"/>' +
        '<path d="M100 64V90M96 64H104M96 90H104" class="lp-line"/>' + t(110, 82, 'gap', { a: 'start', s: 12 }) +
        t(78, 180, 'Right') + t(242, 180, 'Wrong') + t(78, 198, 'Hose above the water', { c: 'lp-soft', s: 12 }) + t(242, 198, 'Can siphon back', { c: 'lp-soft', s: 12 }));
    },
    ways: function () {
      return svg(216, 'Four paths: drift sideways through the air, vapor rising later, runoff across the surface to a drain, leaching down through soil', defs +
        '<rect x="0" y="122" width="320" height="94" class="lp-soil"/><path d="M0 122H320" class="lp-line"/><path d="M62 122V96L92 74L122 96V122Z" class="lp-card"/>' +
        '<path d="M150 118v-14M143 104h14" class="lp-wall"/>' + dots([[164, 98], [174, 92], [184, 96], [194, 88], [206, 93]], 2.4, 'lp-dot') + arrow('M170 78H226') + t(200, 68, 'Drift') +
        arrow('M266 112Q258 92 266 78Q274 62 266 46') + t(266, 36, 'Vapor, later') + arrow('M166 134H262') + t(212, 152, 'Runoff') + '<rect x="270" y="126" width="34" height="12" class="lp-hole"/>' + t(287, 154, 'drain', { c: 'lp-soft', s: 12 }) +
        arrow('M92 134V186') + t(100, 204, 'Leaching'));
    },
    inversion: function () {
      return svg(186, 'Warm air above traps cool air below. Smoke rises, then flattens and moves sideways', defs +
        '<rect x="0" y="0" width="320" height="66" class="lp-warm"/><rect x="0" y="66" width="320" height="86" class="lp-cool"/><rect x="0" y="152" width="320" height="34" class="lp-soil"/>' +
        '<path d="M0 66H320" class="lp-line" stroke-dasharray="6 5"/>' + t(12, 36, 'Warm air on top: a lid', { a: 'start' }) + t(12, 92, 'Cool air trapped', { a: 'start' }) +
        '<rect x="178" y="128" width="14" height="24" class="lp-hole"/>' + arrow('M185 124V88Q186 76 204 76H296', 'lp-arrow') + t(252, 98, 'Smoke goes', { s: 12 }) + t(252, 113, 'sideways', { s: 12 }) +
        dots([[24, 132], [44, 126], [66, 134], [90, 128], [112, 133], [136, 127]], 2.4, 'lp-dot') + t(80, 174, 'Fine drops hang and travel', { c: 'lp-soft', s: 12 }));
    },
    drops: function () {
      function row(y, a, b) { return t(8, y, a, { a: 'start' }) + t(312, y, b, { a: 'end', c: 'lp-soft', s: 12 }); }
      return svg(210, 'Large drops fall straight down. Fine drops blow sideways', defs + '<rect x="0" y="112" width="320" height="8" class="lp-soil"/>' +
        dots([[52, 34], [78, 48], [104, 30], [66, 74], [96, 84]], 8, 'lp-drop') + arrow('M130 34V94') + dots([[196, 28], [204, 36], [214, 30], [226, 40], [236, 32], [250, 42], [262, 36], [276, 46], [290, 40]], 2.6, 'lp-drop') + arrow('M196 62H296') +
        t(80, 108, 'Big drops fall', { s: 12 }) + t(246, 84, 'Fine drops blow', { s: 12 }) + row(146, 'Lower pressure', 'makes bigger drops') + row(172, 'Larger nozzle', 'makes bigger drops') + row(198, 'Closer to the target', 'less time in the air'));
    },
    /* ---- WDO ---- */
    swarm: function () {
      function wing(x, y, rx, ry, a) { return '<ellipse cx="' + (x + rx) + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + a + ' ' + x + ' ' + y + ')" class="lp-wing"/>'; }
      function pair(x, y, rx, ry, a) { return wing(x, y, rx, ry, a) + wing(x, y, rx, ry, 180 - a); }
      var tb = ''; for (var i = 1; i <= 6; i++) tb += '<circle cx="' + (80 - 3 - i * 4) + '" cy="' + (34 - i * 4) + '" r="2" class="lp-bug-d"/><circle cx="' + (80 + 3 + i * 4) + '" cy="' + (34 - i * 4) + '" r="2" class="lp-bug-d"/>';
      return svg(236, 'A termite swarmer with a broad waist, equal wings and straight antennae beside an ant swarmer with a pinched waist, larger front wings and elbowed antennae',
        pair(80, 66, 34, 8, 28) + pair(80, 74, 34, 8, 52) + pair(240, 62, 36, 9, 26) + pair(240, 72, 20, 6, 50) +
        '<g class="lp-bug-d"><circle cx="80" cy="40" r="9"/><rect x="69" y="47" width="22" height="82" rx="11"/><circle cx="240" cy="38" r="9"/><ellipse cx="240" cy="62" rx="9" ry="14"/><rect x="238" y="74" width="4" height="14"/><ellipse cx="240" cy="108" rx="13" ry="22"/></g>' + tb +
        '<path d="M235 31L222 26L214 10M245 31L258 26L266 10" class="lp-feel"/>' +
        t(80, 158, 'Termite') + t(240, 158, 'Ant') + ['Broad waist', 'Equal wings', 'Straight antennae'].map(function (s, i) { return t(80, 180 + i * 18, s, { c: 'lp-soft', s: 12 }); }).join('') +
        ['Pinched waist', 'Bigger front wings', 'Elbowed antennae'].map(function (s, i) { return t(240, 180 + i * 18, s, { c: 'lp-soft', s: 12 }); }).join(''));
    },
    heads: function () {
      function jaws(x, w) { return '<path d="M' + (x - w) + ' 46Q' + (x - w - 4) + ' 26 ' + (x + 3) + ' 14M' + (x + w) + ' 46Q' + (x + w + 4) + ' 26 ' + (x - 3) + ' 14" class="lp-feel"/>'; }
      return svg(164, 'Two soldier heads seen from above. Native is rectangular. Formosan is teardrop-shaped, narrow toward the jaws', jaws(80, 14) + jaws(240, 8) +
        '<rect x="58" y="44" width="44" height="70" rx="8" class="lp-head"/><path d="M230 44H250Q270 74 270 92Q270 118 240 118Q210 118 210 92Q210 74 230 44Z" class="lp-head"/>' +
        t(80, 138, 'Native') + t(240, 138, 'Formosan') + t(80, 156, 'Rectangle', { c: 'lp-soft', s: 12 }) + t(240, 156, 'Teardrop', { c: 'lp-soft', s: 12 }));
    },
    holes: function () {
      function col(x, shape, a, b) { return shape + t(x, 92, a, { s: 12 }) + t(x, 109, b, { c: 'lp-soft', s: 12 }); }
      function c(x, r) { return '<circle cx="' + x + '" cy="42" r="' + r + '" class="lp-hole"/>'; }
      return svg(136, 'Exit hole sizes to the same scale: lyctid pinhead, anobiid slightly larger, old house borer oval, carpenter bee half an inch', '<rect x="4" y="6" width="312" height="70" rx="6" class="lp-wood"/>' +
        col(42, c(42, 2.5), 'Lyctid', 'pinhead') + col(118, c(118, 5), 'Anobiid', 'to 1/8 inch') + col(198, '<ellipse cx="198" cy="42" rx="16" ry="10" class="lp-hole"/>', 'Old house', 'to 3/8, oval') + col(278, c(278, 25), 'Carpenter bee', '1/2 inch') + t(160, 131, 'Drawn bigger than life, to the same scale', { c: 'lp-soft', s: 12 }));
    },
    moist: function () {
      function x(p) { return 16 + p * 7.2; }
      function tick(p, s) { return '<path d="M' + x(p) + ' 44V' + 88 + '" class="lp-line"/>' + t(x(p), 106, s); }
      return svg(150, 'A moisture scale from 0 to 40 percent. Under 20 is dry, 20 to 30 is a gray area, over 30 is wet enough for rot',
        '<rect x="' + x(0) + '" y="50" width="' + 20 * 7.2 + '" height="32" class="lp-ok"/><rect x="' + x(20) + '" y="50" width="' + 10 * 7.2 + '" height="32" class="lp-call"/><rect x="' + x(30) + '" y="50" width="' + 10 * 7.2 + '" height="32" class="lp-red"/>' +
        t(x(10), 34, 'Dry') + t(x(25), 34, 'Gray area') + t(x(35), 34, 'Rot risk') + tick(20, '20%') + tick(30, '30%') + t(x(20), 124, 'safety', { c: 'lp-soft', s: 12 }) + t(x(20), 139, 'margin', { c: 'lp-soft', s: 12 }));
    },
    stack: function () {
      function lab(y, x1, s) { return '<path d="M' + x1 + ' ' + y + 'H206" class="lp-line"/>' + t(211, y + 5, s, { a: 'start' }); }
      return svg(232, 'A house cut open from the side. From the bottom: footing, foundation wall, sill plate, floor joists, subfloor', '<rect x="0" y="146" width="320" height="86" class="lp-soil"/><path d="M0 146H320" class="lp-line"/>' +
        '<rect x="28" y="196" width="88" height="24" class="lp-conc"/><rect x="52" y="92" width="40" height="104" class="lp-conc"/><rect x="52" y="78" width="40" height="14" class="lp-red"/>' +
        '<rect x="52" y="44" width="12" height="34" class="lp-wood"/><rect x="64" y="44" width="124" height="34" class="lp-wood"/><rect x="52" y="32" width="136" height="12" class="lp-wood"/>' +
        lab(38, 188, 'Subfloor') + lab(61, 188, 'Floor joist') + lab(85, 92, 'Sill plate') + lab(120, 92, 'Foundation wall') + lab(208, 116, 'Footing') + t(286, 141, 'ground', { c: 'lp-soft', s: 12 }) + '<path d="M58 44V18" class="lp-line"/>' + t(58, 13, 'Band joist'));
    },
    slabs: function () {
      function nm(x, a, b) { return t(x, 134, a) + t(x, 151, b, { c: 'lp-soft', s: 12 }); }
      return svg(158, 'Monolithic slab poured as one piece, floating slab with a joint at the wall, supported slab resting on the wall', '<rect x="0" y="52" width="320" height="64" class="lp-soil"/>' +
        '<path d="M8 40H98V56H40V92H8Z" class="lp-conc"/>' +
        '<rect x="118" y="28" width="16" height="62" class="lp-conc"/><rect x="112" y="90" width="28" height="14" class="lp-conc"/><rect x="139" y="42" width="66" height="14" class="lp-conc"/><path d="M136.5 38V60" class="lp-gap"/>' +
        '<rect x="232" y="48" width="16" height="42" class="lp-conc"/><rect x="226" y="90" width="28" height="14" class="lp-conc"/><rect x="232" y="32" width="82" height="14" class="lp-conc"/>' +
        nm(53, 'Monolithic', 'one piece') + nm(160, 'Floating', 'joint at wall') + nm(270, 'Supported', 'sits on wall'));
    },
    trench: function () {
      return svg(222, 'Soil cut away beside a foundation. A trench at the surface, treated soil down along the wall, stopping at the footing', defs +
        '<path d="M0 60H320V222H0Z" class="lp-soil"/><path d="M96 82H150V176H96Z" class="lp-treat"/><path d="M96 60H132V84H96Z" class="lp-dug"/><path d="M134 60Q150 34 172 60Z" class="lp-dirt"/><path d="M0 60H96M172 60H320" class="lp-line"/>' +
        '<rect x="56" y="8" width="40" height="170" class="lp-conc"/><rect x="36" y="178" width="80" height="22" class="lp-conc"/>' +
        '<path d="M114 6V164" class="lp-rod"/>' + t(124, 20, 'Rod', { a: 'start' }) + '<path d="M130 72H196" class="lp-line"/>' + t(201, 77, 'Trench', { a: 'start' }) + '<path d="M150 124H196" class="lp-line"/>' + t(201, 122, 'Treated soil,', { a: 'start' }) + t(201, 139, 'no gaps', { a: 'start' }) +
        '<path d="M122 200H196" class="lp-line" stroke-dasharray="5 4"/>' + t(201, 197, 'Never below', { a: 'start' }) + t(201, 213, 'the footing', { a: 'start' }));
    },
    /* ---- Lawn ---- */
    barrier: function () {
      function seed(x) { return '<ellipse cx="' + x + '" cy="98" rx="6" ry="4" class="lp-dot"/><path d="M' + (x - 7) + ' 91L' + (x + 7) + ' 105M' + (x + 7) + ' 91L' + (x - 7) + ' 105" class="lp-x"/>'; }
      return svg(196, 'A treated layer at the top of the soil stops sprouting seeds. A grown weed with deep roots is not affected', '<rect x="0" y="82" width="320" height="114" class="lp-soil"/><rect x="0" y="82" width="320" height="30" class="lp-treat"/>' +
        [28, 66, 104, 142].map(seed).join('') + '<path d="M246 82V48M246 62Q222 54 218 36Q242 38 246 58M246 58Q270 50 276 30Q250 34 246 52M246 82V150M246 112L228 136M246 122L264 146" class="lp-weed"/>' +
        t(85, 62, 'Sprouting seeds: stopped') + t(246, 20, 'Grown weed: no effect') + t(12, 134, 'Treated layer at the top', { a: 'start', c: 'lp-soft', s: 12 }));
    },
    ph: function () {
      var o = ''; for (var i = 4; i <= 8; i++) o += '<rect x="' + (15 + (i - 4) * 58) + '" y="50" width="58" height="40" class="' + (i === 6 ? 'lp-ok' : i < 6 ? 'lp-call' : 'lp-cool') + '"/>';
      for (i = 4; i <= 9; i++) o += '<path d="M' + (15 + (i - 4) * 58) + ' 46V94" class="lp-line"/>' + t(15 + (i - 4) * 58, 112, String(i));
      return svg(142, 'A pH scale from 4 to 9. Lawns do best from 6 to 7. Lower is acidic, higher is alkaline', o + t(160, 76, 'Best') + t(66, 34, 'Too acidic: add lime') + t(252, 34, 'Too alkaline') + t(160, 134, '7 is neutral', { c: 'lp-soft', s: 12 }));
    },
    bag: function () {
      return svg(196, 'A fertilizer bag marked 18-3-7. 18 is nitrogen, 3 is phosphate, 7 is potash', '<path d="M20 14L30 20L40 14L50 20L60 14L70 20L80 14L90 20L100 14L110 20L120 14V186H20Z" class="lp-card"/>' + t(70, 96, '18-3-7', { s: 30 }) + t(70, 170, '50 lb', { c: 'lp-soft', s: 13 }) +
        [['18%', 'Nitrogen: green growth', 46], ['3%', 'Phosphate: roots', 100], ['7%', 'Potash: toughness', 154]].map(function (r) { return t(142, r[2], r[0], { a: 'start', s: 20 }) + t(142, r[2] + 19, r[1], { a: 'start', c: 'lp-soft', s: 13 }); }).join(''));
    },
    cores: function () {
      var g = '', h = ''; for (var x = 6; x < 320; x += 9) g += 'M' + x + ' 62l' + (x % 2 ? 3 : -2) + ' -16';
      [44, 108, 172, 236, 292].forEach(function (c, i) { h += '<rect x="' + (c - 7) + '" y="60" width="14" height="54" class="lp-dug"/><rect x="' + (c + 12) + '" y="48" width="30" height="11" rx="4" transform="rotate(' + (i % 2 ? 12 : -10) + ' ' + (c + 27) + ' 53)" class="lp-dirt"/>'; });
      return svg(178, 'A lawn cut open from the side. Holes go down 2 to 3 inches and the soil plugs lie on the grass', '<rect x="0" y="62" width="320" height="82" class="lp-soil"/><path d="' + g + '" class="lp-grass"/>' + h + '<path d="M124 62V114M120 62H128M120 114H128" class="lp-line"/>' + t(131, 134, '2 to 3 inches', { s: 12 }) + t(160, 24, 'Plugs stay on top and break down') + t(160, 168, 'Water, air and roots move into the holes', { c: 'lp-soft', s: 12 }));
    },
    shapes: function () {
      return svg(176, 'Rectangle: length times width. Triangle: half of base times height. Circle: 3.14 times radius times radius',
        '<rect x="12" y="34" width="84" height="56" class="lp-shape"/><path d="M122 90L162 30L202 90Z" class="lp-shape"/><circle cx="268" cy="62" r="32" class="lp-shape"/><path d="M268 62H300" class="lp-line"/><path d="M162 30V90" class="lp-line" stroke-dasharray="4 4"/>' +
        t(54, 26, 'length', { c: 'lp-soft', s: 12 }) + t(54, 66, 'width', { c: 'lp-soft', s: 12 }) + t(162, 106, 'base', { c: 'lp-soft', s: 12 }) + t(183, 28, 'height', { a: 'start', c: 'lp-soft', s: 12 }) + t(282, 57, 'r', { s: 13 }) +
        t(54, 132, 'L x W') + t(162, 132, '1/2 x B x H') + t(268, 132, '3.14 x r x r') + t(160, 164, 'r is halfway across the circle', { c: 'lp-soft', s: 12 }));
    }
  };
})();

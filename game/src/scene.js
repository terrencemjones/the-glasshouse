// Every change is authored around its declared viewBox-space hit center.
export const rounds = [
  { name: 'Morning light', note: 'Look for shapes, fruit, and little visitors.', differences: [
    { id: 'sun', x: 280, y: 77, r: 27, label: 'The sun medallion has a moon face' },
    { id: 'hanging', x: 116, y: 171, r: 31, label: 'The left hanging basket is rose instead of terracotta' },
    { id: 'fruit', x: 407, y: 255, r: 22, label: 'One orange is missing from the citrus tree' },
    { id: 'butterfly', x: 265, y: 273, r: 23, label: 'The butterfly has blue wings' },
    { id: 'can', x: 325, y: 431, r: 56, label: 'The watering can has lost its rose' },
    { id: 'pot', x: 94, y: 426, r: 28, label: 'The small pot has a stripe instead of a diamond' },
    { id: 'floor', x: 264, y: 540, r: 23, label: 'A floor tile has a flower' },
    { id: 'label', x: 196, y: 365, r: 22, label: 'The plant label shows a leaf instead of a star' },
  ]},
  { name: 'Quiet discoveries', note: 'Follow the stems. Notice the small things.', differences: [
    { id: 'sun', x: 280, y: 77, r: 27, label: 'The sun has fewer rays' },
    { id: 'hanging', x: 116, y: 171, r: 31, label: 'The basket has a second rim' },
    { id: 'fruit', x: 407, y: 255, r: 22, label: 'The orange has an extra leaf' },
    { id: 'butterfly', x: 265, y: 273, r: 23, label: 'One butterfly wing has an extra spot' },
    { id: 'can', x: 325, y: 431, r: 56, label: 'The watering can has a little emblem' },
    { id: 'pot', x: 94, y: 426, r: 28, label: 'The pot diamond is doubled' },
    { id: 'floor', x: 264, y: 540, r: 23, label: 'The tile diamond is turned' },
    { id: 'label', x: 196, y: 365, r: 22, label: 'The plant label has a second star' },
  ]},
  { name: 'A botanist’s eye', note: 'Eight final secrets in color and pattern.', differences: [
    { id: 'sun', x: 280, y: 77, r: 27, label: 'The medallion center is pale green' },
    { id: 'hanging', x: 116, y: 171, r: 31, label: 'The basket weave runs the other way' },
    { id: 'fruit', x: 407, y: 255, r: 22, label: 'The orange is golden yellow' },
    { id: 'butterfly', x: 265, y: 273, r: 23, label: 'The butterfly spots are cream' },
    { id: 'can', x: 325, y: 431, r: 56, label: 'The watering can band is pale green' },
    { id: 'pot', x: 94, y: 426, r: 28, label: 'The pot diamond is cream' },
    { id: 'floor', x: 264, y: 540, r: 23, label: 'The tile inset is sage' },
    { id: 'label', x: 196, y: 365, r: 22, label: 'The plant label border is dashed' },
  ]},
];

// Chapter palettes: 1 = saturated daylight teal/green, 2 = dusk amber, 3 = night teal with warm lamp accents.
const palettes = [
  {
    bg: '#0a4f47', frame: '#06332d', border: '#e9ffe0',
    skyTop: '#12a6bd', skyBottom: '#d8f284', reflect: '#e7ffe9', reflectOp: '.26', ray: '#fff6b8', rayOp: '.34',
    mullion: '#073d36', floorTop: '#e6b24f', floorBottom: '#b06a24', tileLine: '#7d4a18',
    metal: '#073d36', leaf1: '#1aa152', leaf2: '#3cc75e', leaf3: '#0e8a4a', vein: '#075234',
    stem: '#0f6e3f', trunk: '#74491d', shadow: '#06332d',
    orange: '#ff8a1e', orangeStroke: '#b84300', orangeShine: '#ffe28a',
    grandPot: '#e2693a', grandPotStroke: '#7c2f12', grandPotRim: '#f6955a', grandPotRib: '#8a3918',
    topPot: '#f0b23e', topPotStroke: '#8a4c12', topDot: '#fff3c0',
    shelf: '#9a5a22', shelfLeg: '#5a3214',
    potA: '#f0a834', potB: '#1f8f7c', potStroke: '#5e3410', potBand: '#b9f2c9',
    bud: '#ffd43b', budDot: '#9a560f',
    sack: '#d8e37a', sackStroke: '#43601c', sackHandle: '#8f5a26',
    pebble: '#1b5a3f', sunRay: '#8a4a12', sunFill: '#ffd97a', sunFace: '#8a4a12',
  },
  {
    bg: '#5c2a0e', frame: '#3a1808', border: '#ffe3a8',
    skyTop: '#e85a1f', skyBottom: '#ffd166', reflect: '#ffe3a6', reflectOp: '.30', ray: '#ffd27a', rayOp: '.40',
    mullion: '#4a1e0c', floorTop: '#e89a45', floorBottom: '#9a4f1e', tileLine: '#6e3410',
    metal: '#3a1808', leaf1: '#5c8a22', leaf2: '#8cb32a', leaf3: '#3f6e1c', vein: '#2e4a12',
    stem: '#4a6b1c', trunk: '#5a2f12', shadow: '#3a1808',
    orange: '#ffb21e', orangeStroke: '#a84a00', orangeShine: '#fff0a8',
    grandPot: '#c2542a', grandPotStroke: '#6a240c', grandPotRim: '#e07a40', grandPotRib: '#6e2c10',
    topPot: '#d98a2a', topPotStroke: '#6a320c', topDot: '#ffe8a8',
    shelf: '#7c3614', shelfLeg: '#4a200c',
    potA: '#e08a26', potB: '#4e7d5a', potStroke: '#5a2608', potBand: '#ffe08a',
    bud: '#ffe066', budDot: '#8a4a0c',
    sack: '#d9b85a', sackStroke: '#5c3a12', sackHandle: '#7a3a14',
    pebble: '#5a2a10', sunRay: '#7a3208', sunFill: '#fff0b0', sunFace: '#7a3208',
  },
  {
    bg: '#041a26', frame: '#03121a', border: '#9fe9ff',
    skyTop: '#052a44', skyBottom: '#0f6577', reflect: '#bfefff', reflectOp: '.18', ray: '#8fe3ff', rayOp: '.16',
    mullion: '#031a24', floorTop: '#0c4750', floorBottom: '#062a33', tileLine: '#2c7f88',
    metal: '#031a24', leaf1: '#0f8a6e', leaf2: '#1cae86', leaf3: '#0a6b5a', vein: '#063f3a',
    stem: '#0a5a4c', trunk: '#2f4a3f', shadow: '#03121a',
    orange: '#ffb43c', orangeStroke: '#8a4a08', orangeShine: '#fff0a0',
    grandPot: '#7a4a36', grandPotStroke: '#03121a', grandPotRim: '#a86a4a', grandPotRib: '#04161e',
    topPot: '#8a6a3a', topPotStroke: '#03121a', topDot: '#ffe9a8',
    shelf: '#1e5a5c', shelfLeg: '#031a24',
    potA: '#a06a32', potB: '#0f6a64', potStroke: '#03121a', potBand: '#8fe6d8',
    bud: '#ffc94a', budDot: '#6a3a08',
    sack: '#3a8a7a', sackStroke: '#03121a', sackHandle: '#5a5a4a',
    pebble: '#08323c', sunRay: '#9fe9ff', sunFill: '#eafcff', sunFace: '#5a86a0',
  },
];

function detail(id, level, changed, pal, leafAt) {
  const v = changed ? level + 1 : 0;
  switch (id) {
    case 'sun': return `<g stroke="${pal.sunRay}" stroke-width="2.5">
      ${Array.from({length: v===2 ? 8 : 12},(_,i)=>`<path d="M0 -23 v-7" transform="rotate(${i*360/(v===2?8:12)})"/>`).join('')}
      <circle r="19" fill="${v===3?'#9be08a':pal.sunFill}"/>
      ${v===1?`<path d="M5 -12 A13 13 0 1 0 5 12 A17 17 0 0 1 5 -12" fill="${pal.sunFace}" stroke="none"/>`:'<path d="M-8 -2 h2 m12 0 h2 M-6 7 Q0 12 6 7" fill="none"/>'}</g>`;
    case 'hanging': return `<path d="M-25 -14 L-17 17 Q0 26 17 17 L25 -14Z" fill="${v===1?'#d1476b':'#d96a35'}" stroke="#5a2510" stroke-width="2.5"/>
      ${[-12,-4,4,12].map(x=>`<path d="M${x} -10 l${v===3?-8:8} 25" stroke="#ffe0b0" fill="none" opacity=".8"/>`).join('')}
      <path d="M-25 -14 H25 ${v===2?'M-22 -7 H22':''}" stroke="#4a1e0c" stroke-width="3.5"/>`;
    case 'fruit': return `${v===1?'':`<circle r="14" fill="${v===3?'#ffd83d':'#ff8a1f'}" stroke="#7a3200" stroke-width="1.5"/><circle cx="-4" cy="-4" r="4" fill="#fff0b0" opacity=".75"/><path d="M0 -14 q0 -7 6 -9" stroke="#2f5a1f" fill="none" stroke-width="2"/>`}${v===2?leafAt(1,-12,70,.42,pal.leaf2):''}`;
    case 'butterfly': return `<g transform="rotate(-16)"><path d="M0 2 C-30 -27 -28 13 -4 12 C-20 29 0 28 0 5 M0 2 C30 -27 28 13 4 12 C20 29 0 28 0 5" fill="${v===1?'#4f9ef0':'#e8654a'}" stroke="#3a1a14" stroke-width="2"/>
      <path d="M0 -5 V17 m0 -20 l-5 -7 m5 7 l5 -7" stroke="#2a1a16" fill="none" stroke-width="1.5"/>
      <g fill="${v===3?'#fff1c2':'#2a1a1e'}"><circle cx="-12" r="3"/><circle cx="12" r="3"/>${v===2?'<circle cx="13" cy="8" r="2.5"/>':''}</g></g>`;
    case 'can': return `<path d="M14 -13 C43 -37 46 20 17 17" fill="none" stroke="#0e4a52" stroke-width="7"/>
      <path d="M-19 -7 L-44 -24 L-48 -16 L-21 13" fill="#5aa9b0" stroke="#0e4a52" stroke-width="2"/>
      ${v===1?'':'<path d="M-47 -27 l-7 16" stroke="#0a3a42" stroke-width="7"/>'}
      <path d="M-22 -20 Q0 -26 19 -20 L23 23 Q0 29 -24 23Z" fill="#2f8c94" stroke="#0e4a52" stroke-width="2"/>
      <path d="M-22 12 H22" stroke="${v===3?'#b9f2a8':'#d6f2ee'}" stroke-width="4"/>
      ${v===2?'<path d="M-5 -5 l5 -5 5 5 -5 5Z" fill="#f2e8b0"/>':''}`;
    case 'pot': return `<path d="M-26 -25 H26 L20 24 Q0 31 -20 24Z" fill="#e0663c" stroke="#6e2a12" stroke-width="2.5"/>
      <path d="M-29 -25 H29 v8 H-29Z" fill="#f49a62"/>
      ${v===1?'<path d="M-22 4 H22" stroke="#ffe1b0" stroke-width="6"/>':`<path d="M0 -9 l10 12 -10 12 -10 -12Z ${v===2?'M0 -3 l5 6 -5 6 -5 -6Z':''}" fill="${v===3?'#ffe9b8':'#7a2f1c'}" fill-rule="evenodd"/>`}`;
    case 'floor': return `<path d="M0 -19 L26 0 0 19 -26 0Z" fill="${v===3?'#9fd8a0':'#f2c97e'}" stroke="#8a4e1c" stroke-width="2"/>
      ${v===1?'<g fill="#b83a1e"><circle r="5"/><circle cx="7" r="4"/><circle cx="-7" r="4"/><circle cy="7" r="4"/><circle cy="-7" r="4"/></g>':`<path d="${v===2?'M-8 -8 H8 V8 H-8Z':'M0 -10 l12 10 -12 10 -12 -10Z'}" fill="#8a4a24"/>`}`;
    case 'label': return `<path d="M0 8 V31" stroke="#3f2a12" stroke-width="3.5"/>
      <rect x="-22" y="-13" width="44" height="26" rx="3" fill="#fff2c2" stroke="#6e4a1a" stroke-width="2.5" ${v===3?'stroke-dasharray="3 3"':''}/>
      ${v===1?'<path d="M-7 6 Q-12 -10 9 -7 Q11 9 -7 6" fill="#1f9a48"/>':`<path d="M0 -8 l2 5 6 1 -5 3 1 6 -4 -3 -4 3 1 -6 -5 -3 6 -1Z" fill="#b86a12"/>${v===2?'<path d="M13 -5 v10 m-5 -5 h10" stroke="#b86a12" stroke-width="2.5"/>':''}`}`;
  }
}

function decorFor(level) {
  if (level === 1) return `<g class="dusk-decor">
      <circle cx="165" cy="105" r="78" fill="#ffe08a" opacity=".26"/>
      <circle cx="165" cy="105" r="34" fill="#fff2c0" opacity=".8"/>
      <ellipse cx="280" cy="148" rx="255" ry="66" fill="#ffd166" opacity=".20"/>
      <g fill="#5a2410" opacity=".55"><path d="M300 92 q7 -8 14 0 q7 -8 14 0 q-7 5 -14 2 q-7 3 -14 -2Z"/><path d="M345 70 q5 -6 10 0 q5 -6 10 0 q-5 4 -10 2 q-5 2 -10 -2Z"/></g>
    </g>`;
  if (level === 2) {
    const stars = [[62,120,2.2],[96,74,1.7],[176,58,2],[224,88,1.5],[332,62,2.1],[370,106,1.6],[502,152,2.2],[68,222,1.6],[196,150,1.8],[340,134,1.5],[498,206,1.9],[60,312,1.5],[514,332,2],[236,112,1.4]];
    return `<g class="night-decor">
      <circle cx="188" cy="100" r="48" fill="#8fe9ff" opacity=".13"/>
      <circle cx="188" cy="100" r="25" fill="#eafcff"/>
      <circle cx="178" cy="92" r="6" fill="#c4eef5" opacity=".75"/>
      <circle cx="198" cy="109" r="4" fill="#c4eef5" opacity=".75"/>
      <g fill="#eafcff">${stars.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" opacity="${y>220?'.6':'.9'}"/>`).join('')}</g>
      <ellipse cx="350" cy="210" rx="78" ry="58" fill="#ffb03a" opacity=".14"/>
      <ellipse cx="430" cy="486" rx="105" ry="46" fill="#ffb03a" opacity=".10"/>
      <g class="lamp">
        <path d="M350 148 V166" stroke="#03121a" stroke-width="3"/>
        <rect x="336" y="166" width="28" height="34" rx="7" fill="#ffb03a" stroke="#5a2a08" stroke-width="3"/>
        <circle cx="350" cy="183" r="8" fill="#fff3c0"/>
        <path d="M332 166 H368" stroke="#03121a" stroke-width="5"/>
      </g>
    </g>`;
  }
  return `<g class="day-decor">
      <circle cx="150" cy="100" r="66" fill="#fff6b8" opacity=".22"/>
      <circle cx="150" cy="100" r="26" fill="#fffbe0" opacity=".55"/>
    </g>`;
}

export function scene(level, changed, prefix) {
  const pal = palettes[level] || palettes[0];
  const leafAt = (x, y, angle, size = 1, color = pal.leaf1) =>
    `<path d="M0 0 Q-24 -26 0 -40 Q22 -20 0 0" fill="${color}" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"/><path d="M${x} ${y} l0 -4" stroke="${pal.vein}" opacity=".45"/>`;
  const plant = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M0 0 Q-12 -65 5 -115 M0 -20 Q-35 -52 -47 -73 M0 -48 Q32 -75 40 -96" fill="none" stroke="${pal.stem}" stroke-width="4"/>
    ${[[-5,-17,-65],[-8,-42,-50],[-4,-65,45],[0,-90,-20],[-35,-58,-55],[26,-72,65]].map(([a,b,c],i)=>leafAt(a,b,c,1,[pal.leaf1,pal.leaf2,pal.leaf3][i%3])).join('')}
    </g>`;
  const { leaf1, leaf2, leaf3 } = pal;
  return `<svg viewBox="0 0 560 600" role="img" aria-label="${changed?'Study':'Reference'} greenhouse illustration">
    <defs>
      <linearGradient id="${prefix}-sky" x2="0" y2="1"><stop stop-color="${pal.skyTop}"/><stop offset="1" stop-color="${pal.skyBottom}"/></linearGradient>
      <linearGradient id="${prefix}-floor" x2="0" y2="1"><stop stop-color="${pal.floorTop}"/><stop offset="1" stop-color="${pal.floorBottom}"/></linearGradient>
      <pattern id="${prefix}-tiles" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M44 0 L88 24 44 48 0 24Z" fill="none" stroke="${pal.tileLine}" opacity=".42"/></pattern>
    </defs>
    <rect width="560" height="600" fill="${pal.bg}"/>
    <path d="M28 440 V128 Q280 -90 532 128 V440Z" fill="url(#${prefix}-sky)" stroke="${pal.frame}" stroke-width="12"/>
    <g fill="${pal.reflect}" opacity="${pal.reflectOp}">
      ${[55,140,240,360,470,520].map((x,i)=>`<ellipse cx="${x}" cy="${340-i%3*30}" rx="60" ry="135"/>`).join('')}
    </g>
    ${decorFor(level)}
    <g stroke="${pal.mullion}" stroke-width="6" fill="none"><path d="M28 148 H532 M28 291 H532 M140 54 V440 M280 11 V440 M420 54 V440"/></g>
    <g fill="${pal.ray}" opacity="${pal.rayOp}"><path d="M151 66 L260 24 151 278Z"/><path d="M431 161 H521 L431 286Z"/><path d="M291 159 H408 L291 385Z"/></g>
    <path d="M15 442 H545 V600 H15Z" fill="url(#${prefix}-floor)"/>
    <path d="M15 442 H545 V600 H15Z" fill="url(#${prefix}-tiles)"/>
    <path d="M19 441 H541" stroke="${pal.frame}" stroke-width="9"/>
    <g stroke="${pal.metal}" stroke-width="2" fill="none"><path d="M116 52 V105 M91 154 L116 105 141 154 M465 88 V124 M441 170 L465 124 489 170"/></g>
    ${plant(116,157,.66)}${leafAt(99,165,-130,.8,leaf2)}${leafAt(132,168,150,.9,leaf3)}
    <path d="M93 174 Q65 207 84 235 M131 178 Q157 211 140 247" fill="none" stroke="${pal.stem}" stroke-width="3"/>
    ${[195,213,231].map((y,i)=>leafAt(79,y,-65,.5,i%2?leaf2:leaf1)+leafAt(143,y+8,65,.5,i%2?leaf3:leaf1)).join('')}
    ${plant(465,169,.65)}
    <path d="M440 169 H490 L482 195 H449Z" fill="${pal.topPot}" stroke="${pal.topPotStroke}" stroke-width="2"/>
    <g fill="${pal.topDot}">${[452,464,476].map(x=>`<circle cx="${x}" cy="181" r="2"/>`).join('')}</g>
    <ellipse cx="421" cy="484" rx="67" ry="13" fill="${pal.shadow}" opacity=".22"/>
    <path d="M423 431 Q442 331 421 231 M430 329 L385 277 M433 300 L471 253" fill="none" stroke="${pal.trunk}" stroke-width="9"/>
    ${[[389,274,-65,1.2],[408,246,-30,1.3],[440,254,40,1.4],[473,280,75,1.1],[450,313,80,1.1],[385,308,-75,1],[421,288,-20,1.3],[468,235,35,1]].map((a,i)=>leafAt(...a,[leaf1,leaf2,leaf3][i%3])).join('')}
    <g fill="${pal.orange}" stroke="${pal.orangeStroke}">${[[378,289],[453,269],[443,326],[474,302],[429,222]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12"/><path d="M${x-4} ${y-5} l3 -2" stroke="${pal.orangeShine}" stroke-width="3"/>`).join('')}</g>
    <path d="M383 423 H461 L450 479 Q422 491 394 479Z" fill="${pal.grandPot}" stroke="${pal.grandPotStroke}" stroke-width="2.5"/>
    <path d="M378 418 H466 V433 H378Z" fill="${pal.grandPotRim}"/>
    <g stroke="${pal.grandPotRib}" stroke-width="2">${[402,415,428,441].map(x=>`<path d="M${x} 440 v35"/>`).join('')}</g>
    <path d="M52 388 H256 V403 H52Z" fill="${pal.shelf}"/><path d="M65 403 V479 M243 403 V479 M65 458 H243" fill="none" stroke="${pal.shelfLeg}" stroke-width="8"/>
    ${plant(101,367,.78)}${plant(201,346,.65)}
    <path d="M76 354 H126 L119 386 H83Z" fill="${pal.potA}" stroke="${pal.potStroke}" stroke-width="2.5"/><path d="M174 338 H227 L219 385 H182Z" fill="${pal.potB}" stroke="${pal.potStroke}" stroke-width="2.5"/>
    <path d="M180 345 H221" stroke="${pal.potBand}" stroke-width="3"/>
    ${plant(94,403,.6)}
    <g fill="${pal.bud}">${[[77,358],[102,346],[119,368]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/><circle cx="${x}" cy="${y}" r="2" fill="${pal.budDot}"/>`).join('')}</g>
    <path d="M155 487 Q164 467 202 481 L193 496Z" fill="${pal.sack}" stroke="${pal.sackStroke}" stroke-width="2.5"/>
    <path d="M166 486 l30 3" stroke="${pal.sackStroke}"/><path d="M204 485 l21 -7" stroke="${pal.sackHandle}" stroke-width="5"/>
    <g fill="${pal.pebble}" opacity=".65"><circle cx="352" cy="498" r="2"/><circle cx="357" cy="505" r="3"/><circle cx="346" cy="508" r="2"/></g>
    ${rounds[level].differences.map(d=>`<g data-difference="${d.id}" data-x="${d.x}" data-y="${d.y}" transform="translate(${d.x} ${d.y})">${detail(d.id,level,changed,pal,leafAt)}</g>`).join('')}
    <rect x="9" y="9" width="542" height="582" rx="100" fill="none" stroke="${pal.border}" stroke-width="2" opacity=".35"/>
    <g class="markers"></g>
  </svg>`;
}

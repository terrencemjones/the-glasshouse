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

const leaf = (x, y, angle, size = 1, color = '#387664') =>
  `<path d="M0 0 Q-24 -26 0 -40 Q22 -20 0 0" fill="${color}" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"/><path d="M${x} ${y} l0 -4" stroke="#315b46" opacity=".3"/>`;
const plant = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">
  <path d="M0 0 Q-12 -65 5 -115 M0 -20 Q-35 -52 -47 -73 M0 -48 Q32 -75 40 -96" fill="none" stroke="#3e6b4b" stroke-width="4"/>
  ${[[-5,-17,-65],[-8,-42,-50],[-4,-65,45],[0,-90,-20],[-35,-58,-55],[26,-72,65]].map(([a,b,c])=>leaf(a,b,c)).join('')}
  </g>`;

function detail(id, level, changed) {
  const v = changed ? level + 1 : 0;
  switch (id) {
    case 'sun': return `<g stroke="#b98c41" stroke-width="2">
      ${Array.from({length: v===2 ? 8 : 12},(_,i)=>`<path d="M0 -23 v-7" transform="rotate(${i*360/(v===2?8:12)})"/>`).join('')}
      <circle r="19" fill="${v===3?'#afc4a1':'#f0d89a'}"/>
      ${v===1?'<path d="M5 -12 A13 13 0 1 0 5 12 A17 17 0 0 1 5 -12" fill="#b98c41" stroke="none"/>':'<path d="M-8 -2 h2 m12 0 h2 M-6 7 Q0 12 6 7" fill="none"/>'}</g>`;
    case 'hanging': return `<path d="M-25 -14 L-17 17 Q0 26 17 17 L25 -14Z" fill="${v===1?'#b86973':'#c38b60'}" stroke="#845b46" stroke-width="2"/>
      ${[-12,-4,4,12].map(x=>`<path d="M${x} -10 l${v===3?-8:8} 25" stroke="#f0c49b" fill="none" opacity=".7"/>`).join('')}
      <path d="M-25 -14 H25 ${v===2?'M-22 -7 H22':''}" stroke="#754e3c" stroke-width="3"/>`;
    case 'fruit': return `${v===1?'':`<circle r="14" fill="${v===3?'#e8c559':'#e8a04b'}"/><circle cx="-4" cy="-4" r="4" fill="#ffe1a0" opacity=".6"/><path d="M0 -14 q0 -7 6 -9" stroke="#6b7445" fill="none"/>`}${v===2?leaf(1,-12,70,.42):''}`;
    case 'butterfly': return `<g transform="rotate(-16)"><path d="M0 2 C-30 -27 -28 13 -4 12 C-20 29 0 28 0 5 M0 2 C30 -27 28 13 4 12 C20 29 0 28 0 5" fill="${v===1?'#73a6bd':'#cc7e65'}" stroke="#875e56" stroke-width="1.5"/>
      <path d="M0 -5 V17 m0 -20 l-5 -7 m5 7 l5 -7" stroke="#594f47" fill="none"/>
      <g fill="${v===3?'#f7e8ba':'#694d4c'}"><circle cx="-12" r="3"/><circle cx="12" r="3"/>${v===2?'<circle cx="13" cy="8" r="2.5"/>':''}</g></g>`;
    case 'can': return `<path d="M14 -13 C43 -37 46 20 17 17" fill="none" stroke="#456f71" stroke-width="7"/>
      <path d="M-19 -7 L-44 -24 L-48 -16 L-21 13" fill="#7da1a0" stroke="#456f71" stroke-width="2"/>
      ${v===1?'':'<path d="M-47 -27 l-7 16" stroke="#426a6a" stroke-width="7"/>'}
      <path d="M-22 -20 Q0 -26 19 -20 L23 23 Q0 29 -24 23Z" fill="#6b9594" stroke="#456f71" stroke-width="2"/>
      <path d="M-22 12 H22" stroke="${v===3?'#bacbb0':'#b0cdcb'}" stroke-width="4"/>
      ${v===2?'<path d="M-5 -5 l5 -5 5 5 -5 5Z" fill="#d4dec0"/>':''}`;
    case 'pot': return `<path d="M-26 -25 H26 L20 24 Q0 31 -20 24Z" fill="#c48267" stroke="#98614d" stroke-width="2"/>
      <path d="M-29 -25 H29 v8 H-29Z" fill="#deaa84"/>
      ${v===1?'<path d="M-22 4 H22" stroke="#f4d7af" stroke-width="6"/>':`<path d="M0 -9 l10 12 -10 12 -10 -12Z ${v===2?'M0 -3 l5 6 -5 6 -5 -6Z':''}" fill="${v===3?'#f4dfb9':'#815c50'}" fill-rule="evenodd"/>`}`;
    case 'floor': return `<path d="M0 -19 L26 0 0 19 -26 0Z" fill="${v===3?'#9eaf95':'#e4c8a0'}" stroke="#ae9e83"/>
      ${v===1?'<g fill="#ac7d63"><circle r="5"/><circle cx="7" r="4"/><circle cx="-7" r="4"/><circle cy="7" r="4"/><circle cy="-7" r="4"/></g>':`<path d="${v===2?'M-8 -8 H8 V8 H-8Z':'M0 -10 l12 10 -12 10 -12 -10Z'}" fill="#b59170"/>`}`;
    case 'label': return `<path d="M0 8 V31" stroke="#877e5f" stroke-width="3"/>
      <rect x="-22" y="-13" width="44" height="26" rx="3" fill="#f0e4bb" stroke="#a69771" stroke-width="2" ${v===3?'stroke-dasharray="3 3"':''}/>
      ${v===1?'<path d="M-7 6 Q-12 -10 9 -7 Q11 9 -7 6" fill="#5b8760"/>':`<path d="M0 -8 l2 5 6 1 -5 3 1 6 -4 -3 -4 3 1 -6 -5 -3 6 -1Z" fill="#a28a54"/>${v===2?'<path d="M13 -5 v10 m-5 -5 h10" stroke="#a28a54" stroke-width="2"/>':''}`}`;
  }
}

export function scene(level, changed, prefix) {
  return `<svg viewBox="0 0 560 600" role="img" aria-label="${changed?'Study':'Reference'} greenhouse illustration">
    <defs>
      <linearGradient id="${prefix}-sky" x2="0" y2="1"><stop stop-color="#cee2d8"/><stop offset="1" stop-color="#f3ead0"/></linearGradient>
      <linearGradient id="${prefix}-floor" x2="0" y2="1"><stop stop-color="#e1d6b8"/><stop offset="1" stop-color="#baae94"/></linearGradient>
      <pattern id="${prefix}-tiles" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M44 0 L88 24 44 48 0 24Z" fill="none" stroke="#968e78" opacity=".35"/></pattern>
    </defs>
    <rect width="560" height="600" fill="#ece5cc"/>
    <path d="M28 440 V128 Q280 -90 532 128 V440Z" fill="url(#${prefix}-sky)" stroke="#496d60" stroke-width="12"/>
    <g fill="#9fb9a0" opacity=".23">
      ${[55,140,240,360,470,520].map((x,i)=>`<ellipse cx="${x}" cy="${340-i%3*30}" rx="60" ry="135"/>`).join('')}
    </g>
    <g stroke="#6c8b77" stroke-width="6" fill="none"><path d="M28 148 H532 M28 291 H532 M140 54 V440 M280 11 V440 M420 54 V440"/></g>
    <g fill="#fff9dc" opacity=".25"><path d="M151 66 L260 24 151 278Z"/><path d="M431 161 H521 L431 286Z"/><path d="M291 159 H408 L291 385Z"/></g>
    <path d="M15 442 H545 V600 H15Z" fill="url(#${prefix}-floor)"/>
    <path d="M15 442 H545 V600 H15Z" fill="url(#${prefix}-tiles)"/>
    <path d="M19 441 H541" stroke="#496d60" stroke-width="9"/>
    <g stroke="#796f51" stroke-width="2" fill="none"><path d="M116 52 V105 M91 154 L116 105 141 154 M465 88 V124 M441 170 L465 124 489 170"/></g>
    ${plant(116,157,.66)}${leaf(99,165,-130,.8)}${leaf(132,168,150,.9)}
    <path d="M93 174 Q65 207 84 235 M131 178 Q157 211 140 247" fill="none" stroke="#507c54" stroke-width="3"/>
    ${[195,213,231].map((y,i)=>leaf(79,y,-65,.5)+leaf(143,y+8,65,.5)).join('')}
    ${plant(465,169,.65)}
    <path d="M440 169 H490 L482 195 H449Z" fill="#b4ae7b" stroke="#7c835d" stroke-width="2"/>
    <g fill="#f5e4ac">${[452,464,476].map(x=>`<circle cx="${x}" cy="181" r="2"/>`).join('')}</g>
    <ellipse cx="421" cy="484" rx="67" ry="13" fill="#687b62" opacity=".16"/>
    <path d="M423 431 Q442 331 421 231 M430 329 L385 277 M433 300 L471 253" fill="none" stroke="#807251" stroke-width="9"/>
    ${[[389,274,-65,1.2],[408,246,-30,1.3],[440,254,40,1.4],[473,280,75,1.1],[450,313,80,1.1],[385,308,-75,1],[421,288,-20,1.3],[468,235,35,1]].map(a=>leaf(...a)).join('')}
    <g fill="#e8a04b" stroke="#d29143">${[[378,289],[453,269],[443,326],[474,302],[429,222]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12"/><path d="M${x-4} ${y-5} l3 -2" stroke="#ffe0a0" stroke-width="3"/>`).join('')}</g>
    <path d="M383 423 H461 L450 479 Q422 491 394 479Z" fill="#c4926f" stroke="#986f53" stroke-width="2"/>
    <path d="M378 418 H466 V433 H378Z" fill="#dbb08a"/>
    <g stroke="#a77b5e" stroke-width="2">${[402,415,428,441].map(x=>`<path d="M${x} 440 v35"/>`).join('')}</g>
    <path d="M52 388 H256 V403 H52Z" fill="#9b7955"/><path d="M65 403 V479 M243 403 V479 M65 458 H243" fill="none" stroke="#735e45" stroke-width="8"/>
    ${plant(101,367,.78)}${plant(201,346,.65)}
    <path d="M76 354 H126 L119 386 H83Z" fill="#c4a578"/><path d="M174 338 H227 L219 385 H182Z" fill="#6d8c7e"/>
    <path d="M180 345 H221" stroke="#b2c5a1" stroke-width="3"/>
    ${plant(94,403,.6)}
    <g fill="#e6c27c">${[[77,358],[102,346],[119,368]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/><circle cx="${x}" cy="${y}" r="2" fill="#9e7850"/>`).join('')}</g>
    <path d="M155 487 Q164 467 202 481 L193 496Z" fill="#b2b89b" stroke="#6d8067" stroke-width="2"/>
    <path d="M166 486 l30 3" stroke="#6d8067"/><path d="M204 485 l21 -7" stroke="#937553" stroke-width="5"/>
    <g fill="#6f8061" opacity=".65"><circle cx="352" cy="498" r="2"/><circle cx="357" cy="505" r="3"/><circle cx="346" cy="508" r="2"/></g>
    ${rounds[level].differences.map(d=>`<g data-difference="${d.id}" data-x="${d.x}" data-y="${d.y}" transform="translate(${d.x} ${d.y})">${detail(d.id,level,changed)}</g>`).join('')}
    <rect x="9" y="9" width="542" height="582" rx="100" fill="none" stroke="#f7f0d6" stroke-width="2" opacity=".3"/>
    <g class="markers"></g>
  </svg>`;
}

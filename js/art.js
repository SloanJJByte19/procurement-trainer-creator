// Small SVG kit for the animated explainers. Stage is 640 x 360.
const Art = (() => {
  // Position on the outer group, animation on the inner one, so they don't clash.
  const at = (x, y, inner, delay = 0, kind = 'rise') =>
    `<g transform="translate(${x} ${y})"><g class="an ${kind}" style="--d:${delay}s">${inner}</g></g>`;
  const text = (x, y, s, size = 24, fill = '#fff', anchor = 'middle', weight = 600) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
  const paper = (title, lines = [], w = 150, h = 180, band = '#d8452b') =>
    `<rect x="5" y="6" width="${w}" height="${h}" fill="#0c2219" opacity=".45"/>
     <rect width="${w}" height="${h}" fill="#fbfaf4"/><rect width="${w}" height="38" fill="${band}"/>
     ${text(w / 2, 27, title, 22)}
     ${lines.map((l, i) => l === '-' ? `<rect x="14" y="${58 + i * 28}" width="${w - 28 - (i % 3) * 18}" height="8" fill="#c9cdbf"/>`
      : text(14, 68 + i * 28, l, 20, '#17261e', 'start')).join('')}`;
  const person = (shirt, label) =>
    `<ellipse cx="0" cy="106" rx="42" ry="7" fill="#0c2219" opacity=".45"/>
     <path d="M-38 104 C-38 58 -22 46 0 46 C22 46 38 58 38 104Z" fill="${shirt}"/>
     <path d="M8 47 C26 50 38 62 38 104 L14 104Z" fill="#000" opacity=".16"/>
     <circle cy="22" r="22" fill="#c98f66"/><path d="M-22 18 C-22 -8 22 -8 22 18 C10 8 -8 8 -22 18Z" fill="#2b2019"/>
     ${label ? text(0, 134, label, 22) : ''}`;
  const shop = (label, col = '#8ea39a', w = 120) =>
    `<path d="M0 34 L${w / 3} 8 L${w / 3} 34 L${2 * w / 3} 8 L${2 * w / 3} 34 L${w} 8 L${w} 90 L0 90Z" fill="${col}"/>
     <path d="M${w * .72} 34 L${w} 8 L${w} 90 L${w * .72} 90Z" fill="#000" opacity=".16"/>
     <rect x="14" y="50" width="20" height="16" fill="#f4e7a1"/><rect x="44" y="50" width="20" height="16" fill="#f4e7a1"/>
     ${label ? text(w / 2, 116, label, 20) : ''}`;
  const box = (label = '', s = 74) =>
    `<rect width="${s}" height="${s * .8}" fill="#c99a5b"/><rect x="${s * .72}" width="${s * .28}" height="${s * .8}" fill="#a87b41"/>
     <rect x="${s * .3}" width="${s * .16}" height="${s * .8}" fill="#e3c48e"/>${label ? text(s / 2, s * .8 + 26, label, 22) : ''}`;
  const truck = () =>
    `<rect width="150" height="84" fill="#f0f1ea"/><rect y="62" width="150" height="22" fill="#cdd2c4"/>
     <path d="M154 26 h40 l24 30 v28 h-64Z" fill="#d8452b"/><path d="M162 34 h28 l16 22 h-44Z" fill="#bfe0e6"/>
     <circle cx="38" cy="88" r="17" fill="#10201a"/><circle cx="38" cy="88" r="7" fill="#9aa79f"/>
     <circle cx="180" cy="88" r="17" fill="#10201a"/><circle cx="180" cy="88" r="7" fill="#9aa79f"/>`;
  const bracket = () =>
    `<path d="M0 0 h22 v62 h62 v22 h-84Z" fill="#c9cf4e"/><path d="M22 62 h62 v22 h-84 l22 -22Z" fill="#a3a932"/>
     <circle cx="11" cy="20" r="5" fill="#1b3a2c"/><circle cx="66" cy="73" r="5" fill="#1b3a2c"/>`;
  const plane = () =>
    `<path d="M210 60 L262 -14 L292 -14 L276 60Z" fill="#b2bbb0"/>
     <path d="M0 78 C10 52 40 46 74 46 L250 46 C282 48 300 52 306 58 C290 76 250 96 210 98 L56 98 C20 98 4 92 0 78Z" fill="#eef0e8"/>
     <path d="M4 84 C60 92 220 90 296 66 C278 84 244 96 210 98 L56 98 C24 98 8 94 4 84Z" fill="#b9c1b5"/>
     <path d="M22 60 h22 v10 h-28Z" fill="#234a3a"/>${[66, 86, 106, 126, 146, 166, 186, 206].map(x => `<rect x="${x}" y="60" width="9" height="11" rx="3" fill="#234a3a"/>`).join('')}
     <path d="M110 80 L190 80 L236 134 L212 134Z" fill="#98a497"/>
     <ellipse cx="136" cy="112" rx="26" ry="13" fill="#d8452b"/><ellipse cx="114" cy="112" rx="6" ry="12" fill="#17261e"/>`;
  const arrow = len => `<path d="M0 0 H${len - 12}" stroke="#c9cf4e" stroke-width="6"/><path d="M${len - 16} -12 L${len} 0 L${len - 16} 12Z" fill="#c9cf4e"/>`;
  const tick = (r = 24) => `<circle r="${r}" fill="#c9cf4e"/><path d="M${-r * .45} 0 L${-r * .1} ${r * .38} L${r * .5} ${-r * .38}" fill="none" stroke="#17332a" stroke-width="6"/>`;
  const cross = (r = 24) => `<circle r="${r}" fill="#d8452b"/><path d="M${-r * .4} ${-r * .4} L${r * .4} ${r * .4} M${r * .4} ${-r * .4} L${-r * .4} ${r * .4}" stroke="#fff" stroke-width="6"/>`;
  const label = (s, w, fill = '#c9cf4e', ink = '#17332a') => `<rect x="${-w / 2}" y="-24" width="${w}" height="38" fill="${fill}"/>${text(0, 4, s, 23, ink)}`;
  return { at, text, paper, person, shop, box, truck, bracket, plane, arrow, tick, cross, label };
})();

// Shared SVG illustrations for the "কোন রুমে কোন লাইট" reel + thumbnail
function bedroomSVG(mode) {
  const W = mode === 'warm';
  const c = W
    ? { wall:'#f3dcb8', wall2:'#eccf9f', floor:'#bf8a57', floorLine:'#a5713f', sheet:'#fff1da', blanket:'#c9a24a', blanket2:'#b38a35',
        head:'#16697a', tint:'#ff9f3a', tintOp:.16, tube:'#d9cdb8', tubeGlow:0, lamp:1, art:'#16697a' }
    : { wall:'#e3ebf2', wall2:'#d3dee8', floor:'#9c9a96', floorLine:'#86837f', sheet:'#f3f7fa', blanket:'#9fb3bf', blanket2:'#8aa0ad',
        head:'#2c5864', tint:'#a9cbff', tintOp:.22, tube:'#ffffff', tubeGlow:1, lamp:0, art:'#5f7f8a' };
  return `
  <svg viewBox="0 0 900 700" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
    <defs>
      <radialGradient id="lg${mode}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ffb84d" stop-opacity=".35"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
      <radialGradient id="tg${mode}"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#e8f2ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="night${mode}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2f4f"/><stop offset="1" stop-color="#3c5478"/></linearGradient>
    </defs>
    <rect width="900" height="560" fill="${c.wall}"/>
    <rect y="0" width="900" height="60" fill="${c.wall2}"/>
    <rect y="560" width="900" height="140" fill="${c.floor}"/>
    <g stroke="${c.floorLine}" stroke-width="3">
      <line x1="0" y1="605" x2="900" y2="605"/><line x1="0" y1="650" x2="900" y2="650"/>
      <line x1="180" y1="560" x2="180" y2="605"/><line x1="520" y1="560" x2="520" y2="605"/><line x1="340" y1="605" x2="340" y2="650"/><line x1="720" y1="605" x2="720" y2="650"/>
    </g>
    <!-- window (night) -->
    <rect x="700" y="130" width="150" height="190" rx="6" fill="url(#night${mode})" stroke="#fff" stroke-width="9"/>
    <line x1="775" y1="130" x2="775" y2="320" stroke="#fff" stroke-width="7"/>
    <circle cx="815" cy="170" r="16" fill="#f4f1d0"/>
    <!-- tube light -->
    <ellipse cx="450" cy="70" rx="330" ry="120" fill="url(#tg${mode})" opacity="${c.tubeGlow}"/>
    <rect x="320" y="58" width="260" height="18" rx="9" fill="${c.tube}" stroke="#bbb" stroke-width="2"/>
    <!-- art -->
    <rect x="385" y="160" width="130" height="95" rx="4" fill="#fff" stroke="#c9a24a" stroke-width="6"/>
    <path d="M395 245 L430 200 L455 225 L480 195 L505 245 Z" fill="${c.art}"/>
    <!-- rug -->
    <ellipse cx="450" cy="640" rx="330" ry="40" fill="#e9dcc3" opacity=".7"/>
    <!-- bed -->
    <rect x="245" y="290" width="410" height="200" rx="26" fill="${c.head}"/>
    <rect x="265" y="310" width="370" height="160" rx="18" fill="none" stroke="#ffffff22" stroke-width="4"/>
    <rect x="225" y="430" width="450" height="95" rx="14" fill="${c.sheet}"/>
    <ellipse cx="350" cy="430" rx="80" ry="30" fill="#ffffff"/>
    <ellipse cx="550" cy="430" rx="80" ry="30" fill="#ffffff"/>
    <rect x="225" y="470" width="450" height="95" rx="14" fill="${c.blanket}"/>
    <rect x="225" y="470" width="450" height="22" rx="8" fill="${c.blanket2}"/>
    <rect x="240" y="560" width="22" height="20" fill="#5a3d22"/><rect x="638" y="560" width="22" height="20" fill="#5a3d22"/>
    <!-- bedside table + lamp -->
    <rect x="80" y="455" width="130" height="105" rx="8" fill="#e8dcc4" stroke="#b89f73" stroke-width="4"/>
    <line x1="80" y1="505" x2="210" y2="505" stroke="#b89f73" stroke-width="4"/>
    <circle cx="145" cy="482" r="5" fill="#c9a24a"/><circle cx="145" cy="530" r="5" fill="#c9a24a"/>
    <circle cx="145" cy="380" r="200" fill="url(#lg${mode})" opacity="${c.lamp}"/>
    <rect x="138" y="400" width="14" height="55" fill="#8a6a3e"/>
    <ellipse cx="145" cy="455" rx="35" ry="8" fill="#8a6a3e"/>
    <path d="M100 400 L118 340 L172 340 L190 400 Z" fill="${W ? '#fff0c9' : '#e9e3d6'}" stroke="#c9a24a" stroke-width="4"/>
    <!-- colour tint -->
    <rect width="900" height="700" fill="${c.tint}" opacity="${c.tintOp}" style="mix-blend-mode:multiply"/>
  </svg>`;
}

function studySVG() {
  return `
  <svg viewBox="0 0 900 700" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
    <defs><radialGradient id="cg"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>
    <rect width="900" height="560" fill="#eef1f2"/>
    <rect y="560" width="900" height="140" fill="#c9b79c"/>
    <g stroke="#b3a080" stroke-width="3"><line x1="0" y1="610" x2="900" y2="610"/><line x1="0" y1="655" x2="900" y2="655"/>
      <line x1="250" y1="560" x2="250" y2="610"/><line x1="600" y1="560" x2="600" y2="610"/><line x1="420" y1="610" x2="420" y2="655"/></g>
    <!-- ceiling panel light -->
    <ellipse cx="450" cy="40" rx="380" ry="170" fill="url(#cg)"/>
    <rect x="330" y="20" width="240" height="22" rx="6" fill="#fff" stroke="#ccc" stroke-width="2"/>
    <!-- shelves -->
    <rect x="560" y="150" width="270" height="12" fill="#8a6a3e"/>
    <rect x="560" y="260" width="270" height="12" fill="#8a6a3e"/>
    <rect x="580" y="95" width="22" height="55" fill="#16697a"/><rect x="605" y="105" width="18" height="45" fill="#c9a24a"/>
    <rect x="626" y="90" width="24" height="60" fill="#d64545"/><rect x="653" y="100" width="20" height="50" fill="#0f4c5c"/>
    <path d="M760 150 q-30 -50 0 -70 q30 20 0 70z" fill="#4e9a5c"/><rect x="745" y="125" width="30" height="25" fill="#e0c9a0"/>
    <rect x="600" y="215" width="70" height="45" fill="#fff" stroke="#c9a24a" stroke-width="4"/>
    <rect x="700" y="205" width="24" height="55" fill="#c9a24a"/><rect x="727" y="212" width="20" height="48" fill="#16697a"/>
    <!-- desk -->
    <rect x="110" y="410" width="560" height="24" rx="6" fill="#a8794a"/>
    <rect x="130" y="434" width="20" height="126" fill="#8a6a3e"/><rect x="630" y="434" width="20" height="126" fill="#8a6a3e"/>
    <rect x="470" y="434" width="160" height="80" fill="#b8895a"/><circle cx="550" cy="474" r="5" fill="#c9a24a"/>
    <!-- laptop -->
    <rect x="270" y="300" width="190" height="115" rx="8" fill="#2d3a40"/>
    <rect x="280" y="310" width="170" height="95" fill="#9fd3e6"/>
    <rect x="240" y="410" width="250" height="10" rx="4" fill="#5c6b72"/>
    <!-- books & mug -->
    <rect x="140" y="370" width="80" height="16" fill="#d64545"/><rect x="145" y="354" width="70" height="16" fill="#16697a"/><rect x="150" y="338" width="60" height="16" fill="#c9a24a"/>
    <rect x="510" y="370" width="34" height="40" rx="5" fill="#fff" stroke="#999" stroke-width="2"/>
    <!-- desk lamp -->
    <line x1="610" y1="410" x2="580" y2="330" stroke="#0f4c5c" stroke-width="10" stroke-linecap="round"/>
    <line x1="580" y1="330" x2="625" y2="285" stroke="#0f4c5c" stroke-width="10" stroke-linecap="round"/>
    <path d="M605 270 L655 300 L640 320 L595 295Z" fill="#0f4c5c"/>
    <ellipse cx="610" cy="410" rx="30" ry="7" fill="#0f4c5c"/>
    <!-- chair -->
    <rect x="300" y="450" width="150" height="20" rx="8" fill="#16697a"/>
    <rect x="315" y="470" width="12" height="90" fill="#555"/><rect x="423" y="470" width="12" height="90" fill="#555"/>
    <!-- kitchen hint (left) -->
    <rect x="0" y="120" width="70" height="440" fill="#dfe6e8"/>
    <rect x="0" y="380" width="80" height="180" fill="#f4f4f4" stroke="#ccc" stroke-width="3"/>
  </svg>`;
}

function boxSVG() {
  return `
  <svg viewBox="0 0 900 700" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
    <defs><linearGradient id="kel" x1="0" x2="1"><stop offset="0" stop-color="#ffa53d"/><stop offset=".45" stop-color="#fff3d6"/><stop offset=".65" stop-color="#f4f8ff"/><stop offset="1" stop-color="#a9cbff"/></linearGradient></defs>
    <rect width="900" height="700" fill="#f9f3e3"/>
    <!-- box -->
    <rect x="290" y="50" width="320" height="400" rx="14" fill="#ffffff" stroke="#d9cdb8" stroke-width="4"/>
    <rect x="290" y="50" width="320" height="80" rx="14" fill="#0f4c5c"/>
    <rect x="290" y="110" width="320" height="20" fill="#0f4c5c"/>
    <text x="450" y="103" text-anchor="middle" font-size="40" font-weight="700" fill="#fff" font-family="Noto Sans Bengali">LED বাল্ব</text>
    <circle cx="450" cy="210" r="48" fill="#ffe08a"/><rect x="430" y="255" width="40" height="30" rx="4" fill="#bbb"/>
    <text x="450" y="330" text-anchor="middle" font-size="34" fill="#555" font-family="Noto Sans Bengali">9W • 220V</text>
    <text x="450" y="400" text-anchor="middle" font-size="70" font-weight="700" fill="#0f4c5c" font-family="Noto Sans Bengali">3000K</text>
    <text x="450" y="435" text-anchor="middle" font-size="26" fill="#c9a24a" font-family="Noto Sans Bengali">WARM WHITE</text>
    <!-- kelvin scale -->
    <rect x="70" y="520" width="760" height="44" rx="22" fill="url(#kel)" stroke="#d9cdb8" stroke-width="3"/>
    <g font-family="Noto Sans Bengali" font-weight="700" text-anchor="middle">
      <text x="150" y="610" font-size="32" fill="#b86a10">২৭০০–৩০০০K</text><text x="150" y="655" font-size="30" fill="#0f4c5c">🛏️ বেডরুম</text>
      <text x="460" y="610" font-size="32" fill="#555">৪০০০K</text><text x="460" y="655" font-size="30" fill="#0f4c5c">🍳 রান্নাঘর/পড়া</text>
      <text x="760" y="610" font-size="32" fill="#4a78c2">৬৫০০K</text><text x="760" y="655" font-size="30" fill="#d64545">❌ বেডরুমে নয়</text>
    </g>
    <circle id="pin" cx="150" cy="542" r="16" fill="#0f4c5c" stroke="#fff" stroke-width="5"/>
  </svg>`;
}

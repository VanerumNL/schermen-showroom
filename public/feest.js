/* Feestthema's voor de tv-schermen: kalender, verjaardagen en versiering.
   Een feest toevoegen: één item in FEESTEN (id, naam, van/tot als "MM-DD", kleuren, rand, moment).
   Geen DOM nodig, zodat dit ook in Node getest kan worden (test/feest.test.js). */
(function () {
  const ROOD = "#c8102e", DONKERROOD = "#8a0b1f", GEEL = "#fbb900", GOUD = "#d9a300", WIT = "#ffffff";
  const VANERUM = ["#fbb900", "#b8e7f9", "#bda8bd", "#a8cb67"];

  /* slinger met vlaggetjes over de volle breedte, twee bogen */
  function slinger(w, kleuren) {
    const h = 44, bogen = 2, bw = w / bogen, zak = 11;
    let lijn = "", vlag = "";
    for (let b = 0; b < bogen; b++) {
      const x0 = b * bw;
      lijn += `M${x0} 4 Q${x0 + bw / 2} ${4 + zak * 2} ${x0 + bw} 4 `;
      const n = Math.round(bw / 56);
      for (let i = 1; i < n; i++) {
        const t = i / n, x = x0 + t * bw, y = 4 + 2 * zak * 2 * t * (1 - t) - 1;
        const k = kleuren[(b * n + i) % kleuren.length];
        vlag += `<path d="M${(x - 12).toFixed(1)} ${y.toFixed(1)}L${(x + 12).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + 22).toFixed(1)}Z" fill="${k}"/>`;
      }
    }
    return `<svg class="feest-slinger" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${lijn}" fill="none" stroke="#1e1e1e" stroke-opacity=".35" stroke-width="2"/>${vlag}</svg>`;
  }

  function pepernoot(x, y, r) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#b8733d"/><circle cx="${x - r * .3}" cy="${y - r * .25}" r="${r * .14}" fill="#8c5226"/><circle cx="${x + r * .35}" cy="${y + r * .1}" r="${r * .12}" fill="#8c5226"/><circle cx="${x - r * .05}" cy="${y + r * .4}" r="${r * .1}" fill="#8c5226"/>`;
  }

  /* ---------- Vimo in de hoek (statische tekening, dezelfde V als in vimo2d.js) ----------
     Vimo-geel is bewust #fbb901: op het gele thema wordt #fbb900 in de versiering wit, Vimo blijft geel. */
  const INK = "#1e1e1e", VGEEL = "#fbb901", GROEN = "#1f7a3a", DONKERGROEN = "#145a29";
  const arm = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const oog = x => `<ellipse cx="${x}" cy="-54" rx="11.5" ry="15" fill="#fff" stroke="${INK}" stroke-width="3"/><ellipse cx="${x + 1.5}" cy="-52" rx="6.5" ry="9.5" fill="${INK}"/><circle cx="${x - 1}" cy="-55.5" r="2.6" fill="#fff"/>`;
  /* hoed: SVG in Vimo's eigen maten (de V loopt van y -175 tot 0, x -124 tot 124) */
  function vimo(hoed, zwaai) {
    const rechts = zwaai ? arm("M64 -62 Q112 -92 104 -150") + hand(104, -150) : arm("M64 -62 Q92 -40 88 -8") + hand(88, -8);
    return `<g class="vimo-wieg">
      <ellipse cx="0" cy="58" rx="62" ry="9" fill="rgba(30,30,30,.16)"/>
      ${arm("M-17 0 Q-20 28 -22 52")}${arm("M17 0 Q20 28 22 52")}
      <ellipse cx="-29" cy="54" rx="17" ry="9" fill="#fff" stroke="${INK}" stroke-width="3"/><ellipse cx="29" cy="54" rx="17" ry="9" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <path d="M-124 -175 L-83 -175 L0.8 -3.3 L36 0 L-36 0 Z" fill="${VGEEL}" stroke="${INK}" stroke-opacity=".25" stroke-width="2"/>
      <path d="M83 -175 L124 -175 L36 0 L0.8 -3.3 Z" fill="#2e3033"/>
      <ellipse cx="-31" cy="-27" rx="7" ry="4" fill="#f2a6b8" opacity=".8"/><ellipse cx="31" cy="-27" rx="7" ry="4" fill="#f2a6b8" opacity=".65"/>
      ${oog(-42.6)}${oog(42.6)}
      <path d="M-11 -16 Q0 -5 11 -16" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-11 -16 Q0 -5 11 -16" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      ${arm("M-64 -62 Q-96 -40 -92 -8")}${hand(-92, -8)}${rechts}
      ${hoed}
    </g>`;
  }
  const mijter = `<g transform="rotate(-6 0 -175)">
    <path d="M-84 -168 L-84 -228 Q-84 -262 0 -300 Q84 -262 84 -228 L84 -168 Z" fill="${ROOD}" stroke="${DONKERROOD}" stroke-width="3"/>
    <path d="M-84 -190 H84 V-166 H-84Z" fill="${GOUD}"/>
    <path d="M-9 -276 H9 V-200 H-9Z M-32 -252 H32 V-235 H-32Z" fill="${GOUD}"/>
  </g>`;
  const kerstmuts = `<g transform="rotate(8 0 -175)">
    <path d="M-96 -178 Q-70 -268 10 -284 Q88 -292 122 -238 Q98 -252 72 -238 Q96 -210 96 -178 Z" fill="${ROOD}" stroke="${DONKERROOD}" stroke-width="3"/>
    <circle cx="126" cy="-230" r="19" fill="#fff" stroke="#dde3e6" stroke-width="2"/>
    <rect x="-108" y="-196" width="216" height="34" rx="17" fill="#fff" stroke="#dde3e6" stroke-width="2"/>
  </g>`;
  const feesthoed = `<g transform="rotate(-8 0 -175)">
    <path d="M-58 -172 L0 -296 L58 -172 Z" fill="${VANERUM[2]}" stroke="${INK}" stroke-opacity=".3" stroke-width="2"/>
    <path d="M-42 -208 L42 -208 L35 -226 L-35 -226Z M-21 -252 L21 -252 L15 -266 L-15 -266Z" fill="${VANERUM[1]}"/>
    <circle cx="0" cy="-300" r="13" fill="${VANERUM[3]}"/>
  </g>`;
  const cadeau = (x, y, w, h, k, lint) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${k}"/><rect x="${x + w / 2 - 4}" y="${y}" width="8" height="${h}" fill="${lint}"/><rect x="${x}" y="${y + h * .32}" width="${w}" height="7" fill="${lint}"/><path d="M${x + w / 2} ${y} q-16 -16 -20 -4 q2 8 20 4 q16 -16 20 -4 q-2 8 -20 4" fill="none" stroke="${lint}" stroke-width="4" stroke-linejoin="round"/></g>`;
  const kerstboom = (x, y) => `<g>
    <rect x="${x - 7}" y="${y - 16}" width="14" height="16" fill="#7a4a24"/>
    <path d="M${x} ${y - 112} L${x + 30} ${y - 70} L${x + 18} ${y - 70} L${x + 40} ${y - 40} L${x + 26} ${y - 40} L${x + 48} ${y - 14} L${x - 48} ${y - 14} L${x - 26} ${y - 40} L${x - 40} ${y - 40} L${x - 18} ${y - 70} L${x - 30} ${y - 70} Z" fill="${GROEN}" stroke="${DONKERGROEN}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${x} ${y - 126} l4.5 9 10 1.4 -7.2 7 1.7 10 -9 -4.7 -9 4.7 1.7 -10 -7.2 -7 10 -1.4Z" fill="${GEEL}"/>
    <circle cx="${x - 8}" cy="${y - 80}" r="5" fill="${ROOD}"/><circle cx="${x + 14}" cy="${y - 54}" r="5.5" fill="${GEEL}"/><circle cx="${x - 20}" cy="${y - 30}" r="5.5" fill="${ROOD}"/><circle cx="${x + 26}" cy="${y - 24}" r="5" fill="#fff"/><circle cx="${x - 4}" cy="${y - 44}" r="4.5" fill="#fff"/>
  </g>`;
  /* hoekje: rekwisieten links, Vimo rechts; viewBox 260 x 230, onderkant = grond (y 222) */
  const hoek = (rekwisieten, hoed, zwaai) => `<svg class="feest-hoek" viewBox="0 0 260 230" width="240" height="212" aria-hidden="true">${rekwisieten}<g transform="translate(174 188) scale(.58)">${vimo(hoed, zwaai)}</g></svg>`;

  const sintHoek = () => hoek(
    cadeau(14, 178, 50, 40, ROOD, GEEL) + cadeau(60, 188, 40, 30, GEEL, ROOD) + cadeau(32, 146, 36, 30, "#2e3033", GOUD) + pepernoot(108, 214, 7) + pepernoot(22, 220, 6),
    mijter, true);
  const kerstHoek = () => hoek(kerstboom(56, 222) + cadeau(88, 196, 30, 24, ROOD, "#fff") + cadeau(4, 200, 26, 20, GEEL, ROOD), kerstmuts, true);

  const ballonnenHoek = () => {
    const b = (x, y, k, d) => `<path d="M${x} ${y + 34} q${d} 30 ${-d} 60" fill="none" stroke="#1e1e1e" stroke-opacity=".4" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="26" ry="32" fill="${k}"/><path d="M${x - 5} ${y + 34} h10 l-5 -6z" fill="${k}"/><ellipse cx="${x - 9}" cy="${y - 12}" rx="6" ry="9" fill="#fff" opacity=".45"/>`;
    return hoek(b(36, 92, VANERUM[2], 8) + b(96, 70, VANERUM[3], -8) + b(62, 46, VANERUM[0], 6) + cadeau(30, 186, 46, 34, "#2e3033", VGEEL), feesthoed, true);
  };

  const FEESTEN = [
    {
      id: "sinterklaas", naam: "Sinterklaas", van: "11-12", tot: "12-05",
      kleur: ROOD, streepjes: [ROOD, GEEL, DONKERROOD, GOUD],
      rand: staand => slinger(staand ? 1080 : 1920, [ROOD, GEEL, WIT, DONKERROOD]) + sintHoek(),
      moment: () => ({ kop: "Fijne *Sinterklaas!*", tekst: "Een gezellige pakjesavond gewenst van iedereen bij Vanerum.", vallen: "pepernoot" })
    },
    {
      id: "kerst", naam: "Kerst", van: "12-06", tot: "01-01",
      kleur: GROEN, streepjes: [ROOD, GROEN, GEEL, DONKERGROEN],
      rand: staand => slinger(staand ? 1080 : 1920, [ROOD, GROEN, WIT, GEEL]) + kerstHoek(),
      moment: () => ({ kop: "Fijne *feestdagen!*", tekst: "Gezellige kerstdagen en een goed begin van het nieuwe jaar, van iedereen bij Vanerum.", vallen: "sneeuw" })
    }
  ];

  const VERJAARDAG = {
    id: "verjaardag", naam: "Verjaardag",
    kleur: GEEL, streepjes: null,
    rand: staand => slinger(staand ? 1080 : 1920, VANERUM) + ballonnenHoek(),
    moment: naam => ({ kop: `Gefeliciteerd, *${naam || ""}!*`, tekst: "Een hele fijne verjaardag!", vallen: "confetti" })
  };

  /* standaard uit: per scherm zelf aanzetten */
  const FEEST_STD = () => ({ aan: false, moment: false, verjaardagen: [] });

  const mmdd = datum => String(datum.getMonth() + 1).padStart(2, "0") + "-" + String(datum.getDate()).padStart(2, "0");
  /* valt dag (MM-DD) binnen van..tot (inclusief)? werkt ook over de jaarwisseling */
  const binnen = (dag, van, tot) => van <= tot ? dag >= van && dag <= tot : dag >= van || dag <= tot;
  const geldigeDatum = s => typeof s === "string" && /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s);

  function actiefFeest(datum, f, forceer) {
    f = f || {};
    if (forceer) {
      if (forceer === "verjaardag") return { feest: VERJAARDAG, naam: "Voorbeeld" };
      const fe = FEESTEN.find(x => x.id === forceer);
      if (fe) return { feest: fe };
    }
    if (f.aan !== true) return null;
    const dag = mmdd(datum);
    const jarig = (Array.isArray(f.verjaardagen) ? f.verjaardagen : [])
      .find(v => v && typeof v.naam === "string" && v.naam.trim() && geldigeDatum(v.datum) && v.datum === dag);
    if (jarig) return { feest: VERJAARDAG, naam: jarig.naam.trim() };
    const fe = FEESTEN.find(x => binnen(dag, x.van, x.tot));
    return fe ? { feest: fe } : null;
  }

  const VF = { FEESTEN, VERJAARDAG, FEEST_STD, actiefFeest, binnen, mmdd };
  if (typeof module !== "undefined" && module.exports) module.exports = VF;
  if (typeof window !== "undefined") window.VF = VF;
})();

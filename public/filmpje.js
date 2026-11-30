/* Filmpje tussendoor: een YouTube-filmpje dat op vaste momenten schermvullend over de indeling speelt.
   Instelling per indeling: s.filmpje = { aan, youtube, modus: "elke"|"tijden", elke (min), tijden ("10:00, 14:30"),
   van/tot ("HH:MM", mag leeg), duur (min), start (s), geluid }.
   Geen DOM nodig, zodat dit ook in Node getest kan worden (test/filmpje.test.js). */
(function () {
  const FILMPJE_STD = () => ({ aan: false, youtube: "", modus: "elke", elke: 60, tijden: "10:00, 14:00", van: "", tot: "", duur: 2, start: 0, geluid: false });

  function youtubeId(u) {
    u = (u || "").trim();
    const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/) || u.match(/^([\w-]{11})$/);
    return m ? m[1] : "";
  }
  /* "9:15", "09.15" of "915" → minuten na middernacht */
  function minuut(s) {
    const m = /^\s*(\d{1,2})[:.]?(\d{2})\s*$/.exec(s || "");
    if (!m || +m[1] > 23 || +m[2] > 59) return null;
    return +m[1] * 60 + +m[2];
  }
  function tijdenLijst(s) {
    return [...new Set(String(s || "").split(/[,;\s]+|\ben\b/).map(minuut).filter(x => x != null))].sort((a, b) => a - b);
  }
  function duurMs(c) {
    const d = c && c.duur !== "" && c.duur != null ? +c.duur : 2;
    return Math.round(Math.min(60, Math.max(1 / 6, isNaN(d) ? 2 : d)) * 60000);
  }
  /* mag het filmpje starten op deze minuut van de dag? */
  function past(c, m, lijst) {
    const van = minuut(c.van), tot = minuut(c.tot);
    if (van != null && tot != null) { if (van <= tot ? (m < van || m > tot) : (m < van && m > tot)) return false; }
    else if (van != null && m < van) return false;
    else if (tot != null && m > tot) return false;
    if (c.modus === "tijden") return lijst.includes(m);
    const elke = Math.min(1440, Math.max(1, Math.round(+c.elke || 60)));
    return m % elke === 0;
  }
  function klaar(c) { return !!(c && c.aan && youtubeId(c.youtube)); }

  /* eerstvolgende starttijd ná nu (binnen twee dagen), of null */
  function volgende(nu, c) {
    if (!klaar(c)) return null;
    const lijst = tijdenLijst(c.tijden);
    if (c.modus === "tijden" && !lijst.length) return null;
    const d = new Date(nu); d.setSeconds(0, 0);
    for (let i = 0; i < 2 * 1440; i++) {
      d.setMinutes(d.getMinutes() + 1);
      if (past(c, d.getHours() * 60 + d.getMinutes(), lijst)) return new Date(d);
    }
    return null;
  }
  /* speelt het filmpje op dit moment (scherm net opgestart midden in een filmpje)? dan de starttijd */
  function bezigSinds(nu, c) {
    if (!klaar(c)) return null;
    const lijst = tijdenLijst(c.tijden), ms = duurMs(c);
    const d = new Date(nu); d.setSeconds(0, 0);
    while (nu - d < ms) {
      if (past(c, d.getHours() * 60 + d.getMinutes(), lijst)) return new Date(d);
      d.setMinutes(d.getMinutes() - 1);
    }
    return null;
  }

  const VFI = { FILMPJE_STD, youtubeId, minuut, tijdenLijst, duurMs, volgende, bezigSinds };
  if (typeof module !== "undefined" && module.exports) module.exports = VFI;
  if (typeof window !== "undefined") window.VFI = VFI;
})();

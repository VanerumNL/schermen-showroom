const test = require("node:test");
const assert = require("node:assert");
const VFI = require("../public/filmpje.js");

const t = (u, m, dag = 30) => new Date(2026, 10, dag, u, m, 0, 0);
const hm = d => d && `${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
const YT = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

test("uit of zonder geldige link: geen volgende keer", () => {
  assert.strictEqual(VFI.volgende(t(10, 0), { aan: false, youtube: YT, elke: 60 }), null);
  assert.strictEqual(VFI.volgende(t(10, 0), { aan: true, youtube: "geen link", elke: 60 }), null);
});

test("elke 60 minuten: op het hele uur", () => {
  const c = { aan: true, youtube: YT, modus: "elke", elke: 60 };
  assert.strictEqual(hm(VFI.volgende(t(10, 12), c)), "30 11:00");
  assert.strictEqual(hm(VFI.volgende(t(10, 0), c)), "30 11:00");
  assert.strictEqual(hm(VFI.volgende(t(23, 30), c)), "1 00:00");
});

test("elke 15 minuten", () => {
  const c = { aan: true, youtube: YT, modus: "elke", elke: 15 };
  assert.strictEqual(hm(VFI.volgende(t(10, 1), c)), "30 10:15");
  assert.strictEqual(hm(VFI.volgende(t(10, 44), c)), "30 10:45");
});

test("alleen binnen het tijdvak", () => {
  const c = { aan: true, youtube: YT, modus: "elke", elke: 60, van: "09:00", tot: "17:00" };
  assert.strictEqual(hm(VFI.volgende(t(7, 10), c)), "30 09:00");
  assert.strictEqual(hm(VFI.volgende(t(16, 30), c)), "30 17:00");
  assert.strictEqual(hm(VFI.volgende(t(17, 0), c)), "1 09:00");
});

test("vaste tijden", () => {
  const c = { aan: true, youtube: YT, modus: "tijden", tijden: "15:00, 10:30 en 9.15" };
  assert.deepStrictEqual(VFI.tijdenLijst(c.tijden), [555, 630, 900]);
  assert.strictEqual(hm(VFI.volgende(t(8, 0), c)), "30 09:15");
  assert.strictEqual(hm(VFI.volgende(t(10, 30), c)), "30 15:00");
  assert.strictEqual(hm(VFI.volgende(t(16, 0), c)), "1 09:15");
  assert.strictEqual(VFI.volgende(t(16, 0), { aan: true, youtube: YT, modus: "tijden", tijden: "" }), null);
});

test("duur: begrensd tussen 10 seconden en 60 minuten", () => {
  assert.strictEqual(VFI.duurMs({ duur: 2 }), 120000);
  assert.strictEqual(VFI.duurMs({ duur: 0 }), 10000);
  assert.strictEqual(VFI.duurMs({ duur: 500 }), 3600000);
  assert.strictEqual(VFI.duurMs({}), 120000);
});

test("speelt nu: binnen de duur na een starttijd", () => {
  const c = { aan: true, youtube: YT, modus: "elke", elke: 60, duur: 2 };
  assert.strictEqual(VFI.bezigSinds(t(11, 1), c) && hm(VFI.bezigSinds(t(11, 1), c)), "30 11:00");
  assert.strictEqual(VFI.bezigSinds(t(11, 3), c), null);
});

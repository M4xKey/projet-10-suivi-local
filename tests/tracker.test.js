// Tests du cœur du tracker (node:test, zéro dépendance).
const { test } = require("node:test");
const assert = require("node:assert/strict");

const { construireRequete } = require("../tracker.js");

test("construireRequete : URL avec clé encodée, slash final toléré", () => {
  const r = construireRequete({ api: "https://api.exemple.fr/", cle: "lead_a+b/c" });
  assert.equal(r.url, "https://api.exemple.fr/stats/vue?cle=lead_a%2Bb%2Fc");
  assert.equal(r.corps, "{}");
});

test("construireRequete : sans api ou sans clé → null (le tracker ne fait rien)", () => {
  assert.equal(construireRequete({ api: "", cle: "x" }), null);
  assert.equal(construireRequete({ api: "https://x.fr", cle: "" }), null);
});

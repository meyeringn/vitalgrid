// VitalGrid data and text checks. No dependencies: node --test tests/*.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { HTML, extract } = require("./extract.js");

const SNAPSHOT = extract("SNAPSHOT");
const T = extract("T");

test("the offline snapshot has a real date that isn't in the future", () => {
  const d = extract("SNAP_DATE");
  assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(new Date(d) <= new Date(), `SNAP_DATE ${d} is in the future`);
});

test("every snapshot row is a Philadelphia ZIP with sane, non-negative counts", () => {
  assert.ok(SNAPSHOT.length >= 40, `only ${SNAPSHOT.length} ZIP codes`);
  const zips = new Set();
  for (const row of SNAPSHOT) {
    assert.equal(row.length, 6, `row ${row[0]} should have 6 values`);
    const [zip, total, ...parts] = row;
    assert.ok(zip >= 19101 && zip <= 19160, `${zip} isn't a Philadelphia ZIP`);
    assert.ok(!zips.has(zip), `${zip} appears twice`); zips.add(zip);
    for (const v of [total, ...parts]) assert.ok(Number.isInteger(v) && v >= 0, `${zip}: bad count ${v}`);
    for (const v of parts) assert.ok(v <= total, `${zip}: a device count (${v}) is larger than all beneficiaries (${total})`);
  }
});

test("the fields VitalGrid asks HHS emPOWER for are the four device groups", () => {
  assert.deepEqual(Object.keys(extract("FIELDS")).sort(), ["dme", "esrd", "hh", "o2"]);
});

test("every interface string exists in English and Spanish", () => {
  for (const [key, v] of Object.entries(T)) {
    assert.ok(v.en && v.es, `${key} needs both languages`);
  }
  for (const m of HTML.matchAll(/data-i18n(?:-html)?="(\w+)"/g)) assert.ok(T[m[1]], `index.html uses unknown key ${m[1]}`);
});

test("lists have matching English and Spanish entries", () => {
  for (const a of extract("ACTIONS")) assert.ok(a.en.length === 2 && a.es.length === 2, "each action needs a title and body in both languages");
  for (const name of ["DEVICES", "LIMITS"]) {
    const x = extract(name);
    assert.equal(x.en.length, x.es.length, `${name}: English and Spanish lengths differ`);
  }
});

test("English copy uses identity-first language", () => {
  const english = [
    ...Object.values(T).map((v) => v.en),
    ...extract("ACTIONS").flatMap((a) => a.en),
    ...extract("DEVICES").en.flat(),
    ...extract("LIMITS").en,
  ].join(" ");
  assert.doesNotMatch(english, /people with disabilit|persons with disabilit/i);
});

test("the page keeps its Content-Security-Policy and only https links", () => {
  assert.match(HTML, /http-equiv="Content-Security-Policy"/);
  const insecure = [...HTML.matchAll(/href="(http:[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(insecure, []);
});

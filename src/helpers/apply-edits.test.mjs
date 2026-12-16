// Run with: npm test (node --test, with TypeScript type stripping)
import assert from "node:assert/strict";
import test from "node:test";
import { applyEdits } from "./apply-edits.ts";

const CODE = [
  "export const MyAnimation = () => {",
  '  const TITLE_TEXT = "Hello";',
  '  const COLOR_TEXT = "#ffffff";',
  "  return null;",
  "};",
].join("\n");

const edit = (old_string, new_string) => ({
  description: "test edit",
  old_string,
  new_string,
});

test("applies an edit and reports its line", () => {
  const out = applyEdits(CODE, [edit('"Hello"', '"Hi"')]);
  assert.equal(out.success, true);
  assert.match(out.result, /const TITLE_TEXT = "Hi";/);
  assert.equal(out.enrichedEdits[0].lineNumber, 2);
});

test("inserts dollar signs literally", () => {
  // String.prototype.replace would turn $$ into $ and $& into the match.
  const replacement = 'const PRICE_LABEL = `$${price}`; // costs $& $` $\'';
  const out = applyEdits(CODE, [edit('const TITLE_TEXT = "Hello";', replacement)]);
  assert.equal(out.success, true);
  assert.ok(out.result.includes(replacement));
});

test("applies several edits in order", () => {
  const out = applyEdits(CODE, [
    edit('"Hello"', '"Hi"'),
    edit('"#ffffff"', '"#000000"'),
  ]);
  assert.equal(out.success, true);
  assert.match(out.result, /"Hi"/);
  assert.match(out.result, /"#000000"/);
});

test("rejects an edit whose target is missing and leaves the code alone", () => {
  const out = applyEdits(CODE, [
    edit('"Hello"', '"Hi"'),
    edit("not in the code", "x"),
  ]);
  assert.equal(out.success, false);
  assert.equal(out.result, CODE);
  assert.match(out.error, /Edit 2 failed: Could not find/);
});

test("rejects an ambiguous edit", () => {
  const out = applyEdits(CODE, [edit("const ", "let ")]);
  assert.equal(out.success, false);
  assert.match(out.error, /Found 3 matches/);
});

test("rejects an empty target", () => {
  const out = applyEdits(CODE, [edit("", "x")]);
  assert.equal(out.success, false);
});

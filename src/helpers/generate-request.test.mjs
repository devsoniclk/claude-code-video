// Run with: npm test (node --test, with TypeScript type stripping)
import assert from "node:assert/strict";
import test from "node:test";
import { LIMITS, parseGenerateRequest } from "./generate-request.ts";

const PNG = "data:image/png;base64,iVBORw0KGgo=";
const parse = (body) => parseGenerateRequest(body, "default-model");
const rejects = (body, pattern) => {
  const out = parse(body);
  assert.equal(out.ok, false);
  assert.match(out.error, pattern);
};

test("accepts a minimal request and fills defaults", () => {
  const out = parse({ prompt: "A bouncing title" });
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, {
    prompt: "A bouncing title",
    model: "default-model",
    currentCode: undefined,
    conversationHistory: [],
    isFollowUp: false,
    hasManualEdits: false,
    errorCorrection: undefined,
    previouslyUsedSkills: [],
    frameImages: undefined,
  });
});

test("accepts a full follow-up request", () => {
  const out = parse({
    prompt: "Make it blue",
    model: "gpt-5.2",
    currentCode: "export const A = () => null;",
    conversationHistory: [
      { role: "user", content: "A title", attachedImages: [PNG] },
      { role: "assistant", content: "[Generated Code]" },
    ],
    isFollowUp: true,
    hasManualEdits: true,
    errorCorrection: {
      error: "Unexpected token",
      attemptNumber: 1,
      maxAttempts: 3,
      failedEdit: { description: "d", old_string: "a", new_string: "b" },
    },
    previouslyUsedSkills: ["typography"],
    frameImages: [PNG, "data:image/jpeg;base64,/9j/4AAQ"],
  });
  assert.equal(out.ok, true);
  assert.equal(out.value.conversationHistory.length, 2);
  assert.equal(out.value.frameImages.length, 2);
});

test("rejects bodies that are not objects", () => {
  rejects(null, /JSON object/);
  rejects([], /JSON object/);
  rejects("prompt", /JSON object/);
});

test("rejects a missing, blank or oversized prompt", () => {
  rejects({}, /prompt/);
  rejects({ prompt: "   " }, /prompt/);
  rejects({ prompt: 42 }, /prompt must be text/);
  rejects({ prompt: "x".repeat(LIMITS.promptChars + 1) }, /too long/);
});

test("rejects a model that is not text", () => {
  rejects({ prompt: "p", model: 5 }, /model/);
});

test("refuses image URLs that the server would have to fetch", () => {
  rejects({ prompt: "p", frameImages: ["https://169.254.169.254/latest"] }, /data URLs/);
  rejects({ prompt: "p", frameImages: ["data:text/html;base64,PGh0bWw+"] }, /data URLs/);
  rejects({ prompt: "p", frameImages: ["data:image/svg+xml;base64,PHN2Zz4="] }, /data URLs/);
});

test("bounds the number of images", () => {
  rejects(
    { prompt: "p", frameImages: Array(LIMITS.images + 1).fill(PNG) },
    /at most/,
  );
});

test("rejects malformed history entries instead of crashing", () => {
  rejects({ prompt: "p", conversationHistory: [{ content: "hi" }] }, /role/);
  rejects({ prompt: "p", conversationHistory: [{ role: "system", content: "x" }] }, /role/);
  rejects({ prompt: "p", conversationHistory: [{ role: "user" }] }, /required/);
  rejects({ prompt: "p", conversationHistory: "nope" }, /list/);
  rejects(
    {
      prompt: "p",
      conversationHistory: Array(LIMITS.historyMessages + 1).fill({ role: "user", content: "x" }),
    },
    /at most/,
  );
});

test("checks error correction context", () => {
  rejects({ prompt: "p", errorCorrection: { error: "e", attemptNumber: 0, maxAttempts: 3 } }, /attemptNumber/);
  rejects({ prompt: "p", errorCorrection: { error: "e", attemptNumber: 1, maxAttempts: 1e9 } }, /maxAttempts/);
  rejects({ prompt: "p", errorCorrection: { attemptNumber: 1, maxAttempts: 3 } }, /error/);
});

test("checks flags and skill names", () => {
  rejects({ prompt: "p", isFollowUp: "yes" }, /isFollowUp/);
  rejects({ prompt: "p", previouslyUsedSkills: [1] }, /skill/);
  rejects({ prompt: "p", currentCode: { a: 1 } }, /currentCode/);
});

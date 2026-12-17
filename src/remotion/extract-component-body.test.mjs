// Run with: npm test (node --test, with TypeScript type stripping)
import assert from "node:assert/strict";
import test from "node:test";
import { extractComponentBody } from "./extract-component-body.ts";

const BODY = "const frame = useCurrentFrame();\nreturn frame;";

// compileCode wraps the body like this before Babel sees it.
const parses = (body) => {
  assert.doesNotThrow(
    () => new Function(`const DynamicAnimation = () => {\n${body}\n};`),
  );
};

const check = (code, expected = BODY) => {
  const body = extractComponentBody(code);
  assert.equal(body, expected);
  assert.ok(!/\bexport\b/.test(body), `export left in: ${body}`);
  parses(body);
};

test("the form the prompt asks for", () => {
  check(`import { useCurrentFrame } from "remotion";
export const MyAnimation = () => {
  ${BODY}
};`);
});

test("multi-line and type imports are removed", () => {
  check(`import type { FC } from "react";
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
} from "remotion";
import * as THREE from "three";
import "./styles.css";
export const MyAnimation = () => {
  ${BODY}
};`);
});

test("a type annotation on the component", () => {
  check(`export const MyAnimation: React.FC = () => {
  ${BODY}
};`);
});

test("a return type annotation", () => {
  check(`export const MyAnimation = (): React.ReactElement => {
  ${BODY}
};`);
});

test("export default function", () => {
  check(`export default function MyAnimation() {
  ${BODY}
}`);
});

test("export function", () => {
  check(`export function MyAnimation() {
  ${BODY}
}`);
});

test("trailing export default", () => {
  check(`const MyAnimation = () => {
  ${BODY}
};

export default MyAnimation;`);
});

test("trailing export default of a function", () => {
  check(`function MyAnimation() {
  ${BODY}
}
export default MyAnimation`);
});

test("helpers above the component stay, without their export", () => {
  const helpers = "const COLORS = { a: 1 };\nconst double = (n) => n * 2;";
  check(
    `export const COLORS = { a: 1 };
export const double = (n) => n * 2;
export const MyAnimation = () => {
  ${BODY}
};`,
    `${helpers}\n\n${BODY}`,
  );
});

test("a helper arrow function is not taken for the component", () => {
  const helpers = "const helper = () => {\n  return 1;\n};";
  check(
    `${helpers}
const MyAnimation = () => {
  ${BODY}
};
export default MyAnimation;`,
    `${helpers}\n\n${BODY}`,
  );
});

test("an exported helper arrow above the component", () => {
  const helpers = "const helper = () => {\n  return 1;\n};";
  check(
    `export const helper = () => {
  return 1;
};
export const MyAnimation = () => {
  ${BODY}
};`,
    `${helpers}\n\n${BODY}`,
  );
});

test("a bare body is passed through", () => {
  check(BODY);
});

// Strip imports and extract the component body from LLM-generated code.
// The prompt asks for `export const MyAnimation = () => { ... };`, but models
// also write `: React.FC`, `export default function`, or a trailing
// `export default MyAnimation;`. Each of those used to leave an `export`
// inside the wrapped function, which Babel rejects.

const IMPORT_PATTERNS: RegExp[] = [
  // import type { ... } from "...";
  /import\s+type\s*\{[\s\S]*?\}\s*from\s*["'][^"']+["'];?/g,
  // import X, { ... } from "...";
  /import\s+\w+\s*,\s*\{[\s\S]*?\}\s*from\s*["'][^"']+["'];?/g,
  // import { ... } from "...";  (may span lines)
  /import\s*\{[\s\S]*?\}\s*from\s*["'][^"']+["'];?/g,
  // import * as X from "...";
  /import\s+\*\s+as\s+\w+\s+from\s*["'][^"']+["'];?/g,
  // import X from "...";
  /import\s+\w+\s+from\s*["'][^"']+["'];?/g,
  // import "...";
  /import\s*["'][^"']+["'];?/g,
];

// `const Name: React.FC = () =>`, `const Name = (): JSX.Element =>`
const arrowHead = (name: string) =>
  String.raw`const\s+${name}\s*(?::[^=]+)?=\s*\(\s*\)\s*(?::[^=]+?)?=>\s*\{`;
// `function Name()` or `function Name(): JSX.Element`
const functionHead = (name: string) =>
  String.raw`function\s+${name}\s*\(\s*\)\s*(?::[^{]+)?\{`;

const BODY_TAIL = String.raw`([\s\S]*)\}\s*;?\s*$`;

// Greedy prefix: the last exported function is the component, so an exported
// helper arrow above it is kept as a helper rather than taken as the component.
const EXPORTED_COMPONENT = new RegExp(
  String.raw`^([\s\S]*)export\s+(?:default\s+)?(?:${arrowHead(String.raw`\w+`)}|${functionHead(String.raw`\w*`)})` +
    BODY_TAIL,
);

const TRAILING_DEFAULT_EXPORT = /\n?\s*export\s+default\s+(\w+)\s*;?\s*$/;

// `export` on a helper above the component is not allowed inside a function.
const stripHelperExports = (helpers: string) =>
  helpers.replace(/^(\s*)export\s+(?=(?:const|let|var|function|class)\b)/gm, "$1");

const joinParts = (helpers: string, body: string) => {
  const h = stripHelperExports(helpers).trim();
  const b = body.trim();
  return h ? `${h}\n\n${b}` : b;
};

export function extractComponentBody(code: string): string {
  let cleaned = code;
  for (const pattern of IMPORT_PATTERNS) {
    cleaned = cleaned.replace(pattern, "");
  }
  cleaned = cleaned.trim();

  // `const MyAnimation = () => { ... }; export default MyAnimation;`
  const trailing = cleaned.match(TRAILING_DEFAULT_EXPORT);
  if (trailing) {
    const name = trailing[1];
    const rest = cleaned.slice(0, trailing.index).trimEnd();
    const named = rest.match(
      new RegExp(
        String.raw`^([\s\S]*?)(?:export\s+)?(?:${arrowHead(name)}|${functionHead(name)})` +
          BODY_TAIL,
      ),
    );
    if (named) {
      return joinParts(named[1], named[2]);
    }
  }

  const match = cleaned.match(EXPORTED_COMPONENT);
  if (match) {
    return joinParts(match[1], match[2]);
  }

  return cleaned;
}

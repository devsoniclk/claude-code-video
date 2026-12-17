// Checks the body of a /api/generate request before any of it reaches the
// model. The route spends the deployer's OpenAI key, so every field is
// bounded, and images must be inline data URLs: a plain URL would make the
// server (or the provider) fetch whatever address the caller chose.

export const LIMITS = {
  promptChars: 20_000,
  codeChars: 200_000,
  historyMessages: 500,
  historyMessageChars: 20_000,
  images: 4,
  // 10 MB per image in the browser is about 13.4M base64 characters.
  imageChars: 14_000_000,
  skills: 50,
  skillChars: 64,
  errorChars: 20_000,
  editChars: 50_000,
  maxAttempts: 10,
} as const;

const IMAGE_DATA_URL = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/;

export interface ParsedConversationMessage {
  role: "user" | "assistant";
  content: string;
  attachedImages?: string[];
}

export interface ParsedErrorCorrection {
  error: string;
  attemptNumber: number;
  maxAttempts: number;
  failedEdit?: {
    description: string;
    old_string: string;
    new_string: string;
  };
}

export interface ParsedGenerateRequest {
  prompt: string;
  model: string;
  currentCode?: string;
  conversationHistory: ParsedConversationMessage[];
  isFollowUp: boolean;
  hasManualEdits: boolean;
  errorCorrection?: ParsedErrorCorrection;
  previouslyUsedSkills: string[];
  frameImages?: string[];
}

export type ParseResult =
  | { ok: true; value: ParsedGenerateRequest }
  | { ok: false; error: string };

class InvalidRequest extends Error {}

const fail = (message: string): never => {
  throw new InvalidRequest(message);
};

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function optionalString(
  v: unknown,
  name: string,
  max: number,
): string | undefined {
  if (v === undefined || v === null) return undefined;
  if (typeof v !== "string") fail(`${name} must be text.`);
  if ((v as string).length > max) {
    fail(`${name} is too long (at most ${max} characters).`);
  }
  return v as string;
}

function requiredString(v: unknown, name: string, max: number): string {
  const s = optionalString(v, name, max);
  if (s === undefined) fail(`${name} is required.`);
  return s as string;
}

function optionalBoolean(v: unknown, name: string): boolean {
  if (v === undefined || v === null) return false;
  if (typeof v !== "boolean") fail(`${name} must be true or false.`);
  return v as boolean;
}

function images(v: unknown, name: string, checkData: boolean): string[] | undefined {
  if (v === undefined || v === null) return undefined;
  if (!Array.isArray(v)) fail(`${name} must be a list of images.`);
  const list = v as unknown[];
  if (list.length > LIMITS.images) {
    fail(`${name} can hold at most ${LIMITS.images} images.`);
  }
  return list.map((img) => {
    if (typeof img !== "string") fail(`Each image in ${name} must be text.`);
    const s = img as string;
    if (s.length > LIMITS.imageChars) fail(`An image in ${name} is too large.`);
    if (checkData && !IMAGE_DATA_URL.test(s)) {
      fail(
        `Images in ${name} must be PNG, JPEG, WebP or GIF data URLs.`,
      );
    }
    return s;
  });
}

function history(v: unknown): ParsedConversationMessage[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) fail("conversationHistory must be a list.");
  const list = v as unknown[];
  if (list.length > LIMITS.historyMessages) {
    fail(
      `conversationHistory can hold at most ${LIMITS.historyMessages} messages.`,
    );
  }
  return list.map((m) => {
    if (!isObject(m)) fail("Each conversationHistory entry must be an object.");
    const msg = m as Record<string, unknown>;
    if (msg.role !== "user" && msg.role !== "assistant") {
      fail('Each conversationHistory role must be "user" or "assistant".');
    }
    const out: ParsedConversationMessage = {
      role: msg.role as "user" | "assistant",
      content: requiredString(
        msg.content,
        "A conversationHistory message",
        LIMITS.historyMessageChars,
      ),
    };
    // Only the number of earlier images is used, so their content is not
    // checked, but their count and size still are.
    const attached = images(msg.attachedImages, "attachedImages", false);
    if (attached) out.attachedImages = attached;
    return out;
  });
}

function skills(v: unknown): string[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) fail("previouslyUsedSkills must be a list.");
  const list = v as unknown[];
  if (list.length > LIMITS.skills) fail("previouslyUsedSkills is too long.");
  return list.map((s) => requiredString(s, "A skill name", LIMITS.skillChars));
}

function attempt(v: unknown, name: string): number {
  if (
    typeof v !== "number" ||
    !Number.isInteger(v) ||
    v < 1 ||
    v > LIMITS.maxAttempts
  ) {
    fail(`${name} must be a whole number from 1 to ${LIMITS.maxAttempts}.`);
  }
  return v as number;
}

function errorCorrection(v: unknown): ParsedErrorCorrection | undefined {
  if (v === undefined || v === null) return undefined;
  if (!isObject(v)) fail("errorCorrection must be an object.");
  const ec = v as Record<string, unknown>;
  const out: ParsedErrorCorrection = {
    error: requiredString(ec.error, "errorCorrection.error", LIMITS.errorChars),
    attemptNumber: attempt(ec.attemptNumber, "errorCorrection.attemptNumber"),
    maxAttempts: attempt(ec.maxAttempts, "errorCorrection.maxAttempts"),
  };
  if (ec.failedEdit !== undefined && ec.failedEdit !== null) {
    if (!isObject(ec.failedEdit)) fail("errorCorrection.failedEdit must be an object.");
    const fe = ec.failedEdit as Record<string, unknown>;
    out.failedEdit = {
      description: requiredString(fe.description, "failedEdit.description", LIMITS.editChars),
      old_string: requiredString(fe.old_string, "failedEdit.old_string", LIMITS.editChars),
      new_string: requiredString(fe.new_string, "failedEdit.new_string", LIMITS.editChars),
    };
  }
  return out;
}

export function parseGenerateRequest(
  body: unknown,
  defaultModel: string,
): ParseResult {
  try {
    if (!isObject(body)) fail("The request body must be a JSON object.");
    const b = body as Record<string, unknown>;
    const prompt = optionalString(b.prompt, "prompt", LIMITS.promptChars);
    if (prompt === undefined || prompt.trim() === "") {
      fail("Describe the animation you want in the prompt.");
    }
    const model = b.model === undefined || b.model === null ? defaultModel : b.model;
    if (typeof model !== "string") fail("That model is not available.");
    return {
      ok: true,
      value: {
        prompt: prompt as string,
        model: model as string,
        currentCode: optionalString(b.currentCode, "currentCode", LIMITS.codeChars),
        conversationHistory: history(b.conversationHistory),
        isFollowUp: optionalBoolean(b.isFollowUp, "isFollowUp"),
        hasManualEdits: optionalBoolean(b.hasManualEdits, "hasManualEdits"),
        errorCorrection: errorCorrection(b.errorCorrection),
        previouslyUsedSkills: skills(b.previouslyUsedSkills),
        frameImages: images(b.frameImages, "frameImages", true),
      },
    };
  } catch (err) {
    if (err instanceof InvalidRequest) return { ok: false, error: err.message };
    throw err;
  }
}

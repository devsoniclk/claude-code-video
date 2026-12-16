export type EditOperation = {
  description: string;
  old_string: string;
  new_string: string;
  lineNumber?: number;
};

export type ApplyEditsResult = {
  success: boolean;
  result: string;
  error?: string;
  enrichedEdits?: EditOperation[];
  failedEdit?: EditOperation;
};

// Calculate line number where a string occurs in code
export function getLineNumber(code: string, searchString: string): number {
  const index = code.indexOf(searchString);
  if (index === -1) return -1;
  return code.substring(0, index).split("\n").length;
}

// Apply edit operations to code and enrich with line numbers.
// Each old_string must occur exactly once in the code as it stands when that
// edit is applied; otherwise nothing is applied and the failing edit is returned.
export function applyEdits(
  code: string,
  edits: EditOperation[],
): ApplyEditsResult {
  let result = code;
  const enrichedEdits: EditOperation[] = [];

  for (let i = 0; i < edits.length; i++) {
    const edit = edits[i];
    const { old_string, new_string, description } = edit;

    // An empty old_string matches everywhere and cannot locate an edit
    if (old_string.length === 0 || !result.includes(old_string)) {
      return {
        success: false,
        result: code,
        error: `Edit ${i + 1} failed: Could not find the specified text`,
        failedEdit: edit,
      };
    }

    // Check for multiple matches (ambiguous)
    const matches = result.split(old_string).length - 1;
    if (matches > 1) {
      return {
        success: false,
        result: code,
        error: `Edit ${i + 1} failed: Found ${matches} matches. The edit target is ambiguous.`,
        failedEdit: edit,
      };
    }

    // Get line number before applying edit
    const lineNumber = getLineNumber(result, old_string);

    // Splice the replacement in literally. String.prototype.replace would
    // expand $$, $&, $` and $' in new_string, and generated code is full of
    // dollar signs (e.g. `$${price}` in a template literal).
    const index = result.indexOf(old_string);
    result =
      result.slice(0, index) +
      new_string +
      result.slice(index + old_string.length);

    // Store enriched edit with line number
    enrichedEdits.push({
      description,
      old_string,
      new_string,
      lineNumber,
    });
  }

  return { success: true, result, enrichedEdits };
}

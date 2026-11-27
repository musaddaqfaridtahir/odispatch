import "server-only";

/**
 * Strips HTML tags, angle brackets, CR/LF newlines, and ASCII control characters
 * to prevent Stored XSS and Email Header Injection.
 */
export function sanitizePlainText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/**
 * Escapes HTML special characters for safe rendering inside HTML email bodies.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Checks for common path traversal sequences before constructing upstream paths.
 */
export function hasPathTraversal(input: string): boolean {
  return /(\.\.|\/|\\|%2e%2e|%2f|%5c)/i.test(input);
}

/**
 * Extracts normalized digits from an MC/DOT input after stripping an optional MC prefix.
 */
export function stripMcPrefix(input: string): string {
  return input.trim().replace(/^MC[-\s]?/i, "").trim();
}

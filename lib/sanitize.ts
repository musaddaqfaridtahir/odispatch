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

/**
 * Allows only relative root paths or https/http URLs to prevent javascript: URI XSS.
 */
export function isSafeHref(input: string): boolean {
  const val = input.trim();
  if (!val) return false;
  if (val.startsWith("/") && !val.startsWith("//")) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Formats a display phone string into a safe clickable tel: URI.
 */
export function toPhoneHref(phoneDisplay: string): string {
  const digits = phoneDisplay.replace(/\D/g, "");
  if (!digits) return "tel:+15124123340";
  if (digits.length === 10) return `tel:+1${digits}`;
  return `tel:+${digits}`;
}

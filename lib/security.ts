import "server-only";

export {
  sanitizePlainText,
  escapeHtml,
  hasPathTraversal,
  stripMcPrefix,
  isSafeHref,
  toPhoneHref,
} from "@/lib/sanitize";

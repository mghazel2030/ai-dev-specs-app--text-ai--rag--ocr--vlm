/** Step-17: MIME-aware routing; filenames are fallback only for legacy uploads. */
export function isImageFile(file) {
  return /^(image\/(png|jpeg|webp))$/i.test(file?.mimeType || '') || /\.(png|jpe?g|webp)$/i.test(file?.originalName || '');
}
export function isDocumentFile(file) {
  if (isImageFile(file)) return false;
  const mime = (file?.mimeType || '').toLowerCase();
  return /^(text\/|application\/(pdf|json|.*wordprocessingml.document))/.test(mime) ||
    /\.(txt|md|markdown|json|pdf|docx|js|jsx|ts|tsx|py|java|cpp|c|h|hpp|css|html|xml|yaml|yml|sql|sh)$/i.test(file?.originalName || '');
}

/** Match the actual backend RAG allowlist; do not promise PDF/DOCX indexing. */
export function isRagIndexableFile(file) {
  return !isImageFile(file) && /\.(txt|md|py|js|jsx|ts|tsx|json|css|html|csv)$/i.test(file?.originalName || '') && Number(file?.size || 0) <= 200000;
}

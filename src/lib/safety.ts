// Crisis language detection for free-text fields.
//
// Design rules, deliberately:
//  - NEVER blocks saving, hides the text, or nags. It only surfaces help.
//  - Errs toward showing support; a false positive costs a gentle card,
//    a false negative costs more.
//  - No text is sent anywhere. This runs entirely on-device.

const PATTERNS: RegExp[] = [
  /\bkill(ing)?\s+my\s?self\b/i,
  /\bkms\b/i,
  /\bsuicid(e|al)\b/i,
  /\bend(ing)?\s+(it|my\s+life)\b/i,
  /\bdon'?t\s+want\s+to\s+(be\s+here|live|wake\s+up)\b/i,
  /\bwant\s+to\s+die\b/i,
  /\bbetter\s+off\s+(without\s+me|dead)\b/i,
  /\bno\s+(point|reason)\s+(in\s+)?(living|going\s+on)\b/i,
  /\bhurt(ing)?\s+my\s?self\b/i,
  /\bself[-\s]?harm/i,
  /\bcut(ting)?\s+my\s?self\b/i,
  /\boverdos(e|ing)\b/i,
];

export function mentionsCrisis(text: string): boolean {
  if (!text) return false;
  return PATTERNS.some((re) => re.test(text));
}

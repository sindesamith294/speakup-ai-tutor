import { ExplanationStyle } from '../types';

export function pickText(
  style: ExplanationStyle,
  tenglish: string | undefined,
  telugu: string
): string {
  if (style === 'tenglish') {
    return tenglish || telugu;
  }
  return telugu;
}

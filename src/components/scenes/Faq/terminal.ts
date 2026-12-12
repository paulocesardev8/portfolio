import type { Dictionary } from '@/i18n/get-dictionary';
import { contact } from '@/content/contact';

type Faq = Dictionary['faq'];
export type Command = keyof Faq['answers'];
export type Result = { kind: 'answer' | 'help' | 'unknown' | 'clear'; html: string };

/** The six questions a recruiter can ask, in chip order. */
export const COMMANDS: Command[] = ['whoami', 'timezone', 'languages', 'availability', 'stack', 'contact'];

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Runs one terminal line. Answers are trusted dictionary HTML; anything the visitor typed is escaped. */
export function runCommand(raw: string, faq: Faq): Result {
  const c = raw.trim().replace(/\s+/g, ' ').toLowerCase();
  if (!c) return { kind: 'unknown', html: '' };
  if (c === 'clear' || c === 'cls') return { kind: 'clear', html: '' };
  if (c === 'help' || c === '?' || c === 'ls' || c === 'faq') {
    const list = COMMANDS.map((k) => `  <span class="am">${k.padEnd(13)}</span>${faq.chips[k]}`).join('\n');
    return { kind: 'help', html: `${faq.helpIntro}\n${list}\n  <span class="am">${'clear'.padEnd(13)}</span>` };
  }
  if ((COMMANDS as string[]).includes(c)) {
    const mail = `<a href="mailto:${contact.email}">${contact.email}</a>`;
    return { kind: 'answer', html: faq.answers[c as Command].replace('{email}', mail) };
  }
  return { kind: 'unknown', html: `${faq.unknown} ${escapeHtml(raw.trim())}. <span class="am">help</span>` };
}

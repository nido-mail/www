// Accents are ignored one character at a time, so positions still match the original text
const plain = (s: string) => [...s].map((c) => c.normalize('NFD')[0]!.toLowerCase()).join('');

/** Splits `text` around the first place where `query` appears; null if it doesn't. */
export function split(text: string, query: string): [before: string, hit: string, after: string] | null {
  const wanted = plain(query.trim().normalize('NFC'));
  const at = plain(text).indexOf(wanted);
  if (at < 0) return null;
  const end = at + wanted.length;
  return [text.slice(0, at), text.slice(at, end), text.slice(end)];
}

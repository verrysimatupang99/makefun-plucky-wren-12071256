export function assertValidEntryText(text: string): void {
  const byteLength = Buffer.byteLength(text, 'utf8');

  if (byteLength < 1 || byteLength > 800) {
    throw new Error(`entry.txt must be 1-800 UTF-8 bytes; got ${byteLength}`);
  }

  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only white space');
  }
}

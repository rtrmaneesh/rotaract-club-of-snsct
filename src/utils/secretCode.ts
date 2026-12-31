/**
 * Secret editor unlock code verifier.
 * Stores only the SHA-256 hex digest — never the plaintext code.
 * Firestore writes remain strictly gated by verified Google Admin auth rules.
 */

const SECRET_CODE_SHA256_HEX =
  '5b94ecdb895cac64614257bd525162d5935d6d5ee80d00dd13143b777452ddfc';

function toHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = '';
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
  return toHex(digest);
}

/**
 * Constant-time-style comparison against the SHA-256 digest of the secret code.
 */
export async function verifySecretCode(input: string): Promise<boolean> {
  const normalized = (input || '').trim();
  if (!normalized || !globalThis.crypto?.subtle) {
    return false;
  }
  const candidate = await sha256Hex(normalized);
  if (candidate.length !== SECRET_CODE_SHA256_HEX.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < candidate.length; i += 1) {
    diff |= candidate.charCodeAt(i) ^ SECRET_CODE_SHA256_HEX.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Hash SHA-256 en hexadecimal mediante Web Crypto (requiere localhost o HTTPS).
 * LIMITACIÓN: es una medida académica; sin sal ni backend real NO es una
 * solución de producción.
 */
export async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
}

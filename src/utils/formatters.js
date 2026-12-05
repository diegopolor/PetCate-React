/**
 * Formatea un valor numérico en pesos colombianos (COP).
 * @param {number|string} value
 * @returns {string}
 */
export function formatCOP(value) {
  return `$${Number(value).toLocaleString('es-CO')} COP`;
}

/**
 * Formatea el identificador de mascota con relleno de ceros para IDs cortos.
 * @param {string|number} id
 * @returns {string}
 */
export function formatPetId(id) {
  const strId = String(id);
  return strId.length === 1 ? `0${strId}` : strId;
}

/**
 * Determina el emoji representativo según la especie/raza indicada.
 * @param {string} breed
 * @returns {string}
 */
export function resolvePetEmoji(breed = '') {
  return breed.toLowerCase().includes('gat') ? '🐱' : '🐕';
}

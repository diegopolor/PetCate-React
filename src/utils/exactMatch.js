/**
 * Filtro exacto por campo. JSON Server v1 convierte `?id=1` a número y no
 * coincide con ids de texto, por eso se usa `_where` con el operador `eq`.
 */
export const exactMatch = filters => ({
  _where: JSON.stringify(
    Object.fromEntries(
      Object.entries(filters).map(([key, value]) => [
        key,
        { eq: String(value) },
      ])
    )
  ),
});

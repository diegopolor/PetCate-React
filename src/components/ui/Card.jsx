/**
 * Contenedor tipo tarjeta reutilizable con estilos base consistentes.
 */
export function Card({
  as: Component = 'div',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`bg-white rounded-3xl border border-slate-200 shadow-sm ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}

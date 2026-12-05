/**
 * Indicador visual del usuario activo en el encabezado principal.
 */
export function UserSessionBadge({ user }) {
  if (!user) return null;

  return (
    <div className="hidden lg:flex items-center gap-3">
      <div className="text-right">
        <div className="text-xs font-bold text-slate-800">{user.name}</div>
        <div className="text-[11px] font-semibold text-brand-600">
          {user.role}
        </div>
      </div>
      <div className="w-9 h-9 rounded-full bg-brand-100 border border-brand-300 text-brand-800 font-bold flex items-center justify-center text-sm">
        {user.initials}
      </div>
    </div>
  );
}

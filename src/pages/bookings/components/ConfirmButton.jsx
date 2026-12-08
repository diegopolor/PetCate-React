import { useState } from 'react';

/**
 * Botón de dos pasos para acciones que requieren confirmación explícita.
 * `className` define el estilo del botón principal.
 */
export function ConfirmButton({
  label,
  confirmLabel,
  onConfirm,
  disabled = false,
  className = '',
}) {
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsConfirming(true)}
        className={`${className} cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
      >
        {label}
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          setIsConfirming(false);
          onConfirm();
        }}
        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold border-0 cursor-pointer disabled:opacity-60"
      >
        {confirmLabel}
      </button>
      <button
        type="button"
        onClick={() => setIsConfirming(false)}
        className="text-xs font-bold text-slate-500 hover:text-slate-700 bg-transparent border-0 cursor-pointer"
      >
        Volver
      </button>
    </span>
  );
}

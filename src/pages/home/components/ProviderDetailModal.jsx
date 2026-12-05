import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { formatCOP } from '../../../utils/formatters';

/**
 * Modal con el perfil detallado del proveedor, tarifas, horarios y reseñas.
 */
export function ProviderDetailModal({ provider, onClose, onBook }) {
  return (
    <Modal
      isOpen={Boolean(provider)}
      onClose={onClose}
      titleId="modal-prov-name"
    >
      {provider ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <Badge variant="brand">{provider.badge}</Badge>
              <h3
                id="modal-prov-name"
                className="text-2xl font-extrabold text-slate-900 mt-2"
              >
                {provider.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                📍 {provider.address} · ★ {provider.rating} (
                {provider.reviewsCount} reseñas verificadas)
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle del proveedor"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border-0 cursor-pointer flex items-center justify-center font-bold text-slate-600 transition-colors shrink-0"
            >
              ✕
            </button>
          </div>

          <div className="py-5 flex flex-col gap-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              {provider.description}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Servicios Ofrecidos y Tarifas
              </h4>
              <div className="flex flex-col gap-2">
                {provider.services.map(service => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-800">
                        {service.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        Duración aprox: {service.duration}
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-brand-700 shrink-0 ml-3">
                      {formatCOP(service.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <div className="text-xs font-bold text-slate-700 mb-1">
                  🕒 Horarios de Atención
                </div>
                <p className="text-xs text-slate-600">{provider.hours}</p>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-700 mb-1">
                  🛡️ Reseñas Verificadas
                </div>
                <p className="text-xs text-slate-600">
                  Solo propietarios que completaron una reserva real en PetCare
                  pueden calificar a este proveedor.
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Opiniones de clientes recientes
              </h4>
              <div className="flex flex-col gap-2">
                {provider.reviews.map(review => (
                  <div
                    key={`${review.user}-${review.comment}`}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-800 mb-1">
                      <span>{review.user}</span>
                      <span className="text-amber-500">{review.rating}</span>
                    </div>
                    <p className="text-slate-600">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3">
            <Button variant="cardOutline" onClick={onClose}>
              Seguir explorando
            </Button>
            <Button
              variant="primaryCoral"
              className="px-6 py-3"
              onClick={() => {
                onClose();
                onBook(provider.id);
              }}
            >
              📅 Reservar servicio con este proveedor →
            </Button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}

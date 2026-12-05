import { useTranslation } from 'react-i18next';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { formatCOP } from '../../../utils/formatters';

/**
 * Modal con el perfil detallado del proveedor, tarifas, horarios y reseñas.
 */
export function ProviderDetailModal({ provider, onClose, onBook }) {
  const { t } = useTranslation();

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
              <Badge variant="brand">
                {t(`home.provider.badges.${provider.category}`, {
                  defaultValue: provider.badge,
                })}
              </Badge>
              <h3
                id="modal-prov-name"
                className="text-2xl font-extrabold text-slate-900 mt-2"
              >
                {provider.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('home.modal.meta', {
                  address: provider.address,
                  rating: provider.rating,
                  count: provider.reviewsCount,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('home.modal.closeAriaLabel')}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border-0 cursor-pointer flex items-center justify-center font-bold text-slate-600 transition-colors shrink-0"
            >
              ✕
            </button>
          </div>

          <div className="py-5 flex flex-col gap-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(`providersData.${provider.id}.description`, {
                defaultValue: provider.description,
              })}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t('home.modal.servicesTitle')}
              </h4>
              <div className="flex flex-col gap-2">
                {provider.services.map((service, index) => {
                  const serviceName = t(
                    `providersData.${provider.id}.services.${index}.name`,
                    { defaultValue: service.name }
                  );
                  const serviceDuration = t(
                    `providersData.${provider.id}.services.${index}.duration`,
                    { defaultValue: service.duration }
                  );

                  return (
                    <div
                      key={service.name}
                      className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200"
                    >
                      <div>
                        <div className="text-sm font-bold text-slate-800">
                          {serviceName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {t('home.modal.duration', {
                            duration: serviceDuration,
                          })}
                        </div>
                      </div>
                      <div className="text-sm font-extrabold text-brand-700 shrink-0 ml-3">
                        {formatCOP(service.price)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <div className="text-xs font-bold text-slate-700 mb-1">
                  {t('home.modal.hoursTitle')}
                </div>
                <p className="text-xs text-slate-600">
                  {t(`providersData.${provider.id}.hours`, {
                    defaultValue: provider.hours,
                  })}
                </p>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-700 mb-1">
                  {t('home.modal.verifiedTitle')}
                </div>
                <p className="text-xs text-slate-600">
                  {t('home.modal.verifiedDescription')}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t('home.modal.reviewsTitle')}
              </h4>
              <div className="flex flex-col gap-2">
                {provider.reviews.map((review, index) => {
                  const comment = t(
                    `providersData.${provider.id}.reviews.${index}`,
                    { defaultValue: review.comment }
                  );

                  return (
                    <div
                      key={`${review.user}-${review.comment}`}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-800 mb-1">
                        <span>{review.user}</span>
                        <span className="text-amber-500">{review.rating}</span>
                      </div>
                      <p className="text-slate-600">&ldquo;{comment}&rdquo;</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3">
            <Button variant="cardOutline" onClick={onClose}>
              {t('home.modal.keepExploring')}
            </Button>
            <Button
              variant="primaryCoral"
              className="px-6 py-3"
              onClick={() => {
                onClose();
                onBook(provider.id);
              }}
            >
              {t('home.modal.bookWithProvider')}
            </Button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}

import { useTranslation } from 'react-i18next';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { formatCOP } from '../../../utils/formatters';

/**
 * Tarjeta de proveedor verificado con resumen de servicio, tarifa y acciones.
 */
export function ProviderCard({ provider, onViewDetails, onBook }) {
  const { t } = useTranslation();

  const categoryBadge = t(`home.provider.badges.${provider.category}`, {
    defaultValue: provider.badge,
  });
  const description = t(`providersData.${provider.id}.description`, {
    defaultValue: provider.description,
  });

  return (
    <Card
      as="article"
      className="p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="brand">{categoryBadge}</Badge>
          <Badge variant="amber">
            {t('home.provider.reviews', {
              rating: Number(provider.rating).toFixed(1),
              count: provider.reviewsCount,
            })}
          </Badge>
        </div>

        <h3 className="text-xl font-extrabold text-slate-900">
          {provider.name}
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          📍 {provider.address} ·{' '}
          <span className="text-emerald-600 font-semibold">
            {t('home.provider.verified')}
          </span>
        </p>
        <p className="text-sm text-slate-600 leading-relaxed mt-3">
          {description}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] uppercase font-bold text-slate-400 block">
            {t('home.provider.priceLabel')}
          </span>
          <span className="text-lg font-extrabold text-slate-900">
            {formatCOP(provider.basePrice)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="cardOutline" onClick={() => onViewDetails(provider)}>
            {t('home.provider.viewProfile')}
          </Button>
          <Button variant="cardPrimary" onClick={() => onBook(provider.id)}>
            {t('home.provider.bookNow')}
          </Button>
        </div>
      </div>
    </Card>
  );
}

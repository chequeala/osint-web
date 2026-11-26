// Botón para descargar un evento de calendario (.ics) 30 días antes de que venza el dominio.
// Se arma en el navegador: no se guarda nada en el servidor.
import { useTranslation } from 'react-i18next';
import { dateLocale } from 'i18n';
import { parseDate } from 'utils/findings';
import { buildIcs, downloadIcs, renewalReminderDate, RENEWAL_ALARMS } from 'utils/reminder';

interface RenewalReminderProps {
  domain: string;
  expiry: string | undefined;
  registrar?: string;
  className?: string;
}

const formatDay = (date: Date) => new Intl.DateTimeFormat(dateLocale(), { dateStyle: 'long' }).format(date);

const RenewalReminder = ({ domain, expiry, registrar, className }: RenewalReminderProps): JSX.Element | null => {
  const { t } = useTranslation();
  const date = renewalReminderDate(expiry);
  const expiryDate = parseDate(expiry);
  if (!date || !expiryDate) return null;

  const download = () => {
    const description = [
      t('renewal.description', { domain, date: formatDay(expiryDate) }),
      registrar ? t('renewal.registrar', { registrar }) : t('renewal.noRegistrar'),
      t('renewal.autoRenew'),
    ].join('\n\n');
    const ics = buildIcs({
      title: t('renewal.title', { domain }),
      description,
      url: window.location.href,
      date,
      alarms: RENEWAL_ALARMS,
    });
    downloadIcs(ics, `renovar-dominio-${domain}.ics`);
  };

  return (
    <button type="button" className={className || 'btn btn-sm btn-outline-brand rounded-pill px-3'} onClick={download}
      title={t('renewal.hint', { date: formatDay(date) })}>
      <i className="bi bi-calendar-plus me-2" aria-hidden="true"></i>{t('renewal.button')}
    </button>
  );
};

export default RenewalReminder;

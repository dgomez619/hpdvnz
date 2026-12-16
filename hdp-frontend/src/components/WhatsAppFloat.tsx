import { useCallback, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CalendarDays, ChevronDown, MapPin, MessageCircle, MessageSquareText, Send, X } from 'lucide-react';
import { AVAILABLE_CITIES } from '../data/cities';
import { formatISODate, getTodayISO } from '../utils/dates';
import { useModalFocus } from '../utils/useModalFocus';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppFloat = () => {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [city, setCity] = useState('');
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  // The panel is tied to the path it was opened on, so navigating closes it.
  const isOpen = openPath === pathname;
  const minimumDate = getTodayISO();

  // Must be stable: useModalFocus re-runs (and re-focuses the first element) whenever it changes.
  const close = useCallback(() => setOpenPath(null), []);
  useModalFocus(dialogRef, close, isOpen);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!city || !dates.checkIn || !dates.checkOut) {
      setError(t('search.complete_fields'));
      return;
    }

    if (dates.checkOut <= dates.checkIn) {
      setError(t('search.invalid_date_range'));
      return;
    }

    const locale = i18n.language === 'en' ? 'en-US' : 'es-VE';
    const lines = [
      t('whatsapp.message_intro'),
      `${t('search.location')}: ${city}`,
      `${t('search.check_in')}: ${formatISODate(dates.checkIn, locale)}`,
      `${t('search.check_out')}: ${formatISODate(dates.checkOut, locale)}`,
    ];

    const trimmedNote = note.trim();
    if (trimmedNote) {
      lines.push(`${t('whatsapp.message_label')}: ${trimmedNote}`);
    }

    if (pathname.startsWith('/property/')) {
      lines.push(`${t('whatsapp.message_property')}: ${window.location.href}`);
    }

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setNote('');
    close();
  };

  return (
    <>
      {isOpen ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-label={t('whatsapp.title')}
          tabIndex={-1}
          className="fixed bottom-[max(6.25rem,calc(env(safe-area-inset-bottom)+5.5rem))] right-4 z-30 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 animate-in fade-in slide-in-from-bottom-2 duration-200 sm:right-6"
        >
          <div className="flex items-start justify-between gap-3 bg-[#25D366] px-5 py-4 text-white">
            <div>
              <h2 className="text-base font-bold">{t('whatsapp.title')}</h2>
              <p className="mt-0.5 text-xs text-white/90">{t('whatsapp.subtitle')}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t('whatsapp.close')}
              className="-m-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-white/90 hover:bg-white/15 hover:text-white"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5" noValidate>
            <div>
              <label htmlFor="wa-city" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                <MapPin size={14} aria-hidden="true" />
                {t('search.location')}
              </label>
              <div className="relative mt-2">
                <select
                  id="wa-city"
                  value={city}
                  onChange={(e) => { setCity(e.target.value); setError(''); }}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-3 pr-9 text-sm font-medium text-slate-900 outline-none focus:border-slate-400 focus:bg-white"
                >
                  <option value="">{t('search.placeholder_location')}</option>
                  {AVAILABLE_CITIES.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              </div>
            </div>

            <div>
              <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                <CalendarDays size={14} aria-hidden="true" />
                {t('search.dates')}
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 focus-within:border-slate-400 focus-within:bg-white">
                  <label htmlFor="wa-check-in" className="mb-0.5 block text-[9px] font-bold uppercase tracking-wider text-slate-400">{t('search.check_in')}</label>
                  <input
                    id="wa-check-in"
                    type="date"
                    value={dates.checkIn}
                    min={minimumDate}
                    onChange={(e) => {
                      const checkIn = e.target.value;
                      setDates((current) => ({
                        checkIn,
                        checkOut: current.checkOut && current.checkOut <= checkIn ? '' : current.checkOut,
                      }));
                      setError('');
                    }}
                    className="date-input h-5 w-full min-w-0 appearance-none bg-transparent text-xs font-medium text-slate-900 outline-none scheme-light sm:text-sm"
                  />
                </div>
                <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 focus-within:border-slate-400 focus-within:bg-white">
                  <label htmlFor="wa-check-out" className="mb-0.5 block text-[9px] font-bold uppercase tracking-wider text-slate-400">{t('search.check_out')}</label>
                  <input
                    id="wa-check-out"
                    type="date"
                    value={dates.checkOut}
                    min={dates.checkIn || minimumDate}
                    onChange={(e) => { setDates((current) => ({ ...current, checkOut: e.target.value })); setError(''); }}
                    className="date-input h-5 w-full min-w-0 appearance-none bg-transparent text-xs font-medium text-slate-900 outline-none scheme-light sm:text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="wa-note" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                <MessageSquareText size={14} aria-hidden="true" />
                {t('whatsapp.message_label')}
              </label>
              <textarea
                id="wa-note"
                value={note}
                maxLength={300}
                rows={3}
                placeholder={t('whatsapp.message_placeholder')}
                onChange={(e) => setNote(e.target.value)}
                className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
              />
            </div>

            {error ? <p role="alert" className="text-xs font-medium text-red-600">{error}</p> : null}

            <button
              type="submit"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#1fb957] active:scale-[0.98]"
            >
              <Send size={16} aria-hidden="true" />
              {t('whatsapp.send')}
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpenPath(isOpen ? null : pathname)}
        aria-expanded={isOpen}
        aria-label={t('whatsapp.open')}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] active:scale-95 motion-reduce:transition-none sm:right-6"
      >
        {isOpen ? <X size={26} aria-hidden="true" /> : <MessageCircle size={28} aria-hidden="true" />}
      </button>
    </>
  );
};

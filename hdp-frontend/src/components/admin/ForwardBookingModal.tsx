import { useMemo, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { useModalFocus } from '../../utils/useModalFocus';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export interface ForwardSummary {
  propertyTitle: string;
  propertyLocation: string;
  managerName: string;
  managerWhatsapp: string;
  startLabel: string;
  endLabel: string;
  nights: number | null;
  statusLabel: string;
  guestName: string;
  email: string;
  guestWhatsapp?: string;
  guests: number;
  totalPrice?: number | null;
}

interface ForwardBookingModalProps {
  summary: ForwardSummary;
  onClose: () => void;
  onForwarded: () => void;
}

interface IncludeOptions {
  guestName: boolean;
  guests: boolean;
  guestWhatsapp: boolean;
  email: boolean;
  totalPrice: boolean;
}

const DATES_ONLY: IncludeOptions = { guestName: false, guests: false, guestWhatsapp: false, email: false, totalPrice: false };
const FULL_INFO: IncludeOptions = { guestName: true, guests: true, guestWhatsapp: true, email: true, totalPrice: true };

const sectionLabelClass = 'text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500';

const buildMessage = (summary: ForwardSummary, include: IncludeOptions, note: string) => {
  const lines = [
    '*Solicitud de reserva*',
    `Propiedad: ${summary.propertyTitle}`,
    ...(summary.propertyLocation ? [`Ciudad: ${summary.propertyLocation}`] : []),
    `Check-in: ${summary.startLabel}`,
    `Check-out: ${summary.endLabel}`,
  ];

  if (summary.nights) lines.push(`Noches: ${summary.nights}`);
  lines.push(`Estado: ${summary.statusLabel}`);

  if (include.guests) lines.push(`Huéspedes: ${summary.guests}`);
  if (include.guestName) lines.push(`Huésped: ${summary.guestName}`);
  if (include.guestWhatsapp && summary.guestWhatsapp) lines.push(`WhatsApp: ${summary.guestWhatsapp}`);
  if (include.email) lines.push(`Correo: ${summary.email}`);
  if (include.totalPrice && summary.totalPrice != null) lines.push(`Total: $${summary.totalPrice}`);
  if (note.trim()) lines.push(`Nota: ${note.trim()}`);

  return lines.join('\n');
};

export const ForwardBookingModal = ({ summary, onClose, onForwarded }: ForwardBookingModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [include, setInclude] = useState<IncludeOptions>(DATES_ONLY);
  const [note, setNote] = useState('');

  useModalFocus(dialogRef, onClose);

  const message = useMemo(() => buildMessage(summary, include, note), [summary, include, note]);

  const options: { key: keyof IncludeOptions; label: string; hidden?: boolean }[] = [
    { key: 'guestName', label: 'Nombre del huésped' },
    { key: 'guests', label: 'Número de huéspedes' },
    { key: 'guestWhatsapp', label: 'WhatsApp del huésped', hidden: !summary.guestWhatsapp },
    { key: 'email', label: 'Correo del huésped' },
    { key: 'totalPrice', label: 'Total solicitado', hidden: summary.totalPrice == null },
  ];

  const handleSend = () => {
    const digits = summary.managerWhatsapp.replace(/\D/g, '');
    window.open(buildWhatsAppUrl(message, digits), '_blank', 'noopener,noreferrer');
    onForwarded();
  };

  return (
    <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="forward-booking-title"
        tabIndex={-1}
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/5 px-5 py-4">
          <div>
            <h2 id="forward-booking-title" className="text-lg font-semibold text-white">Reenviar al encargado</h2>
            <p className="mt-0.5 text-sm text-slate-400">
              {summary.managerName ? `${summary.managerName} · ` : ''}{summary.managerWhatsapp}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto px-5 py-5">
          <div>
            <p className={sectionLabelClass}>Qué incluir</p>
            <p className="mt-1 text-xs text-slate-500">Propiedad, ciudad, fechas y estado siempre se incluyen.</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {([['Solo fechas', DATES_ONLY], ['Información completa', FULL_INFO]] as const).map(([label, preset]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setInclude(preset)}
                  className="rounded-full border border-white/10 bg-white/3 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {options.filter((option) => !option.hidden).map((option) => (
                <label key={option.key} className="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-white/3 px-3 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={include[option.key]}
                    onChange={(e) => setInclude((current) => ({ ...current, [option.key]: e.target.checked }))}
                    className="h-4 w-4 accent-sky-500"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="forward-note" className={sectionLabelClass}>Nota para el encargado (opcional)</label>
            <textarea
              id="forward-note"
              value={note}
              maxLength={300}
              rows={2}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej: Preparar el apartamento a las 2 pm"
              className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-white/3 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-white/30"
            />
          </div>

          <div>
            <p className={sectionLabelClass}>Vista previa del mensaje</p>
            <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-white/10 bg-white/3 p-3 font-sans text-sm text-slate-300">{message}</pre>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-white/5 bg-white/3 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSend}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300 transition-colors hover:bg-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Send size={14} aria-hidden="true" />
            Abrir WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

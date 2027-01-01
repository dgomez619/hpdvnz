// src/components/Admin/AdminInbox.tsx
import { useCallback, useEffect, useState } from 'react';
import { CalendarDays, Check, ExternalLink, Inbox, Mail, MapPin, MessageCircle, Send, Trash2, Users, X } from 'lucide-react';
import { ForwardBookingModal } from './ForwardBookingModal';

interface BookingProperty {
  _id: string;
  title_es?: string;
  title_en?: string;
  images?: string[];
  slug?: string;
  location?: string;
  managerName?: string;
  managerWhatsapp?: string;
}

type BookingStatus = 'pending' | 'approved' | 'denied' | 'cancelled';

interface BookingRequest {
  _id: string;
  guestName: string;
  email: string;
  whatsapp?: string;
  startDate: string;
  endDate: string;
  guests: number;
  totalPrice?: number | null;
  status: BookingStatus;
  propertyId: BookingProperty | string;
  createdAt?: string;
  forwardedAt?: string | null;
  forwardedToName?: string;
}

const statusStyles: Record<BookingStatus, string> = {
  pending: 'bg-amber-500/12 text-amber-300 border border-amber-400/20',
  approved: 'bg-emerald-500/12 text-emerald-300 border border-emerald-400/20',
  denied: 'bg-rose-500/12 text-rose-300 border border-rose-400/20',
  cancelled: 'bg-slate-500/12 text-slate-300 border border-slate-400/20',
};

const statusLabels: Record<BookingStatus, string> = {
  pending: 'Pendiente',
  approved: 'Aprobada',
  denied: 'Denegada',
  cancelled: 'Cancelada',
};

type StatusFilter = 'all' | BookingStatus;

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: statusLabels.pending },
  { value: 'approved', label: statusLabels.approved },
  { value: 'denied', label: statusLabels.denied },
  { value: 'cancelled', label: statusLabels.cancelled },
];

const sectionLabelClass = 'text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500';
const actionBaseClass =
  'inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 disabled:cursor-not-allowed disabled:opacity-40';
const neutralActionClass = `${actionBaseClass} border-white/10 bg-white/3 text-slate-300 hover:border-white/20 hover:text-white`;

const dateFormatter = new Intl.DateTimeFormat('es-VE', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const requestDateFormatter = new Intl.DateTimeFormat('es-VE', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

const getPropertyTitle = (property: BookingProperty | string) => {
  if (!property || typeof property === 'string') {
    return 'Propiedad sin título';
  }

  return property.title_es || property.title_en || 'Propiedad sin título';
};

// Prefers the current slug for public-facing links; falls back to the raw
// ObjectId only if a property couldn't be populated with its slug (e.g. an
// older cached payload) — the backend resolver still accepts either.
const getPropertyLinkId = (property: BookingProperty | string) => {
  if (!property) return null;
  if (typeof property === 'string') return property;
  return property.slug || property._id;
};

const formatDate = (value: string) => {
  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return value;
  }

  return dateFormatter.format(parsedDate);
};

const formatRequestDate = (value?: string) => {
  if (!value) return 'Fecha no disponible';

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return 'Fecha no disponible';
  }

  return requestDateFormatter.format(parsedDate);
};

const getNights = (start: string, end: string) => {
  const nights = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86_400_000);
  return Number.isNaN(nights) || nights < 1 ? null : nights;
};

const getPropertyLocation = (property: BookingProperty | string) => {
  if (!property || typeof property === 'string') return '';
  return property.location?.trim() || '';
};

const getManager = (property: BookingProperty | string) => {
  if (!property || typeof property === 'string' || !property.managerWhatsapp) return null;
  return { name: property.managerName || '', whatsapp: property.managerWhatsapp };
};

const getWhatsAppHref = (whatsapp: string) => {
  const sanitizedPhone = whatsapp.replace(/[^\d]/g, '');
  return `https://wa.me/${sanitizedPhone}`;
};

interface AdminInboxProps {
  onPendingCountChange?: (count: number) => void;
}

export const AdminInbox = ({ onPendingCountChange }: AdminInboxProps) => {
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [forwardTarget, setForwardTarget] = useState<BookingRequest | null>(null);
  const closeForward = useCallback(() => setForwardTarget(null), []);

  const fetchBookings = useCallback(async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings`, {
        headers: { 'x-auth-token': localStorage.getItem('adminToken') || '' }
      });
      const data: BookingRequest[] = await res.json();
      setRequests(data);
      onPendingCountChange?.(data.filter((req) => req.status === 'pending').length);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  }, [onPendingCountChange]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleStatusChange = async (id: string, status: BookingStatus) => {
    await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': localStorage.getItem('adminToken') || ''
      },
      body: JSON.stringify({ status })
    });
    fetchBookings();
  };

  const handleForwarded = async (req: BookingRequest, managerName: string) => {
    setForwardTarget(null);
    await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/${req._id}/forwarded`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': localStorage.getItem('adminToken') || ''
      },
      body: JSON.stringify({ managerName })
    });
    fetchBookings();
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('¿Eliminar esta solicitud de reserva?');
    if (!confirmed) {
      return;
    }

    await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/${id}`, {
      method: 'DELETE',
      headers: {
        'x-auth-token': localStorage.getItem('adminToken') || ''
      }
    });
    fetchBookings();
  };

  if (loading) {
    return <div className="p-8 text-slate-400">Cargando solicitudes...</div>;
  }

  const pendingCount = requests.filter((req) => req.status === 'pending').length;
  const countFor = (value: StatusFilter) =>
    value === 'all' ? requests.length : requests.filter((req) => req.status === value).length;
  const visibleRequests = filter === 'all' ? requests : requests.filter((req) => req.status === filter);

  return (
    <div className="space-y-6 p-6 text-white">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-slate-500">Inbox</p>
          <h2 className="font-display text-3xl italic text-white">Solicitudes de Reserva</h2>
          <p className="mt-1 text-sm text-slate-400">
            {requests.length} solicitud{requests.length === 1 ? '' : 'es'}
            {pendingCount > 0 ? ` · ${pendingCount} pendiente${pendingCount === 1 ? '' : 's'} de respuesta` : ''}
          </p>
        </div>

        <div role="group" aria-label="Filtrar por estado" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 md:mx-0 md:px-0 md:pb-0">
          {filterOptions.map((option) => {
            const isActive = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option.value)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  isActive
                    ? 'border-white/30 bg-white/10 text-white'
                    : 'border-white/10 bg-white/3 text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {option.label}
                <span className={isActive ? 'text-slate-300' : 'text-slate-500'}>{countFor(option.value)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {visibleRequests.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/10 bg-[#111114] px-8 py-16 text-center text-slate-500">
          <Inbox size={28} strokeWidth={1.5} aria-hidden="true" />
          <p className="text-sm">
            {requests.length === 0 ? 'No hay solicitudes por ahora.' : 'No hay solicitudes con este estado.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleRequests.map((req) => {
            const propertyTitle = getPropertyTitle(req.propertyId);
            const propertyLinkId = getPropertyLinkId(req.propertyId);
            const nights = getNights(req.startDate, req.endDate);
            const manager = getManager(req.propertyId);
            const propertyLocation = getPropertyLocation(req.propertyId);

            return (
              <article
                key={req._id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition-colors hover:border-white/20"
              >
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-3.5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${statusStyles[req.status]}`}>
                      {statusLabels[req.status]}
                    </span>
                    <span className="text-xs text-slate-500">Recibida {formatRequestDate(req.createdAt)}</span>
                    {req.forwardedAt ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-sky-200">
                        <Send size={12} aria-hidden="true" />
                        Reenviada{req.forwardedToName ? ` a ${req.forwardedToName}` : ''} · {formatRequestDate(req.forwardedAt)}
                      </span>
                    ) : null}
                  </div>
                  {req.totalPrice == null ? (
                    <p className="text-sm font-medium text-amber-200">Precio por confirmar</p>
                  ) : (
                    <p className="text-xl font-semibold text-white">
                      ${req.totalPrice}
                      <span className="ml-1.5 text-xs font-medium text-slate-500">total</span>
                    </p>
                  )}
                </header>

                <div className="grid gap-6 px-5 py-5 md:grid-cols-3">
                  <section className="min-w-0">
                    <p className={sectionLabelClass}>Propiedad</p>
                    {propertyLinkId ? (
                      <a
                        href={`/property/${propertyLinkId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-start gap-1.5 text-lg font-semibold leading-snug text-white transition-colors hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                      >
                        {propertyTitle}
                        <ExternalLink size={14} className="mt-1.5 shrink-0 text-slate-500" aria-label="Abrir propiedad en una nueva pestaña" />
                      </a>
                    ) : (
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-white">{propertyTitle}</h3>
                    )}
                    {propertyLocation ? (
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                        <MapPin size={14} className="shrink-0" aria-hidden="true" />
                        {propertyLocation}
                      </p>
                    ) : null}
                  </section>

                  <section className="min-w-0">
                    <p className={sectionLabelClass}>Huésped</p>
                    <p className="mt-2 text-lg font-semibold leading-snug text-white">{req.guestName}</p>
                    <p className="mt-1 break-all text-sm text-slate-400">{req.email}</p>
                    {req.whatsapp ? <p className="mt-0.5 text-sm text-slate-400">{req.whatsapp}</p> : null}
                  </section>

                  <section className="min-w-0">
                    <p className={sectionLabelClass}>Estancia</p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 text-lg font-semibold leading-snug text-white">
                      <CalendarDays size={16} className="text-slate-500" aria-hidden="true" />
                      {formatDate(req.startDate)}
                      <span className="text-slate-500" aria-hidden="true">→</span>
                      <span className="sr-only">hasta</span>
                      {formatDate(req.endDate)}
                    </p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
                      {nights ? <span>{nights} noche{nights === 1 ? '' : 's'}</span> : null}
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} aria-hidden="true" />
                        {req.guests} huésped{req.guests === 1 ? '' : 'es'}
                      </span>
                    </p>
                  </section>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 bg-white/3 px-5 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <a href={`mailto:${req.email}`} className={neutralActionClass}>
                      <Mail size={14} aria-hidden="true" />
                      Correo
                    </a>
                    {req.whatsapp ? (
                      <a
                        href={getWhatsAppHref(req.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={neutralActionClass}
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        WhatsApp
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setForwardTarget(req)}
                      disabled={!manager}
                      title={manager ? undefined : 'Agrega el WhatsApp del encargado en la propiedad'}
                      className={neutralActionClass}
                    >
                      <Send size={14} aria-hidden="true" />
                      {req.forwardedAt ? 'Reenviar de nuevo' : 'Reenviar al encargado'}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(req._id, 'approved')}
                      disabled={req.status === 'approved'}
                      className={`${actionBaseClass} border-emerald-400/20 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20`}
                    >
                      <Check size={14} aria-hidden="true" />
                      Aprobar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(req._id, 'denied')}
                      disabled={req.status === 'denied'}
                      className={`${actionBaseClass} border-rose-400/20 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20`}
                    >
                      <X size={14} aria-hidden="true" />
                      Denegar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(req._id)}
                      aria-label={`Eliminar solicitud de ${req.guestName}`}
                      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-colors hover:border-rose-400/20 hover:bg-rose-500/10 hover:text-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      )}

      {forwardTarget && getManager(forwardTarget.propertyId) ? (
        <ForwardBookingModal
          summary={{
            propertyTitle: getPropertyTitle(forwardTarget.propertyId),
            propertyLocation: getPropertyLocation(forwardTarget.propertyId),
            managerName: getManager(forwardTarget.propertyId)?.name ?? '',
            managerWhatsapp: getManager(forwardTarget.propertyId)?.whatsapp ?? '',
            startLabel: formatDate(forwardTarget.startDate),
            endLabel: formatDate(forwardTarget.endDate),
            nights: getNights(forwardTarget.startDate, forwardTarget.endDate),
            statusLabel: statusLabels[forwardTarget.status],
            guestName: forwardTarget.guestName,
            email: forwardTarget.email,
            guestWhatsapp: forwardTarget.whatsapp,
            guests: forwardTarget.guests,
            totalPrice: forwardTarget.totalPrice,
          }}
          onClose={closeForward}
          onForwarded={() => handleForwarded(forwardTarget, getManager(forwardTarget.propertyId)?.name ?? '')}
        />
      ) : null}
    </div>
  );
};

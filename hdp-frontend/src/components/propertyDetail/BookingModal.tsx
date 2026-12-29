// src/components/Booking/BookingModal.tsx
import { useRef, useState } from 'react';
import { X, Users, Mail, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import type { Property } from '../../types/property';
import { useTranslation } from 'react-i18next';
import { useModalFocus } from '../../utils/useModalFocus';
import { useBotProtection, HONEYPOT_FIELD_NAME } from '../../utils/useBotProtection';
import { TurnstileWidget } from '../TurnstileWidget';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property;
  startDate: string;
  endDate: string;
  guests: number;
}

export const BookingModal = ({ isOpen, onClose, property, startDate, endDate, guests }: BookingModalProps) => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    whatsapp: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const displayTitle = i18n.language === 'en' ? (property.title_en || property.title_es) : (property.title_es || property.title_en);
  const dialogRef = useRef<HTMLDivElement>(null);
  const { honeypotRef, isLikelyBot, getPayload } = useBotProtection();
  const isPriceOnRequest = Boolean(property.priceOnRequest) || property.pricePerNight == null;
  const pricePerNight = property.pricePerNight ?? 0;

  useModalFocus(dialogRef, onClose, isOpen);

  if (!isOpen) return null;

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';
  const WHATSAPP_NUMBER = "+16194322363"; // Reemplaza con tu número de WhatsApp Business (sin el +)
  const turnstileRequired = Boolean(import.meta.env.VITE_TURNSTILE_SITE_KEY);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setFormError('');

  // Silently drop obvious bot submissions (filled honeypot or submitted too fast).
  if (isLikelyBot()) {
    return;
  }

  if (turnstileRequired && !turnstileToken) {
    setFormError(t('booking.verification_required'));
    return;
  }

  setIsSubmitting(true);

  // 1. Calculate nights dynamically
  const start = new Date(startDate);
  const end = new Date(endDate);
  const msInDay = 1000 * 60 * 60 * 24;
  const nights = Math.max(0, Math.round((end.getTime() - start.getTime()) / msInDay));

  // 2. Define the same fees used in your widget
  const cleaningFee = 40;
  const serviceFee = 25;
  const calculatedTotal = isPriceOnRequest ? undefined : (pricePerNight * nights) + cleaningFee + serviceFee;

  try {
    // 3. SAVE TO DATABASE with accurate calculation
    const response = await fetch(`${API_BASE}/api/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        propertyId: property._id,
        ...formData,
        startDate,
        endDate,
        guests,
        totalPrice: calculatedTotal, // Using the accurate calculation
        language: i18n.language === 'en' ? 'en' : 'es',
        turnstileToken,
        ...getPayload()
      })
    });

      if (response.ok) {
        // 2. TRIGGER WHATSAPP REDIRECT
        const message = encodeURIComponent(
          `${t('booking.whatsapp_intro', { title: displayTitle })}\n\n` +
          `${t('booking.whatsapp_details')}\n` +
          `- ${t('booking.full_name')}: ${formData.guestName}\n` +
          `- ${t('booking.summary_check_in')}: ${startDate}\n` +
          `- ${t('booking.summary_check_out')}: ${endDate}\n` +
          `- ${t('booking.summary_guests')}: ${guests}\n` +
          `- ${t('booking.email_label')}: ${formData.email}` +
          (formData.whatsapp ? `\n- ${t('booking.whatsapp_label')}: ${formData.whatsapp}` : '')
        );
        
        const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        
        setIsSuccess(true);
        setTimeout(() => {
          window.open(waLink, '_blank');
          onClose();
        }, 2000);
      } else {
        setFormError(t('booking.submit_error'));
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      setFormError(t('booking.submit_error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-md">
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="booking-modal-title" tabIndex={-1} className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white">
          <button type="button" onClick={onClose} aria-label="Close booking request" className="absolute right-6 top-6 p-2 text-slate-400 transition-colors hover:text-white">
            <X size={24} />
          </button>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{t('booking.request_title')}</p>
          <h2 id="booking-modal-title" className="font-display text-2xl italic">{displayTitle}</h2>
        </div>

        {isSuccess ? (
          <div className="p-12 text-center space-y-4">
            <div className="flex justify-center"><CheckCircle2 size={64} className="text-green-500 animate-bounce" /></div>
            <h3 className="text-xl font-bold text-slate-900">{t('booking.request_sent')}</h3>
            <p className="text-slate-500 font-light text-sm">{t('booking.redirect_whatsapp')}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">{t('booking.summary_title')}</p>
              <p className="mt-2">{t('booking.summary_check_in')}: {startDate || '-'}</p>
              <p>{t('booking.summary_check_out')}: {endDate || '-'}</p>
              <p>{t('booking.summary_guests')}: {guests}</p>
              <p className=''>{t('booking.summary_nights')}: {startDate && endDate ? Math.max(0, Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))) : 0}</p>
              {isPriceOnRequest ? (
                <p className="mt-4 font-bold">{t('booking.price_on_request_title')}: {t('booking.price_to_confirm')}</p>
              ) : (
                <>
                  <p>{t('booking.summary_price_per_night')}: ${pricePerNight}</p>
                  <p className=''>{t('booking.summary_fees')}: ${guests > 0 ? 40 + 25 : 0}</p>
                  <p className="mt-4 font-bold">{t('booking.summary_total')}: ${pricePerNight * Math.max(0, Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))) + (guests > 0 ? 40 + 25 : 0)}</p>
                </>
              )}
            </div>
            
            {/* Guest Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('booking.full_name')}</label>
              <div className="relative">
                <input 
                  required
                  type="text"
                  placeholder={t('booking.full_name_placeholder')}
                  value={formData.guestName}
                  onChange={(e) => setFormData({...formData, guestName: e.target.value})}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 p-4 pl-12 text-sm outline-none focus:border-slate-900 transition-colors"
                />
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('booking.email_label')}</label>
              <div className="relative">
                <input 
                  required
                  type="email"
                  autoComplete="email"
                  placeholder={t('booking.email_placeholder')}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 p-4 pl-12 text-sm outline-none focus:border-slate-900 transition-colors"
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              </div>
            </div>

            {/* WhatsApp Number (Optional) */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('booking.whatsapp_label')}</label>
              <div className="relative">
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder={t('booking.whatsapp_placeholder')}
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 p-4 pl-12 text-sm outline-none focus:border-slate-900 transition-colors"
                />
                <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              </div>
            </div>

            {/* Honeypot field: hidden from humans, irresistible to bots */}
            <div aria-hidden="true" className="absolute h-px w-px overflow-hidden -left-2499.75">
              <label htmlFor="company">Company</label>
              <input
                ref={honeypotRef}
                id="company"
                name={HONEYPOT_FIELD_NAME}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {formError ? <p className="text-xs font-medium text-red-500">{formError}</p> : null}

            <TurnstileWidget onVerify={setTurnstileToken} onExpire={() => setTurnstileToken('')} />

            <button
              disabled={isSubmitting || (turnstileRequired && !turnstileToken)}
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all hover:bg-slate-800 active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? t('booking.processing') : (
                <>
                  {t('booking.confirm_and_contact')} <Send size={14} />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
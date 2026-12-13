// src/components/AdditionalServices.tsx
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
import { ServiceInquiryModal } from './Booking/ServiceInquiryModal'; // We'll create this next
import { ProgressiveImage } from './common/ProgressiveImage';

interface Service {
  _id: string;
  title_en: string;
  title_es: string;
  description_en: string;
  description_es: string;
  category: string;
  image: string;
  isAvailable?: boolean;
  priceInfo?: string;
}

export const AdditionalServices = () => {
  const { t, i18n } = useTranslation();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State for the Inquiry Modal
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const response = await fetch(`${apiBase}/api/services`);
        if (!response.ok) throw new Error('Unable to fetch services');
        const data = await response.json();
        setServices(data);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleInquireClick = (service: Service) => {
    if (service.isAvailable === false) return;
    setSelectedService(service);
    setIsInquiryOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-slate-400" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <header className="max-w-3xl mb-16">
          <h1 className="font-display text-5xl md:text-6xl text-slate-900 italic uppercase">
            {t('services.page_title')}
          </h1>
          <p className="mt-6 text-lg text-slate-500 font-light leading-relaxed">
            {t('services.page_subtitle')}
          </p>
          {/* <div className="mt-8 inline-block border border-slate-200 px-4 py-2 rounded-full">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {t('services.exclusive_badge')}
            </p>
          </div> */}
        </header>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const title = i18n.language === 'en' ? service.title_en : service.title_es;
            const description = i18n.language === 'en' ? service.description_en : service.description_es;
            const isAvailable = service.isAvailable !== false;

            return (
              <div key={service._id} className={`group ${isAvailable ? 'cursor-pointer' : ''}`}>
                <div 
                  className="relative mb-6 aspect-16/10 overflow-hidden rounded-2xl shadow-sm"
                  onClick={isAvailable ? () => handleInquireClick(service) : undefined}
                >
                  <ProgressiveImage
                    src={service.image} 
                    alt={title}
                    className="h-full w-full"
                    imageClassName="transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  {!isAvailable ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45 p-4 text-center">
                      <span className="rounded-full border border-white/40 bg-slate-950/70 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
                        {t('services.currently_unavailable')}
                      </span>
                    </div>
                  ) : null}
                </div>
                
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                    {t(`services.cat_${service.category}`)}
                  </span>
                  {service.priceInfo && (
                    <span className="text-[10px] font-medium text-slate-900 italic">
                      {service.priceInfo}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-2xl text-slate-900 italic">
                  {title}
                </h3>
                <p className="mt-3 text-slate-500 font-light leading-relaxed text-sm line-clamp-3">
                  {description}
                </p>
                
                <button
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => handleInquireClick(service)}
                  className={`mt-6 text-[10px] font-bold uppercase tracking-widest border-b pb-1 transition-all ${isAvailable ? 'border-slate-900 hover:opacity-50' : 'cursor-not-allowed border-slate-300 text-slate-400'}`}
                >
                  {isAvailable ? t('services.inquire_now') : t('services.currently_unavailable')}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inquiry Modal - The Gatekeeper */}
      {selectedService && (
        <ServiceInquiryModal 
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
          service={selectedService}
        />
      )}
    </div>
  );
};
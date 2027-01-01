import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { PropertyCard } from './PropertyCard';
import { PropertyCardSkeleton } from './common/PropertyCardSkeleton';
import { FilterGroup } from './catalog/FilterGroup';
import type { Property } from '../types/property';
import {
  buildFacetOptions,
  filterProperties,
  getCityKey,
  getCityLabel,
  getTypeKey,
  getTypeLabel,
  matchesCity,
  matchesType,
  normalize,
} from '../utils/propertyFilters';

// Accept properties as a prop from App.tsx
export const PropertyCatalog = ({ properties = [], isLoading = false }: { properties: Property[]; isLoading?: boolean }) => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const [searchParams, setSearchParams] = useSearchParams();

  // The URL is the single source of truth for filters (?city=Label&type=key), so filtered views are shareable.
  const cityParam = searchParams.get('city')?.trim() || null;
  const typeParam = searchParams.get('type')?.trim() || null;

  // An unknown ?type= (e.g. a type no longer in use) is ignored rather than producing an empty catalog.
  const knownTypeKeys = useMemo(() => new Set(properties.map(getTypeKey).filter(Boolean)), [properties]);
  const activeType = typeParam && knownTypeKeys.has(typeParam) ? typeParam : null;

  // Each facet is scoped by the *other* active filter so its counts reflect what clicking it would show.
  const cityScoped = useMemo(() => filterProperties(properties, { city: cityParam, type: null }), [properties, cityParam]);
  const typeScoped = useMemo(() => filterProperties(properties, { city: null, type: activeType }), [properties, activeType]);
  const filteredProperties = useMemo(
    () => filterProperties(properties, { city: cityParam, type: activeType }),
    [properties, cityParam, activeType],
  );

  // Options are generated from what's actually in the DB, so new cities/types appear automatically.
  const cityOptions = useMemo(
    () => buildFacetOptions(properties, getCityKey, (p) => getCityLabel(p.location), typeScoped, (p, o) => matchesCity(p, o.label)),
    [properties, typeScoped],
  );
  const typeOptions = useMemo(
    () => buildFacetOptions(properties, getTypeKey, (p) => getTypeLabel(p, isEn), cityScoped, (p, o) => matchesType(p, o.key)),
    [properties, cityScoped, isEn],
  );

  const updateParam = (name: 'city' | 'type', value: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true },
    );
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        
        <header className="mb-12 border-b border-slate-100 pb-12">
          <h1 className="font-display text-5xl text-slate-900 md:text-6xl italic">
            {t('catalog.title')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-light text-slate-500">
            {t('catalog.subtitle')}
          </p>
        </header>

        <div className="flex flex-col gap-6 xl:flex-row xl:gap-12">

          {/* Sidebar for dynamic filters */}
          <aside className="w-full shrink-0 xl:sticky xl:top-28 xl:w-72 xl:self-start">
            <div className="divide-y divide-slate-200/70 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/60 xl:flex xl:flex-col xl:gap-6 xl:divide-y-0 xl:overflow-visible xl:rounded-none xl:border-0 xl:bg-transparent">
              <FilterGroup
                id="location-filter"
                title={t('catalog.filter_location')}
                allLabel={t('search.placeholder_all_locations')}
                total={typeScoped.length}
                options={cityOptions}
                activeKey={cityParam ? normalize(cityParam) : null}
                onSelect={(option) => updateParam('city', option?.label ?? null)}
              />
              <FilterGroup
                id="type-filter"
                title={t('catalog.filter_type')}
                allLabel={t('catalog.all_types')}
                total={cityScoped.length}
                options={typeOptions}
                activeKey={activeType}
                onSelect={(option) => updateParam('type', option?.key ?? null)}
              />
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span>{isLoading ? '…' : filteredProperties.length} {t('catalog.results_found')}</span>
            </div>
            
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
              {isLoading
                ? Array.from({ length: 6 }, (_, index) => <PropertyCardSkeleton key={index} />)
                : filteredProperties.map((property) => (
                    <PropertyCard key={property._id} property={property} searchParams={searchParams} />
                  ))}
            </div>

            {!isLoading && filteredProperties.length === 0 && (
              <div className="py-20 text-center border border-dashed border-slate-100 rounded-3xl">
                <p className="text-slate-400 font-light italic">{t('catalog.no_results')}</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
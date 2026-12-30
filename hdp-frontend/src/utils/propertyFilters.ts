// src/utils/propertyFilters.ts
// Pure helpers for the public catalog filters (location + accommodation type).
// Filter options are derived from the property data itself, so any new city or
// accommodation type entered in the admin panel shows up automatically.
import type { Property } from '../types/property';

export interface FacetOption {
  key: string;
  label: string;
  count: number;
}

export interface PropertyFilters {
  city: string | null; // City label as it appears in the URL (?city=)
  type: string | null; // Accommodation-type key (?type=), see getTypeKey
}

// Locations and categories are free text, so "Lecheria", "Lechería " and
// "lecheria, Anzoátegui" must collapse to one value.
export const normalize = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

// URL-friendly key: "Casa de Campo" -> "casa-de-campo"
export const toFilterKey = (value: string) =>
  normalize(value).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// --- Location ---
export const getCityLabel = (location: string) => location.split(',')[0].replace(/\s+/g, ' ').trim();
export const getCityKey = (p: Property) => normalize(getCityLabel(p.location ?? ''));
export const matchesCity = (p: Property, city: string) => normalize(p.location ?? '').includes(normalize(city));

// --- Accommodation type (stored as the localized category badge) ---
// Spanish is the canonical value (required in the admin form), so the key is
// language-independent and shared links work for every visitor.
export const getTypeKey = (p: Property) => toFilterKey(p.category_es ?? '');
export const getTypeLabel = (p: Property, isEn: boolean) =>
  ((isEn ? p.category_en || p.category_es : p.category_es) ?? '').replace(/\s+/g, ' ').trim();
export const matchesType = (p: Property, typeKey: string) => getTypeKey(p) === typeKey;

/**
 * Builds de-duplicated filter options from `properties` (first label seen wins,
 * preserving display order). Each option's count is computed over `countIn`,
 * which lets one filter's counts reflect the other active filters.
 */
export const buildFacetOptions = (
  properties: Property[],
  getKey: (p: Property) => string,
  getLabel: (p: Property) => string,
  countIn: Property[],
  matches: (p: Property, option: { key: string; label: string }) => boolean,
): FacetOption[] => {
  const labels = new Map<string, string>();
  properties.forEach((p) => {
    const key = getKey(p);
    if (key && !labels.has(key)) labels.set(key, getLabel(p));
  });

  return Array.from(labels, ([key, label]) => ({
    key,
    label,
    count: countIn.filter((p) => matches(p, { key, label })).length,
  }));
};

export const filterProperties = (properties: Property[], { city, type }: PropertyFilters) =>
  properties.filter((p) => (!city || matchesCity(p, city)) && (!type || matchesType(p, type)));

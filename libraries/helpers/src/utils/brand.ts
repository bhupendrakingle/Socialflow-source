/**
 * Transformics white-label settings.
 *
 * Every setting comes from an environment variable, so one Docker image can
 * serve the Transformics install and any client install with its own brand.
 * See TRANSFORMICS.md for the full list.
 */
export const DEFAULT_BRAND_NAME = 'SocialFlow';
export const DEFAULT_BRAND_TAGLINE = 'by Transformics';
export const DEFAULT_BRAND_ICON = '/socialflow-icon.svg';
// Transformics logo shown with the default tagline (white text for dark UI)
export const TRANSFORMICS_LOGO = '/transformics-logo.png';
export const TRANSFORMICS_LOGO_WHITE = '/transformics-logo-white.png';
export const TRANSFORMICS_MARK = '/transformics-mark.png';
export const DEFAULT_SOURCE_CODE_URL =
  'https://github.com/bhupendrakingle/socialflow-source';

export interface BrandSettings {
  name: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  sourceCodeUrl: string;
}

let clientBrandName: string | undefined;

/** Called by the browser once the runtime settings arrive. */
export const setBrandName = (name?: string) => {
  clientBrandName = name || undefined;
};

const env = (key: string) =>
  typeof process !== 'undefined' ? process.env?.[key] || '' : '';

/** Server side: read the brand from the environment. */
export const brandServerSide = (): BrandSettings => {
  const customName = env('BRAND_NAME');
  return {
    name: customName || DEFAULT_BRAND_NAME,
    // A client brand drops the "by Transformics" line unless it sets its own.
    tagline: env('BRAND_TAGLINE') || (customName ? '' : DEFAULT_BRAND_TAGLINE),
    logoUrl: env('BRAND_LOGO_URL'),
    faviconUrl: env('BRAND_FAVICON_URL') || DEFAULT_BRAND_ICON,
    sourceCodeUrl: env('SOURCE_CODE_URL') || DEFAULT_SOURCE_CODE_URL,
  };
};

export const getBrandName = () =>
  clientBrandName || env('BRAND_NAME') || DEFAULT_BRAND_NAME;

/** Page titles: "<brand> Calendar", "<brand> Settings" ... */
export const brandTitle = (page?: string) =>
  page ? `${getBrandName()} ${page}` : getBrandName();

/** Replaces the upstream product name in user-facing text. */
export const applyBrand = <T>(text: T): T => {
  if (typeof text !== 'string' || text.indexOf('Postiz') === -1) {
    return text;
  }
  return text.replace(/Postiz/g, getBrandName()) as T;
};

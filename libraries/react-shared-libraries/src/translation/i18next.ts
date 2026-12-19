import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import resourcesToBackend from 'i18next-resources-to-backend';
import { initReactI18next } from 'react-i18next/initReactI18next';
import { fallbackLng, languages, defaultNS } from './i18n.config';
import { applyBrand } from '@gitroom/helpers/utils/brand';
const runsOnServerSide = typeof window === 'undefined';

i18next
  .use(initReactI18next)
  // Show the white-label brand name wherever a translation says "Postiz".
  .use({
    type: 'postProcessor',
    name: 'brand',
    process: (value: string) => applyBrand(value),
  })
  .use(LanguageDetector)
  .use(
    resourcesToBackend((language: any, namespace: any) => {
      return import(`./locales/${language}/${namespace}.json`);
    })
  )
  .init({
    supportedLngs: languages,
    fallbackLng,
    lng: undefined,
    fallbackNS: defaultNS,
    postProcess: ['brand'],
    defaultNS,
    detection: {
      order: ['cookie', 'header'],
    },
    preload: runsOnServerSide ? languages : [],
  });

export default i18next;

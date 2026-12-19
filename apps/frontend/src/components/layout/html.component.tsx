'use client';
import { FC, useEffect, useRef, useState } from 'react';
import { useTranslationSettings } from '@postmill-ai/react/translation/get.transation.service.client';
import { useVariables } from '@postmill-ai/react/helpers/variable.context';
import { normalizeSupportedLanguage } from '@postmill-ai/helpers/translation/languages';

export const HtmlComponent: FC = () => {
  const settings = useTranslationSettings();
  const { language } = useVariables();
  const [dir, setDir] = useState(settings.dir());
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const initial = normalizeSupportedLanguage(language);
    if (initial && settings.resolvedLanguage !== initial) {
      void settings.changeLanguage(initial);
    }
  }, [language, settings]);

  useEffect(() => {
    const handler = (lng: string) => {
      setDir(settings.dir(lng));
      const htmlElement = document.querySelector('html');
      if (htmlElement && lng) {
        htmlElement.setAttribute('lang', lng);
      }
    };
    settings.on('languageChanged', handler);

    return () => {
      settings.off('languageChanged', handler);
    };
  }, [settings]);

  useEffect(() => {
    const htmlElement = document.querySelector('html');
    if (htmlElement) {
      htmlElement.setAttribute('dir', dir);
    }
  }, [dir]);

  return null;
};

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { translations, type Locale, type Translations } from "@/lib/translations";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLocale = "tr",
  localeRouting = false,
  translationRoutes = {},
}: {
  children: ReactNode;
  initialLocale?: Locale;
  localeRouting?: boolean;
  translationRoutes?: Record<string, Partial<Record<Locale, string>>>;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      setLocaleState(nextLocale);
      if (!localeRouting) return;

      const detailMatch = pathname.match(/^\/(tr|en|de)\/blog\/([^/]+)\/?$/);
      if (detailMatch) {
        const [, currentLocale, slug] = detailMatch;
        router.push(
          translationRoutes[`${currentLocale}/${slug}`]?.[nextLocale] ??
            `/${nextLocale}/blog`,
        );
        return;
      }

      router.push(`/${nextLocale}/blog`);
    },
    [localeRouting, pathname, router, translationRoutes],
  );

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: translations[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}

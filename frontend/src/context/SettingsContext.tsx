/**
 * @file Contexto de configuración y preferencias de Ludika.
 *
 * Gestiona idioma, tamaño de texto y opciones de accesibilidad (alto contraste,
 * movimiento reducido y espaciado de lectura). Persiste los ajustes en
 * `localStorage`, los aplica al elemento `<html>` mediante atributos `data-*`
 * y expone un traductor `t` basado en los diccionarios de `i18n/translations`.
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations, Language } from '../i18n/translations';

/** Tamaños de letra disponibles para la interfaz. */
export type FontSize = 'normal' | 'large' | 'xlarge';

/**
 * Conjunto completo de preferencias del usuario.
 *
 * @property language Idioma activo de la interfaz (`es` o `en`).
 * @property fontSize Escala de texto elegida.
 * @property highContrast Activa el modo de alto contraste.
 * @property reducedMotion Reduce o desactiva animaciones y transiciones.
 * @property readingSpacing Aumenta el espacio entre líneas y letras.
 */
export interface Settings {
  language: Language;
  fontSize: FontSize;
  highContrast: boolean;
  reducedMotion: boolean;
  readingSpacing: boolean;
}

/** Configuración aplicada cuando no hay preferencias guardadas válidas. */
export const DEFAULT_SETTINGS: Settings = {
  language: 'es',
  fontSize: 'normal',
  highContrast: false,
  reducedMotion: false,
  readingSpacing: false,
};

/** Clave de `localStorage` donde se serializan las preferencias. */
const STORAGE_KEY = 'ludika_settings';

/**
 * Lee las preferencias guardadas en `localStorage` y las normaliza.
 *
 * Valida el idioma y el tamaño de letra contra los valores permitidos,
 * convierte las opciones booleanas y, ante cualquier error de parseo o de
 * acceso al almacenamiento, devuelve {@link DEFAULT_SETTINGS}.
 *
 * @returns La configuración almacenada saneada o la configuración por defecto.
 */
function readStoredSettings(): Settings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const stored = JSON.parse(raw) as Partial<Settings>;
    const language: Language = stored.language === 'en' ? 'en' : 'es';
    const fontSize: FontSize =
      stored.fontSize === 'large' || stored.fontSize === 'xlarge' ? stored.fontSize : 'normal';
    return {
      language,
      fontSize,
      highContrast: Boolean(stored.highContrast),
      reducedMotion: Boolean(stored.reducedMotion),
      readingSpacing: Boolean(stored.readingSpacing),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Valores de interpolación admitidos por el traductor (p. ej. `{name}`). */
export type TranslationValues = Record<string, string | number>;

/**
 * Contrato del valor que publica {@link SettingsContext}.
 *
 * Expone las preferencias actuales, el idioma activo, funciones para cambiarlas
 * y el traductor `t`.
 */
interface SettingsContextType {
  /** Preferencias completas del usuario. */
  settings: Settings;
  /** Idioma activo, atajo de `settings.language`. */
  language: Language;
  /** Cambia únicamente el idioma de la interfaz. */
  setLanguage: (language: Language) => void;
  /** Aplica un cambio parcial sobre las preferencias actuales. */
  updateSettings: (patch: Partial<Settings>) => void;
  /** Restaura todas las preferencias a {@link DEFAULT_SETTINGS}. */
  resetSettings: () => void;
  /** Traduce una clave e interpola los valores indicados. */
  t: (key: string, values?: TranslationValues) => string;
}

/**
 * Contexto interno de configuración.
 *
 * Se inicializa en `undefined` para detectar en {@link useSettings} si se usa
 * fuera de un {@link SettingsProvider}.
 */
const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

/**
 * Proveedor del contexto de configuración.
 *
 * Inicializa el estado desde `localStorage`, sincroniza cada cambio con el
 * almacenamiento y con el DOM (atributos `lang`, `data-font-size`,
 * `data-contrast`, `data-motion`, `data-spacing` y el título del documento) y
 * publica los helpers de actualización y traducción.
 *
 * @param props.children Componentes que podrán consumir el contexto.
 */
export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  /** Preferencias actuales; se leen de forma diferida al montar. */
  const [settings, setSettings] = useState<Settings>(readStoredSettings);

  /**
   * Efecto de sincronización: guarda las preferencias en `localStorage` (si es
   * posible) y las refleja en atributos del `<html>` y en el título de la
   * pestaña para que el CSS y la accesibilidad respondan al cambio.
   */
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage may be unavailable in private mode; preferences still apply for this session.
    }

    const root = document.documentElement;
    root.lang = settings.language;
    root.dataset.fontSize = settings.fontSize;
    root.dataset.contrast = settings.highContrast ? 'high' : 'normal';
    root.dataset.motion = settings.reducedMotion ? 'reduced' : 'normal';
    root.dataset.spacing = settings.readingSpacing ? 'relaxed' : 'normal';
    document.title = translations[settings.language]['app.title'] || 'Ludika';
  }, [settings]);

  /** Cambia solo el idioma manteniendo el resto de preferencias intactas. */
  const setLanguage = useCallback((language: Language) => {
    setSettings((prev) => ({ ...prev, language }));
  }, []);

  /** Fusiona un cambio parcial (`patch`) sobre las preferencias actuales. */
  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  /** Vuelve a la configuración por defecto. */
  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  /**
   * Traduce una clave del diccionario del idioma activo.
   *
   * Orden de búsqueda: idioma actual, español y, como último recurso, la
   * propia clave. Si se pasan `values`, sustituye los marcadores `{nombre}`
   * por su valor correspondiente.
   */
  const t = useCallback(
    (key: string, values?: TranslationValues) => {
      const text = translations[settings.language][key] ?? translations.es[key] ?? key;
      if (!values) return text;
      return text.replace(/\{(\w+)\}/g, (match, name) =>
        values[name] !== undefined ? String(values[name]) : match,
      );
    },
    [settings.language],
  );

  /**
   * Valor memoizado del contexto: evita re-renderizar consumidores cuando el
   * estado y los callbacks no han cambiado.
   */
  const contextValue = useMemo(
    () => ({ settings, language: settings.language, setLanguage, updateSettings, resetSettings, t }),
    [settings, setLanguage, updateSettings, resetSettings, t],
  );

  return <SettingsContext.Provider value={contextValue}>{children}</SettingsContext.Provider>;
};

/**
 * Hook para consumir el contexto de configuración completo.
 *
 * @throws Error si se usa fuera de un {@link SettingsProvider}.
 */
export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings debe usarse dentro de un SettingsProvider');
  }
  return context;
};

/**
 * Convenience hook for components that only need translations.
 *
 * Hook de conveniencia para componentes que solo necesitan traducción.
 *
 * @returns El traductor `t` y el idioma activo.
 */
export const useI18n = () => {
  const { t, language } = useSettings();
  return { t, language };
};

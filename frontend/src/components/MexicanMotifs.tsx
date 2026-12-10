/**
 * @file MexicanMotifs.tsx
 * Colección de piezas decorativas y utilidades visuales de inspiración
 * mexicana usadas en toda la interfaz: listón tricolor, papel picado,
 * grecas prehispánicas, marca de agua de la Piedra del Sol y metadatos
 * visuales (imagen, región, distintivo y color de acento) para lecciones y
 * áreas culturales.
 */

import React from 'react';
import { CulturalArea } from '../types';
import { translations, Language } from '../i18n/translations';

/**
 * Delgado listón tricolor con paleta editorial mexicana (verde jade, crema y barro rojo).
 *
 * @param props.className - Clases adicionales aplicadas al contenedor.
 */
export const MexicanRibbon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex h-1.5 w-full overflow-hidden ${className}`} aria-hidden="true">
    <div className="flex-1 bg-[#176B55]" />
    <div className="flex-1 bg-[#FFFCF5] border-y border-[#E7D9BD]/60" />
    <div className="flex-1 bg-[#B84130]" />
  </div>
);

/**
 * Tira decorativa de Papel Picado mexicano con cortes geométricos y florales.
 *
 * Dibuja diez banderines SVG sobre una cuerda superior, cada uno con su propia
 * combinación de color de relleno y acento, y les aplica un balanceo animado
 * escalonado (`animate-papel-sway`).
 *
 * @param props.className - Clases adicionales aplicadas al contenedor.
 */
export const PapelPicadoBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  /**
   * Definición de los diez banderines: color de relleno (`fill`) y color de
   * los calados y detalles (`accent`).
   */
  const flags = [
    { fill: '#176B55', accent: '#F5E9D2' },
    { fill: '#C66A45', accent: '#FFFCF5' },
    { fill: '#E4A447', accent: '#17483D' },
    { fill: '#C83E6B', accent: '#FFFCF5' },
    { fill: '#205B49', accent: '#F5E9D2' },
    { fill: '#B84130', accent: '#F5E9D2' },
    { fill: '#D9A441', accent: '#17483D' },
    { fill: '#176B55', accent: '#FFFCF5' },
    { fill: '#C66A45', accent: '#F5E9D2' },
    { fill: '#C83E6B', accent: '#FFFCF5' },
  ];

  return (
    <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1000 58" className="w-full h-9 sm:h-11 block" preserveAspectRatio="none">
        {/* Cuerda superior */}
        <path d="M0 4 Q 500 11 1000 4" stroke="#C66A45" strokeWidth="1.6" fill="none" strokeOpacity="0.65" />
        {flags.map((flag, i) => {
          const x = i * 100 + 6;
          return (
            <g key={i} className="animate-papel-sway" style={{ animationDelay: `${i * 0.18}s` }}>
              {/* Banderín con borde ondulado inferior */}
              <path
                d={`M${x} 6 H${x + 88} V42 Q${x + 77} 52 ${x + 66} 42 Q${x + 55} 52 ${x + 44} 42 Q${x + 33} 52 ${x + 22} 42 Q${x + 11} 52 ${x} 42 Z`}
                fill={flag.fill}
                fillOpacity="0.92"
              />
              {/* Calado central estilo flor / rombo */}
              <circle cx={x + 44} cy="24" r="7.5" fill={flag.accent} fillOpacity="0.88" />
              <circle cx={x + 44} cy="24" r="3" fill={flag.fill} />
              <path
                d={`M${x + 18} 15 l4 4-4 4-4-4z M${x + 70} 15 l4 4-4 4-4-4z M${x + 18} 32 l3 3-3 3-3-3z M${x + 70} 32 l3 3-3 3-3-3z`}
                fill={flag.accent}
                fillOpacity="0.82"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Greca prehispánica (Xicalcoliuhqui) inspirada en Mitla y Teotihuacán.
 *
 * Muestra un patrón escalonado repetido a ambos lados y, opcionalmente, una
 * etiqueta centrada. Si no hay etiqueta, el conjunto se marca como decorativo.
 *
 * @param props.className - Clases adicionales aplicadas al contenedor.
 * @param props.label - Texto opcional mostrado entre las dos grecas.
 */
export const GrecaDivider: React.FC<{ className?: string; label?: string }> = ({ className = '', label }) => (
  <div className={`flex items-center gap-3 ${className}`} aria-hidden={!label}>
    <svg viewBox="0 0 180 18" className="h-3.5 flex-1 text-[#C66A45]/55" preserveAspectRatio="none">
      <defs>
        <pattern id="greca-step" x="0" y="0" width="36" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 15 H10 V9 H16 V3 H28 V15 H36 M6 15 V12 H13 V6 H22 V12 H25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </pattern>
      </defs>
      <rect width="180" height="18" fill="url(#greca-step)" />
    </svg>
    {label && (
      <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.16em] text-ludika-mauve px-2">
        {label}
      </span>
    )}
    <svg viewBox="0 0 180 18" className="h-3.5 flex-1 text-[#176B55]/45" preserveAspectRatio="none">
      <defs>
        <pattern id="greca-step-r" x="0" y="0" width="36" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 15 H10 V9 H16 V3 H28 V15 H36 M6 15 V12 H13 V6 H22 V12 H25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </pattern>
      </defs>
      <rect width="180" height="18" fill="url(#greca-step-r)" />
    </svg>
  </div>
);

/**
 * Marca de agua geométrica inspirada en la Piedra del Sol (Calendario Azteca).
 *
 * Compone círculos concéntricos, ocho rayos cardinales y veinte marcas
 * correspondientes a los días del Tonalpohualli. Usa `currentColor`, por lo que
 * su color se controla desde el `className` del contenedor.
 *
 * @param props.className - Clases adicionales; normalmente fijan tamaño y color.
 */
export const PiedraDelSolWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 200"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="2" />
    <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="100" cy="100" r="36" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="100" cy="100" r="18" stroke="currentColor" strokeWidth="1.2" />
    {/* 8 rayos solares cardinales */}
    {Array.from({ length: 8 }).map((_, idx) => {
      const angle = idx * 45;
      return (
        <g key={idx} transform={`rotate(${angle} 100 100)`}>
          <path d="M100 6 L108 26 L92 26 Z" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.06" />
          <line x1="100" y1="36" x2="100" y2="60" stroke="currentColor" strokeWidth="1.2" />
        </g>
      );
    })}
    {/* 20 marcas de los días del Tonalpohualli */}
    {Array.from({ length: 20 }).map((_, idx) => {
      const angle = idx * 18;
      return (
        <circle
          key={idx}
          cx="100"
          cy="31"
          r="2.2"
          fill="currentColor"
          transform={`rotate(${angle} 100 100)`}
        />
      );
    })}
  </svg>
);

/**
 * Metadatos visuales resueltos para un área cultural o una lección: imagen,
 * texto alternativo, región, distintivo y color de acento.
 */
export interface CulturalVisualMeta {
  /** Ruta de la imagen representativa. */
  image: string;
  /** Texto alternativo ya traducido para la imagen. */
  alt: string;
  /** Región geográfica ya traducida. */
  region: string;
  /** Distintivo o etiqueta corta ya traducida. */
  badge: string;
  /** Color hexadecimal de acento asociado al área. */
  accentColor: string;
}

/**
 * Configuración visual base por área cultural. Cada entrada apunta a una
 * imagen y a claves i18n (alt, región y distintivo) que se traducen en
 * {@link getCulturalVisual}.
 */
const AREA_VISUALS: Record<string, { image: string; altKey: string; regionKey: string; badgeKey: string; accentColor: string }> = {
  historia: {
    image: '/images/mexico-historia.jpg',
    altKey: 'motifs.historia.alt',
    regionKey: 'motifs.historia.region',
    badgeKey: 'motifs.historia.badge',
    accentColor: '#176B55',
  },
  tradiciones: {
    image: '/images/mexico-tradiciones.jpg',
    altKey: 'motifs.tradiciones.alt',
    regionKey: 'motifs.tradiciones.region',
    badgeKey: 'motifs.tradiciones.badge',
    accentColor: '#C66A45',
  },
  gastronomia: {
    image: '/images/mexico-gastronomia.jpg',
    altKey: 'motifs.gastronomia.alt',
    regionKey: 'motifs.gastronomia.region',
    badgeKey: 'motifs.gastronomia.badge',
    accentColor: '#B84130',
  },
  arte: {
    image: '/images/mexico-arte.jpg',
    altKey: 'motifs.arte.alt',
    regionKey: 'motifs.arte.region',
    badgeKey: 'motifs.arte.badge',
    accentColor: '#D9A441',
  },
};

/**
 * Excepciones de imagen por identificador de lección. Permiten mostrar una
 * fotografía concreta (y su alt/región traducidos) en lugar de la del área.
 */
const LESSON_IMAGE_OVERRIDES: Record<string, { image: string; altKey: string; regionKey: string }> = {
  'lesson-hist-02': {
    image: '/images/mexico-tajin.jpg',
    altKey: 'motifs.lessonHist02.alt',
    regionKey: 'motifs.lessonHist02.region',
  },
  'lesson-hist-01': {
    image: '/images/mexico-pueblo.jpg',
    altKey: 'motifs.lessonHist01.alt',
    regionKey: 'motifs.lessonHist01.region',
  },
};

/**
 * Resuelve los metadatos visuales de un área cultural o de una lección
 * concreta, traduciendo alt, región y distintivo al idioma indicado.
 *
 * Si el área no existe en {@link AREA_VISUALS} se usa una configuración por
 * defecto. Si `itemId` coincide con una entrada de
 * {@link LESSON_IMAGE_OVERRIDES}, su imagen/alt/región sustituyen a los del
 * área, manteniendo el color de acento base.
 *
 * @param area - Área cultural (o su nombre como string).
 * @param itemId - Identificador opcional de lección para aplicar una excepción.
 * @param language - Idioma de los textos; por defecto `'es'`.
 * @returns Los metadatos visuales ya traducidos.
 */
export function getCulturalVisual(
  area: CulturalArea | string,
  itemId?: string,
  language: Language = 'es',
): CulturalVisualMeta {
  const dictionary = translations[language] || translations.es;
  const tr = (key: string) => dictionary[key] ?? translations.es[key] ?? key;

  const base = AREA_VISUALS[area] || {
    image: '/images/mexico-pueblo.jpg',
    altKey: 'motifs.default.alt',
    regionKey: 'motifs.default.region',
    badgeKey: 'motifs.default.badge',
    accentColor: '#176B55',
  };

  const override = itemId ? LESSON_IMAGE_OVERRIDES[itemId] : undefined;

  return {
    image: override?.image ?? base.image,
    alt: tr(override?.altKey ?? base.altKey),
    region: tr(override?.regionKey ?? base.regionKey),
    badge: tr(base.badgeKey),
    accentColor: base.accentColor,
  };
}

/**
 * Galería destacada de sitios y temas mexicanos. Cada entrada vincula una
 * clave única, su imagen y el área cultural a la que pertenece.
 */
export const MEXICO_GALLERY_HIGHLIGHTS = [
  {
    key: 'teotihuacan',
    image: '/images/mexico-historia.jpg',
    area: 'historia' as CulturalArea,
  },
  {
    key: 'tajin',
    image: '/images/mexico-tajin.jpg',
    area: 'historia' as CulturalArea,
  },
  {
    key: 'palenque',
    image: '/images/mexico-palenque.jpg',
    area: 'historia' as CulturalArea,
  },
  {
    key: 'montealban',
    image: '/images/mexico-monte-alban.jpg',
    area: 'historia' as CulturalArea,
  },
  {
    key: 'uxmal',
    image: '/images/mexico-uxmal.jpg',
    area: 'historia' as CulturalArea,
  },
  {
    key: 'guanajuato',
    image: '/images/mexico-pueblo.jpg',
    area: 'historia' as CulturalArea,
  },
  {
    key: 'muertos',
    image: '/images/mexico-tradiciones.jpg',
    area: 'tradiciones' as CulturalArea,
  },
  {
    key: 'xochimilco',
    image: '/images/mexico-xochimilco.jpg',
    area: 'tradiciones' as CulturalArea,
  },
  {
    key: 'mariachi',
    image: '/images/mexico-mariachi.jpg',
    area: 'tradiciones' as CulturalArea,
  },
  {
    key: 'guadalupe',
    image: '/images/mexico-guadalupe.jpg',
    area: 'tradiciones' as CulturalArea,
  },
  {
    key: 'cocina',
    image: '/images/mexico-gastronomia.jpg',
    area: 'gastronomia' as CulturalArea,
  },
  {
    key: 'alebrijes',
    image: '/images/mexico-arte.jpg',
    area: 'arte' as CulturalArea,
  },
];

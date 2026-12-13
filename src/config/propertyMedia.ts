import manifest from './generatedMediaManifest.json';
import { Language } from '../i18n/translations';

export interface GalleryPhoto {
  id: string;
  src800: string;
  src1600: string;
  width: number;
  height: number;
  caption: Record<Language, string>;
}

export interface VideoSourceConfig {
  language: Language;
  src: string;
  poster: string;
  available: boolean;
  label: Record<Language, string>;
  description: Record<Language, string>;
}

const INTERIOR_CAPTIONS: Array<Record<Language, string>> = [
  {
    es: 'Suite principal con cama King Size y acceso directo al balcón',
    en: 'Main studio suite with King Size bed and direct balcony access',
  },
  {
    es: 'Iluminación natural y vista hacia el patio interior de The Gallery',
    en: 'Natural daylight and courtyard view at The Gallery Condos',
  },
  {
    es: 'Escritorio multifunción, Smart TV y salida a terraza privada',
    en: 'Multifunction desk, Smart TV, and private terrace entrance',
  },
  {
    es: 'Perspectiva general del Studio 34.5 m² totalmente amueblado',
    en: 'Full perspective of the 34.5 m² turn-key furnished studio',
  },
  {
    es: 'Ventilador de techo, aire acondicionado y detalles de diseño',
    en: 'Ceiling fan, inverter AC, and curated interior details',
  },
  {
    es: 'Balcón privado con celosía arquitectónica y mobiliario bistró',
    en: 'Private balcony with architectural lattice screen and bistro set',
  },
  {
    es: 'Cocineta equipada con refrigerador, microondas, parrilla y cafetera',
    en: 'Equipped kitchenette with refrigerator, microwave, cooktop & coffee maker',
  },
  {
    es: 'Barra y área de preparación con utensilios incluidos',
    en: 'Prep counter and dining station with complete kitchenware',
  },
  {
    es: 'Clóset de madera con amplio espacio de guardado',
    en: 'Custom wood closet with generous storage capacity',
  },
  {
    es: 'Caja de seguridad digital y blancos incluidos',
    en: 'Digital in-room safe and fresh hotel-grade linens',
  },
  {
    es: 'Acabados contemporáneos y tonos neutros de galería',
    en: 'Contemporary finishes and calm gallery-inspired neutral tones',
  },
  {
    es: 'Acceso principal al Studio y decoración artística',
    en: 'Studio entryway corridor with framed culinary art',
  },
  {
    es: 'Área de descanso con cabecera tapizada y luminarias cálidas',
    en: 'Sleeping alcove with upholstered headboard and warm bedside lamps',
  },
  {
    es: 'Vista integral desde la cocineta hacia el balcón',
    en: 'Open sightline from kitchenette across the studio to the balcony',
  },
  {
    es: 'Baño completo con cubierta tipo mármol y lavabo de sobreponer',
    en: 'Full bathroom with marble-look vanity and vessel sink',
  },
  {
    es: 'Regadera con cancel de cristal templado y acabados modernos',
    en: 'Walk-in glass shower with sleek modern fixtures',
  },
  {
    es: 'Detalles decorativos listos para renta vacacional o residencia',
    en: 'Curated decor ready for vacation rental or full-time living',
  },
  {
    es: 'Atmósfera luminosa en el corazón de Playa del Carmen',
    en: 'Bright coastal atmosphere in downtown Playa del Carmen',
  },
];

const AMENITY_CAPTIONS: Array<Record<Language, string>> = [
  {
    es: 'Atrio arquitectónico central con luz cenital estilo galería',
    en: 'Central architectural skylight atrium inspired by modern galleries',
  },
  {
    es: 'Sala de juegos con mesa de billar profesional y mural modernista',
    en: 'Game lounge with pool table and bold modernist mural',
  },
  {
    es: 'Área de Ping Pong, lounge y cuadros de inspiración Joan Miró',
    en: 'Ping Pong zone, lounge seating, and Joan Miró-inspired artwork',
  },
  {
    es: 'Zona recreativa y convivencia en planta amenidades',
    en: 'Social recreation lounge on the amenity level',
  },
  {
    es: 'Spa privado con cabina de masajes, sauna y vapor',
    en: 'Private Spa massage suite with sauna and steam room access',
  },
  {
    es: 'Sala de lectura y estudio con mural artístico',
    en: 'Quiet reading and study salon featuring signature wall art',
  },
  {
    es: 'Espacios culturales y descanso con iluminación ambiental',
    en: 'Cultural lounge and relaxation spaces with ambient lighting',
  },
  {
    es: 'Centro de trabajo Coworking con estaciones y aire acondicionado',
    en: 'Air-conditioned Coworking center with ergonomic desks',
  },
  {
    es: 'Kids Club / Salón infantil seguro y colorido para niños',
    en: 'Bright, safe Kids Club indoor playroom for younger guests',
  },
  {
    es: 'Cine privado y áreas de entretenimiento residencial',
    en: 'Private cinema theater and residential entertainment rooms',
  },
  {
    es: 'Lobby recepción con mármol y obras gráficas estilo Joan Miró',
    en: 'Marble lobby reception displaying Joan Miró-style framed prints',
  },
  {
    es: 'Alberca familiar en planta baja rodeada de vegetación',
    en: 'Ground-floor family swimming pool surrounded by tropical greenery',
  },
  {
    es: 'Rooftop Pool panorámica solo adultos con vista al mar Caribe',
    en: 'Panoramic adults-only Rooftop Pool overlooking the Caribbean Sea',
  },
  {
    es: 'Arquitectura blanca minimalista y terrazas escalonadas',
    en: 'Minimalist white architecture and terraced balconies',
  },
  {
    es: 'Rooftop Pool con camastros y vista panorámica al Caribe',
    en: 'Rooftop Pool deck with sun loungers and panoramic Caribbean views',
  },
  {
    es: 'Área de asoleadero y bar en el Rooftop solo adultos',
    en: 'Adults-only Rooftop sun deck and lounge bar',
  },
  {
    es: 'Alberca principal en planta baja rodeada de palmeras',
    en: 'Ground-floor main swimming pool surrounded by tropical palms',
  },
  {
    es: 'Zona de descanso y camastros junto a la alberca familiar',
    en: 'Poolside lounging area by the ground-floor family pool',
  },
  {
    es: 'Arquitectura moderna y terrazas sobre la alberca principal',
    en: 'Modern architecture and private terraces overlooking the main pool',
  },
  {
    es: 'Cine privado con butacas reclinables y pantalla de gran formato',
    en: 'Private cinema theater with plush reclining seating and large screen',
  },
  {
    es: 'Sala de proyección acústica para noches de cine exclusivas',
    en: 'Acoustic screening room designed for private movie nights',
  },
  {
    es: 'Detalle de sala de cine privada para residentes y huéspedes',
    en: 'Private resident screening theater lounge view',
  },
  {
    es: 'Sala de juegos social con mesa de billar y zona lounge',
    en: 'Social game lounge with billiards table and seating area',
  },
  {
    es: 'Área recreativa con mesa de ping pong y arte contemporáneo',
    en: 'Recreation space with ping pong table and contemporary artwork',
  },
  {
    es: 'Espacio de entretenimiento y convivencia en The Gallery Condos',
    en: 'Entertainment and social lounge at The Gallery Condos',
  },
  {
    es: 'Lobby principal de diseño contemporáneo y recepción 24/7',
    en: 'Contemporary main lobby reception with 24/7 concierge desk',
  },
  {
    es: 'Restaurante y área gastronómica dentro del condominio',
    en: 'On-site restaurant and dining space inside the condominium',
  },
];

export const CLOUDPANO_TOUR_URL = 'https://app.cloudpano.com/tours/4VcIYLESR';

export const INTERIOR_GALLERY: GalleryPhoto[] = manifest.interior.map((item, idx) => ({
  id: item.id,
  src800: item.src800,
  src1600: item.src1600,
  width: item.width,
  height: item.height,
  caption: INTERIOR_CAPTIONS[idx] || {
    es: `Interior del Studio — Toma ${idx + 1}`,
    en: `Studio Interior — View ${idx + 1}`,
  },
}));

export const AMENITIES_GALLERY: GalleryPhoto[] = manifest.amenities.map((item, idx) => ({
  id: item.id,
  src800: item.src800,
  src1600: item.src1600,
  width: item.width,
  height: item.height,
  caption: AMENITY_CAPTIONS[idx] || {
    es: `Amenidades The Gallery — Toma ${idx + 1}`,
    en: `The Gallery Amenities — View ${idx + 1}`,
  },
}));

export const DIPTYCH_AMENITIES = {
  rooftop: AMENITIES_GALLERY[12] || AMENITIES_GALLERY[0],
  miroLobby: AMENITIES_GALLERY[10] || AMENITIES_GALLERY[1],
};

export const PROPERTY_VIDEOS: Record<Language, VideoSourceConfig> = {
  es: {
    language: 'es',
    src: manifest.videos.es.src,
    poster: manifest.videos.es.poster,
    available: manifest.videos.es.available,
    label: {
      es: 'Video Recorrido — Español (Subtitulado)',
      en: 'Video Walkthrough — Spanish (Subtitled)',
    },
    description: {
      es: 'Recorrido audiovisual completo por el Studio de 34.5 m² y las amenidades de The Gallery Condos.',
      en: 'Complete video walkthrough of the 34.5 m² Studio and The Gallery Condos amenities.',
    },
  },
  en: {
    language: 'en',
    src: manifest.videos.en.src,
    poster: manifest.videos.en.poster,
    available: manifest.videos.en.available,
    label: {
      es: 'Video Recorrido — Inglés (Subtitulado)',
      en: 'Video Walkthrough — English (Subtitled)',
    },
    description: {
      es: 'Versión en inglés con subtítulos del recorrido completo por el Studio de 34.5 m² y amenidades.',
      en: 'English-subtitled full walkthrough showcasing the 34.5 m² Studio interior and resort amenities.',
    },
  },
};

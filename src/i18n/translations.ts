export type Language = 'es' | 'en';

export interface StudioFeatureItem {
  id: string;
  index: string;
  accent: 'red' | 'blue' | 'yellow';
  title: string;
  description: string;
}

export interface AmenityItem {
  id: string;
  accent: 'red' | 'blue' | 'yellow' | 'ink';
  title: string;
  subtitle: string;
  badge?: string;
}

export interface PoiItem {
  id: string;
  name: string;
  distance: string;
  detail: string;
  mapQuery: string;
  accent: 'red' | 'blue' | 'yellow';
}

export interface TranslationSchema {
  seo: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: {
    brandPrimary: string;
    brandSecondary: string;
    gallery: string;
    video: string;
    tour360: string;
    studio: string;
    amenities: string;
    location: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleItalic: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    plaqueLabel: string;
    plaqueTitle: string;
    plaqueMeta: string;
    stats: {
      surface: { value: string; label: string };
      bed: { value: string; label: string };
      pools: { value: string; label: string };
      beach: { value: string; label: string };
    };
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabInterior: string;
    tabAmenities: string;
    swipeHint: string;
    openLightbox: string;
    closeLightbox: string;
    previous: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
  };
  studio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge: string;
    highlightsTitle: string;
    features: StudioFeatureItem[];
  };
  amenities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    diptychCaption1: string;
    diptychCaption2: string;
    items: AmenityItem[];
  };
  videoSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  tourSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  multimedia: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabTour: string;
    tabVideo: string;
    tourHint: string;
    tourNativeLabel: string;
    tourCloudPanoLabel: string;
    tourOpenExternal: string;
    zoomIn: string;
    zoomOut: string;
    fullscreen: string;
    scenesLabel: string;
    videoLanguageBadge: string;
    videoPlayingEs: string;
    videoPlayingEn: string;
    videoPendingTitle: string;
    videoPendingBody: string;
    videoPlaySpanishFallback: string;
    videoReadyPathLabel: string;
    videoPlayCta: string;
    videoModalClose: string;
    videoNativeFullscreen: string;
    videoDurationBadge: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    openDirections: string;
    viewOnMap: string;
    selectedPinLabel: string;
    resetToCondo: string;
    pois: PoiItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advisorRole: string;
    advisorName: string;
    phoneDisplay: string;
    phoneHref: string;
    emailAddress: string;
    callAction: string;
    emailAction: string;
    whatsappAction: string;
    formTitle: string;
    formSubtitle: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldContact: string;
    fieldContactPlaceholder: string;
    fieldInterest: string;
    interestOptions: {
      visit: string;
      investment: string;
      vacation: string;
      info: string;
    };
    fieldMessage: string;
    fieldMessagePlaceholder: string;
    submitWhatsapp: string;
    submitEmail: string;
    validationError: string;
  };
  whatsappFloat: {
    label: string;
    ariaLabel: string;
    prefillMessage: string;
  };
  footer: {
    tagline: string;
    rights: string;
    addressShort: string;
    madeByPrefix: string;
    madeByBrand: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  es: {
    seo: {
      title: 'The Gallery Condos • Studio 34.5 m² en Playa del Carmen',
      description:
        'Studio de 34.5 m² totalmente amueblado y equipado en The Gallery Condos, Playa del Carmen. Alberca familiar, rooftop solo adultos, tour 360° y a pasos de la 5ta Avenida.',
      ogLocale: 'es_MX',
    },
    nav: {
      brandPrimary: 'THE GALLERY',
      brandSecondary: 'STUDIO 34.5m²',
      gallery: 'Galería',
      video: 'Video',
      tour360: 'Tour 360°',
      studio: 'El Studio',
      amenities: 'Amenidades',
      location: 'Ubicación',
      contact: 'Contacto',
      cta: 'Agendar visita',
      menuOpen: 'Abrir menú de navegación',
      menuClose: 'Cerrar menú de navegación',
    },
    hero: {
      eyebrow: 'Playa del Carmen • Quintana Roo, México',
      titleLine1: 'Arte habitable en el',
      titleLine2: 'corazón de la ',
      titleItalic: 'Riviera Maya',
      subtitle:
        'Studio contemporáneo de 34.5 m² en The Gallery Condos, totalmente amueblado y equipado con gusto curatorial. Ideal para vivir, rentar o disfrutar como propiedad vacacional a solo pasos de la 5ta Avenida y el mar.',
      ctaPrimary: 'Contactar / Agendar visita',
      ctaSecondary: 'Explorar Tour 360°',
      plaqueLabel: 'Obra Residencial • Unidad Tipo Studio',
      plaqueTitle: 'The Gallery Condos',
      plaqueMeta: '34.5 m² • Av. Constituyentes esq. 15 Av.',
      stats: {
        surface: { value: '34.5 m²', label: 'Superficie optimizada' },
        bed: { value: 'King Size', label: 'Amueblado y equipado' },
        pools: { value: '2 Albercas', label: 'Familiar + Rooftop Bar' },
        beach: { value: '350 m', label: '5 min a Playa Mamitas' },
      },
    },
    gallery: {
      eyebrow: 'Colección Fotográfica',
      title: 'Espacios pensados como una galería',
      subtitle:
        'Recorre cada detalle del interior del estudio y las amenidades artísticas del condominio. Desliza o abre cualquier toma en pantalla completa.',
      tabInterior: 'Interior del Estudio',
      tabAmenities: 'Amenidades',
      swipeHint: 'Desliza para explorar • Toca para ampliar',
      openLightbox: 'Ampliar fotografía',
      closeLightbox: 'Cerrar visor',
      previous: 'Fotografía anterior',
      next: 'Siguiente fotografía',
      zoomIn: 'Acercar',
      zoomOut: 'Alejar',
      resetZoom: 'Restablecer zoom',
    },
    studio: {
      eyebrow: 'Especificaciones del Estudio',
      title: 'Diseño inteligente de 34.5 m² listo para habitar o rentar',
      subtitle:
        'Cada metro cuadrado equilibra funcionalidad, confort hotelero y luz natural del Caribe Mexicano.',
      badge: 'Listo para entrega inmediata',
      highlightsTitle: 'Equipamiento incluido',
      features: [
        {
          id: 'furnished',
          index: '01',
          accent: 'red',
          title: 'Totalmente amueblado y equipado',
          description:
            'Decoración contemporánea con excelente gusto, blancos, luminarias cálidas y piezas listas para operar desde el primer día.',
        },
        {
          id: 'bedroom',
          index: '02',
          accent: 'blue',
          title: 'Cama King Size y Smart TV',
          description:
            'Descanso de nivel boutique con cabecera tapizada, cama King Size de alta comodidad y Smart TV de pantalla plana.',
        },
        {
          id: 'kitchenette',
          index: '03',
          accent: 'yellow',
          title: 'Cocineta totalmente equipada',
          description:
            'Equipada con refrigerador, microondas, parrilla eléctrica, cafetera y juego completo de utensilios de cocina.',
        },
        {
          id: 'balcony',
          index: '04',
          accent: 'red',
          title: 'Balcón privado',
          description:
            'Extensión exterior con celosía arquitectónica y mobiliario bistró para disfrutar la brisa tropical de Playa del Carmen.',
        },
        {
          id: 'climate',
          index: '05',
          accent: 'blue',
          title: 'Climatización y seguridad',
          description:
            'Aire acondicionado tipo inverter, ventilador de techo silencioso y clóset amplio con caja de seguridad integrada.',
        },
        {
          id: 'layout',
          index: '06',
          accent: 'yellow',
          title: 'Espacio moderno y optimizado',
          description:
            'Distribución arquitectónica de 34.5 m² con escritorio multifunción, baño de acabados premium e iluminación natural.',
        },
      ],
    },
    amenities: {
      eyebrow: 'Estilo de Vida Nivel Resort',
      title: 'Amenidades de arte, bienestar y entretenimiento',
      subtitle:
        'Inspirado en galerías contemporáneas —con obras originales de estética Miró y murales de autor— The Gallery Condos eleva la experiencia residencial.',
      diptychCaption1: 'Rooftop Pool panorámica (Solo adultos) con vista al mar Caribe',
      diptychCaption2: 'Lobby galería con piezas de inspiración Joan Miró',
      items: [
        {
          id: 'pools',
          accent: 'blue',
          title: '2 Albercas: Familiar + Rooftop Pool',
          subtitle:
            'Alberca familiar en planta baja rodeada de vegetación, más espectacular Rooftop Pool con bar en área exclusiva solo adultos.',
          badge: 'Destacado',
        },
        {
          id: 'gym',
          accent: 'red',
          title: 'Gimnasio totalmente equipado',
          subtitle:
            'Área de cardio, pesas libres y entrenamiento funcional con vista y climatización completa.',
        },
        {
          id: 'parking',
          accent: 'yellow',
          title: 'Estacionamiento incluido',
          subtitle:
            'Cajón de estacionamiento techado y acceso controlado para residentes y huéspedes.',
        },
        {
          id: 'cinema',
          accent: 'ink',
          title: 'Cine privado y Sala de lectura',
          subtitle:
            'Sala de proyecciones acústica para noches de cine y lounge silencioso de lectura y café.',
        },
        {
          id: 'games',
          accent: 'red',
          title: 'Sala de juegos (Pool y Ping Pong)',
          subtitle:
            'Espacio social con mesa de billar profesional, mesa de ping pong y murales de arte moderno.',
        },
        {
          id: 'coworking',
          accent: 'blue',
          title: 'Centro de trabajo (Coworking)',
          subtitle:
            'Estaciones ergonómicas, salas privadas e internet de alta velocidad para trabajo remoto.',
        },
        {
          id: 'kids',
          accent: 'yellow',
          title: 'Kids Club / Salón infantil',
          subtitle:
            'Salón de juegos seguro y creativo diseñado especialmente para los más pequeños.',
        },
        {
          id: 'spa',
          accent: 'blue',
          title: 'Spa con sauna y vapor',
          subtitle:
            'Cabina de masajes, cuarto de sauna y baño de vapor para desconectar después de la playa.',
        },
        {
          id: 'security',
          accent: 'ink',
          title: 'Seguridad 24/7 y Concierge',
          subtitle:
            'Recepción profesional, control de accesos y atención concierge permanente todo el año.',
        },
      ],
    },
    videoSection: {
      eyebrow: 'Recorrido Audiovisual',
      title: 'Vive el Studio en Video',
      subtitle:
        'Recorre el Studio de 34.5 m², su terraza y las amenidades de The Gallery Condos en video con audio y subtítulos adaptados al idioma activo.',
    },
    tourSection: {
      eyebrow: 'Recorrido Inmersivo 360°',
      title: 'Explora cada espacio en Tour Virtual 360°',
      subtitle:
        'Muévete libremente por la entrada, habitación King Size, balcón privado y baño completo desde cualquier dispositivo.',
    },
    multimedia: {
      eyebrow: 'Experiencia Inmersiva',
      title: 'Recorre el Studio en 360° y Video',
      subtitle:
        'Explora cada rincón en vista panorámica interactiva o reproduce el recorrido audiovisual del estudio.',
      tabTour: 'Tour Virtual 360°',
      tabVideo: 'Video del Studio',
      tourHint: 'Arrastra para girar 360° • Usa los controles para zoom o pantalla completa',
      tourNativeLabel: 'Visor 360° Interactivo',
      tourCloudPanoLabel: 'Tour CloudPano',
      tourOpenExternal: 'Abrir en CloudPano',
      zoomIn: 'Acercar vista',
      zoomOut: 'Alejar vista',
      fullscreen: 'Pantalla completa',
      scenesLabel: 'Escenas del Studio:',
      videoLanguageBadge: 'Audio y subtítulos en Español (ES)',
      videoPlayingEs: 'Reproduciendo versión en Español (ES)',
      videoPlayingEn: 'Reproduciendo versión en Inglés (EN)',
      videoPendingTitle: 'Video en Inglés en sincronización',
      videoPendingBody:
        'La pista de video en Inglés se encuentra en proceso de renderizado y carga en la carpeta de medios. Mientras tanto, puedes reproducir el recorrido completo en Español o solicitar el enlace directo.',
      videoPlaySpanishFallback: 'Ver versión en Español mientras tanto',
      videoReadyPathLabel: 'Ruta preparada:',
      videoPlayCta: 'Reproducir en pantalla completa con audio',
      videoModalClose: 'Cerrar video',
      videoNativeFullscreen: 'Pantalla completa',
      videoDurationBadge: 'Full HD 1080p • 1:28 • Con audio',
    },
    location: {
      eyebrow: 'Ubicación Privilegiada',
      title: 'Conectividad absoluta en el Centro de Playa del Carmen',
      subtitle:
        'Situado en una de las esquinas de mayor plusvalía y demanda vacacional, con acceso peatonal a playas, gastronomía y transporte.',
      addressLabel: 'Dirección exacta',
      addressValue:
        'Av. Constituyentes esq. 15 Avenida Norte, Centro, Playa del Carmen, Q.R., México',
      openDirections: 'Cómo llegar en Google Maps',
      viewOnMap: 'Ver en el mapa',
      selectedPinLabel: 'Mostrando ubicación:',
      resetToCondo: 'Centrar en The Gallery Condos',
      pois: [
        {
          id: 'quinta-alegria',
          name: 'Plaza Quinta Alegría',
          distance: 'A solo 1 cuadra',
          detail: 'Boutiques, restaurantes, cafés y tiendas de conveniencia a pasos de tu puerta.',
          mapQuery: 'Plaza Quinta Alegria Playa del Carmen',
          accent: 'red',
        },
        {
          id: 'ado',
          name: 'Terminal ADO',
          distance: 'A 1 cuadra',
          detail: 'Conexión directa al Aeropuerto Internacional de Cancún y destinos de la Riviera Maya.',
          mapQuery: 'Terminal ADO Alterna Playa del Carmen Constituyentes',
          accent: 'blue',
        },
        {
          id: 'fifth-ave',
          name: '5ta Avenida (Quinta Avenida)',
          distance: 'A 2 cuadras',
          detail: 'Zona céntrica rodeada de los mejores servicios, vida nocturna, galerías y gastronomía.',
          mapQuery: 'Quinta Avenida y Constituyentes Playa del Carmen',
          accent: 'yellow',
        },
        {
          id: 'beach',
          name: 'La Playa & Playa Mamitas',
          distance: 'A 3 cuadras / 350 m',
          detail: 'A solo 5 minutos caminando del mar Caribe y los clubes de playa más icónicos.',
          mapQuery: 'Playa Mamitas Playa del Carmen',
          accent: 'blue',
        },
      ],
    },
    contact: {
      eyebrow: 'Atención Personalizada',
      title: 'Agenda una visita privada o solicita ficha financiera',
      subtitle:
        'Recibe disponibilidad actualizada, proyección de retorno vacacional y asesoría directa sin intermediarios.',
      advisorRole: 'Asesor Inmobiliario • Playa del Carmen',
      advisorName: 'Luis Mosqueira',
      phoneDisplay: '+52 984 111 3032',
      phoneHref: 'tel:+529841113032',
      emailAddress: 'luismosqueira@hotmail.com',
      callAction: 'Llamar ahora',
      emailAction: 'Enviar correo',
      whatsappAction: 'Escribir por WhatsApp',
      formTitle: 'Consulta rápida',
      formSubtitle: 'Tu mensaje se envía directo a WhatsApp o correo con los datos de este Studio.',
      fieldName: 'Nombre completo',
      fieldNamePlaceholder: 'Ej. Sofía Martínez',
      fieldContact: 'Teléfono o correo',
      fieldContactPlaceholder: 'Ej. +52 984... o tu@correo.com',
      fieldInterest: 'Motivo de interés',
      interestOptions: {
        visit: 'Agendar visita presencial o virtual',
        investment: 'Inversión / Rentas vacacionales',
        vacation: 'Propiedad vacacional / Vivir en Playa',
        info: 'Solicitar precio y disponibilidad',
      },
      fieldMessage: 'Mensaje',
      fieldMessagePlaceholder: 'Hola Luis, me interesa conocer más detalles sobre el Studio de 34.5 m² en The Gallery Condos...',
      submitWhatsapp: 'Enviar por WhatsApp',
      submitEmail: 'Enviar por Correo',
      validationError: 'Por favor ingresa tu nombre y un medio de contacto o mensaje.',
    },
    whatsappFloat: {
      label: 'WhatsApp',
      ariaLabel: 'Contactar a Luis Mosqueira por WhatsApp',
      prefillMessage:
        'Hola Luis, estoy interesado en el Studio de 34.5 m² en The Gallery Condos, Playa del Carmen. ¿Podrías compartir más información y disponibilidad?',
    },
    footer: {
      tagline: 'Studio 34.5 m² • Arquitectura de autor inspirada en el arte contemporáneo',
      rights: 'Todos los derechos reservados.',
      addressShort: 'Av. Constituyentes esq. 15 Av. Norte, Centro, Playa del Carmen, Q.R.',
      madeByPrefix: 'Realizado por',
      madeByBrand: 'negocioup',
    },
  },
  en: {
    seo: {
      title: 'The Gallery Condos • 34.5 m² Studio in Playa del Carmen',
      description:
        'Fully furnished and equipped 34.5 m² studio at The Gallery Condos, Playa del Carmen. Resort pools, adults-only rooftop bar, 360° virtual tour, steps from 5th Avenue & the beach.',
      ogLocale: 'en_US',
    },
    nav: {
      brandPrimary: 'THE GALLERY',
      brandSecondary: 'STUDIO 34.5m²',
      gallery: 'Gallery',
      video: 'Video',
      tour360: '360° Tour',
      studio: 'The Studio',
      amenities: 'Amenities',
      location: 'Location',
      contact: 'Contact',
      cta: 'Book a viewing',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Playa del Carmen • Quintana Roo, Mexico',
      titleLine1: 'Living art in the',
      titleLine2: 'heart of the ',
      titleItalic: 'Riviera Maya',
      subtitle:
        'Contemporary 34.5 m² Studio at The Gallery Condos, tastefully furnished and turn-key equipped. Ideal to live in, generate rental income, or enjoy as a vacation retreat steps from 5th Avenue and the Caribbean Sea.',
      ctaPrimary: 'Contact / Book a viewing',
      ctaSecondary: 'Explore 360° Tour',
      plaqueLabel: 'Residential Piece • Studio Residence',
      plaqueTitle: 'The Gallery Condos',
      plaqueMeta: '34.5 m² (371 sq ft) • Constituyentes & 15th Ave.',
      stats: {
        surface: { value: '34.5 m²', label: 'Optimized layout' },
        bed: { value: 'King Size', label: 'Turn-key furnished' },
        pools: { value: '2 Pools', label: 'Family + Rooftop Bar' },
        beach: { value: '350 m', label: '5-min walk to Mamitas' },
      },
    },
    gallery: {
      eyebrow: 'Visual Archive',
      title: 'Spaces curated like a contemporary gallery',
      subtitle:
        'Browse every detail of the studio interior and resort amenities. Swipe on mobile or open any photograph in full-screen zoom.',
      tabInterior: 'Studio Interior',
      tabAmenities: 'Amenities',
      swipeHint: 'Swipe to browse • Tap to enlarge',
      openLightbox: 'Enlarge photo',
      closeLightbox: 'Close lightbox',
      previous: 'Previous photo',
      next: 'Next photo',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetZoom: 'Reset zoom',
    },
    studio: {
      eyebrow: 'Studio Specifications',
      title: 'Thoughtful 34.5 m² design ready to enjoy or rent',
      subtitle:
        'Every square meter balances clean modernist proportions, boutique comfort, and natural Caribbean light.',
      badge: 'Turn-key ready',
      highlightsTitle: 'Included equipment',
      features: [
        {
          id: 'furnished',
          index: '01',
          accent: 'red',
          title: 'Tastefully furnished & equipped',
          description:
            'Curated contemporary furnishings, crisp linens, ambient lighting, and turn-key finishes ready from day one.',
        },
        {
          id: 'bedroom',
          index: '02',
          accent: 'blue',
          title: 'King Size bed & Smart TV',
          description:
            'Boutique-grade rest featuring an upholstered headboard, plush King Size bed, and wall-mounted Smart TV.',
        },
        {
          id: 'kitchenette',
          index: '03',
          accent: 'yellow',
          title: 'Fully equipped kitchenette',
          description:
            'Includes refrigerator, microwave, electric cooktop, coffee maker, and full set of cookware and utensils.',
        },
        {
          id: 'balcony',
          index: '04',
          accent: 'red',
          title: 'Private balcony',
          description:
            'Outdoor terrace with architectural lattice screen and bistro seating to enjoy Playa del Carmen’s breeze.',
        },
        {
          id: 'climate',
          index: '05',
          accent: 'blue',
          title: 'Climate control & in-room safe',
          description:
            'Inverter air conditioning, whisper-quiet ceiling fan, and generous closet equipped with a digital safe.',
        },
        {
          id: 'layout',
          index: '06',
          accent: 'yellow',
          title: 'Modern optimized space',
          description:
            'Smart 34.5 m² floor plan with integrated workspace desk, sleek bathroom finishes, and floor-to-ceiling daylight.',
        },
      ],
    },
    amenities: {
      eyebrow: 'Resort-Level Lifestyle',
      title: 'Art, wellness & leisure amenities',
      subtitle:
        'Inspired by modern art galleries —featuring Miró-inspired works and signature murals— The Gallery Condos elevates everyday coastal living.',
      diptychCaption1: 'Panoramic Adults-Only Rooftop Pool overlooking the Caribbean',
      diptychCaption2: 'Gallery lobby adorned with Joan Miró-inspired pieces',
      items: [
        {
          id: 'pools',
          accent: 'blue',
          title: '2 Pools: Family + Rooftop Pool',
          subtitle:
            'Ground-floor family pool surrounded by lush greenery, plus an adults-only Rooftop Pool with bar.',
          badge: 'Signature',
        },
        {
          id: 'gym',
          accent: 'red',
          title: 'Fully equipped gym',
          subtitle:
            'Modern cardio machines, free weights, and functional training studio with full AC.',
        },
        {
          id: 'parking',
          accent: 'yellow',
          title: 'Parking included',
          subtitle:
            'Dedicated covered parking space with controlled access for residents and guests.',
        },
        {
          id: 'cinema',
          accent: 'ink',
          title: 'Private cinema & reading room',
          subtitle:
            'Acoustic screening theater for private movie nights alongside a quiet reading lounge.',
        },
        {
          id: 'games',
          accent: 'red',
          title: 'Game room (Pool & Ping Pong)',
          subtitle:
            'Social lounge featuring a pool table, ping pong table, and bold modernist murals.',
        },
        {
          id: 'coworking',
          accent: 'blue',
          title: 'Coworking business center',
          subtitle:
            'Ergonomic workstations, quiet meeting corners, and high-speed Wi-Fi for remote work.',
        },
        {
          id: 'kids',
          accent: 'yellow',
          title: 'Kids Club / Children’s lounge',
          subtitle:
            'Safe, bright, creative indoor playroom thoughtfully designed for younger guests.',
        },
        {
          id: 'spa',
          accent: 'blue',
          title: 'Spa with sauna & steam room',
          subtitle:
            'Massage treatment cabin, dry sauna, and steam bath to unwind after a day by the sea.',
        },
        {
          id: 'security',
          accent: 'ink',
          title: '24/7 Security & Concierge',
          subtitle:
            'Professional reception desk, controlled building entry, and year-round concierge service.',
        },
      ],
    },
    videoSection: {
      eyebrow: 'Video Walkthrough',
      title: 'Experience the Studio on Video',
      subtitle:
        'Tour the 34.5 m² Studio, private balcony, and The Gallery Condos amenities in full HD video automatically matched to your selected language.',
    },
    tourSection: {
      eyebrow: 'Immersive 360° Experience',
      title: 'Explore every angle in the 360° Virtual Tour',
      subtitle:
        'Pan and zoom seamlessly across the entrance, King Size bedroom, private balcony, and full bathroom from any device.',
    },
    multimedia: {
      eyebrow: 'Immersive Preview',
      title: 'Explore the 360° Virtual Tour & Video',
      subtitle:
        'Step inside every angle with our interactive 360° viewer or watch the bilingual property walkthrough.',
      tabTour: '360° Virtual Tour',
      tabVideo: 'Studio Video',
      tourHint: 'Drag to look around 360° • Use controls to zoom or enter fullscreen',
      tourNativeLabel: 'Interactive 360° Viewer',
      tourCloudPanoLabel: 'CloudPano Tour',
      tourOpenExternal: 'Open in CloudPano',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      fullscreen: 'Fullscreen',
      scenesLabel: 'Studio Scenes:',
      videoLanguageBadge: 'English Audio & Subtitles (EN)',
      videoPlayingEs: 'Playing Spanish version (ES)',
      videoPlayingEn: 'Playing English version (EN)',
      videoPendingTitle: 'English Video Sync Pending',
      videoPendingBody:
        'The English-narrated video file is awaiting final upload to the media folder. Meanwhile, you can watch the full subtitled Spanish walkthrough or request the direct link.',
      videoPlaySpanishFallback: 'Watch Spanish walkthrough meanwhile',
      videoReadyPathLabel: 'Prepared path:',
      videoPlayCta: 'Play fullscreen with audio',
      videoModalClose: 'Close video',
      videoNativeFullscreen: 'Fullscreen',
      videoDurationBadge: 'Full HD 1080p • 1:28 • With audio',
    },
    location: {
      eyebrow: 'Prime Central Location',
      title: 'Walkable access to the best of Playa del Carmen',
      subtitle:
        'Positioned on one of downtown Playa’s highest-demand corners, steps from shopping, transit, dining, and turquoise beaches.',
      addressLabel: 'Exact address',
      addressValue:
        'Av. Constituyentes & 15 Avenida Norte, Centro, Playa del Carmen, Q.R., Mexico',
      openDirections: 'Get directions on Google Maps',
      viewOnMap: 'Focus on map',
      selectedPinLabel: 'Currently viewing:',
      resetToCondo: 'Center on The Gallery Condos',
      pois: [
        {
          id: 'quinta-alegria',
          name: 'Plaza Quinta Alegría',
          distance: 'Only 1 block away',
          detail: 'Boutiques, dining, coffee shops, and everyday conveniences right around the corner.',
          mapQuery: 'Plaza Quinta Alegria Playa del Carmen',
          accent: 'red',
        },
        {
          id: 'ado',
          name: 'ADO Bus Terminal',
          distance: '1 block away',
          detail: 'Direct, effortless connection to Cancún International Airport and Riviera Maya hubs.',
          mapQuery: 'Terminal ADO Alterna Playa del Carmen Constituyentes',
          accent: 'blue',
        },
        {
          id: 'fifth-ave',
          name: '5th Avenue (Quinta Avenida)',
          distance: '2 blocks away',
          detail: 'Central district surrounded by top restaurants, galleries, nightlife, and services.',
          mapQuery: 'Quinta Avenida y Constituyentes Playa del Carmen',
          accent: 'yellow',
        },
        {
          id: 'beach',
          name: 'The Beach & Playa Mamitas',
          distance: '3 blocks / 350 m',
          detail: 'Just a 5-minute walk to powdery white sand and iconic Caribbean beach clubs.',
          mapQuery: 'Playa Mamitas Playa del Carmen',
          accent: 'blue',
        },
      ],
    },
    contact: {
      eyebrow: 'Direct Advisory',
      title: 'Schedule a private tour or request investment details',
      subtitle:
        'Receive current availability, rental yield estimates, and direct assistance with no middlemen.',
      advisorRole: 'Real Estate Advisor • Playa del Carmen',
      advisorName: 'Luis Mosqueira',
      phoneDisplay: '+52 984 111 3032',
      phoneHref: 'tel:+529841113032',
      emailAddress: 'luismosqueira@hotmail.com',
      callAction: 'Call now',
      emailAction: 'Send email',
      whatsappAction: 'Chat on WhatsApp',
      formTitle: 'Quick inquiry',
      formSubtitle: 'Send your inquiry directly via WhatsApp or email with Studio details prefilled.',
      fieldName: 'Full name',
      fieldNamePlaceholder: 'e.g. Sophia Miller',
      fieldContact: 'Phone or email',
      fieldContactPlaceholder: 'e.g. +1 305... or you@email.com',
      fieldInterest: 'I am interested in',
      interestOptions: {
        visit: 'Scheduling an in-person or virtual tour',
        investment: 'Investment & vacation rental yield',
        vacation: 'Vacation home / Living in Playa del Carmen',
        info: 'Pricing & current availability',
      },
      fieldMessage: 'Message',
      fieldMessagePlaceholder: 'Hi Luis, I would like more information about the 34.5 m² Studio at The Gallery Condos...',
      submitWhatsapp: 'Send via WhatsApp',
      submitEmail: 'Send via Email',
      validationError: 'Please enter your name and a contact detail or message.',
    },
    whatsappFloat: {
      label: 'WhatsApp',
      ariaLabel: 'Message Luis Mosqueira on WhatsApp',
      prefillMessage:
        'Hi Luis, I am interested in the 34.5 m² Studio at The Gallery Condos in Playa del Carmen. Could you share pricing and availability?',
    },
    footer: {
      tagline: '34.5 m² Studio • Contemporary gallery-inspired coastal living',
      rights: 'All rights reserved.',
      addressShort: 'Av. Constituyentes & 15th Ave. N., Centro, Playa del Carmen, Q.R.',
      madeByPrefix: 'Created by',
      madeByBrand: 'negocioup',
    },
  },
};

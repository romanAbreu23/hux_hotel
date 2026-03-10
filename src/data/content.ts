import type { Room, Testimonial, Feature, Service, Distance, GalleryImage, FAQ } from '@/types';

export const rooms: Room[] = [
  {
    id: 'individual',
    name: 'Habitación Individual',
    nameEn: 'Single Room',
    capacity: '1 persona',
    capacityEn: '1 person',
    beds: '1 cama individual',
    bedsEn: '1 single bed',
    services: [
      'WiFi gratis de alta velocidad',
      'Aire acondicionado',
      'TV pantalla plana',
      'Cafetera',
      'Baño privado',
      'Escritorio de trabajo'
    ],
    servicesEn: [
      'Free high-speed WiFi',
      'Air conditioning',
      'Flat-screen TV',
      'Coffee maker',
      'Private bathroom',
      'Work desk'
    ],
    images: ['/images/habitaciones/individual-1.jpg', '/images/habitaciones/individual-2.jpg'],
    priceNote: 'Consultar tarifas',
    priceNoteEn: 'Inquire rates'
  },
  {
    id: 'doble',
    name: 'Habitación Doble',
    nameEn: 'Double Room',
    capacity: '2 personas',
    capacityEn: '2 people',
    beds: '1 cama matrimonial o 2 individuales',
    bedsEn: '1 queen bed or 2 single beds',
    services: [
      'WiFi gratis de alta velocidad',
      'Aire acondicionado',
      'TV pantalla plana',
      'Cafetera',
      'Baño privado con amenidades',
      'Escritorio y perchero',
      'Algunas con balcón o terraza privada'
    ],
    servicesEn: [
      'Free high-speed WiFi',
      'Air conditioning',
      'Flat-screen TV',
      'Coffee maker',
      'Private bathroom with amenities',
      'Desk and wardrobe',
      'Some with private balcony or terrace'
    ],
    images: [
      '/images/habitaciones/doble-1.jpg', 
      '/images/habitaciones/doble-2.jpg',
      '/images/habitaciones/doble-3.jpg',
      '/images/habitaciones/doble-4.jpg',
    ],
    priceNote: 'Consultar tarifas',
    priceNoteEn: 'Inquire rates'
  },
  {
    id: 'familiar',
    name: 'Habitación Familiar',
    nameEn: 'Family Room',
    capacity: '3-4 personas',
    capacityEn: '3-4 people',
    beds: '1 cama matrimonial + 1 individual',
    bedsEn: '1 queen bed + 1 single bed',
    services: [
      'WiFi gratis de alta velocidad',
      'Aire acondicionado',
      'TV pantalla plana',
      'Cafetera',
      'Baño privado amplio',
      'Escritorio',
      'Espacio extra para equipaje'
    ],
    servicesEn: [
      'Free high-speed WiFi',
      'Air conditioning',
      'Flat-screen TV',
      'Coffee maker',
      'Spacious private bathroom',
      'Work desk',
      'Extra luggage space'
    ],
    images: ['/images/habitaciones/familiar-1.jpg', '/images/habitaciones/familiar-2.jpg'],
    priceNote: 'Ideal para familias o grupos pequeños',
    priceNoteEn: 'Ideal for families or small groups'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    text: 'Me hospedé en el Hotel Aeropuerto Express Huatulco y me sorprendió lo cómodo y moderno que es. Las habitaciones están impecables, con todo lo necesario para descansar. La ubicación frente al aeropuerto es perfecta para viajes de negocios.',
    textEn: 'I stayed at Hotel Aeropuerto Express Huatulco and was surprised by how comfortable and modern it is. The rooms are spotless, with everything needed to rest. The location in front of the airport is perfect for business trips.',
    author: 'Carlos M.',
    type: 'Viajero de negocios',
    typeEn: 'Business traveler'
  },
  {
    id: '2',
    text: 'Excelente opción para quien busca practicidad. A 5 minutos caminando de la terminal. El personal muy atento, la terraza es ideal para desayunar antes de un vuelo. Habitaciones limpias y buen WiFi.',
    textEn: 'Excellent option for those seeking practicality. 5 minutes walk from the terminal. Very attentive staff, the terrace is ideal for breakfast before a flight. Clean rooms and good WiFi.',
    author: 'María G.',
    type: 'Turista frecuente',
    typeEn: 'Frequent traveler'
  },
  {
    id: '3',
    text: 'Utilicé la sala de juntas para una reunión de último momento y el servicio fue excelente. Equipamiento completo y ambiente profesional. Definitivamente regresaré.',
    textEn: 'I used the meeting room for a last-minute meeting and the service was excellent. Complete equipment and professional atmosphere. I will definitely return.',
    author: 'Roberto S.',
    type: 'Ejecutivo',
    typeEn: 'Executive'
  },
  {
    id: '4',
    text: 'Perfecto para conexiones de vuelo. Llegué tarde y la recepción 24/7 fue clave. Estacionamiento gratuito muy conveniente. Relación calidad-precio inmejorable en la zona.',
    textEn: 'Perfect for flight connections. I arrived late and the 24/7 reception was key. Free parking very convenient. Unbeatable value for money in the area.',
    author: 'Ana L.',
    type: 'Viajero internacional',
    typeEn: 'International traveler'
  }
];

export const features: Feature[] = [
  {
    id: '1',
    title: 'Ubicación privilegiada',
    titleEn: 'Privileged location',
    description: 'A solo 500m del Aeropuerto Internacional HUX, a 5 minutos caminando.',
    descriptionEn: 'Only 500m from HUX International Airport, 5 minutes walk.',
    icon: 'plane'
  },
  {
    id: '2',
    title: 'Terraza con vista',
    titleEn: 'Terrace with view',
    description: 'Disfruta de desayunos, comidas y cenas en nuestra terraza al aire libre.',
    descriptionEn: 'Enjoy breakfast, lunch and dinner on our outdoor terrace.',
    icon: 'utensils'
  },
  {
    id: '3',
    title: 'Sala de juntas equipada',
    titleEn: 'Equipped meeting room',
    description: 'Espacio profesional para reuniones de negocios y capacitaciones.',
    descriptionEn: 'Professional space for business meetings and training.',
    icon: 'users'
  },
  {
    id: '4',
    title: 'Traslado al aeropuerto',
    titleEn: 'Airport shuttle',
    description: 'Servicio de traslado disponible (sujeto a disponibilidad).',
    descriptionEn: 'Shuttle service available (subject to availability).',
    icon: 'bus'
  }
];

export const services: Service[] = [
  { id: '1', text: 'Recepción 24 horas', textEn: '24-hour reception', icon: 'clock' },
  { id: '2', text: 'WiFi gratis en todo el hotel', textEn: 'Free WiFi throughout the hotel', icon: 'wifi' },
  { id: '3', text: 'Estacionamiento gratuito', textEn: 'Free parking', icon: 'car' },
  { id: '4', text: 'Servicio de limpieza diario', textEn: 'Daily housekeeping', icon: 'sparkles' },
  { id: '5', text: 'Traslado al aeropuerto', textEn: 'Airport shuttle', icon: 'plane' },
  { id: '6', text: 'Área común con WiFi', textEn: 'Common area with WiFi', icon: 'wifi' },
  { id: '7', text: 'Habitaciones accesibles (planta baja)', textEn: 'Accessible rooms (ground floor)', icon: 'wheelchair' },
  { id: '8', text: 'Propiedad libre de humo', textEn: 'Smoke-free property', icon: 'cigaretteOff' }
];

export const distances: Distance[] = [
  { id: '1', name: 'Aeropuerto Internacional HUX', nameEn: 'HUX International Airport', distance: '500 m' },
  { id: '2', name: 'Playa Chahue', nameEn: 'Chahue Beach', distance: '16.5 km' },
  { id: '3', name: 'Playa Santa Cruz', nameEn: 'Santa Cruz Beach', distance: '17 km' },
  { id: '4', name: 'Playa Tangolunda', nameEn: 'Tangolunda Beach', distance: '20 km' },
  { id: '5', name: 'Centro La Crucecita', nameEn: 'La Crucecita Downtown', distance: '15 km' }
];

export const galleryImages: GalleryImage[] = [
  { id: '2', src: '/images/hotel/hotel.avif', category: 'Hotel', categoryEn: 'Hotel', alt: 'Exterior del hotel', altEn: 'Hotel exterior' },
  { id: '1', src: '/images/hotel/fachada.png', category: 'Hotel', categoryEn: 'Hotel', alt: 'Fachada del hotel', altEn: 'Hotel facade' },
  { id: '3', src: '/images/hotel/recepcion.avif', category: 'Hotel', categoryEn: 'Hotel', alt: 'Recepción', altEn: 'Lobby' },
  { id: '4', src: '/images/hotel/area-comun.jpg', category: 'Hotel', categoryEn: 'Hotel', alt: 'Area común', altEn: 'Lounge' },
  { id: '5', src: '/images/habitaciones/individual-1.jpg', category: 'Habitaciones', categoryEn: 'Rooms', alt: 'Habitación individual', altEn: 'Single room' },
  { id: '6', src: '/images/habitaciones/individual-2.jpg', category: 'Habitaciones', categoryEn: 'Rooms', alt: 'Habitación individual', altEn: 'Single room' },
  { id: '7', src: '/images/habitaciones/doble-1.jpg', category: 'Habitaciones', categoryEn: 'Rooms', alt: 'Habitación doble', altEn: 'Double room' },
  { id: '8', src: '/images/habitaciones/doble-2.jpg', category: 'Habitaciones', categoryEn: 'Rooms', alt: 'Habitación doble', altEn: 'Double room' },
  { id: '9', src: '/images/habitaciones/familiar-1.jpg', category: 'Habitaciones', categoryEn: 'Rooms', alt: 'Habitación familiar', altEn: 'Family room' },
  { id: '10', src: '/images/habitaciones/familiar-2.jpg', category: 'Habitaciones', categoryEn: 'Rooms', alt: 'Habitación familiar', altEn: 'Family room' },
  // { id: '11', src: '/images/terraza/restaurante-1.jpg', category: 'Terraza', categoryEn: 'Terrace', alt: 'Terraza del hotel', altEn: 'Hotel terrace' },
  { id: '12', src: '/images/terraza/restaurante-1.jpg', category: 'Terraza', categoryEn: 'Terrace', alt: 'Terraza al aire libre', altEn: 'Outdoor terrace' },
  { id: '13', src: '/images/terraza/restaurante-3.jpg', category: 'Terraza', categoryEn: 'Terrace', alt: 'Restaurante', altEn: 'Restaurant' },
  { id: '14', src: '/images/terraza/area-comedor.jpg', category: 'Terraza', categoryEn: 'Terrace', alt: 'Área de comedor', altEn: 'Dining area' },
  { id: '15', src: '/images/sala-juntas/sala-1.jpg', category: 'Sala de Juntas', categoryEn: 'Meeting Room', alt: 'Sala de juntas', altEn: 'Meeting room' },
  { id: '16', src: '/images/huatulco/playa-chahue.jpg', category: 'Huatulco', categoryEn: 'Huatulco', alt: 'Playa Chahue', altEn: 'Chahue Beach' },
  { id: '17', src: '/images/huatulco/playa-santa-cruz.jpg', category: 'Huatulco', categoryEn: 'Huatulco', alt: 'Playa Santa Cruz', altEn: 'Santa Cruz Beach' },
  { id: '18', src: '/images/huatulco/playa-tangolunda.jpg', category: 'Huatulco', categoryEn: 'Huatulco', alt: 'Playa Tangolunda', altEn: 'Tangolunda Beach' },
  { id: '19', src: '/images/huatulco/la-crucecita.jpg', category: 'Huatulco', categoryEn: 'Huatulco', alt: 'Centro La Crucecita', altEn: 'La Crucecita Downtown' }
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: '¿Cuál es el horario de check-in/out?',
    questionEn: 'What are the check-in/out times?',
    answer: 'Check-in: 14:00 hrs | Check-out: 12:00 hrs',
    answerEn: 'Check-in: 2:00 PM | Check-out: 12:00 PM'
  },
  {
    id: '2',
    question: '¿Tienen estacionamiento?',
    questionEn: 'Do you have parking?',
    answer: 'Sí, contamos con estacionamiento gratuito para huéspedes (sin servicio de valet).',
    answerEn: 'Yes, we have free parking for guests (no valet service).'
  },
  {
    id: '3',
    question: '¿Cómo llego desde el aeropuerto?',
    questionEn: 'How do I get there from the airport?',
    answer: 'Estamos a solo 500 metros (5 minutos caminando) de la terminal. También ofrecemos servicio de traslado sujeto a disponibilidad.',
    answerEn: 'We are just 500 meters (5 minutes walk) from the terminal. We also offer shuttle service subject to availability.'
  },
  {
    id: '4',
    question: '¿Aceptan mascotas?',
    questionEn: 'Do you accept pets?',
    answer: 'Solo se aceptan animales de servicio. No se permiten mascotas.',
    answerEn: 'Only service animals are accepted. Pets are not allowed.'
  },
  {
    id: '5',
    question: '¿Tienen restaurante?',
    questionEn: 'Do you have a restaurant?',
    answer: 'Sí, contamos con terraza-restaurante donde servimos desayunos, comidas y cenas con menú variado.',
    answerEn: 'Yes, we have a terrace-restaurant where we serve breakfast, lunch and dinner with a varied menu.'
  }
];

export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      rooms: 'Habitaciones',
      terrace: 'Terraza',
      meetings: 'Sala de Juntas',
      location: 'Ubicación',
      gallery: 'Galería',
      contact: 'Contacto',
      bookNow: 'Reservar'
    },
    hero: {
      title: 'Hotel Aeropuerto Express',
      subtitle: 'Tu punto de partida perfecto en Huatulco',
      description: 'A 2 minutos del aeropuerto | Tu comodidad es nuestra prioridad',
      ctaBook: 'Reservar ahora',
      ctaRooms: 'Ver habitaciones'
    },
    features: {
      title: '¿Por qué elegirnos?',
      subtitle: 'Descubre lo que nos hace especiales'
    },
    rooms: {
      title: 'Nuestras Habitaciones',
      subtitle: 'Espacios cómodos y modernos para tu descanso',
      capacity: 'Capacidad',
      beds: 'Camas',
      services: 'Servicios',
      inquire: 'Consultar tarifas',
      allInclude: 'Todas las habitaciones incluyen: servicio de limpieza diario, recepción 24/7, acceso a área común con WiFi'
    },
    terrace: {
      label: 'Gastronomía',
      title: 'Terraza & Gastronomía',
      subtitle: 'Disfruta de desayunos, comidas y cenas en nuestra terraza al aire libre',
      description: 'Ambiente relajado, perfecto para viajeros de negocios y turistas',
      hours: {
        breakfast: 'Desayuno: 7:00 - 11:00 hrs',
        lunch: 'Comida: 13:00 - 17:00 hrs',
        dinner: 'Cena: 18:00 - 22:00 hrs'
      },
      menuButton: 'Ver menú completo',
      menuNote: 'Menú variado con opciones locales e internacionales',
      comingSoon: 'Próximamente',
      menuText: 'Consulta nuestro menú directamente en la terraza o por WhatsApp',
    },
    meetings: {
      label: 'Negocios',
      title: 'Sala de Juntas',
      subtitle: 'Espacio profesional para tus reuniones de negocios',
      capacity: 'Capacidad: Hasta 10 personas',
      equipment: 'Equipamiento',
      services: 'Servicios adicionales',
      idealFor: 'Ideal para',
      quoteButton: 'Cotizar sala',
      note: 'Consulta disponibilidad y tarifas (por hora o medio día)',
      included: 'Café y agua durante la reunión (incluido)',
      uses: 'Reuniones de negocios, capacitaciones, entrevistas, reuniones familiares',
      image: {
        capacityTitle: 'Capacidad',
        capacity: 'personas',
      }
    },
    testimonials: {
      label: 'Testimonios',
      title: 'Lo que dicen nuestros huéspedes',
    },
    location: {
      title: 'Ubicación & Servicios',
      subtitle: 'Todo lo que necesitas para una estancia perfecta',
      address: 'Dirección',
      howToGet: 'Cómo llegar',
      distances: 'Distancias importantes',
      services: 'Servicios incluidos',
      policies: 'Políticas importantes',
      checkInOut: 'Check-in: 14:00 hrs | Check-out: 12:00 hrs',
      pets: 'Solo se aceptan animales de servicio (no mascotas)',
      stairs: 'Acceso a pisos superiores solo por escaleras (solicitar planta baja para accesibilidad vía WhatsApp)'
    },
    gallery: {
      title: 'Galería',
      subtitle: 'Conoce nuestro hotel y los alrededores de Huatulco',
      categories: {
        all: 'Todas',
        hotel: 'Hotel',
        rooms: 'Habitaciones',
        terrace: 'Terraza',
        meetings: 'Sala de Juntas',
        huatulco: 'Huatulco'
      }
    },
    contact: {
      title: 'Contacto & Reservas',
      subtitle: 'Estamos listos para atenderte',
      list: {
        p1: 'Reservas inmediatas',
        p2: 'Consulta de disponibilidad',
        p3: 'Información sobre tarifas',
        p4: 'Atención personalizada 24/7',
      },
      whatsappCta: 'Reservar por WhatsApp',
      response: 'RESPUESTA INMEDIATA',
      info: {
        phone: 'Teléfono/WhatsApp',
        email: 'Email',
        address: 'Dirección'
      },
      card: {
        title: 'Disponibilidad',
        text: "Consulta disponibilidad y tarifas directamente por WhatsApp. Te responderemos en minutos."
      },
    },
    footer: {
      slogan: 'Tu punto de partida perfecto en Huatulco',
      hotelLinks: 'Hotel',
      servicesLinks: 'Servicios',
      contact: 'Contacto',
      rights: 'Todos los derechos reservados',
      reception: 'Recepción 24/7',
      card: {
        title: 'Hotel limpio y seguro',
        subtitle: 'Certificación',
        location: 'Oaxaca, México',
      }
    },
    whatsapp: {
      tooltip: '¡Escríbenos!',
      message: 'Hola, me interesa reservar en Hotel Aeropuerto Express'
    },
    chatbot: {
      title: '¿En qué podemos ayudarte?',
      faqTitle: 'Preguntas frecuentes',
      talkHuman: 'Contactar por WhatsApp'
    }
  },
  en: {
    nav: {
      home: 'Home',
      rooms: 'Rooms',
      terrace: 'Terrace',
      meetings: 'Meeting Room',
      location: 'Location',
      gallery: 'Gallery',
      contact: 'Contact',
      bookNow: 'Book Now'
    },
    hero: {
      title: 'Hotel Aeropuerto Express',
      subtitle: 'Your perfect starting point in Huatulco',
      description: '2 minutes from the airport | Your comfort is our priority',
      ctaBook: 'Book now',
      ctaRooms: 'View rooms'
    },
    features: {
      title: 'Why choose us?',
      subtitle: 'Discover what makes us special'
    },
    rooms: {
      title: 'Our Rooms',
      subtitle: 'Comfortable and modern spaces for your rest',
      capacity: 'Capacity',
      beds: 'Beds',
      services: 'Services',
      inquire: 'Inquire rates',
      allInclude: 'All rooms include: daily housekeeping, 24/7 reception, access to common area with WiFi'
    },
    terrace: {
      label: 'Gastronomy',
      title: 'Terrace & Gastronomy',
      subtitle: 'Enjoy breakfast, lunch and dinner on our outdoor terrace',
      description: 'Relaxed atmosphere, perfect for business travelers and tourists',
      hours: {
        breakfast: 'Breakfast: 7:00 - 11:00 AM',
        lunch: 'Lunch: 1:00 - 5:00 PM',
        dinner: 'Dinner: 6:00 - 10:00 PM'
      },
      menuButton: 'View full menu',
      menuNote: 'Varied menu with local and international options',
      comingSoon: 'Coming soon',
      menuText: 'Check our menu directly on the terrace or by WhatsApp',
    },
    meetings: {
      label: 'Business',
      title: 'Meeting Room',
      subtitle: 'Professional space for your business meetings',
      capacity: 'Capacity: Up to 10 people',
      equipment: 'Equipment',
      services: 'Additional services',
      idealFor: 'Ideal for',
      quoteButton: 'Quote room',
      note: 'Check availability and rates (per hour or half day)',
      included: 'Coffee and water during the meeting (included)',
      uses: 'Business meetings, training, interviews, family gatherings',      
      image: {
        capacityTitle: 'Capacity',
        capacity: 'people',
      }
    },
    testimonials: {
      label: 'Testimonials',
      title: 'What our guests say',
    },
    location: {
      title: 'Location & Services',
      subtitle: 'Everything you need for a perfect stay',
      address: 'Address',
      howToGet: 'How to get there',
      distances: 'Important distances',
      services: 'Included services',
      policies: 'Important policies',
      checkInOut: 'Check-in: 2:00 PM | Check-out: 12:00 PM',
      pets: 'Only service animals accepted (no pets)',
      stairs: 'Upper floors access only by stairs (request ground floor for accessibility via WhatsApp)'
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Discover our hotel and the surroundings of Huatulco',
      categories: {
        all: 'All',
        hotel: 'Hotel',
        rooms: 'Rooms',
        terrace: 'Terrace',
        meetings: 'Meeting Room',
        huatulco: 'Huatulco'
      }
    },
    contact: {
      title: 'Contact & Reservations',
      subtitle: 'We are ready to assist you',
      list: {
        p1: 'Immediate reservations',
        p2: 'Availability check',
        p3: 'Rate information',
        p4: 'Personalized attention 24/7',
      },
      whatsappCta: 'Book via WhatsApp',
      response: 'IMMEDIATE RESPONSE',
      info: {
        phone: 'Phone/WhatsApp',
        email: 'Email',
        address: 'Address'
      },
      card: {
        title: 'Availability',
        text: "Check availability and rates directly via WhatsApp. We'll respond within minutes."
      },
    },
    footer: {
      slogan: 'Your perfect starting point in Huatulco',
      hotelLinks: 'Hotel',
      servicesLinks: 'Services',
      contact: 'Contact',
      rights: 'All rights reserved',
      reception: '24/7 Reception',
      card: {
        title: 'Clean and safe hotel',
        subtitle: 'Certification',
        location: 'Oaxaca, Mexico',
      }
    },
    whatsapp: {
      tooltip: 'Write us!',
      message: 'Hello, I am interested in booking at Hotel Aeropuerto Express'
    },
    chatbot: {
      title: 'How can we help you?',
      faqTitle: 'Frequently asked questions',
      talkHuman: 'Contact via WhatsApp'
    }
  }
};

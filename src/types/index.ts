export interface Room {
  id: string;
  name: string;
  nameEn: string;
  capacity: string;
  capacityEn: string;
  beds: string;
  bedsEn: string;
  services: string[];
  servicesEn: string[];
  images: string[];
  priceNote: string;
  priceNoteEn: string;
}

export interface Testimonial {
  id: string;
  text: string;
  textEn: string;
  author: string;
  type: string;
  typeEn: string;
}

export interface Feature {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
}

export interface Service {
  id: string;
  text: string;
  textEn: string;
  icon: string;
}

export interface Distance {
  id: string;
  name: string;
  nameEn: string;
  distance: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  category: string;
  categoryEn: string;
  alt: string;
  altEn: string;
}

export interface FAQ {
  id: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

export type Language = 'es' | 'en';

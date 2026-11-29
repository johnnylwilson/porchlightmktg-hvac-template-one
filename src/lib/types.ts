export type NavKey = 'home' | 'services' | 'about' | 'areas' | 'blog' | 'contact' | '';

export interface ImageData {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface TitledItem {
  title: string;
  text: string;
}

export interface CardItem {
  category: string;
  title: string;
  /** null = demo placeholder card (not linked). */
  href: string | null;
  /** Featured image shown on the card (every post must have one). */
  image?: ImageData;
}

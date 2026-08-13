export interface GalleryImage {
  id: string;
  category: string;
  src: string;
  alt: string;
  aperture: string;
  shutter: string;
  iso: string;
  focalLength: string;
}

/**
 * Placeholder photography sourced from Unsplash for layout/demo purposes.
 * Swap `src` for the studio's real portfolio images before launch.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "portrait-01",
    category: "Portraits",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop",
    alt: "Studio portrait with dramatic side lighting",
    aperture: "f/1.8",
    shutter: "1/200s",
    iso: "ISO 100",
    focalLength: "85mm",
  },
  {
    id: "landscape-01",
    category: "Landscapes",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop",
    alt: "Mountain range at golden hour",
    aperture: "f/11",
    shutter: "1/60s",
    iso: "ISO 100",
    focalLength: "24mm",
  },
  {
    id: "wildlife-01",
    category: "Wildlife",
    src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=1600&auto=format&fit=crop",
    alt: "Eagle in flight against a clear sky",
    aperture: "f/5.6",
    shutter: "1/2000s",
    iso: "ISO 400",
    focalLength: "400mm",
  },
  {
    id: "architecture-01",
    category: "Architecture",
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1600&auto=format&fit=crop",
    alt: "Symmetrical modern building facade",
    aperture: "f/8",
    shutter: "1/125s",
    iso: "ISO 100",
    focalLength: "35mm",
  },
  {
    id: "street-01",
    category: "Street",
    src: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=1600&auto=format&fit=crop",
    alt: "Candid street scene with long shadows",
    aperture: "f/2.8",
    shutter: "1/500s",
    iso: "ISO 200",
    focalLength: "50mm",
  },
  {
    id: "night-01",
    category: "Night",
    src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1600&auto=format&fit=crop",
    alt: "City skyline illuminated at night",
    aperture: "f/4",
    shutter: "8s",
    iso: "ISO 100",
    focalLength: "20mm",
  },
  {
    id: "automotive-01",
    category: "Automotive",
    src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
    alt: "Sports car under studio lighting",
    aperture: "f/6.3",
    shutter: "1/160s",
    iso: "ISO 100",
    focalLength: "35mm",
  },
  {
    id: "events-01",
    category: "Events",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    alt: "Candid moment from a live event",
    aperture: "f/2.0",
    shutter: "1/250s",
    iso: "ISO 800",
    focalLength: "70mm",
  },
  {
    id: "portrait-02",
    category: "Portraits",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1600&auto=format&fit=crop",
    alt: "Editorial portrait with soft window light",
    aperture: "f/2.2",
    shutter: "1/320s",
    iso: "ISO 100",
    focalLength: "105mm",
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Portraits",
  "Landscapes",
  "Wildlife",
  "Architecture",
  "Street",
  "Night",
  "Automotive",
  "Events",
];

export const HERO_PHOTOGRAPH =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2400&auto=format&fit=crop";

export const BEFORE_AFTER = {
  before:
    "https://images.unsplash.com/photo-1508186225823-0963cf9ab0de?q=80&w=1600&auto=format&fit=crop&sat=-100&con=-10",
  after:
    "https://images.unsplash.com/photo-1508186225823-0963cf9ab0de?q=80&w=1600&auto=format&fit=crop",
};

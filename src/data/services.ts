export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const SERVICES: ServiceCard[] = [
  {
    id: "portrait",
    title: "Portrait Session",
    description:
      "One-on-one studio or on-location sessions built around natural expression and directional light.",
    image:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "wedding",
    title: "Wedding",
    description:
      "Full-day coverage that moves quietly through the moments that matter, from first light to last dance.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "event",
    title: "Event",
    description:
      "Discreet, fast-moving coverage for launches, conferences, and private gatherings.",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "automotive",
    title: "Automotive",
    description:
      "Studio and location automotive work, lit to reveal form, paint depth, and motion.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "product",
    title: "Product",
    description:
      "Precision product photography for brands that care about the details a camera can't fake.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "fashion",
    title: "Fashion",
    description:
      "Editorial fashion work with a focus on movement, texture, and controlled studio light.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "travel",
    title: "Travel",
    description:
      "Documentary-style travel photography that captures place as much as moment.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "corporate",
    title: "Corporate",
    description:
      "Executive portraits and workplace photography that feel considered, not corporate.",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop",
  },
];

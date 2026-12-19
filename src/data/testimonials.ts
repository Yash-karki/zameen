interface Testimonial {
  id: number;
  name: string;
  designation: string;
  quote: string;
  image?: string;
}

export const testimonials: Testimonial[] = [];
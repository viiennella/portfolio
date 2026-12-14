// TODO: replace placeholder testimonials with real quotes.

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
}

export const testimonials: Testimonial[] = [
  // TODO: replace
  {
    quote:
      "Tevin has a rare mix of engineering rigor and editorial taste. He took a messy brief, asked the right questions, and shipped a site that felt effortless.",
    name: "Amara Perera",
    role: "Creative Director",
    company: "Atelier Press",
  },
  {
    quote:
      "Whenever our team hit an ambiguous technical bottleneck, Tevin was the person who could research the options, document the trade-offs, and build the fix.",
    name: "Daniel Brooks",
    role: "Product Lead",
    company: "Northstar Digital",
  },
  {
    quote:
      "Fast, reliable, and thoughtful about every detail—from keyboard navigation to how the copy reads on mobile.",
    name: "Nadia Chen",
    role: "Founder",
    company: "Kestrel Labs",
  },
];

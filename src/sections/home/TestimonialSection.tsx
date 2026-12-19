import { Quote } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="section-padding section-divider bg-[#191919]">
      <Container>
        <SectionHeading
          number="09"
          eyebrow="Client Experiences"
          title="Stories behind the spaces."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="blueprint-frame p-8"
            >
              <Quote
                size={35}
                strokeWidth={1}
                className="text-white/50"
              />

              <blockquote className="mt-6 font-serif text-2xl leading-relaxed">
                {testimonial.quote}
              </blockquote>

              <div className="mt-8 border-t border-white/15 pt-5">
                <p className="font-medium">
                  {testimonial.name}
                </p>

                <p className="mt-1 text-xs text-white/50">
                  {testimonial.designation}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
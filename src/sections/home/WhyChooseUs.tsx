import {
  Compass,
  FileCheck2,
  MessagesSquare,
  Target,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";

const reasons = [
  {
    title: "Thoughtful Selection",
    description:
      "Property options selected around your preferences, requirements and budget.",
    icon: Compass,
  },
  {
    title: "Clear Communication",
    description:
      "Understand the important details before making your property decision.",
    icon: MessagesSquare,
  },
  {
    title: "Informed Decisions",
    description:
      "A structured approach to evaluating properties and their documentation.",
    icon: FileCheck2,
  },
  {
    title: "Personalized Approach",
    description:
      "Your goals remain at the centre of the property discovery process.",
    icon: Target,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding section-divider">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          number="08"
          eyebrow="Why ZAMEEN"
          title="Built on better foundations."
          description="A property decision deserves clarity, consideration and an approach that puts your needs first."
        />

        <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <ScrollReveal
                key={reason.title}
                delay={index * 0.08}
                className="bg-[#141414] p-7"
              >
                <Icon size={35} strokeWidth={1} />

                <h3 className="mt-6 font-serif text-3xl">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/50">
                  {reason.description}
                </p>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
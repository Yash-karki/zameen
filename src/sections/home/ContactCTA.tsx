import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";

import ContactForm from "@/sections/contact/ContactForm";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="section-padding section-divider relative overflow-hidden"
    >
      <BlueprintGrid />

      <Container className="relative grid gap-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionLabel number="10">
            Start Your Journey
          </SectionLabel>

          <h2 className="mt-6 font-serif text-[clamp(55px,7vw,100px)] leading-[0.95] tracking-tight">
            Your next
            <br />

            landmark
            <br />

            starts here.
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/55 md:text-base">
            Whether you are looking for your first
            home, your next investment or a space
            for your business, start with a
            conversation.
          </p>

          <div className="mt-12 border-t border-white/15 pt-5">
            <span className="architectural-label">
              Every landmark begins with a line.
            </span>
          </div>
        </div>

        <div className="blueprint-frame bg-[#191919] p-6 md:p-10">
          <h3 className="mb-7 font-serif text-4xl">
            Let&apos;s talk property.
          </h3>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}